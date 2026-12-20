<!-- pr-receipts -->
### ✅ Receipt: Proven

A new test fails on `main` and passes on this branch, so the fix is backed by a test.

| Test | On `main` (efa1daa) | On this PR (7a56d60) | Receipt |
|---|---|---|---|
| `RefundServiceTest.rejectsMissingOrderWithClearError()` | fails | passes | **Proven** |
| `RefundServiceTest.refundsZeroFeeOrdersInFull()` | passes | passes | Weak |

1 existing test in the changed files passes on both sides and is not listed.

<sub>Test files checked: `src/test/java/com/example/refund/RefundServiceTest.java`</sub>

<sub>Receipts v0.1.0 · advisory mode · gradle · base efa1daa · head 7a56d60</sub>
