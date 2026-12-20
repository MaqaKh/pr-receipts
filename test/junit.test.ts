import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { mergeResults, parseJUnit } from '../src/junit.js';

const fixture = (name: string) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

describe('parseJUnit', () => {
  it('reads a surefire report', () => {
    const r = parseJUnit(fixture('surefire.xml'));
    expect(r.map((t) => [t.name, t.outcome])).toEqual([
      ['refundsFullAmount', 'passed'],
      ['refundsNullOrderWithoutCrash', 'failed'],
      ['ignoredOne', 'skipped'],
    ]);
    expect(r[1]!.id).toBe('com.example.refund.RefundServiceTest.refundsNullOrderWithoutCrash');
    expect(r[1]!.message).toContain('NullPointerException');
  });
  it('reads a pytest report, including parametrized names', () => {
    const r = parseJUnit(fixture('pytest.xml'));
    expect(r.map((t) => t.id)).toEqual([
      'tests.test_price.test_discount_never_negative',
      'tests.test_price.test_rounding[0.005]',
    ]);
    expect(r[0]!.outcome).toBe('failed');
  });
  it('reads a pytest collection error as a failed entry', () => {
    const r = parseJUnit(fixture('pytest-collection-error.xml'));
    expect(r).toHaveLength(1);
    expect(r[0]!.outcome).toBe('failed');
  });
  it('reads errors inside <testsuites>', () => {
    const r = parseJUnit(fixture('gradle-nested.xml'));
    expect(r.map((t) => t.outcome)).toEqual(['passed', 'failed']);
  });
});

describe('mergeResults', () => {
  it('keeps the worst outcome for duplicate ids', () => {
    const m = mergeResults([
      [{ id: 'a', name: 'a', outcome: 'passed' }],
      [{ id: 'a', name: 'a', outcome: 'failed' }],
      [{ id: 'b', name: 'b', outcome: 'skipped' }],
    ]);
    expect(m.get('a')!.outcome).toBe('failed');
    expect(m.get('b')!.outcome).toBe('skipped');
  });
});
