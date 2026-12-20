import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const GIT_ENV = {
  ...process.env,
  GIT_AUTHOR_NAME: 'Test',
  GIT_AUTHOR_EMAIL: 'test@example.com',
  GIT_COMMITTER_NAME: 'Test',
  GIT_COMMITTER_EMAIL: 'test@example.com',
};

/** A throwaway git repository for end-to-end tests. */
export class TempRepo {
  readonly dir: string;

  constructor(prefix = 'receipts-e2e-') {
    this.dir = mkdtempSync(join(tmpdir(), prefix));
    this.git('init', '-q', '-b', 'main');
  }

  git(...args: string[]): string {
    return execFileSync('git', args, { cwd: this.dir, env: GIT_ENV, encoding: 'utf8' }).trim();
  }

  write(files: Record<string, string>): this {
    for (const [p, content] of Object.entries(files)) {
      const abs = join(this.dir, p);
      mkdirSync(dirname(abs), { recursive: true });
      writeFileSync(abs, content);
    }
    return this;
  }

  remove(...paths: string[]): this {
    for (const p of paths) rmSync(join(this.dir, p));
    return this;
  }

  commit(message: string): string {
    this.git('add', '-A');
    this.git('commit', '-q', '-m', message);
    return this.git('rev-parse', 'HEAD');
  }

  branch(name: string, from = 'main'): this {
    this.git('checkout', '-q', '-b', name, from);
    return this;
  }

  cleanup(): void {
    rmSync(this.dir, { recursive: true, force: true });
  }
}

/** A tiny test runner: imports each test module, runs its exported test* functions, writes JUnit XML. */
export const MINI_RUNNER = `import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [report, ...files] = process.argv.slice(2);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const cases = [];
let loadFailed = false;
for (const f of files) {
  let mod;
  try {
    mod = await import(pathToFileURL(resolve(f)).href);
  } catch (e) {
    loadFailed = true;
    console.error('could not load ' + f + ': ' + e.message);
    continue;
  }
  const cls = f.replace(/\\.m?js$/, '').replace(/\\./g, '_').replaceAll('/', '.');
  for (const [name, fn] of Object.entries(mod)) {
    if (!name.startsWith('test')) continue;
    try {
      await fn();
      cases.push({ cls, file: f, name, ok: true });
    } catch (e) {
      cases.push({ cls, file: f, name, ok: false, msg: e.message });
    }
  }
}
if (cases.length > 0) {
  const body = cases
    .map((c) => '<testcase classname="' + esc(c.cls) + '" file="' + esc(c.file) + '" name="' + esc(c.name) + '">' + (c.ok ? '' : '<failure message="' + esc(c.msg) + '"/>') + '</testcase>')
    .join('');
  writeFileSync(report, '<testsuite name="mini">' + body + '</testsuite>');
}
for (const c of cases) console.log((c.ok ? 'PASS ' : 'FAIL ') + c.cls + '.' + c.name);
process.exit(loadFailed || cases.some((c) => !c.ok) ? 1 : 0);
`;
