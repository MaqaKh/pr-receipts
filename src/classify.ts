import { minimatch } from 'minimatch';
import type { ChangedFile } from './types.js';

/** Default patterns for test files. Anything matching is copied onto the base commit. */
export const DEFAULT_TEST_GLOBS = [
  '**/src/test/**',
  '**/src/*Test/**',
  '**/tests/**',
  '**/test/**',
  '**/__tests__/**',
  '**/test_*.py',
  '**/*_test.py',
  '**/conftest.py',
  '**/*Test.java',
  '**/*Tests.java',
  '**/*IT.java',
  '**/*Test.kt',
  '**/*Tests.kt',
];

/** Parses a multi-line or comma-separated list input. */
export function parseList(input: string | undefined): string[] {
  if (!input) return [];
  return input
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.startsWith('#'));
}

export function isTestFile(path: string, globs: string[]): boolean {
  return globs.some((g) => minimatch(path, g, { dot: true, matchBase: !g.includes('/') }));
}

export interface SplitFiles {
  /** Test files that still exist on the PR head. */
  tests: ChangedFile[];
  /** Everything else the PR touched, including removed test files. */
  sources: ChangedFile[];
}

/** Splits the PR's changed files into tests and source. Removed test files can't be run, so they count as source. */
export function splitFiles(files: ChangedFile[], globs: string[]): SplitFiles {
  const tests: ChangedFile[] = [];
  const sources: ChangedFile[] = [];
  for (const f of files) {
    if (f.status !== 'removed' && isTestFile(f.path, globs)) tests.push(f);
    else sources.push(f);
  }
  return { tests, sources };
}
