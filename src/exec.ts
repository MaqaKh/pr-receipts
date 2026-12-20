import { spawn } from 'node:child_process';

export interface ExecResult {
  exitCode: number;
  output: string;
  durationMs: number;
}

export interface ExecOptions {
  cwd: string;
  timeoutMs?: number;
  /** Called with each chunk of output, for live logs. */
  onOutput?: (chunk: string) => void;
}

const MAX_KEEP = 200_000;

/** Runs a shell command and collects its output. Never throws on a non-zero exit. */
export function runShell(command: string, opts: ExecOptions): Promise<ExecResult> {
  const started = Date.now();
  return new Promise((resolve) => {
    const child = spawn('bash', ['-c', command], { cwd: opts.cwd, env: process.env });
    let output = '';
    const keep = (buf: Buffer) => {
      const s = buf.toString('utf8');
      opts.onOutput?.(s);
      output += s;
      if (output.length > MAX_KEEP) output = output.slice(-MAX_KEEP);
    };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    let timedOut = false;
    const timer = opts.timeoutMs
      ? setTimeout(() => {
          timedOut = true;
          child.kill('SIGKILL');
        }, opts.timeoutMs)
      : undefined;
    child.on('error', (err) => {
      if (timer) clearTimeout(timer);
      resolve({ exitCode: 127, output: output + String(err), durationMs: Date.now() - started });
    });
    child.on('close', (code) => {
      if (timer) clearTimeout(timer);
      if (timedOut) output += `\n[receipts] command timed out after ${opts.timeoutMs} ms`;
      resolve({ exitCode: timedOut ? 124 : (code ?? 1), output, durationMs: Date.now() - started });
    });
  });
}

/** Runs a command with arguments (no shell) and throws on failure. */
export function runChecked(cmd: string, args: string[], cwd: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, env: process.env });
    let out = '';
    let err = '';
    child.stdout.on('data', (b: Buffer) => (out += b.toString('utf8')));
    child.stderr.on('data', (b: Buffer) => (err += b.toString('utf8')));
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve(out);
      else reject(new Error(`${cmd} ${args.join(' ')} failed (exit ${code}): ${err.trim() || out.trim()}`));
    });
  });
}

export function tail(text: string, lines = 40): string {
  const all = text.trimEnd().split('\n');
  return all.slice(-lines).join('\n');
}
