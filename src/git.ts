import { runChecked } from './exec.js';
import type { ChangedFile, FileStatus } from './types.js';

const STATUS: Record<string, FileStatus> = { A: 'added', M: 'modified', D: 'removed', R: 'renamed', C: 'copied', T: 'changed' };

/** Thin wrapper around the git CLI for one repository. */
export class Git {
  constructor(private readonly root: string) {}

  run(...args: string[]): Promise<string> {
    return runChecked('git', args, this.root);
  }

  async hasCommit(sha: string): Promise<boolean> {
    try {
      await this.run('cat-file', '-e', `${sha}^{commit}`);
      return true;
    } catch {
      return false;
    }
  }

  /** Makes sure a commit is present locally, fetching it from origin if the checkout was shallow. */
  async ensureCommit(sha: string): Promise<void> {
    if (await this.hasCommit(sha)) return;
    await this.run('fetch', '--no-tags', '--depth=1', 'origin', sha);
    if (!(await this.hasCommit(sha))) throw new Error(`commit ${sha} is not available, even after fetching it`);
  }

  async head(): Promise<string> {
    return (await this.run('rev-parse', 'HEAD')).trim();
  }

  async checkout(sha: string): Promise<void> {
    await this.run('checkout', '--force', '--quiet', '--detach', sha);
  }

  /** Copies files from another commit into the working tree. */
  async restoreFiles(fromSha: string, paths: string[]): Promise<void> {
    // Chunk to stay under argument length limits.
    for (let i = 0; i < paths.length; i += 100) {
      await this.run('checkout', fromSha, '--', ...paths.slice(i, i + 100));
    }
  }

  /** File contents at a commit, or undefined when the file doesn't exist there. */
  async show(sha: string, path: string): Promise<string | undefined> {
    try {
      return await this.run('show', `${sha}:${path}`);
    } catch {
      return undefined;
    }
  }

  async isDirty(): Promise<boolean> {
    return (await this.run('status', '--porcelain', '--untracked-files=no')).trim().length > 0;
  }

  async repoRoot(): Promise<string> {
    return (await this.run('rev-parse', '--show-toplevel')).trim();
  }

  /** Files changed between the merge base of base and head, and head (what a PR shows). */
  async diffFiles(base: string, head: string): Promise<ChangedFile[]> {
    const out = await this.run('diff', '--name-status', '-M', '-z', `${base}...${head}`);
    const parts = out.split('\0').filter((p) => p.length > 0);
    const files: ChangedFile[] = [];
    for (let i = 0; i < parts.length; ) {
      const code = parts[i++]!;
      const status = STATUS[code[0]!] ?? 'modified';
      if (status === 'renamed' || status === 'copied') {
        const previousPath = parts[i++]!;
        files.push({ path: parts[i++]!, status, previousPath });
      } else {
        files.push({ path: parts[i++]!, status });
      }
    }
    return files;
  }
}
