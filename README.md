# Receipts: no proof, no merge

**A GitHub Action that makes fix PRs show their test fails before and passes after.**

Your agent says it fixed the bug and added a test. Green CI only tells you the new code didn't break the old tests. It never tells you the new test would have caught the bug. Receipts checks exactly that: it runs the PR's changed tests on the base branch, where they must fail, and on the PR branch, where they must pass. Then it posts a receipt on the PR.

This is the fail-to-pass check that SWE-bench uses to grade bug fixes, made into one CI step for any repo.

## What you get

One sticky comment per PR, updated on every push. This is a real receipt from the demo in this repo (Maven, JUnit 5):

> ### ✅ Receipt: Proven
>
> A new test fails on `main` and passes on this branch, so the fix is backed by a test.
>
> | Test | On `main` (e0a5dbc) | On this PR (7fed47a) | Receipt |
> |---|---|---|---|
> | `RefundServiceTest.rejectsMissingOrderWithClearError` | fails | passes | **Proven** |
> | `RefundServiceTest.refundsZeroFeeOrdersInFull` | passes | passes | Weak |
>
> 1 existing test in the changed files passes on both sides and is not listed.

The four verdicts:

| Receipt | Meaning |
|---|---|
| **Proven** | At least one changed test fails on the base branch and passes on the PR. The fix is backed by a test. |
| **Weak** | The changed tests pass on the base branch too, so they would not have caught the bug. |
| **Broken** | A test fails on the PR branch. |
| **No test** | The PR says it fixes something but changes no test files. |

A test that won't even compile or load on the base branch (because it calls code the PR adds) counts as failing there, which is usually what you want.

## Quick start

```yaml
# .github/workflows/receipts.yml
name: Receipts

on:
  pull_request:
    types: [opened, synchronize, reopened, edited, labeled]

permissions:
  contents: read
  pull-requests: write

jobs:
  receipt:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
        with:
          fetch-depth: 0 # Receipts needs the base commit too
      - uses: actions/setup-java@v5
        with:
          distribution: temurin
          java-version: '21'
          cache: maven
      - uses: megadjou/pr-receipts@v0.1.0
        with:
          preset: maven
```

Ready-made workflows for Maven, Gradle, pytest and a custom runner are in [`examples/workflows`](examples/workflows).

## How it works

1. **Is it a fix PR?** Receipts runs when the PR has the `fix` label, or when its title or description says "fix", "fixes" or "fixed". Other PRs are skipped.
2. **Which files are tests?** The PR's changed files are split into tests and source with glob patterns (defaults cover `src/test/**`, `tests/**`, `test_*.py`, `*Test.java` and similar).
3. **Base run.** Receipts checks out the commit the PR branched from, copies in only the PR's test files, and runs just those tests.
4. **Head run.** It checks out the PR head and runs the same tests again.
5. **Receipt.** It reads the JUnit XML from both runs, compares each test, posts or updates one comment, writes the job summary, and sets outputs. In `required` mode the job fails unless the receipt is Proven.

Only the PR's tests run, so it is much faster than your full suite. Old tests in a changed file that pass on both sides are counted, not listed, so the receipt stays short. Parametrized cases are grouped into one row per test function, with counts, and any broken case is still named under its row.

## Inputs

| Input | Default | Description |
|---|---|---|
| `preset` | (required) | `maven`, `gradle`, `pytest` or `custom` |
| `test-command` | | Command for `custom`, or an override for the others. `{tests}` becomes the PR's test files (custom, pytest) or test classes (maven, gradle). `{report}` becomes a path for a JUnit XML report. |
| `report-paths` | | Extra globs where JUnit XML reports land, relative to `working-directory` |
| `test-globs` | built-in list | Globs that mark a changed file as a test |
| `mode` | `advisory` | `advisory` never fails the job; `required` fails unless the receipt is Proven |
| `label` | `fix` | Label that marks a fix PR. Set to `''` to rely on text only. |
| `match-text` | `true` | Also treat "fix", "fixes" or "fixed" in the title or description as a fix PR |
| `comment` | `true` | Post the sticky receipt comment |
| `working-directory` | `.` | Where to run the tests (for monorepos) |
| `timeout-minutes` | `20` | Time limit for each of the two test runs |
| `github-token` | `${{ github.token }}` | Token used to list PR files and post the comment |

