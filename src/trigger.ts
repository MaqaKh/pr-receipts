export interface PullRequestInfo {
  title: string;
  body: string | null | undefined;
  labels: string[];
}

export interface TriggerOptions {
  /** Label that marks a fix PR. Empty string turns the label check off. */
  label: string;
  /** Also treat "fix", "fixes" or "fixed" in the title or body as a fix PR. */
  matchText: boolean;
}

export interface TriggerDecision {
  isFix: boolean;
  reason: string;
}

const FIX_WORDS = /\b(fix|fixes|fixed|fixing)\b/i;

/** Decides whether Receipts should check this pull request. */
export function decideTrigger(pr: PullRequestInfo, opts: TriggerOptions): TriggerDecision {
  const label = opts.label.trim().toLowerCase();
  if (label && pr.labels.some((l) => l.trim().toLowerCase() === label)) {
    return { isFix: true, reason: `label "${opts.label.trim()}"` };
  }
  if (opts.matchText) {
    if (FIX_WORDS.test(pr.title)) return { isFix: true, reason: 'the title mentions a fix' };
    if (pr.body && FIX_WORDS.test(pr.body)) return { isFix: true, reason: 'the description mentions a fix' };
  }
  return { isFix: false, reason: 'no fix label and no "fix" in the title or description' };
}
