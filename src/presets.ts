import { existsSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import type { PresetName } from './types.js';

export interface PresetPlan {
  /** Shell command to run, with every placeholder filled in. */
  command: string;
  /** Glob patterns (relative to the working directory) where JUnit XML reports land. */
  reportGlobs: string[];
  /** Test files that the command runs. */
  runnable: string[];
}

export interface PresetInput {
  preset: PresetName;
  /** Test files changed by the PR, relative to the working directory. */
  testFiles: string[];
  workDir: string;
  /** Absolute path where a tool may write its JUnit XML report ({report}). */
  reportFile: string;
  /** Required for "custom", optional override for the others. */
  testCommand?: string;
  /** Extra report globs, required for "custom" unless the command writes to {report}. */
  reportGlobs?: string[];
}

const JVM_EXT = new Set(['.java', '.kt', '.groovy', '.scala']);

/** Quotes one argument for a POSIX shell. */
export function shellQuote(arg: string): string {
  if (/^[A-Za-z0-9_\-./=:,@+]+$/.test(arg)) return arg;
  return `'${arg.replace(/'/g, `'\\''`)}'`;
}

/** JVM test class names (simple names) for the changed test sources. */
export function jvmTestClasses(files: string[]): string[] {
  const names = files.filter((f) => JVM_EXT.has(extname(f))).map((f) => basename(f, extname(f)));
  return [...new Set(names)];
}

/** pytest modules among the changed files. conftest.py and helpers are copied but not run. */
export function pytestModules(files: string[]): string[] {
  return files.filter((f) => {
    if (extname(f) !== '.py') return false;
    const b = basename(f);
    return b.startsWith('test_') || b.endsWith('_test.py');
  });
}

function fill(template: string, tests: string, report: string): string {
  return template.replaceAll('{tests}', tests).replaceAll('{report}', shellQuote(report));
}

/** Builds the command that runs only the PR's tests. Returns runnable = [] when nothing can be run. */
export function planRun(input: PresetInput): PresetPlan {
  const extraGlobs = input.reportGlobs ?? [];
  switch (input.preset) {
    case 'maven': {
      const classes = jvmTestClasses(input.testFiles);
      const mvn = existsSync(join(input.workDir, 'mvnw')) ? './mvnw' : 'mvn';
      const template =
        input.testCommand ??
        `${mvn} -B -q -Dtest={tests} -Dsurefire.failIfNoSpecifiedTests=false -DfailIfNoTests=false test`;
      return {
        command: fill(template, shellQuote(classes.join(',')), input.reportFile),
        reportGlobs: ['**/target/surefire-reports/TEST-*.xml', ...extraGlobs],
        runnable: input.testFiles.filter((f) => JVM_EXT.has(extname(f))),
      };
    }
    case 'gradle': {
      const classes = jvmTestClasses(input.testFiles);
      const gradle = existsSync(join(input.workDir, 'gradlew')) ? './gradlew' : 'gradle';
      const template = input.testCommand ?? `${gradle} test --continue {tests}`;
      const filters = classes.map((c) => `--tests ${shellQuote(c)}`).join(' ');
      return {
        command: fill(template, filters, input.reportFile),
        reportGlobs: ['**/build/test-results/**/*.xml', ...extraGlobs],
        runnable: input.testFiles.filter((f) => JVM_EXT.has(extname(f))),
      };
    }
    case 'pytest': {
      const modules = pytestModules(input.testFiles);
      const template = input.testCommand ?? 'python -m pytest -p no:cacheprovider -q {tests} --junitxml={report}';
      return {
        command: fill(template, modules.map(shellQuote).join(' '), input.reportFile),
        reportGlobs: extraGlobs,
        runnable: modules,
      };
    }
    case 'custom': {
      if (!input.testCommand) throw new Error('preset "custom" needs a test-command input');
      return {
        command: fill(input.testCommand, input.testFiles.map(shellQuote).join(' '), input.reportFile),
        reportGlobs: extraGlobs,
        runnable: input.testFiles,
      };
    }
    default:
      throw new Error(`unknown preset "${String(input.preset)}" (use maven, gradle, pytest or custom)`);
  }
}

export function isPresetName(s: string): s is PresetName {
  return s === 'maven' || s === 'gradle' || s === 'pytest' || s === 'custom';
}
