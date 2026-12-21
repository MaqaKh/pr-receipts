import type { OverallVerdict, ReceiptsResult, SideStatus, TestReceipt, TestVerdict } from './types.js';

export const MARKER = '<!-- pr-receipts -->';
const MAX_ROWS = 25;
/** Broken cases listed under a grouped row before the rest are counted. */
const MAX_BROKEN_CASES = 5;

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

/** How several cases behaved on one side, counted when they differ: "3 fail, 2 pass". */
const SIDE_MANY: Record<SideStatus, [string, string]> = {
  failed: ['fails', 'fail'],
  'build-failed': ["doesn't build", "don't build"],
  passed: ['passes', 'pass'],
  'not-run': ['not run', 'not run'],
};
const SIDE_ORDER: SideStatus[] = ['failed', 'build-failed', 'passed', 'not-run'];
const VERDICT_ORDER: TestVerdict[] = ['broken', 'proven', 'weak', 'unclear'];

function mdCode(text: string): string {
  return `\`${text.replace(/`/g, "'").replace(/\|/g, '\\|')}\``;
}

function row(t: TestReceipt): string {
  return `| ${mdCode(t.display)}${t.existedBefore ? ' (existing)' : ''} | ${SIDE[t.base]} | ${SIDE[t.head]} | ${TEST_VERDICT[t.verdict]} |`;
}

/** One test function: a single test, or all the parametrized cases of one function. */
export interface TestGroup {
  display: string;
  cases: TestReceipt[];
  existedBefore: boolean;
  /** Worst verdict among the cases, used for ordering. */
  verdict: TestVerdict;
}

/** Groups parametrized cases by test function. Order follows the first case of each group. */
export function groupTests(tests: TestReceipt[]): TestGroup[] {
  const byKey = new Map<string, TestGroup>();
  const groups: TestGroup[] = [];
  for (const t of tests) {
    const key = t.group ? `g:${t.group.key}` : `t:${t.id}`;
    let g = byKey.get(key);
    if (!g) {
      g = { display: t.group?.display ?? t.display, cases: [], existedBefore: true, verdict: t.verdict };
      byKey.set(key, g);
      groups.push(g);
    }
    g.cases.push(t);
    g.existedBefore &&= t.existedBefore;
    if (VERDICT_ORDER.indexOf(t.verdict) < VERDICT_ORDER.indexOf(g.verdict)) g.verdict = t.verdict;
  }
  // A function with one case keeps its full name, parameter included.
  for (const g of groups) if (g.cases.length === 1) g.display = g.cases[0]!.display;
  return groups.sort(
    (a, b) =>
      Number(a.existedBefore) - Number(b.existedBefore) ||
      VERDICT_ORDER.indexOf(a.verdict) - VERDICT_ORDER.indexOf(b.verdict) ||
      a.display.localeCompare(b.display),
  );
}

function countCell<T extends string>(values: T[], order: T[], label: (v: T, n: number) => string): string {
  const counts = new Map<T, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  if (counts.size === 1) return label(values[0]!, 0);
  return order
    .filter((v) => counts.has(v))
    .map((v) => label(v, counts.get(v)!))
    .join(', ');
}

/** Rows for one group: one summary row, plus the broken cases so nobody has to dig for them. */
function groupRows(g: TestGroup): string[] {
  if (g.cases.length === 1) return [row(g.cases[0]!)];
  const n = g.cases.length;
  const name = `${mdCode(g.display)} (${n} cases${g.existedBefore ? ', existing' : ''})`;
  const side = (pick: (t: TestReceipt) => SideStatus) =>
    countCell(g.cases.map(pick), SIDE_ORDER, (s, k) => (k === 0 ? SIDE[s] : `${k} ${SIDE_MANY[s][k === 1 ? 0 : 1]}`));
  const receipt = countCell(
    g.cases.map((t) => t.verdict),
    VERDICT_ORDER,
    (v, k) => (k === 0 ? TEST_VERDICT[v] : `${k} ${TEST_VERDICT[v]}`),
  );
  const rows = [`| ${name} | ${side((t) => t.base)} | ${side((t) => t.head)} | ${receipt} |`];
  const broken = g.cases.filter((t) => t.verdict === 'broken');
  if (broken.length > 0 && broken.length < n) {
    for (const t of broken.slice(0, MAX_BROKEN_CASES)) {
      const param = t.display.startsWith(g.display) ? t.display.slice(g.display.length).trim() : t.display;
      rows.push(`| ↳ ${mdCode(param)} | ${SIDE[t.base]} | ${SIDE[t.head]} | ${TEST_VERDICT[t.verdict]} |`);
    }
    if (broken.length > MAX_BROKEN_CASES) rows.push(`| ↳ …and ${broken.length - MAX_BROKEN_CASES} more broken cases | | | |`);
  }
  return rows;
}

/** Markdown for the sticky PR comment and the job summary. */
export function renderReceipt(r: ReceiptsResult, ctx: ReportContext): string {
  const lines: string[] = [MARKER, `### ${ICONS[r.verdict]} Receipt: ${TITLES[r.verdict]}`, '', headline(r, ctx), ''];

  if (r.tests.length > 0) {
    // Old tests that pass on both sides prove nothing either way; count them instead of listing them.
    const quietOld = r.tests.filter((t) => t.existedBefore && t.verdict === 'weak');
    const shown = groupTests(r.tests.filter((t) => !quietOld.includes(t)));
    const rows = shown.flatMap(groupRows);
    lines.push(`| Test | On \`${ctx.baseRef}\` (${short(r.base?.sha)}) | On this PR (${short(r.head?.sha)}) | Receipt |`);
    lines.push('|---|---|---|---|');
    for (const line of rows.slice(0, MAX_ROWS)) lines.push(line);
    if (rows.length > MAX_ROWS) lines.push(`| …and ${rows.length - MAX_ROWS} more | | | |`);
    lines.push('');
    const quiet = groupTests(quietOld);
    if (quiet.length > 0) {
      const cases = quiet.length < quietOld.length ? ` (${quietOld.length} cases)` : '';
      lines.push(
        quiet.length === 1
          ? `1 existing test${cases} in the changed files passes on both sides and is not listed.`
          : `${quiet.length} existing tests${cases} in the changed files pass on both sides and are not listed.`,
        '',
      );
    }
    const allGroups = shown.length + quiet.length;
    if (allGroups < r.tests.length) {
      lines.push(`Parametrized cases are grouped by test: ${r.tests.length} cases in ${allGroups} ${allGroups === 1 ? 'test' : 'tests'}.`, '');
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
