<!-- pr-receipts -->
### ⚠️ Receipt: Weak

The changed tests also pass on `main`, so they don't show the bug was there. Add a test that fails without the fix.

| Test | On `main` (e0a5dbc) | On this PR (d69e1d4) | Receipt |
|---|---|---|---|
| `RefundServiceTest.refundsZeroFeeOrdersInFull` | passes | passes | Weak |

1 existing test in the changed files passes on both sides and is not listed.

<sub>Test files checked: `src/test/java/com/example/refund/RefundServiceTest.java`</sub>

<sub>Receipts v0.1.0 · advisory mode · maven · base e0a5dbc · head d69e1d4</sub>
