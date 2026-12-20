import { execFileSync } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { DEFAULT_TEST_GLOBS } from '../src/classify.js';
import { Git } from '../src/git.js';
import { runReceipts } from '../src/receipts.js';
import { MINI_RUNNER, TempRepo } from './helpers/repo.js';

const BUGGY = `export function discount(price, pct) {\n  return price - (price * pct) / 100;\n}\n`;
const FIXED = `export function discount(price, pct) {\n  return Math.max(0, price - (price * pct) / 100);\n}\n`;
const assertEq = `function eq(a, b) { if (a !== b) throw new Error('expected ' + b + ', got ' + a); }\n`;
const BASE_TEST = `import { discount } from '../src/price.mjs';\n${assertEq}export function testHalfOff() { eq(discount(100, 50), 50); }\n`;

let repo: TempRepo;
const sha: Record<string, string> = {};

beforeAll(() => {
  repo = new TempRepo();
  repo.write({ 'runner.mjs': MINI_RUNNER, 'src/price.mjs': BUGGY, 'tests/price.test.mjs': BASE_TEST });
  sha.main = repo.commit('initial');

  repo.branch('proven').write({
    'src/price.mjs': FIXED,
    'tests/price.test.mjs': BASE_TEST + `export function testNeverNegative() { eq(discount(100, 150), 0); }\n`,
  });
  sha.proven = repo.commit('Fix negative discount');

  repo.branch('weak').write({
    'src/price.mjs': FIXED,
    'tests/price.test.mjs': BASE_TEST + `export function testTenPercent() { eq(discount(100, 10), 90); }\n`,
  });
  sha.weak = repo.commit('Fix negative discount, added test');

  repo.branch('broken').write({
    'src/price.mjs': `export function discount(price, pct) {\n  return Math.max(1, price - (price * pct) / 100);\n}\n`,
    'tests/price.test.mjs': BASE_TEST + `export function testNeverNegative() { eq(discount(100, 150), 0); }\n`,
  });
  sha.broken = repo.commit('Fix negative discount');

  repo.branch('newapi').write({
    'src/price.mjs': BUGGY + `export function safeDiscount(price, pct) {\n  return Math.max(0, discount(price, pct));\n}\n`,
    'tests/safe.test.mjs': `import { safeDiscount } from '../src/price.mjs';\n${assertEq}export function testSafeNeverNegative() { eq(safeDiscount(100, 150), 0); }\n`,
  });
  sha.newapi = repo.commit('Fix: add safeDiscount');

  repo.branch('notest').write({ 'src/price.mjs': FIXED });
  sha.notest = repo.commit('Fix negative discount');

  repo.git('checkout', '-q', 'main');
});

afterAll(() => repo?.cleanup());

async function check(branch: string) {
  const git = new Git(repo.dir);
  return runReceipts({
    repoRoot: repo.dir,
    baseSha: sha.main!,
    headSha: sha[branch]!,
    changedFiles: await git.diffFiles(sha.main!, sha[branch]!),
    testGlobs: DEFAULT_TEST_GLOBS,
    preset: 'custom',
    testCommand: 'node runner.mjs {report} {tests}',
    timeoutMs: 30_000,
  });
}

describe('Receipts end to end (custom preset, temporary git repo)', () => {
  it('Proven: the new test fails on main and passes on the PR', async () => {
    const r = await check('proven');
    expect(r.verdict).toBe('proven');
    const byName = Object.fromEntries(r.tests.map((t) => [t.display, t]));
    expect(byName['price_test.testNeverNegative']).toMatchObject({ base: 'failed', head: 'passed', verdict: 'proven', existedBefore: false });
    expect(byName['price_test.testHalfOff']).toMatchObject({ verdict: 'weak', existedBefore: true });
  });

  it('Weak: the new test passes on main too', async () => {
    const r = await check('weak');
    expect(r.verdict).toBe('weak');
    expect(r.tests.find((t) => t.display.endsWith('testTenPercent'))).toMatchObject({ base: 'passed', head: 'passed', existedBefore: false });
  });

  it('Broken: the new test fails on the PR', async () => {
    const r = await check('broken');
    expect(r.verdict).toBe('broken');
  });

  it('Proven when the test cannot even load on main (calls new code)', async () => {
    const r = await check('newapi');
    expect(r.verdict).toBe('proven');
    expect(r.tests[0]).toMatchObject({ base: 'build-failed', head: 'passed' });
  });

  it('No test: a fix with no test change', async () => {
    const r = await check('notest');
    expect(r.verdict).toBe('no-test');
    expect(r.base).toBeUndefined();
  });

  it('leaves the repository where it found it', async () => {
    await check('proven');
    expect(repo.git('rev-parse', 'HEAD')).toBe(sha.main);
    expect(repo.git('status', '--porcelain', '--untracked-files=no')).toBe('');
  });

  it('refuses to run on a dirty working tree', async () => {
    repo.write({ 'src/price.mjs': FIXED });
    await expect(check('proven')).rejects.toThrow(/uncommitted changes/);
    repo.git('checkout', '--', 'src/price.mjs');
  });
});

const hasPytest = (() => {
  try {
    execFileSync('python3', ['-m', 'pytest', '--version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
})();

describe.skipIf(!hasPytest)('Receipts end to end (pytest preset)', () => {
  let py: TempRepo;
  const s: Record<string, string> = {};

  beforeAll(() => {
    py = new TempRepo('receipts-py-');
    py.write({
      'shop/__init__.py': '',
      'shop/price.py': 'def discount(price, pct):\n    return price - price * pct / 100\n',
      'tests/__init__.py': '',
      'tests/test_price.py': 'from shop.price import discount\n\ndef test_half_off():\n    assert discount(100, 50) == 50\n',
    });
    s.main = py.commit('initial');
    py.branch('fix').write({
      'shop/price.py': 'def discount(price, pct):\n    return max(0, price - price * pct / 100)\n',
      'tests/test_price.py':
        'from shop.price import discount\n\ndef test_half_off():\n    assert discount(100, 50) == 50\n\ndef test_never_negative():\n    assert discount(100, 150) == 0\n',
    });
    s.fix = py.commit('Fix negative discount');
    py.git('checkout', '-q', 'main');
  });

  afterAll(() => py?.cleanup());

  it('proves a real pytest fix', async () => {
    const git = new Git(py.dir);
    const r = await runReceipts({
      repoRoot: py.dir,
      baseSha: s.main!,
      headSha: s.fix!,
      changedFiles: await git.diffFiles(s.main!, s.fix!),
      testGlobs: DEFAULT_TEST_GLOBS,
      preset: 'pytest',
      testCommand: 'python3 -m pytest -p no:cacheprovider -q {tests} --junitxml={report}',
      timeoutMs: 60_000,
    });
    expect(r.verdict).toBe('proven');
    expect(r.tests.find((t) => t.display === 'test_price.test_never_negative')).toMatchObject({ base: 'failed', head: 'passed' });
  });
});
