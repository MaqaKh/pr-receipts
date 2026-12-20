import { describe, expect, it } from 'vitest';
import { planRun, shellQuote } from '../src/presets.js';

const base = { workDir: '/nonexistent', reportFile: '/tmp/r.xml' };

describe('planRun', () => {
  it('maven runs only the changed test classes', () => {
    const p = planRun({
      ...base,
      preset: 'maven',
      testFiles: ['src/test/java/com/x/RefundServiceTest.java', 'src/test/resources/order.json', 'src/test/java/com/x/CartTest.java'],
    });
    expect(p.command).toContain('-Dtest=RefundServiceTest,CartTest');
    expect(p.command.startsWith('mvn ')).toBe(true);
    expect(p.runnable).toHaveLength(2);
    expect(p.reportGlobs).toContain('**/target/surefire-reports/TEST-*.xml');
  });
  it('gradle passes one --tests filter per class', () => {
    const p = planRun({ ...base, preset: 'gradle', testFiles: ['src/test/kotlin/CartTest.kt', 'src/test/java/PayTest.java'] });
    expect(p.command).toBe('gradle test --continue --tests CartTest --tests PayTest');
  });
  it('pytest runs test modules and writes the report to {report}', () => {
    const p = planRun({ ...base, preset: 'pytest', testFiles: ['tests/test_price.py', 'tests/conftest.py', 'tests/helpers.py'] });
    expect(p.command).toBe('python -m pytest -p no:cacheprovider -q tests/test_price.py --junitxml=/tmp/r.xml');
    expect(p.runnable).toEqual(['tests/test_price.py']);
  });
  it('custom fills {tests} with quoted paths', () => {
    const p = planRun({ ...base, preset: 'custom', testFiles: ['spec/a b.js'], testCommand: 'npx jest {tests} --ci' });
    expect(p.command).toBe("npx jest 'spec/a b.js' --ci");
  });
  it('custom needs a command', () => {
    expect(() => planRun({ ...base, preset: 'custom', testFiles: ['x'] })).toThrow(/test-command/);
  });
  it('a test-command overrides a preset but keeps its report globs', () => {
    const p = planRun({ ...base, preset: 'maven', testFiles: ['FooTest.java'], testCommand: 'mvn -pl core -Dtest={tests} test' });
    expect(p.command).toBe('mvn -pl core -Dtest=FooTest test');
    expect(p.reportGlobs[0]).toContain('surefire');
  });
});

describe('shellQuote', () => {
  it('leaves safe words alone and quotes the rest', () => {
    expect(shellQuote('tests/test_a.py')).toBe('tests/test_a.py');
    expect(shellQuote("it's $HOME")).toBe(`'it'\\''s $HOME'`);
  });
});
