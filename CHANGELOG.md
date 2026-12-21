# Changelog

## Unreleased

- Parametrized tests get one row per test function instead of one row per case, with counts when the cases differ (for example `2 fail, 1 pass`). Broken cases are still listed by name under their test. Handles pytest (`test_x[param]`), JUnit 4 (`test[0]`) and JUnit 5 on Maven or Gradle (`add(int, int)[1]`, `[1] 2, 3`). The `*-count` outputs still count cases.

## v0.1.0

First release. Receipts makes a "fixed it" pull request prove itself: the new or changed tests have to fail on the base branch and pass on the PR.

- Runs only the PR's new or changed test files, once on the merge base and once on the PR head, and compares each test from the JUnit XML reports.
- Verdicts: **Proven** (fails before, passes after), **Weak** (passes on both), **Broken** (fails on the PR), **No test** (a fix PR with no test changes).
- Presets for Maven, Gradle and pytest, plus a custom command for anything that writes JUnit XML (Vitest, Jest and more).
- One sticky PR comment that updates on each push, a job summary, and outputs `verdict`, `proven-count`, `weak-count`, `broken-count`.
- `mode: advisory` (default) reports only; `mode: required` fails the check unless the receipt is Proven.
- Picks up fix PRs by label (`fix` by default) or by "fix", "fixes" or "fixed" in the title or description.
- Local CLI (`dist/cli.js`) to check a branch before you open the PR.
