import { describe, expect, it } from 'vitest';
import { existedBefore } from '../src/receipts.js';

const texts = new Map([
  ['src/test/java/com/x/RefundServiceTest.java', 'class RefundServiceTest { @Test void refundsPaidAmountMinusFee() {} }'],
  ['tests/test_price.py', 'def test_half_off():\n    pass\n'],
  ['test/cart.test.ts', "describe('cart', () => { it('totals', () => {}); it('ignores \"fix\"', () => {}) })"],
]);
const files = [...texts.keys(), 'tests/test_new.py'];

describe('existedBefore', () => {
  it('finds a Java test method in the base file', () => {
    expect(existedBefore({ id: '', name: 'refundsPaidAmountMinusFee()', classname: 'com.x.RefundServiceTest', outcome: 'passed' }, files, texts)).toBe(true);
    expect(existedBefore({ id: '', name: 'rejectsNull', classname: 'com.x.RefundServiceTest', outcome: 'passed' }, files, texts)).toBe(false);
  });
  it('handles pytest parameters and nested classes', () => {
    expect(existedBefore({ id: '', name: 'test_half_off[2]', classname: 'tests.test_price', outcome: 'passed' }, files, texts)).toBe(true);
    expect(existedBefore({ id: '', name: 'test_x', classname: 'tests.test_new', outcome: 'passed' }, files, texts)).toBe(false);
  });
  it('handles file-path class names from Vitest and Jest', () => {
    expect(existedBefore({ id: '', name: 'cart > totals', classname: 'test/cart.test.ts', outcome: 'passed' }, files, texts)).toBe(true);
    expect(existedBefore({ id: '', name: 'cart > ignores "fix"', classname: 'test/cart.test.ts', outcome: 'passed' }, files, texts)).toBe(true);
  });
});
