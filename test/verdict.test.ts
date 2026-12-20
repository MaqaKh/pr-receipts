import { describe, expect, it } from 'vitest';
import type { TestCaseResult } from '../src/types.js';
import { compare, testVerdict } from '../src/verdict.js';

const tc = (id: string, outcome: TestCaseResult['outcome']): TestCaseResult => ({ id, name: id.split('.').pop()!, classname: 'pkg.T', outcome });
const run = (exitCode: number, ...cases: TestCaseResult[]) => ({ exitCode, results: new Map(cases.map((c) => [c.id, c])) });

describe('testVerdict', () => {
  it.each([
    ['failed', 'passed', 'proven'],
    ['build-failed', 'passed', 'proven'],
    ['passed', 'passed', 'weak'],
    ['failed', 'failed', 'broken'],
    ['passed', 'failed', 'broken'],
    ['not-run', 'passed', 'unclear'],
    ['passed', 'not-run', 'unclear'],
  ] as const)('base %s, head %s is %s', (b, h, v) => expect(testVerdict(b, h)).toBe(v));
});

describe('compare', () => {
  it('is proven when one test fails before and passes after', () => {
    const out = compare({
      base: run(1, tc('pkg.T.a', 'failed'), tc('pkg.T.b', 'passed')),
      head: run(0, tc('pkg.T.a', 'passed'), tc('pkg.T.b', 'passed')),
    });
    expect(out.verdict).toBe('proven');
    expect(out.tests[0]!.verdict).toBe('proven');
    expect(out.tests[0]!.display).toBe('T.a');
  });
  it('counts a test that did not build on base as failing there', () => {
    const out = compare({ base: run(1), head: run(0, tc('pkg.T.a', 'passed')) });
    expect(out.verdict).toBe('proven');
    expect(out.tests[0]!.base).toBe('build-failed');
  });
  it('is weak when everything passes on both', () => {
    expect(compare({ base: run(0, tc('pkg.T.a', 'passed')), head: run(0, tc('pkg.T.a', 'passed')) }).verdict).toBe('weak');
  });
  it('is broken when any test fails on head, even next to a proven one', () => {
    const out = compare({
      base: run(1, tc('pkg.T.a', 'failed'), tc('pkg.T.b', 'failed')),
      head: run(1, tc('pkg.T.a', 'passed'), tc('pkg.T.b', 'failed')),
    });
    expect(out.verdict).toBe('broken');
    expect(out.tests[0]!.verdict).toBe('broken');
  });
  it('is an error when head wrote no results', () => {
    const out = compare({ base: run(0), head: run(2) });
    expect(out.verdict).toBe('error');
    expect(out.message).toMatch(/exit code 2/);
  });
  it('lists new tests before existing ones', () => {
    const out = compare({
      base: run(1, tc('pkg.T.old', 'passed'), tc('pkg.T.new', 'failed')),
      head: run(0, tc('pkg.T.old', 'passed'), tc('pkg.T.new', 'passed')),
      existedBefore: (r) => r.name === 'old',
    });
    expect(out.tests.map((t) => [t.display, t.existedBefore])).toEqual([
      ['T.new', false],
      ['T.old', true],
    ]);
  });
});

describe('displayName', () => {
  it('uses the file name when the class name is a path', async () => {
    const { displayName } = await import('../src/verdict.js');
    expect(displayName({ id: 'x', name: 'cart > totals', classname: 'test/cart.test.ts', outcome: 'passed' })).toBe('cart.test.ts › cart > totals');
    expect(displayName({ id: 'x', name: 'test_a', classname: 'tests.test_price', outcome: 'passed' })).toBe('test_price.test_a');
  });
});
