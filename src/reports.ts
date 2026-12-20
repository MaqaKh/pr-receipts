import { readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { minimatch } from 'minimatch';
import { parseJUnit } from './junit.js';
import type { TestCaseResult } from './types.js';

const SKIP_DIRS = new Set(['.git', 'node_modules', '.venv', 'venv', '.gradle', '.idea']);

/** Finds files under root that match any of the globs. */
export function findReports(root: string, globs: string[]): string[] {
  if (globs.length === 0) return [];
  const found: string[] = [];
  const walk = (dir: string, depth: number) => {
    if (depth > 12) return;
    let entries: string[];
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const name of entries) {
      if (SKIP_DIRS.has(name)) continue;
      const abs = join(dir, name);
      let st;
      try {
        st = statSync(abs);
      } catch {
        continue;
      }
      if (st.isDirectory()) walk(abs, depth + 1);
      else if (globs.some((g) => minimatch(relative(root, abs), g, { dot: true }))) found.push(abs);
    }
  };
  walk(root, 0);
  return found;
}

/** Deletes old reports so one run never reads the other run's results. */
export function clearReports(paths: string[]): void {
  for (const p of paths) rmSync(p, { force: true });
}

export interface ReadResult {
  results: TestCaseResult[][];
  unreadable: string[];
}

export function readReports(paths: string[]): ReadResult {
  const results: TestCaseResult[][] = [];
  const unreadable: string[] = [];
  for (const p of paths) {
    let xml: string;
    try {
      xml = readFileSync(p, 'utf8');
    } catch {
      continue; // not written this run
    }
    try {
      results.push(parseJUnit(xml));
    } catch {
      unreadable.push(p);
    }
  }
  return { results, unreadable };
}
