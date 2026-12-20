import type { OverallVerdict, ReceiptsResult, SideStatus, TestReceipt, TestVerdict } from './types.js';

export const MARKER = '<!-- pr-receipts -->';
const MAX_ROWS = 25;

export interface ReportContext {
  baseRef: string;
  mode: 'advisory' | 'required';
  preset: string;
  version: string;
}

const TITLES: Record<OverallVerdict, string> = {
  proven: 'Proven',
  weak: 'Weak',
  broken: 'Broken',
  'no-test': 'No test',
  error: 'Could not run',
};

const ICONS: Record<OverallVerdict, string> = {
  proven: '✅',
  weak: '⚠️',
  broken: '❌',
  'no-test': '❔',
  error: '🛠️',
};

const SIDE: Record<SideStatus, string> = {
  passed: 'passes',
  failed: 'fails',
  'build-failed': "fails (doesn't build)",
  'not-run': 'not run',
};

const TEST_VERDICT: Record<TestVerdict, string> = {
  proven: '**Proven**',
  weak: 'Weak',
  broken: '**Broken**',
  unclear: 'Unclear',
};

function short(sha?: string): string {
  return sha ? sha.slice(0, 7) : '?';
}

function headline(r: ReceiptsResult, ctx: ReportContext): string {
  const base = `\`${ctx.baseRef}\``;
  switch (r.verdict) {
    case 'proven':
      return `A new test fails on ${base} and passes on this branch, so the fix is backed by a test.`;
    case 'weak':
      return `The changed tests also pass on ${base}, so they don't show the bug was there. Add a test that fails without the fix.`;
    case 'broken':
      return 'A test fails on this branch. A fix PR needs its tests to pass.';
    case 'no-test':
      return r.message ?? 'This PR says it fixes something, but it changes no tests.';
    case 'error':
      return r.message ?? 'Receipts could not run the tests.';
  }
}

function row(t: TestReceipt): string {
  const name = `\`${t.display.replace(/`/g, "'").replace(/\|/g, '\\|')}\``;
  return `| ${name}${t.existedBefore ? ' (existing)' : ''} | ${SIDE[t.base]} | ${SIDE[t.head]} | ${TEST_VERDICT[t.verdict]} |`;
}

/** Markdown for the sticky PR comment and the job summary. */
export function renderReceipt(r: ReceiptsResult, ctx: ReportContext): string {
  const lines: string[] = [MARKER, `### ${ICONS[r.verdict]} Receipt: ${TITLES[r.verdict]}`, '', headline(r, ctx), ''];

  if (r.tests.length > 0) {
    // Old tests that pass on both sides prove nothing either way; count them instead of listing them.
    const quietOld = r.tests.filter((t) => t.existedBefore && t.verdict === 'weak');
    const shown = r.tests.filter((t) => !quietOld.includes(t));
    lines.push(`| Test | On \`${ctx.baseRef}\` (${short(r.base?.sha)}) | On this PR (${short(r.head?.sha)}) | Receipt |`);
    lines.push('|---|---|---|---|');
    for (const t of shown.slice(0, MAX_ROWS)) lines.push(row(t));
    if (shown.length > MAX_ROWS) lines.push(`| …and ${shown.length - MAX_ROWS} more | | | |`);
    lines.push('');
    if (quietOld.length > 0) {
      lines.push(
        quietOld.length === 1
          ? '1 existing test in the changed files passes on both sides and is not listed.'
          : `${quietOld.length} existing tests in the changed files pass on both sides and are not listed.`,
        '',
      );
    }
  }

  if (r.verdict === 'error' && r.head?.outputTail) {
    lines.push('<details><summary>Last lines of the test output on this branch</summary>', '', '```', r.head.outputTail, '```', '</details>', '');
  }

  if (r.testFiles.length > 0) {
    lines.push(
      `<sub>Test files checked: ${r.testFiles.map((f) => `\`${f}\``).join(', ')}</sub>`,
      '',
    );
  }
  lines.push(
    `<sub>Receipts ${ctx.version} · ${ctx.mode} mode · ${ctx.preset} · base ${short(r.base?.sha)} · head ${short(r.head?.sha)}</sub>`,
  );
  return lines.join('\n');
}

/** True when the verdict should fail the check in required mode. */
export function failsRequired(v: OverallVerdict): boolean {
  return v !== 'proven';
}
