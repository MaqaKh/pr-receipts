import { describe, expect, it } from 'vitest';
import { decideTrigger } from '../src/trigger.js';

const opts = { label: 'fix', matchText: true };

describe('decideTrigger', () => {
  it('triggers on the fix label, case-insensitive', () => {
    expect(decideTrigger({ title: 'Refund change', body: '', labels: ['Fix'] }, opts).isFix).toBe(true);
  });
  it('triggers on fix words in the title or body', () => {
    expect(decideTrigger({ title: 'Fix NPE in RefundService', body: null, labels: [] }, opts).isFix).toBe(true);
    expect(decideTrigger({ title: 'fix(cart): totals', body: null, labels: [] }, opts).isFix).toBe(true);
    expect(decideTrigger({ title: 'Refunds', body: 'This fixes #12', labels: [] }, opts).isFix).toBe(true);
    expect(decideTrigger({ title: 'Refunds', body: 'Fixed the rounding', labels: [] }, opts).isFix).toBe(true);
  });
  it('ignores words that only contain "fix"', () => {
    expect(decideTrigger({ title: 'Add prefix to ids', body: 'hotfix branch cleanup', labels: [] }, opts).isFix).toBe(false);
  });
  it('can rely on the label only', () => {
    const d = decideTrigger({ title: 'Fix things', body: '', labels: [] }, { label: 'fix', matchText: false });
    expect(d.isFix).toBe(false);
  });
  it('can turn the label off', () => {
    const d = decideTrigger({ title: 'Docs', body: '', labels: ['fix'] }, { label: '', matchText: true });
    expect(d.isFix).toBe(false);
  });
});

describe('e2e weak check', () => {
  it('matches a label with spaces around it', () => {
    const d = decideTrigger({ title: 'Tidy', body: '', labels: ['  Fix '] }, { label: 'fix', matchText: false });
    expect(d.isFix).toBe(true);
  });
});
