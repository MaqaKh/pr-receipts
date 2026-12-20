// Runs the bundled Action (dist/index.js) against a fake GitHub API and a temporary repo.
// Checks that the bundle loads, posts one sticky comment, sets outputs and honours required mode.
// Usage: npm run build && node scripts/smoke-action.mjs
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const env = { ...process.env, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com' };
const dir = mkdtempSync(join(tmpdir(), 'receipts-smoke-'));
const git = (...a) => execFileSync('git', a, { cwd: dir, env, encoding: 'utf8' }).trim();
const write = (files) => {
  for (const [p, c] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, p)), { recursive: true });
    writeFileSync(join(dir, p), c);
  }
};

// A tiny runner: each test file exports test* functions; writes JUnit XML to the first argument.
const RUNNER = `import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const [report, ...files] = process.argv.slice(2);
let xml = '', bad = false;
for (const f of files) {
  let m; try { m = await import(resolve(f)); } catch { bad = true; continue; }
  for (const [n, fn] of Object.entries(m)) {
    if (!n.startsWith('test')) continue;
    let fail = ''; try { await fn(); } catch (e) { fail = '<failure message="x"/>'; bad = true; }
    xml += '<testcase classname="' + f.replace(/[./]/g, '_') + '" file="' + f + '" name="' + n + '">' + fail + '</testcase>';
  }
}
if (xml) writeFileSync(report, '<testsuite>' + xml + '</testsuite>');
process.exit(bad ? 1 : 0);
`;
const eq = "function eq(a, b) { if (a !== b) throw new Error('no'); }\n";
git('init', '-q', '-b', 'main');
write({
  'runner.mjs': RUNNER,
  'src/price.mjs': 'export const discount = (p, pct) => p - (p * pct) / 100;\n',
  'tests/price.test.mjs': `import { discount } from '../src/price.mjs';\n${eq}export function testHalf() { eq(discount(100, 50), 50); }\n`,
});
git('add', '-A');
git('commit', '-q', '-m', 'init');
const base = git('rev-parse', 'HEAD');
git('checkout', '-q', '-b', 'pr');
write({
  'src/price.mjs': 'export const discount = (p, pct) => Math.max(0, p - (p * pct) / 100);\n',
  'tests/price.test.mjs': `import { discount } from '../src/price.mjs';\n${eq}export function testHalf() { eq(discount(100, 50), 50); }\nexport function testNeverNegative() { eq(discount(100, 150), 0); }\n`,
});
git('add', '-A');
git('commit', '-q', '-m', 'fix');
const proven = git('rev-parse', 'HEAD');
git('checkout', '-q', '-b', 'weak', 'main');
write({
  'src/price.mjs': 'export const discount = (p, pct) => Math.max(0, p - (p * pct) / 100);\n',
  'tests/price.test.mjs': `import { discount } from '../src/price.mjs';\n${eq}export function testHalf() { eq(discount(100, 50), 50); }\nexport function testTen() { eq(discount(100, 10), 90); }\n`,
});
git('add', '-A');
git('commit', '-q', '-m', 'fix');
const weak = git('rev-parse', 'HEAD');
git('checkout', '-q', 'main');

const files = [
  { filename: 'src/price.mjs', status: 'modified' },
  { filename: 'tests/price.test.mjs', status: 'modified' },
];
const comments = [];
const server = createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    res.setHeader('content-type', 'application/json');
    if (req.method === 'GET' && req.url.startsWith('/repos/o/r/pulls/7/files')) return res.end(JSON.stringify(files));
    if (req.method === 'GET' && req.url.startsWith('/repos/o/r/issues/7/comments')) return res.end(JSON.stringify(comments));
    if (req.method === 'POST' && req.url === '/repos/o/r/issues/7/comments') {
      const c = { id: comments.length + 1, body: JSON.parse(body).body };
      comments.push(c);
      res.statusCode = 201;
      return res.end(JSON.stringify(c));
    }
    if (req.method === 'PATCH' && req.url.startsWith('/repos/o/r/issues/comments/')) {
      const id = Number(req.url.split('/').pop());
      const c = comments.find((x) => x.id === id);
      c.body = JSON.parse(body).body;
      return res.end(JSON.stringify(c));
    }
    res.statusCode = 404;
    res.end('{}');
  });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const api = `http://127.0.0.1:${server.address().port}`;

async function runAction(headSha, mode) {
  const tmp = mkdtempSync(join(tmpdir(), 'receipts-runner-'));
  const event = { pull_request: { number: 7, title: 'Fix negative discount', body: '', labels: [], base: { sha: base, ref: 'main' }, head: { sha: headSha } } };
  writeFileSync(join(tmp, 'event.json'), JSON.stringify(event));
  writeFileSync(join(tmp, 'out'), '');
  writeFileSync(join(tmp, 'summary'), '');
  const actionEnv = {
    ...process.env,
    GITHUB_EVENT_NAME: 'pull_request',
    GITHUB_EVENT_PATH: join(tmp, 'event.json'),
    GITHUB_REPOSITORY: 'o/r',
    GITHUB_API_URL: api,
    GITHUB_WORKSPACE: dir,
    GITHUB_OUTPUT: join(tmp, 'out'),
    GITHUB_STEP_SUMMARY: join(tmp, 'summary'),
    RUNNER_TEMP: tmp,
    'INPUT_PRESET': 'custom',
    'INPUT_TEST-COMMAND': 'node runner.mjs {report} {tests}',
    'INPUT_MODE': mode,
    'INPUT_LABEL': 'fix',
    'INPUT_MATCH-TEXT': 'true',
    'INPUT_COMMENT': 'true',
    'INPUT_GITHUB-TOKEN': 'fake-token',
    'INPUT_TIMEOUT-MINUTES': '2',
  };
  // Run in the background so the fake API in this process can answer.
  const { spawn } = await import('node:child_process');
  const child = spawn(process.execPath, [join(root, 'dist/index.js')], { cwd: dir, env: actionEnv });
  let log = '';
  child.stdout.on('data', (b) => (log += b));
  child.stderr.on('data', (b) => (log += b));
  const code = await new Promise((r) => child.on('close', r));
  const outputs = readFileSync(join(tmp, 'out'), 'utf8');
  rmSync(tmp, { recursive: true, force: true });
  return { code, log, outputs };
}

let failed = false;
const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) failed = true;
};

const a = await runAction(proven, 'required');
check(a.code === 0, 'proven PR passes in required mode');
check(/verdict<<[^\n]*\nproven\n/.test(a.outputs), 'verdict output is proven');
check(comments.length === 1 && comments[0].body.includes('Receipt: Proven'), 'posted one Proven comment');

const b = await runAction(weak, 'required');
check(b.code === 1, 'weak PR fails in required mode');
check(comments.length === 1 && comments[0].body.includes('Receipt: Weak'), 'updated the same comment to Weak');

const c = await runAction(weak, 'advisory');
check(c.code === 0, 'weak PR passes in advisory mode');

if (failed) console.log(a.log, b.log);
server.close();
rmSync(dir, { recursive: true, force: true });
process.exit(failed ? 1 : 0);
