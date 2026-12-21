# Test 16 and T028 closure

**Closed on December 21, 2026 UTC for the isolated synthetic MVP.**
Brett approved the two component PRs and authorized closure once Engineer001
approved the assembly, its checks passed and the merged pins were verified.
These conditions are satisfied. This completes [OpenSpec item 3.4](../../openspec/changes/add-mvp-patient-portal/tasks.md)
and the [28th portal task](tasks.md). Deployment and publication remain on hold.

## Approved and installed inputs

| Input | Evidence | Accepted commit |
| --- | --- | --- |
| Code | [#113](https://github.com/opensoft/openPractice-code/pull/113) at `f395e37` | `36c214937a951599a8a0a5e5d6af1af9d52e83d5` |
| Spec | [#183](https://github.com/opensoft/openPractice-spec/pull/183) at `5328e99` | `c8f5f1a08b5fbcc0244dc47e724e396e2079b6ff` |
| Assembly | [#87](https://github.com/opensoft/openPractice/pull/87) at `d23e69b` | [`844d50d98667f8a14b6e547abf849b25e090750d`](https://github.com/opensoft/openPractice/commit/844d50d98667f8a14b6e547abf849b25e090750d) |
| HealthLinc | Separate synthetic site and database | `8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5` |

[Protected CI](https://github.com/opensoft/openPractice-code/actions/runs/50697473497)
covered the component review heads. The merged code incorporated other changes
already on main. The installed retest used the merged code and spec above.
[Engineer001 approved the assembly](https://github.com/opensoft/openPractice/pull/87#pullrequestreview-6434083965)
at 02:19:37 UTC. [Validation](https://github.com/opensoft/openPractice/actions/runs/50708016082)
and SonarCloud passed. Optional Sourcery skipped. There were no unresolved threads.

At 02:20:07 UTC GitHub merged the reviewed head into `80da127`.
The resulting tree `018c62754953e603e70f0c2171972eb1266537a6` is identical to the tested head.
A fresh offline recursive checkout of the merge passed `make validate`.
Both gitlinks, both contract revisions and their recomputed digests matched.
All eleven shape files passed their digest checks.

| SHA-256 input | Digest |
| --- | --- |
| [Code tree](https://github.com/opensoft/openPractice/blob/844d50d98667f8a14b6e547abf849b25e090750d/contracts/code-pin.yaml) | `fde8ac5181e745fecd970ed380998b7d2ce875dbbfc0a1aabf6b7aaae40c85bc` |
| [Spec tree](https://github.com/opensoft/openPractice/blob/844d50d98667f8a14b6e547abf849b25e090750d/contracts/spec-pin.yaml) | `31c7ca4dca125d0921491ba2540b80889126c3dc4dbb5c9833c1c95b012dea28` |
| Reproducible wheel | `6655916907ff885dd2ab4a205f1f6ca5f46a2e294ce54e77120b697617061e64` |
| Default staff JavaScript | `c5c3131b187daa620eea1da2eaf737d3cb25a6800644e57eec753575f4fcb6b7` |
| Invitation-enabled staff JavaScript | `ceea6261011bfd9c9d0ebfedeb4bc2b9f2e3954aba695736eaafa85b94f9d4be` |
| Original seven journeys and related checks, `qa-summary.json` | `91b2a28a7ceb28ef911a28ac7737c6f16e7cbfd6bb7c0e19954d993335abe996` |
| Additional same-host checks, `same-host-summary.json` | `4eb658d8ffa69cbb1343c53eaa05b2992f44b5e867cb88efab5799c2904be103` |

The release owner retains both local summaries. Request either by filename
and verify its SHA-256 against the table before using it as evidence.

## Isolated acceptance

The [T026 decision](t026-acceptance.md) defines the service and device limits.
The seven installed journeys followed the [integrated replay procedure](quickstart.md#integrated-retest-on-aa32e0f)
with all practice inputs taken from the merged code.
Frappe 16.65.0, Keycloak 26.8.2 and Chromium 156.0.8078.149 ran in isolation.
The test host stayed outside the wheel. The seven sites recorded 658 browser
responses, 22 downloads, 10 staff callbacks and 16 portal callbacks.
The observed refusals and unavailable states matched the test cases.

| Requirements | Installed evidence |
| --- | --- |
| PP-01 and PP-02 | Both staff invitation routes, independent verification, expiry, withdrawal and assisted recovery passed. Revoking access preserved the registry relationship. |
| PP-03 | Capacity races, authorized exceptions, cancellation and retry passed. A missing end time held a visit alone and in a list. A move invalidated the stale calendar form. Rejected requests preserved the booking, audit and financial records. |
| PP-04 and PP-05 | Guest-first and patient-first checkout each produced a single posting and receipt. An unavailable balance beside a zero share offered no payment or all-clear. Withdrawal blocked obsolete downloads. |
| PP-06 and PP-07 | Practice help, visit preparation and return from the separate HealthLinc site passed. |
| PP-08 | Both guest workflows passed with patient sign-in disabled. A stopped contact attempt stayed stopped. Retrying in another tab did not duplicate a payment or acknowledgment. |

Two additional installed browser checks on `36c2149` verified the same-host
fallback separately from the seven journeys and the offline guard test.
With the companion URL on the practice host, both at the same origin and
on a different port, practice help remained available and the portal omitted
the HealthLinc link. Both temporary sites were removed.

Five separate database runs covered recovery, stale selections, concurrent
writers, staff assistance and payment reconciliation. After 903 seconds the
default timeout denied five inactive actions and preserved protected state.
The active patient refreshed at 540 seconds. The short timeout denied three
inactive actions after 63 seconds and the runner restored the policy.
Cleanup verification found no remaining resources across 17 isolated scopes.

The broad offline run passed 1,853 tests including 398 portal tests. Four
external staffing checks were skipped. The 947-case integration run overlaps
with that total. Flutter analysis and all 155 tests passed. Structured results
confirmed three test names missed by the console matcher. Keyboard and touch
checks passed in Chromium and Firefox. The pinned spec passed all 12 strict
checks and 41 validation tests.

## Scope and continuing holds

[Spec #184](https://github.com/opensoft/openPractice-spec/pull/184) recorded the
[alternative evidence decision](t028-evidence-addendum.md) and
[review](t028-evidence-review.md) after the pinned spec revision. The original
test approval and first-failure timing remain unverified where records were
missing. The owner accepted those limits for the reviewed pair only. This
closure records the separate merged integration checks and moves no pins.

Samsung observations retain their original revisions and reduced scope.
iPhone VoiceOver remains deferred until after v0.9.0. Facility acceptance and
live identity, messaging, payment and payer services remain separate. The
claim rehearsal used simulated responses with zero uploads. Shared QA,
production and the v0.2.0 release are unchanged. No archival or live rollout
is authorized by this record.
