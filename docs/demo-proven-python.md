<!-- pr-receipts -->
### ✅ Receipt: Proven

A new test fails on `main` and passes on this branch, so the fix is backed by a test.

| Test | On `main` (a41d423) | On this PR (58adbad) | Receipt |
|---|---|---|---|
| `test_service.test_missing_order_is_rejected` | fails | passes | **Proven** |
| `test_service.test_zero_fee_refunds_in_full` | passes | passes | Weak |

1 existing test in the changed files passes on both sides and is not listed.

<sub>Test files checked: `tests/test_service.py`</sub>

<sub>Receipts v0.1.0 · advisory mode · pytest · base a41d423 · head 58adbad</sub>