## Outputs

| Output | Description |
|---|---|
| `verdict` | `proven`, `weak`, `broken`, `no-test`, `error`, or `skipped` when the PR is not a fix PR |
| `proven-count` | Tests that fail on base and pass on the PR |
| `weak-count` | Tests that pass on both |
| `broken-count` | Tests that fail on the PR |

## Presets

| Preset | Runs | Reads |
|---|---|---|
| `maven` | `mvn -B -q -Dtest=<changed test classes> -Dsurefire.failIfNoSpecifiedTests=false test` (uses `./mvnw` when present) | `**/target/surefire-reports/TEST-*.xml` |
| `gradle` | `gradle test --continue --tests <class> ...` (uses `./gradlew` when present) | `**/build/test-results/**/*.xml` |
| `pytest` | `python -m pytest -p no:cacheprovider -q <changed test modules> --junitxml={report}` | `{report}` |
| `custom` | your `test-command` with `{tests}` and `{report}` filled in | `{report}` and `report-paths` |

Examples for `custom`:

```yaml
# Vitest
test-command: npx vitest run {tests} --reporter=junit --outputFile={report}
# Jest (with jest-junit installed)
test-command: JEST_JUNIT_OUTPUT_FILE={report} npx jest --ci --reporters=jest-junit {tests}
```

## Try it locally

The same check runs from the command line on your current branch, which is handy before you push or for checking an agent's branch:

```bash
npm ci && npm run build
cd ~/code/your-service
node ~/code/pr-receipts/dist/cli.js --preset maven --base main
```

It needs a clean working tree and prints the receipt as Markdown. Exit code 0 means Proven.

## Demo

`scripts/demo.mjs` builds a tiny refund service in a temporary git repo and plays out an agent's PR titled "Fix NPE in RefundService, added test". The agent's first commit adds a test that passes on `main` too, so the receipt says **Weak**. A second commit adds a test that really fails without the fix, and the receipt turns **Proven**.

```bash
npm ci && npm run build
node scripts/demo.mjs            # Maven
node scripts/demo.mjs --gradle   # Gradle
node scripts/demo.mjs --python   # pytest
```

The receipts it printed are saved in [`docs/`](docs).

## Limits (v0.1)

- **One run per side.** A flaky test can pass or fail by chance. Flake detection is planned for v0.2.
- **Build failures count as failing on base.** If your base branch is broken for an unrelated reason, a test can look Proven when it isn't. The comment shows "fails (doesn't build)" so you can tell.
- **It proves the test catches something, not which change it catches.** Showing which source hunk the test depends on is planned for v0.2.
- **Tests are found by file patterns.** Set `test-globs` if your layout differs. Helper files and fixtures under test folders are copied to the base run but only real test files are run.
- **"Existing" tests are found by a text search** for the test name in the base version of its file.
- **Forks.** PRs from forks get a read-only token, so the comment can't be posted. The receipt is still in the job summary and outputs.
- **Use `pull_request`, not `pull_request_target`.** Receipts runs the PR's own code; under `pull_request_target` that code would get a write token and your secrets.
- **Checkout.** Use `fetch-depth: 0` so the base commit is present. Receipts tries to fetch it if it is missing.

## Roadmap (v0.2)

- Hunk check: revert each changed source hunk on its own to show which one the test depends on
- Flake guard: run each side 3 times and mark unstable tests
- Claim mapping: link each "fixed X" line in the PR body to a proving test
- Jest and Vitest presets, monorepo test selection, a GitLab CI version
- A README badge with the share of merged fix PRs that had a receipt

## Development

```bash
npm ci
npm run typecheck
npm test          # unit tests plus end-to-end runs on temporary git repos
npm run build     # bundles dist/index.js (the Action) and dist/cli.js
npm run smoke     # runs the bundled Action against a fake GitHub API
```

`dist/` is committed, because GitHub runs the Action straight from the repo. CI fails if it is out of date.

## License

MIT
