<!-- pr-receipts -->
### ⚠️ Receipt: Weak

The changed tests also pass on `main`, so they don't show the bug was there. Add a test that fails without the fix.

| Test | On `main` (efa1daa) | On this PR (0018c6b) | Receipt |
|---|---|---|---|
| `RefundServiceTest.refundsZeroFeeOrdersInFull()` | passes | passes | Weak |

1 existing test in the changed files passes on both sides and is not listed.

<sub>Test files checked: `src/test/java/com/example/refund/RefundServiceTest.java`</sub>

<sub>Receipts v0.1.0 · advisory mode · gradle · base efa1daa · head 0018c6b</sub>
