import { parseArgs } from 'node:util';
import { DEFAULT_TEST_GLOBS, parseList } from './classify.js';
import { Git } from './git.js';
import { isPresetName } from './presets.js';
import { runReceipts } from './receipts.js';
import { renderReceipt } from './report.js';

const HELP = `Usage: receipts --preset <maven|gradle|pytest|custom> [options]

Checks the current branch the way the Action checks a PR: the changed tests
must fail on the base branch and pass on HEAD. Needs a clean working tree.

Options:
  --base <ref>            Base branch or commit (default: main)
  --head <ref>            Commit to check (default: HEAD)
  --preset <name>         maven, gradle, pytest or custom
  --test-command <cmd>    Command for custom, or an override ({tests}, {report})
  --report-paths <globs>  Extra JUnit XML globs, comma separated
  --test-globs <globs>    Test file globs, comma separated
  --working-directory <d> Where to run the tests (default: repo root)
  --verbose               Print test output
  --help`;

async function main(): Promise<number> {
  const { values } = parseArgs({
    options: {
      base: { type: 'string', default: 'main' },
      head: { type: 'string', default: 'HEAD' },
      preset: { type: 'string' },
      'test-command': { type: 'string' },
      'report-paths': { type: 'string' },
      'test-globs': { type: 'string' },
      'working-directory': { type: 'string' },
      verbose: { type: 'boolean', default: false },
      help: { type: 'boolean', default: false },
    },
  });
  if (values.help || !values.preset) {
    console.log(HELP);
    return values.help ? 0 : 2;
  }
  if (!isPresetName(values.preset)) throw new Error(`unknown preset "${values.preset}"`);

  const git = new Git(process.cwd());
  const root = await git.repoRoot();
  const repo = new Git(root);
  const baseSha = (await repo.run('rev-parse', `${values.base}^{commit}`)).trim();
  const headSha = (await repo.run('rev-parse', `${values.head}^{commit}`)).trim();
  const mergeBase = (await repo.run('merge-base', baseSha, headSha)).trim();
  const globs = parseList(values['test-globs']);

  const result = await runReceipts({
    repoRoot: root,
    workDir: values['working-directory'],
    baseSha: mergeBase,
    headSha,
    changedFiles: await repo.diffFiles(baseSha, headSha),
    testGlobs: globs.length > 0 ? globs : DEFAULT_TEST_GLOBS,
    preset: values.preset,
    testCommand: values['test-command'],
    reportGlobs: parseList(values['report-paths']),
    log: (m) => console.error(m),
    verbose: values.verbose,
  });
  console.log(renderReceipt(result, { baseRef: values.base, mode: 'advisory', preset: values.preset, version: 'v0.1.0' }));
  return result.verdict === 'proven' ? 0 : 1;
}

main().then(
  (code) => process.exit(code),
  (err: unknown) => {
    console.error(`receipts: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(2);
  },
);
