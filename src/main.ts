import * as core from '@actions/core';
import * as github from '@actions/github';
import { resolve } from 'node:path';
import { DEFAULT_TEST_GLOBS, parseList } from './classify.js';
import { Git } from './git.js';
import { isPresetName } from './presets.js';
import { runReceipts } from './receipts.js';
import { failsRequired, MARKER, renderReceipt } from './report.js';
import { decideTrigger } from './trigger.js';
import type { ChangedFile, FileStatus } from './types.js';
import { countBy } from './verdict.js';

export const VERSION = 'v0.1.0';

type Octokit = ReturnType<typeof github.getOctokit>;

async function listChangedFiles(octokit: Octokit, owner: string, repo: string, pull: number): Promise<ChangedFile[]> {
  const files = await octokit.paginate(octokit.rest.pulls.listFiles, { owner, repo, pull_number: pull, per_page: 100 });
  return files.map((f) => ({
    path: f.filename,
    status: f.status as FileStatus,
    previousPath: f.previous_filename ?? undefined,
  }));
}

async function upsertComment(octokit: Octokit, owner: string, repo: string, pull: number, body: string): Promise<void> {
  const comments = await octokit.paginate(octokit.rest.issues.listComments, { owner, repo, issue_number: pull, per_page: 100 });
  const mine = comments.find((c) => c.body?.includes(MARKER));
  if (mine) await octokit.rest.issues.updateComment({ owner, repo, comment_id: mine.id, body });
  else await octokit.rest.issues.createComment({ owner, repo, issue_number: pull, body });
}

export async function run(): Promise<void> {
  const pr = github.context.payload.pull_request;
  if (!pr) {
    core.notice('Receipts only runs on pull_request events; nothing to check.');
    core.setOutput('verdict', 'skipped');
    return;
  }

  if (github.context.eventName === 'pull_request_target') {
    core.warning(
      'Receipts runs the PR\'s own tests. Under pull_request_target that code runs with a write token and your secrets; use the pull_request event instead.',
    );
  }

  const mode = core.getInput('mode') || 'advisory';
  if (mode !== 'advisory' && mode !== 'required') throw new Error(`mode must be advisory or required, not "${mode}"`);
  const preset = core.getInput('preset', { required: true });
  if (!isPresetName(preset)) throw new Error(`preset must be maven, gradle, pytest or custom, not "${preset}"`);

  const labels = ((pr.labels ?? []) as Array<{ name?: string }>).map((l) => l.name ?? '');
  const decision = decideTrigger(
    { title: String(pr.title ?? ''), body: pr.body as string | null, labels },
    { label: core.getInput('label'), matchText: core.getBooleanInput('match-text') },
  );
  if (!decision.isFix) {
    core.info(`Not a fix PR (${decision.reason}); skipping.`);
    core.setOutput('verdict', 'skipped');
    return;
  }
  core.info(`Fix PR detected: ${decision.reason}.`);

  const { owner, repo } = github.context.repo;
  const octokit = github.getOctokit(core.getInput('github-token', { required: true }));
  const changedFiles = await listChangedFiles(octokit, owner, repo, pr.number);

  const globsInput = parseList(core.getInput('test-globs'));
  const repoRoot = process.env.GITHUB_WORKSPACE ?? process.cwd();
  const timeoutMinutes = Number(core.getInput('timeout-minutes') || '20');

  // Compare against the commit the PR branched from, as GitHub's diff does.
  const git = new Git(repoRoot);
  const headSha = pr.head.sha as string;
  let baseSha = pr.base.sha as string;
  await git.ensureCommit(baseSha);
  await git.ensureCommit(headSha);
  try {
    baseSha = (await git.run('merge-base', baseSha, headSha)).trim() || baseSha;
  } catch {
    core.info('Could not find the merge base (shallow checkout?); using the base branch tip. Set fetch-depth: 0 on actions/checkout.');
  }

  const result = await runReceipts({
    repoRoot,
    workDir: resolve(repoRoot, core.getInput('working-directory') || '.'),
    baseSha,
    headSha,
    changedFiles,
    testGlobs: globsInput.length > 0 ? globsInput : DEFAULT_TEST_GLOBS,
    preset,
    testCommand: core.getInput('test-command') || undefined,
    reportGlobs: parseList(core.getInput('report-paths')),
    timeoutMs: timeoutMinutes * 60_000,
    tempDir: process.env.RUNNER_TEMP,
    log: (m) => core.info(m),
  });

  const body = renderReceipt(result, { baseRef: String(pr.base.ref ?? 'base'), mode, preset, version: VERSION });

  core.setOutput('verdict', result.verdict);
  core.setOutput('proven-count', countBy(result.tests, 'proven'));
  core.setOutput('weak-count', countBy(result.tests, 'weak'));
  core.setOutput('broken-count', countBy(result.tests, 'broken'));
  await core.summary.addRaw(body).write();

  if (core.getBooleanInput('comment')) {
    try {
      await upsertComment(octokit, owner, repo, pr.number, body);
    } catch (e) {
      core.warning(`Could not post the receipt comment (${String(e)}). Pull requests from forks get a read-only token; the receipt is in the job summary.`);
    }
  }

  const summary = `Receipt: ${result.verdict}${result.message ? ` (${result.message})` : ''}`;
  if (mode === 'required' && failsRequired(result.verdict)) core.setFailed(summary);
  else if (result.verdict === 'proven') core.info(summary);
  else core.warning(summary);
}
