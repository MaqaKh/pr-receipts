<!-- pr-receipts -->
### ⚠️ Receipt: Weak

The changed tests also pass on `main`, so they don't show the bug was there. Add a test that fails without the fix.

| Test | On `main` (a41d423) | On this PR (a136293) | Receipt |
|---|---|---|---|
| `test_service.test_zero_fee_refunds_in_full` | passes | passes | Weak |

1 existing test in the changed files passes on both sides and is not listed.

<sub>Test files checked: `tests/test_service.py`</sub>

<sub>Receipts v0.1.0 · advisory mode · pytest · base a41d423 · head a136293</sub>
