import { XMLParser } from 'fast-xml-parser';
import type { Outcome, TestCaseResult } from './types.js';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  allowBooleanAttributes: true,
  isArray: (name) => name === 'testsuite' || name === 'testcase',
  // Decode only the standard XML entities, never HTML ones.
  processEntities: true,
  htmlEntities: false,
});

type Node = Record<string, unknown>;

function asArray(v: unknown): Node[] {
  if (v === undefined || v === null) return [];
  return (Array.isArray(v) ? v : [v]) as Node[];
}

function firstMessage(v: unknown): string | undefined {
  const n = asArray(v)[0];
  if (!n) return undefined;
  if (typeof n === 'string') return n;
  const msg = (n as Node).message ?? (n as Node)['#text'];
  return typeof msg === 'string' ? msg : undefined;
}

function collectSuites(node: Node, out: Node[]): void {
  for (const suite of asArray(node.testsuite)) {
    out.push(suite);
    collectSuites(suite, out);
  }
}

/** Parses one JUnit XML document (surefire, Gradle, pytest and most other tools). */
export function parseJUnit(xml: string): TestCaseResult[] {
  const doc = parser.parse(xml) as Node;
  const suites: Node[] = [];
  if (doc.testsuites) collectSuites(doc.testsuites as Node, suites);
  collectSuites(doc, suites);

  const results: TestCaseResult[] = [];
  for (const suite of suites) {
    for (const tc of asArray(suite.testcase)) {
      const name = String(tc.name ?? '').trim();
      if (!name) continue;
      const classname = tc.classname ? String(tc.classname).trim() : undefined;
      let outcome: Outcome = 'passed';
      let message: string | undefined;
      if ('failure' in tc || 'error' in tc) {
        outcome = 'failed';
        message = firstMessage(tc.failure) ?? firstMessage(tc.error);
      } else if ('skipped' in tc) {
        outcome = 'skipped';
      }
      results.push({
        id: classname ? `${classname}.${name}` : name,
        name,
        classname,
        file: tc.file ? String(tc.file) : undefined,
        outcome,
        message,
      });
    }
  }
  return results;
}

/** Merges results from several reports. A test that failed anywhere counts as failed. */
export function mergeResults(lists: TestCaseResult[][]): Map<string, TestCaseResult> {
  const rank: Record<Outcome, number> = { skipped: 0, passed: 1, failed: 2 };
  const merged = new Map<string, TestCaseResult>();
  for (const list of lists) {
    for (const r of list) {
      const prev = merged.get(r.id);
      if (!prev || rank[r.outcome] > rank[prev.outcome]) merged.set(r.id, r);
    }
  }
  return merged;
}
