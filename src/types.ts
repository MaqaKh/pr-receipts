/** Outcome of one test case in one run. */
export type Outcome = 'passed' | 'failed' | 'skipped';

export interface TestCaseResult {
  /** Stable id: "<classname>.<name>", or just the name when there is no classname. */
  id: string;
  name: string;
  classname?: string;
  file?: string;
  outcome: Outcome;
  message?: string;
}

/** Status of a file in the pull request, as GitHub reports it. */
export type FileStatus = 'added' | 'modified' | 'removed' | 'renamed' | 'copied' | 'changed' | 'unchanged';

export interface ChangedFile {
  path: string;
  status: FileStatus;
  previousPath?: string;
}

export type PresetName = 'maven' | 'gradle' | 'pytest' | 'custom';

/** Receipt for one test case. */
export type TestVerdict = 'proven' | 'weak' | 'broken' | 'unclear';

/** Receipt for the whole pull request. */
export type OverallVerdict = 'proven' | 'weak' | 'broken' | 'no-test' | 'error';

/** How a test behaved on one side, as shown in the receipt. */
export type SideStatus = 'passed' | 'failed' | 'build-failed' | 'not-run';

export interface TestReceipt {
  id: string;
  /** Short name to show in the receipt table. */
  display: string;
  base: SideStatus;
  head: SideStatus;
  verdict: TestVerdict;
  /** True when the test name already appears in the base version of its file. */
  existedBefore: boolean;
  /**
   * The test function this case belongs to, when the name carries a parameter
   * ("test_x[a]", "add(int)[1]"). Cases with the same key share one row in the receipt.
   */
  group?: { key: string; display: string };
}

export interface RunSummary {
  sha: string;
  exitCode: number;
  testCount: number;
  durationMs: number;
  /** Last lines of the command output, for the job log. */
  outputTail: string;
}

export interface ReceiptsResult {
  verdict: OverallVerdict;
  tests: TestReceipt[];
  /** Test files the PR changed (copied onto the base commit). */
  testFiles: string[];
  /** Test files that were run. */
  runnableFiles: string[];
  base?: RunSummary;
  head?: RunSummary;
  /** Extra explanation, used for "error" and "no-test". */
  message?: string;
}
