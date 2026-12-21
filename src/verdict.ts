import type { OverallVerdict, SideStatus, TestCaseResult, TestReceipt, TestVerdict } from './types.js';

export interface SideRun {
  exitCode: number;
  results: Map<string, TestCaseResult>;
}

/** How a test behaved on the base commit. A test missing from a failed run counts as a build failure. */
export function baseStatus(id: string, base: SideRun): SideStatus {
  const r = base.results.get(id);
  if (r && r.outcome !== 'skipped') return r.outcome;
  return base.exitCode !== 0 ? 'build-failed' : 'not-run';
}

export function headStatus(r: TestCaseResult): SideStatus {
  return r.outcome === 'skipped' ? 'not-run' : r.outcome;
}

/** The receipt for one test: it must fail before the fix and pass after it. */
export function testVerdict(base: SideStatus, head: SideStatus): TestVerdict {
  if (head === 'failed' || head === 'build-failed') return 'broken';
  if (head === 'not-run') return 'unclear';
  if (base === 'failed' || base === 'build-failed') return 'proven';
  if (base === 'passed') return 'weak';
  return 'unclear';
}

/** Short name for the table: drop package prefixes, keep class and method. */
export function displayName(r: TestCaseResult): string {
  if (!r.classname) return r.name;
  // Some runners (Vitest, Jest) use the file path as the class name.
  if (/[\\/]/.test(r.classname)) return `${r.classname.split(/[\\/]/).pop()} › ${r.name}`;
  const parts = r.classname.split('.');
  const cls = parts[parts.length - 1] ?? r.classname;
  return `${cls}.${r.name}`;
}

/**
 * Splits a parametrized test name into the function and the case.
 * pytest "test_x[a-b]", JUnit 4 "test[0]", JUnit 5 on Surefire or Gradle "add(int, int)[1]".
 * JUnit 5 display names such as "[1] 2, 3" carry no function name, so fn is "".
 * Returns undefined for a plain name.
 */
export function splitCase(name: string): { fn: string; param: string } | undefined {
  if (/^\[\d+\]/.test(name)) return { fn: '', param: name };
  const m = /^([^[(]+?(?:\([^)]*\))?)\s*(\[.*\]|\[\d+\]\s.*)$/s.exec(name);
  if (!m || !m[1] || !m[2]) return undefined;
  return { fn: m[1], param: m[2] };
}

/** Key and label of the test function a parametrized case belongs to. */
export function groupOf(r: TestCaseResult): { key: string; display: string } | undefined {
  const split = splitCase(r.name);
  if (!split) return undefined;
  if (!split.fn) {
    // No function name in the case: group by class.
    const cls = displayName({ ...r, name: '' }).replace(/(\.| › )$/, '');
    return { key: `${r.classname ?? ''}.[*]`, display: `${cls || 'tests'} [parametrized]` };
  }
  return {
    key: r.classname ? `${r.classname}.${split.fn}` : split.fn,
    display: displayName({ ...r, name: split.fn }),
  };
}

export interface CompareInput {
  base: SideRun;
  head: SideRun;
  /** Tells whether a test already existed on the base commit. */
  existedBefore?: (r: TestCaseResult) => boolean;
}

export interface CompareOutput {
  verdict: OverallVerdict;
  tests: TestReceipt[];
  message?: string;
}

const ORDER: Record<TestVerdict, number> = { broken: 0, proven: 1, weak: 2, unclear: 3 };

/** Compares base and head runs and gives the overall receipt. */
export function compare(input: CompareInput): CompareOutput {
  const { base, head } = input;
  if (head.results.size === 0) {
    return {
      verdict: 'error',
      tests: [],
      message:
        head.exitCode === 0
          ? 'The tests ran on this branch but no test results were found. Check the preset or report-paths input.'
          : `The test command failed on this branch (exit code ${head.exitCode}) and wrote no test results.`,
    };
  }

  const tests: TestReceipt[] = [];
  for (const r of head.results.values()) {
    const b = baseStatus(r.id, base);
    const h = headStatus(r);
    tests.push({
      id: r.id,
      display: displayName(r),
      base: b,
      head: h,
      verdict: testVerdict(b, h),
      existedBefore: input.existedBefore ? input.existedBefore(r) : false,
      group: groupOf(r),
    });
  }
  tests.sort(
    (a, b) =>
      Number(a.existedBefore) - Number(b.existedBefore) ||
      ORDER[a.verdict] - ORDER[b.verdict] ||
      a.display.localeCompare(b.display),
  );

  let verdict: OverallVerdict;
  if (tests.some((t) => t.verdict === 'broken')) verdict = 'broken';
  else if (tests.some((t) => t.verdict === 'proven')) verdict = 'proven';
  else verdict = 'weak';
  return { verdict, tests };
}

export function countBy(tests: TestReceipt[], v: TestVerdict): number {
  return tests.filter((t) => t.verdict === v).length;
}
