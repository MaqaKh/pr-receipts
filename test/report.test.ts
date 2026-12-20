import { describe, expect, it } from 'vitest';
import { MARKER, renderReceipt } from '../src/report.js';
import type { ReceiptsResult } from '../src/types.js';

const ctx = { baseRef: 'main', mode: 'advisory' as const, preset: 'maven', version: 'v0.1.0' };
const side = (sha: string) => ({ sha, exitCode: 0, testCount: 1, durationMs: 10, outputTail: 'log' });

describe('renderReceipt', () => {
  it('renders a proven receipt with a table and both commits', () => {
    const r: ReceiptsResult = {
      verdict: 'proven',
      testFiles: ['src/test/java/RefundServiceTest.java'],
      runnableFiles: ['src/test/java/RefundServiceTest.java'],
      base: side('aaaaaaa111'),
      head: side('bbbbbbb222'),
      tests: [
        { id: 'x.T.a', display: 'T.a', base: 'failed', head: 'passed', verdict: 'proven', existedBefore: false },
        { id: 'x.T.b', display: 'T.b', base: 'passed', head: 'passed', verdict: 'weak', existedBefore: true },
      ],
    };
    const md = renderReceipt(r, ctx);
    expect(md.startsWith(MARKER)).toBe(true);
    expect(md).toContain('Receipt: Proven');
    expect(md).toContain('| `T.a` | fails | passes | **Proven** |');
    expect(md).toContain('1 existing test in the changed files passes on both sides and is not listed.');
    expect(md).not.toContain('`T.b`');
    expect(md).toContain('base aaaaaaa');
    expect(md).toContain('head bbbbbbb');
  });
  it('renders no-test with its message', () => {
    const md = renderReceipt({ verdict: 'no-test', tests: [], testFiles: [], runnableFiles: [], message: 'No tests here.' }, ctx);
    expect(md).toContain('Receipt: No test');
    expect(md).toContain('No tests here.');
  });
  it('shows the output tail when the tests could not run', () => {
    const md = renderReceipt(
      { verdict: 'error', tests: [], testFiles: ['t.py'], runnableFiles: ['t.py'], head: { ...side('c'), outputTail: 'ModuleNotFoundError' }, message: 'failed' },
      ctx,
    );
    expect(md).toContain('ModuleNotFoundError');
  });
});
