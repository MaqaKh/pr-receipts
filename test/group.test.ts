import { describe, expect, it } from 'vitest';
import { groupTests, renderReceipt } from '../src/report.js';
import type { ReceiptsResult, SideStatus, TestCaseResult, TestReceipt } from '../src/types.js';
import { compare, groupOf, splitCase, type SideRun } from '../src/verdict.js';

const tc = (classname: string | undefined, name: string, outcome: TestCaseResult['outcome'] = 'passed'): TestCaseResult => ({
  id: classname ? `${classname}.${name}` : name,
  name,
  classname,
  outcome,
});
const run = (exitCode: number, list: TestCaseResult[]): SideRun => ({ exitCode, results: new Map(list.map((r) => [r.id, r])) });
const ctx = { baseRef: 'main', mode: 'advisory' as const, preset: 'pytest', version: 'v0.1.0' };
const side = (sha: string) => ({ sha, exitCode: 0, testCount: 1, durationMs: 10, outputTail: 'log' });

describe('splitCase', () => {
  it('splits pytest, JUnit 4 and JUnit 5 parametrized names', () => {
    expect(splitCase('test_addresses[Hauptstr. 5-Hauptstr. 5]')).toEqual({ fn: 'test_addresses', param: '[Hauptstr. 5-Hauptstr. 5]' });
    expect(splitCase('test_x[a[b]]')).toEqual({ fn: 'test_x', param: '[a[b]]' });
    expect(splitCase('test[0: input=foo]')).toEqual({ fn: 'test', param: '[0: input=foo]' });
    expect(splitCase('add(int, int)[1]')).toEqual({ fn: 'add(int, int)', param: '[1]' });
    expect(splitCase('sums(int[], int)[12]')).toEqual({ fn: 'sums(int[], int)', param: '[12]' });
    expect(splitCase('add(String)[1] apple')).toEqual({ fn: 'add(String)', param: '[1] apple' });
    expect(splitCase('[3] 2, 3, 5')).toEqual({ fn: '', param: '[3] 2, 3, 5' });
  });
  it('leaves plain names alone', () => {
    expect(splitCase('test_plain')).toBeUndefined();
    expect(splitCase('emptyCartTotalIsZero()')).toBeUndefined();
    expect(splitCase('takes(int[])')).toBeUndefined();
    expect(splitCase('cart > totals')).toBeUndefined();
  });
});

describe('groupOf', () => {
  it('keys a case by class and function', () => {
    expect(groupOf(tc('tests.test_links', 'test_urls[a]'))).toEqual({ key: 'tests.test_links.test_urls', display: 'test_links.test_urls' });
    expect(groupOf(tc('com.x.CalcTest', 'add(int, int)[2]'))).toEqual({ key: 'com.x.CalcTest.add(int, int)', display: 'CalcTest.add(int, int)' });
    expect(groupOf(tc('com.x.CalcTest', '[2] 1, 1'))).toEqual({ key: 'com.x.CalcTest.[*]', display: 'CalcTest [parametrized]' });
    expect(groupOf(tc('tests.test_links', 'test_plain'))).toBeUndefined();
  });
});

function receipts(list: Array<[string, SideStatus, SideStatus]>, cls = 'tests.test_links'): TestReceipt[] {
  const head = run(
    0,
    list.map(([n, , h]) => tc(cls, n, h === 'failed' ? 'failed' : 'passed')),
  );
  const base = run(
    list.some(([, b]) => b === 'build-failed') ? 2 : 0,
    list.filter(([, b]) => b !== 'build-failed').map(([n, b]) => tc(cls, n, b === 'failed' ? 'failed' : 'passed')),
  );
  return compare({ base, head }).tests;
}

describe('groupTests', () => {
  it('puts the cases of one function on one row', () => {
    const tests = receipts([
      ['test_urls[a]', 'failed', 'passed'],
      ['test_urls[b]', 'failed', 'passed'],
      ['test_plain', 'passed', 'passed'],
      ['test_one[x]', 'failed', 'passed'],
    ]);
    const groups = groupTests(tests);
    expect(groups.map((g) => [g.display, g.cases.length, g.verdict])).toEqual([
      ['test_links.test_one[x]', 1, 'proven'],
      ['test_links.test_urls', 2, 'proven'],
      ['test_links.test_plain', 1, 'weak'],
    ]);
  });
});

describe('renderReceipt with parametrized cases', () => {
  const result = (tests: TestReceipt[]): ReceiptsResult => ({
    verdict: 'proven',
    tests,
    testFiles: ['tests/test_links.py'],
    runnableFiles: ['tests/test_links.py'],
    base: side('aaaaaaa1'),
    head: side('bbbbbbb2'),
  });

  it('shows one row per function with counts when every case agrees', () => {
    const md = renderReceipt(
      result(
        receipts([
          ['test_urls[a]', 'build-failed', 'passed'],
          ['test_urls[b]', 'build-failed', 'passed'],
          ['test_urls[c]', 'build-failed', 'passed'],
        ]),
      ),
      ctx,
    );
    expect(md).toContain("| `test_links.test_urls` (3 cases) | fails (doesn't build) | passes | **Proven** |");
    expect(md).toContain('Parametrized cases are grouped by test: 3 cases in 1 test.');
    expect(md).not.toContain('[a]');
  });

  it('counts mixed outcomes and lists the broken cases under the row', () => {
    const md = renderReceipt(
      result(
        receipts([
          ['test_urls[a]', 'failed', 'passed'],
          ['test_urls[b]', 'failed', 'passed'],
          ['test_urls[c]', 'passed', 'passed'],
          ['test_urls[d]', 'passed', 'failed'],
        ]),
      ),
      ctx,
    );
    expect(md).toContain('| `test_links.test_urls` (4 cases) | 2 fail, 2 pass | 1 fails, 3 pass | 1 **Broken**, 2 **Proven**, 1 Weak |');
    expect(md).toContain('| ↳ `[d]` | passes | fails | **Broken** |');
    expect(md).not.toContain('`[a]`');
  });

  it('caps the broken cases listed under one row', () => {
    const list: Array<[string, SideStatus, SideStatus]> = [['test_u[ok]', 'failed', 'passed']];
    for (let i = 0; i < 8; i++) list.push([`test_u[${i}]`, 'passed', 'failed']);
    const md = renderReceipt(result(receipts(list)), ctx);
    expect(md.match(/↳ `\[\d\]`/g)).toHaveLength(5);
    expect(md).toContain('| ↳ …and 3 more broken cases | | | |');
  });

  it('counts quiet existing tests by function and keeps plain tests as they were', () => {
    const tests = receipts([
      ['test_new', 'failed', 'passed'],
      ['test_old[a]', 'passed', 'passed'],
      ['test_old[b]', 'passed', 'passed'],
    ]).map((t) => ({ ...t, existedBefore: t.display.includes('test_old') }));
    const md = renderReceipt(result(tests), ctx);
    expect(md).toContain('| `test_links.test_new` | fails | passes | **Proven** |');
    expect(md).toContain('1 existing test (2 cases) in the changed files passes on both sides and is not listed.');
  });

  it('groups JUnit 5 cases that carry only a display name by class', () => {
    const md = renderReceipt(
      result(
        receipts(
          [
            ['[1] 1, 1, 2', 'failed', 'passed'],
            ['[2] 2, 3, 5', 'failed', 'passed'],
          ],
          'com.example.CalcTest',
        ),
      ),
      { ...ctx, preset: 'gradle' },
    );
    expect(md).toContain('| `CalcTest [parametrized]` (2 cases) | fails | passes | **Proven** |');
  });
});
