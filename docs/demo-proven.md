<!-- pr-receipts -->
### ✅ Receipt: Proven

A new test fails on `main` and passes on this branch, so the fix is backed by a test.

| Test | On `main` (e0a5dbc) | On this PR (7fed47a) | Receipt |
|---|---|---|---|
| `RefundServiceTest.rejectsMissingOrderWithClearError` | fails | passes | **Proven** |
| `RefundServiceTest.refundsZeroFeeOrdersInFull` | passes | passes | Weak |

1 existing test in the changed files passes on both sides and is not listed.

<sub>Test files checked: `src/test/java/com/example/refund/RefundServiceTest.java`</sub>

<sub>Receipts v0.1.0 · advisory mode · maven · base e0a5dbc · head 7fed47a</sub>
