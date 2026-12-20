# T028 review of the patient and guest portal

The review covers isolated synthetic use only. The [T026 owner decision](t026-acceptance.md)
still applies to code `aa32e0f`, spec `cb47da1` and HealthLinc `8c9b6f8`.
The corrections below need their own review. Neither the historical installed
results nor the phone observations qualify a later candidate.

## Corrections under review

[Code `7f3afd2`](https://github.com/opensoft/openPractice-code/commit/7f3afd2d2a6b3b8e85b3f6af32e963d09d3e29a1)
keeps unknown balances distinct from zero, checks the displayed appointment
before calendar download, preserves other appointments when a publication
time is invalid, and requires revisions. It adds sign-in help, brings the
sign-out warning into the heading and associates the arrival instructions
with the action. Returning from the lifecycle review refreshes the relevant
staff invitation. The browser runners and their control channel now stop
before setup when Python assertions are disabled.

## Test-first evidence

The [plan](plan.md#constitution-check) requires approval before implementation
as well as a failing test and a passing run. The review examined 30 earlier
failure records and matched the recorded driver hashes. A driver match only
identifies the program used. These are two traceable examples from December 20,
2026, with times in UTC.

| Test | Original failure | Matching passing run |
| --- | --- | --- |
| `test_staff_endpoint.py` | 05:53:40, five errors with the staff module absent | 05:55:18, 212 portal tests passed on the tree of `e62fad1`. The test file digest starts with `5aecdcf6`. |
| `test_keyboard_entry.py` | 06:54:52, five failed assertions on a tests-only tree | 06:55:23, 225 portal tests passed on the tree of `7894621`. Only `views.py` changed after the failure. The test file digest starts with `fed0e02f`. |

The comparison of the final T026 Python and Flutter tests with the parent
was retrospective. It demonstrates regression coverage only. In the T028
corrections, `68c3fb1` reproduced failures in 12 Python test methods and
`18b3943` reproduced the stale staff invitation before `528c52d`.
The runner regression at `074d7e3` failed in four subcases before `7f3afd2`
passed them. The offline Python suite passed 438 tests on the review head
and 808 on a temporary combined tree with main `269f655`. These counts
overlap. Neither run used a hosted patient service.

**OpenSpec 2.2 stays open.** The reviewed records do not establish approval
of the tests before implementation for every production change. Product
decisions, a later PR review and T026 acceptance cannot establish that
sequence. Match original dated approvals to the tests and corresponding
failure records before claiming compliance. Where the original sequence
cannot be established, retain the gap for resolution under the constitution.
Review the [security evidence](security-review.md#integrated-retest-on-aa32e0f)
and [risk analysis](../../security/risk-analysis.md#feature-003--patient-portal)
on the final proposed revisions.

## Remaining acceptance

[OpenSpec 3.4](../../openspec/changes/add-mvp-patient-portal/tasks.md) requires
the release owner's disposition and the actual reviewed, merged revisions
of both components. Verify both assembly gitlinks and pin digests and repeat
the integrated staff, patient and guest smoke on those pins before closing
T028. Keep device limits, facility acceptance, live services, deployment and
publication separate. This record grants no authority to merge or release.
