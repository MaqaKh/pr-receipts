import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { splitFiles } from './classify.js';
import { runShell, tail } from './exec.js';
import { Git } from './git.js';
import { mergeResults } from './junit.js';
import { planRun } from './presets.js';
import { clearReports, findReports, readReports } from './reports.js';
import type { ChangedFile, PresetName, ReceiptsResult, RunSummary, TestCaseResult } from './types.js';
import { compare, type SideRun } from './verdict.js';

export interface ReceiptsOptions {
  /** Root of the git repository. Changed file paths are relative to it. */
  repoRoot: string;
  /** Directory where the test command runs. Defaults to repoRoot. */
  workDir?: string;
  baseSha: string;
  headSha: string;
  changedFiles: ChangedFile[];
  testGlobs: string[];
  preset: PresetName;
  testCommand?: string;
  reportGlobs?: string[];
  timeoutMs?: number;
  tempDir?: string;
  log?: (msg: string) => void;
  /** Stream test output to the log. */
  verbose?: boolean;
}

interface SideOutcome {
  run: SideRun;
  summary: RunSummary;
}

/** Runs the PR's tests on the base commit and on the head commit, then compares. */
export async function runReceipts(opts: ReceiptsOptions): Promise<ReceiptsResult> {
  const log = opts.log ?? (() => {});
  const repoRoot = resolve(opts.repoRoot);
  const workDir = resolve(opts.workDir ?? repoRoot);
  const tempDir = opts.tempDir ?? mkdtempSync(join(tmpdir(), 'receipts-'));

  const { tests } = splitFiles(opts.changedFiles, opts.testGlobs);
  const testFiles = tests.map((t) => t.path);
  if (tests.length === 0) {
    return {
      verdict: 'no-test',
      tests: [],
      testFiles,
      runnableFiles: [],
      message: 'This PR says it fixes something, but it adds or changes no test files.',
    };
  }

  // Paths relative to the directory the tests run in; files outside it are copied but not run.
  const inWorkDir = testFiles
    .map((p) => relative(workDir, join(repoRoot, p)))
    .filter((p) => p && !p.startsWith('..') && !isAbsolute(p))
    .map((p) => p.split(sep).join('/'));

  const plan = (side: 'base' | 'head') =>
    planRun({
      preset: opts.preset,
      testFiles: inWorkDir,
      workDir,
      reportFile: join(tempDir, `receipts-${side}.xml`),
      testCommand: opts.testCommand,
      reportGlobs: opts.reportGlobs,
    });

  const probe = plan('head');
  if (probe.runnable.length === 0) {
    return {
      verdict: 'no-test',
      tests: [],
      testFiles,
      runnableFiles: [],
      message: `This PR changes test files, but none that the ${opts.preset} preset can run (${testFiles.join(', ')}).`,
    };
  }

  const git = new Git(repoRoot);
  if (await git.isDirty()) {
    throw new Error('the working tree has uncommitted changes; Receipts needs a clean checkout');
  }
  await git.ensureCommit(opts.baseSha);
  await git.ensureCommit(opts.headSha);
  const original = await git.head();

  const runSide = async (side: 'base' | 'head', sha: string): Promise<SideOutcome> => {
    const p = plan(side);
    const reportFile = join(tempDir, `receipts-${side}.xml`);
    clearReports([reportFile, ...findReports(workDir, p.reportGlobs)]);
    log(`[${side}] ${sha.slice(0, 7)}: ${p.command}`);
    const res = await runShell(p.command, {
      cwd: workDir,
      timeoutMs: opts.timeoutMs,
      onOutput: opts.verbose ? (s) => log(s.trimEnd()) : undefined,
    });
    const files = [reportFile, ...findReports(workDir, p.reportGlobs)];
    const read = readReports(files);
    for (const u of read.unreadable) log(`[${side}] could not parse report ${u}`);
    const results = mergeResults(read.results);
    log(`[${side}] exit code ${res.exitCode}, ${results.size} test results`);
    return {
      run: { exitCode: res.exitCode, results },
      summary: {
        sha,
        exitCode: res.exitCode,
        testCount: results.size,
        durationMs: res.durationMs,
        outputTail: tail(res.output),
      },
    };
  };

  let base: SideOutcome;
  let head: SideOutcome;
  try {
    await git.checkout(opts.baseSha);
    await git.restoreFiles(opts.headSha, testFiles);
    base = await runSide('base', opts.baseSha);
    await git.checkout(opts.headSha);
    head = await runSide('head', opts.headSha);
  } finally {
    await git.checkout(original).catch((e) => log(`could not return to ${original}: ${String(e)}`));
  }

  const baseTexts = new Map<string, string>();
  for (const t of tests) {
    if (t.status === 'added') continue;
    const text = await git.show(opts.baseSha, t.previousPath ?? t.path);
    if (text !== undefined) baseTexts.set(t.path, text);
  }

  const cmp = compare({
    base: base.run,
    head: head.run,
    existedBefore: (r) => existedBefore(r, testFiles, baseTexts),
  });
  return {
    verdict: cmp.verdict,
    tests: cmp.tests,
    testFiles,
    runnableFiles: probe.runnable,
    base: base.summary,
    head: head.summary,
    message: cmp.message,
  };
}

function stem(p: string): string {
  return basename(p, extname(p));
}

/** True when the test's name already appears in the base version of its file. */
export function existedBefore(r: TestCaseResult, testFiles: string[], baseTexts: Map<string, string>): boolean {
  const segments = new Set((r.classname ?? '').split('.').map((s) => s.replace(/\$.*$/, '')));
  const cls = r.classname ?? '';
  const candidates = testFiles.filter(
    (f) => segments.has(stem(f)) || (r.file && f.endsWith(r.file)) || (cls.includes('/') && (cls === f || cls.endsWith(`/${f}`) || f.endsWith(cls))),
  );
  // "describe > it" names (Vitest, Jest): look for the innermost title.
  const method = (r.name.split(' > ').pop() ?? r.name).replace(/[([].*$/, '').trim();
  if (!method) return false;
  // Whole-word match; \b only works next to word characters, so skip it at a quote or bracket.
  const lead = /^\w/.test(method) ? '\\b' : '';
  const trail = /\w$/.test(method) ? '\\b' : '';
  const word = new RegExp(`${lead}${method.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}${trail}`);
  return candidates.some((f) => {
    const text = baseTexts.get(f);
    return text !== undefined && word.test(text);
  });
}
