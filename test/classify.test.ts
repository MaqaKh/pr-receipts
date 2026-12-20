import { describe, expect, it } from 'vitest';
import { DEFAULT_TEST_GLOBS, isTestFile, parseList, splitFiles } from '../src/classify.js';

describe('isTestFile with the default globs', () => {
  const yes = [
    'src/test/java/com/example/RefundServiceTest.java',
    'service/src/test/resources/orders.json',
    'tests/test_price.py',
    'shop/price_test.py',
    'conftest.py',
    'app/src/integrationTest/kotlin/CartIT.kt',
    'web/__tests__/cart.test.ts',
  ];
  const no = ['src/main/java/com/example/RefundService.java', 'shop/price.py', 'README.md', 'testing.md'];
  for (const p of yes) it(`treats ${p} as a test`, () => expect(isTestFile(p, DEFAULT_TEST_GLOBS)).toBe(true));
  for (const p of no) it(`treats ${p} as source`, () => expect(isTestFile(p, DEFAULT_TEST_GLOBS)).toBe(false));
});

describe('splitFiles', () => {
  it('counts removed test files as source, since they cannot run', () => {
    const r = splitFiles(
      [
        { path: 'tests/test_a.py', status: 'added' },
        { path: 'tests/test_old.py', status: 'removed' },
        { path: 'shop/a.py', status: 'modified' },
      ],
      DEFAULT_TEST_GLOBS,
    );
    expect(r.tests.map((f) => f.path)).toEqual(['tests/test_a.py']);
    expect(r.sources.map((f) => f.path)).toEqual(['tests/test_old.py', 'shop/a.py']);
  });
});

describe('parseList', () => {
  it('splits on newlines and commas and drops comments', () => {
    expect(parseList('a/**\n b/**, c\n# note\n')).toEqual(['a/**', 'b/**', 'c']);
    expect(parseList('')).toEqual([]);
  });
});
