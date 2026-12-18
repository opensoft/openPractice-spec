# T050 audit evidence and registry test history
**Current scope** · [T050 closed for the isolated synthetic MVP on d9c7902](traceability.md#t050-owner-decisions-for-d9c7902). Earlier evidence and pending decisions below describe their recorded revisions. T051 remains on hold.
## Protected audit records

The [ratified PR-10 requirements](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L123-L142)
are unchanged in the [MVP baseline](https://github.com/opensoft/openPractice-spec/blob/de65b804297fc5875ca016a2aceab789e47a0412/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L123-L142).
This supplements the [76-scenario trace](t050-acceptance.md). It covers T008,
the PR-13 removal control and the implementation evidence for R-PR-02 and
R-PR-05. The [risk decisions](security-review.md#t050-local-registry-and-claim-evidence)
stay with their named reviewers.

### Original evidence

The [initial API failure](https://github.com/opensoft/openPractice-code/actions/runs/46334358865)
predates the audit inspection helper. The helper first appeared in `ab54edf`.
The [next failure](https://github.com/opensoft/openPractice-code/actions/runs/46335238881)
concerned replay privacy. The [passing bench at d5a1eba](https://github.com/opensoft/openPractice-code/actions/runs/46335591469/job/141575084157)
checked attribution, altered metadata, a missing encrypted value, truncation
and failure of the independent anchor. None of these runs establishes a
historical failure of the Administrator document checks below.

The [redaction run at 9931060](https://github.com/opensoft/openPractice-code/actions/runs/47705494727/job/146258973520)
verified rollback, signed removal and retained shared-role evidence. The
[recovery run at 0ebd9b6](https://github.com/opensoft/openPractice-code/actions/runs/47744828776/job/146384125165)
covered a committed write whose checkpoint publication failed. The original
request returned HTTP 503. A same-key retry anchored the original change once.
See [audit recovery](quickstart.md#recovery-of-a-committed-write-with-an-unconfirmed-audit-anchor)
and [sanctioned removal](quickstart.md#patient-audit-redaction-and-tombstone).

### Additional local acceptance

On 2026-12-12 UTC, disposable site `op-diag-8c91e1d86c24` ran Frappe 15.128.0 with
the [previously identified package](t050-acceptance.md#tested-revisions-and-results)
at application tree `faf40400dd549fd42eda198ab03969d61164cd44`.
Local regression commit `3db6cefeec0a68f9535f5708763668f3cdb13cf7` combined with code main
`82a5544feb313d789034b9d74bd57ea7fdf77d9b` to form test tree
`b29f3d41999b31fd111f85e30b916d0c9f12538c`. Only `tests/registry/bench_acceptance.py`
differs from the application tree. The line numbers below refer to this
test tree. The prior trace retains its own revision and line numbers.

| Case | Test in the bench | Observed result |
| --- | --- | --- |
| PR-10-L132 | `check_registry_api` L7415, `assert_audit_evidence` L886, `check_protected_audit_documents` L8590 | The read and search were attributable. The staff correction had one signed change with the named roster binding, office, role, UTC timestamp, staff channel and coded reason. The separate encrypted values decrypted to the original and corrected dates. |
| PR-10-L136 | `_assert_immutable_audit_document` L8636 and `assert_audit_evidence` L886 | The registrar, System Manager and Administrator each tried to save and delete an event, a value and a wrapped key. All 18 operations raised permission errors. The Administrator reached the append-only guard for all six. The stored fields stayed unchanged. Verification also rejected an altered event and a truncated chain in separate rollback tests. |
| PR-10-L140 | `_assert_missing_audit_material` L8657 | Each of four trials removed one ciphertext or wrapped key from the prior or corrected date. Each confirmed the row was absent, received the specific value verification failure, rolled back and recovered the original independent checkpoint. |
| PR-13-L188 | `assert_sanctioned_redaction` L8227 | The authorized removal identified the actor, reason, time, original event, value ID, label and commitment. The tombstone referenced that redaction. The shared guarantor value survived. Restoring the removed ciphertext failed verification. |
| T008 | `check_audit_boundary` L8314 and `check_audit_publication_retry` L8351 | An anchor outage withheld the protected read and prevented the update. Publication failure after commit produced an indeterminate result. Retry recovered the existing mutation. |

The Frappe document controllers for `Registry Audit Event`, `Registry Audit Value`
and `Registry Audit Key` enforce `validate` and `on_trash`. The Administrator
exercise used the native document API in the disposable process. It required
no hosted administrator login. In `src/open_practice/registry/audit.py`,
`_append_event` (237) signs the change, `_decrypt_value` (150) checks the
encrypted record and key, and `_verify_contents` (548) checks retained
values and the removal evidence written by `redact_removed_patient` (271).
`verified_checkpoint` (699) verifies the chain against the separate anchor.

The 96 HTTPS checkpoints and Chromium workflow passed. The diagnostic scan
found zero Frappe Error Log entries. The runner confirmed removal of the
four containers and private network. The combined tree passed 695 distinct
Python tests and 21 Desk tests on Windows. A separate network-isolated Linux
run passed all 21 audit and redaction tests, including the file-mode test
skipped on Windows. The Linux count overlaps the Windows count. Three live
openHR tests and one live QuickBooks Time test were skipped in this run.

| Local evidence | SHA-256 |
| --- | --- |
| Bench test source | `c0d7be13fc1d131d76358d945ce7d8e20a67c191571b76b699a2eef97a15d946` |
| HTTPS suite output | `823a5e4d6dde21094d464be99fbec463e21230fd40e958a7f0753ef0df0f171e` |
| Portable test inventory | `eb559fbebe8d4d82907f2b936271115006a0083e00d3bcfd3ab79616c077e92d` |
| Historical workflow inventory | `c0527149e279ce620fc2ae9f3ca365e6d812107b2dc294c8e4478c5507c7638f` |

A fresh isolated installation does not exercise hosted T049. The deployed
diagnostic and data checks, named risk decisions, review of the remaining
evidence gaps and release authorization under T051 are still pending.

## Historical workflow results

The [quickstart at b96bfc8](https://github.com/opensoft/openPractice-spec/blob/b96bfc8bbb66ebafc64668fe00daba0ff3745005/specs/002-patient-registry/quickstart.md)
cites 196 distinct GitHub Actions runs across 174 code revisions. On
2026-12-12 UTC, 181 belonged to registry QA and 15 to PracticeLab smoke.
The latest recorded attempts showed 142 successes and 54 failures. The
44 rows below group every failed run with a later pass cited for the same
topic. Each link displays the actual run head. The first column gives
quickstart line numbers at that revision.

GitHub run metadata establishes the revision and outcome. Failure descriptions
come from the quickstart. A test-first failure can establish a missing
prerequisite or a problem with the fixture. A later pass establishes the
workflow outcome at that revision. Neither supplies missing scenario-level
observations. In particular the earlier jobs for [existing guarantor assignment](https://github.com/opensoft/openPractice-code/actions/runs/47650312098/job/146084596370),
[grouped search](https://github.com/opensoft/openPractice-code/actions/runs/47686078130/job/146197775934)
and [protected guarantor changes](https://github.com/opensoft/openPractice-code/actions/runs/47729921619/job/146336701944)
failed the combined bench and browser step. Their reported server observations
are partial. Use the later successful jobs for full workflow status.

| Lines | Scope of check or earlier failure | Failed runs | Later pass |
| --- | --- | --- | --- |
| 41 | Missing API and privacy of replay responses | [`0ebb2bf`](https://github.com/opensoft/openPractice-code/actions/runs/46334358865), [`596f5a1`](https://github.com/opensoft/openPractice-code/actions/runs/46335238881) | [`d5a1eba`](https://github.com/opensoft/openPractice-code/actions/runs/46335591469) |
| 51 | Dated change command missing | [`cfc9af0`](https://github.com/opensoft/openPractice-code/actions/runs/46339710953) | [`52b6b76`](https://github.com/opensoft/openPractice-code/actions/runs/46340100086) |
| 71 | Migrated registrar provisioning command missing | [`b0b3e09`](https://github.com/opensoft/openPractice-code/actions/runs/47750084332) | [`11f956a`](https://github.com/opensoft/openPractice-code/actions/runs/47750446326) |
| 560, 562 | Default inactivity interval | [`f2a1a4d`](https://github.com/opensoft/openPractice-code/actions/runs/47732808792) | [`269f4fc`](https://github.com/opensoft/openPractice-code/actions/runs/47734414196) |
| 570, 572 | Trust checks rejected the HTTP origin | [`8d504e7`](https://github.com/opensoft/openPractice-code/actions/runs/47736060718) | [`85a9220`](https://github.com/opensoft/openPractice-code/actions/runs/47736284685) |
| 576, 580 | Unencrypted baseline, then inconsistent table counts | [`5b12e91`](https://github.com/opensoft/openPractice-code/actions/runs/47738763725), [`d89835c`](https://github.com/opensoft/openPractice-code/actions/runs/47738880483) | [`0aeefc5`](https://github.com/opensoft/openPractice-code/actions/runs/47739538586) |
| 598 | Four indexes missing after migration | [`19049a9`](https://github.com/opensoft/openPractice-code/actions/runs/47744136085) | [`0ebd9b6`](https://github.com/opensoft/openPractice-code/actions/runs/47744828776) |
| 637 | Guarantor assignment model missing | [`dd20156`](https://github.com/opensoft/openPractice-code/actions/runs/47646461934) | [`021632a`](https://github.com/opensoft/openPractice-code/actions/runs/47647282800) |
| 658 | Dated guarantor assignment | [`ae7883e`](https://github.com/opensoft/openPractice-code/actions/runs/47647830846) | [`d012192`](https://github.com/opensoft/openPractice-code/actions/runs/47648186388) |
| 668 | Subscriber verification operation missing | [`86c86d8`](https://github.com/opensoft/openPractice-code/actions/runs/47648849920) | [`36875c6`](https://github.com/opensoft/openPractice-code/actions/runs/47649128439) |
| 678, 684 | Existing guarantor verification operation missing, then a browser timeout | [`c89cf81`](https://github.com/opensoft/openPractice-code/actions/runs/47649820709), [`bf2a044`](https://github.com/opensoft/openPractice-code/actions/runs/47650312098) | [`a245212`](https://github.com/opensoft/openPractice-code/actions/runs/47651095698) |
| 690, 692 | Fresh verification on subscriber reactivation refused | [`661cbc1`](https://github.com/opensoft/openPractice-code/actions/runs/47651754801) | [`b513c11`](https://github.com/opensoft/openPractice-code/actions/runs/47652532749) |
| 702, 704 | Race fixture launched outside the site directory | [`7e1daae`](https://github.com/opensoft/openPractice-code/actions/runs/47653355023), [`fca03b0`](https://github.com/opensoft/openPractice-code/actions/runs/47653476450) | [`1d2c9ed`](https://github.com/opensoft/openPractice-code/actions/runs/47654006281) |
| 726, 730 | Cross-practice approval allowed despite a roster mapping | [`f02103f`](https://github.com/opensoft/openPractice-code/actions/runs/47654897102) | [`0c91587`](https://github.com/opensoft/openPractice-code/actions/runs/47655039777) |
| 881, 882 | Changed frozen bytes accepted at upload recording | [`a876c33`](https://github.com/opensoft/openPractice-code/actions/runs/48006453362) | [`1cf2b3a`](https://github.com/opensoft/openPractice-code/actions/runs/48006521947) |
| 962, 963 | Rejected 999 left the transmission pending | [`f27616b`](https://github.com/opensoft/openPractice-code/actions/runs/48074966312) | [`2b6afe0`](https://github.com/opensoft/openPractice-code/actions/runs/48075206054) |
| 1019 | Release allowed above the reserved range | [`497b330`](https://github.com/opensoft/openPractice-code/actions/runs/47761927138) | [`c1a803d`](https://github.com/opensoft/openPractice-code/actions/runs/47762159090) |
| 1025, 1027 | Draft order changed the first control number | [`68ca3dd`](https://github.com/opensoft/openPractice-code/actions/runs/47923194238) | [`ba5bec9`](https://github.com/opensoft/openPractice-code/actions/runs/47923418460) |
| 1054, 1058, 1056 | Scope read operation and stored name parsing | [`a04883b`](https://github.com/opensoft/openPractice-code/actions/runs/47655923594), [`cf86c9b`](https://github.com/opensoft/openPractice-code/actions/runs/47656122044) | [`da29210`](https://github.com/opensoft/openPractice-code/actions/runs/47656584833) |
| 1068 | Communication instruction held | [`876b9fe`](https://github.com/opensoft/openPractice-code/actions/runs/47658195255) | [`2ed6191`](https://github.com/opensoft/openPractice-code/actions/runs/47658536620) |
| 1078 | Guarantor scope rejected | [`c549da9`](https://github.com/opensoft/openPractice-code/actions/runs/47659374621) | [`6d524ea`](https://github.com/opensoft/openPractice-code/actions/runs/47660500424) |
| 1098 | Own coverage review | [`5deee47`](https://github.com/opensoft/openPractice-code/actions/runs/47662909219) | [`1e0c5ba`](https://github.com/opensoft/openPractice-code/actions/runs/47664057267) |
| 1116, 1118 | Guarantor server checks reported in a failed combined job | [`c812f2d`](https://github.com/opensoft/openPractice-code/actions/runs/47729921619) | [`aaf6e13`](https://github.com/opensoft/openPractice-code/actions/runs/47731342068) |
| 1141 | Owner review request missing | [`32f90cb`](https://github.com/opensoft/openPractice-code/actions/runs/47668072933) | [`e677493`](https://github.com/opensoft/openPractice-code/actions/runs/47668837710) |
| 1151 | Owner correction parser missing | [`d7878f8`](https://github.com/opensoft/openPractice-code/actions/runs/47669782304) | [`e365ffe`](https://github.com/opensoft/openPractice-code/actions/runs/47669983522) |
| 1161 | Notice delivery operation missing | [`7383d2b`](https://github.com/opensoft/openPractice-code/actions/runs/47670975451) | [`f1ad678`](https://github.com/opensoft/openPractice-code/actions/runs/47671427150) |
| 1170 | Staff ownership views missing | [`3dd98a3`](https://github.com/opensoft/openPractice-code/actions/runs/47672515014) | [`c3cf9ed`](https://github.com/opensoft/openPractice-code/actions/runs/47674546501) |
| 1180 | Overdue owner work control missing | [`2c7ce0f`](https://github.com/opensoft/openPractice-code/actions/runs/47675625367) | [`8c1f82d`](https://github.com/opensoft/openPractice-code/actions/runs/47675792403) |
| 1188 | Same-person graph missing | [`ff9748f`](https://github.com/opensoft/openPractice-code/actions/runs/47676840808) | [`1b06c3d`](https://github.com/opensoft/openPractice-code/actions/runs/47677605971) |
| 1196 | Link review type missing | [`b7710f4`](https://github.com/opensoft/openPractice-code/actions/runs/47678625068) | [`1438fc8`](https://github.com/opensoft/openPractice-code/actions/runs/47679636726) |
| 1206 | Inherited restriction and authority checks missing | [`5793a0b`](https://github.com/opensoft/openPractice-code/actions/runs/47680827217) | [`3dc9b90`](https://github.com/opensoft/openPractice-code/actions/runs/47681707998) |
| 1216 | Split graph operation missing | [`690dea6`](https://github.com/opensoft/openPractice-code/actions/runs/47682860449) | [`2877c95`](https://github.com/opensoft/openPractice-code/actions/runs/47683211574) |
| 1226 | Split disposition review type missing | [`310a0e4`](https://github.com/opensoft/openPractice-code/actions/runs/47684277193) | [`3bb3007`](https://github.com/opensoft/openPractice-code/actions/runs/47684566292) |
| 1238, 1242, 1239, 1240 | Grouping rejected, followed by fixture and selection problems | [`8484051`](https://github.com/opensoft/openPractice-code/actions/runs/47685706299), [`1c60dd7`](https://github.com/opensoft/openPractice-code/actions/runs/47686078130), [`55c6a1b`](https://github.com/opensoft/openPractice-code/actions/runs/47686996949) | [`9d280c4`](https://github.com/opensoft/openPractice-code/actions/runs/47687609163) |
| 1250, 1254, 1252 | Missing queue, then ambiguous staff controls | [`2e0d019`](https://github.com/opensoft/openPractice-code/actions/runs/47688716258), [`e07c9f3`](https://github.com/opensoft/openPractice-code/actions/runs/47689269983) | [`2afb322`](https://github.com/opensoft/openPractice-code/actions/runs/47690031311) |
| 1266 | Different identity groups yielded the wrong response | [`6f4ef01`](https://github.com/opensoft/openPractice-code/actions/runs/47691271331) | [`adb4d45`](https://github.com/opensoft/openPractice-code/actions/runs/47692533303) |
| 1281 | Unlinked record offered a retirement proposal | [`2296b5e`](https://github.com/opensoft/openPractice-code/actions/runs/47693936933) | [`6067844`](https://github.com/opensoft/openPractice-code/actions/runs/47694495990) |
| 1292, 1294 | Conflict work missing, then a stale fixture revision | [`793ff49`](https://github.com/opensoft/openPractice-code/actions/runs/47695634438), [`2f5dbf2`](https://github.com/opensoft/openPractice-code/actions/runs/47695779144) | [`65edcf9`](https://github.com/opensoft/openPractice-code/actions/runs/47696389145) |
| 1308 | Fixture client shadowed the test RPC | [`d28d3bf`](https://github.com/opensoft/openPractice-code/actions/runs/47697870344) | [`e988c84`](https://github.com/opensoft/openPractice-code/actions/runs/47698442682) |
| 1333 | Dated deactivation command missing | [`b3cb76c`](https://github.com/opensoft/openPractice-code/actions/runs/47702928412) | [`d02852b`](https://github.com/opensoft/openPractice-code/actions/runs/47704075270) |
| 1362 | Removal scope missing at review | [`2ac6678`](https://github.com/opensoft/openPractice-code/actions/runs/47709228771) | [`a235d81`](https://github.com/opensoft/openPractice-code/actions/runs/47710486869) |
| 1396, 1392 | Overlapping grant in test identity | [`f66b2f4`](https://github.com/opensoft/openPractice-code/actions/runs/47718420257) | [`e3b465e`](https://github.com/opensoft/openPractice-code/actions/runs/47719026927) |
| 1414, 1410 | Simulated aging lacked a signed commitment | [`a2bf9bb`](https://github.com/opensoft/openPractice-code/actions/runs/47722123753) | [`318eb34`](https://github.com/opensoft/openPractice-code/actions/runs/47722758550) |
| 1422, 1418 | Missing worker context and wrong site routing | [`47b7302`](https://github.com/opensoft/openPractice-code/actions/runs/47724271741), [`7dd9459`](https://github.com/opensoft/openPractice-code/actions/runs/47724888570) | [`b96eadd`](https://github.com/opensoft/openPractice-code/actions/runs/47725609965) |

## Dated registry test failures

On December 14, 2026 Pacific, QA checked 22 original GitHub Actions jobs,
the local test outcomes and the Git revisions behind nine test-only
commits. Each commit changed only registry tests. Its immediate child
changed the application. For seven commits the original job failed
before that child’s commit time. For two, the local run failed just
before the test commit. GitHub returned no runs for either of those
exact test revisions. The local output identifies the test and time.
It contains no digest of the working source at that instant.

All times below are UTC on December 6, 2026 except the last row,
which is December 7. Failure times come from job completion or the
local test output. Implementation times come from Git. The unit column
links to a run whose portable step passed. The last column links to a
successful full workflow. Each link identifies the exact job.

| Task | Check | Failure | First implementation | Unit pass | Full pass |
| --- | --- | --- | --- | --- | --- |
| T023 | Own-record authority module missing | [`5deee47`](https://github.com/opensoft/openPractice-code/actions/runs/47662909219/job/146124271517) at 14:47:17 | `6652ab7` at 14:49:39 | [`6652ab7`](https://github.com/opensoft/openPractice-code/actions/runs/47663169179/job/146125099948) | [`1e0c5ba`](https://github.com/opensoft/openPractice-code/actions/runs/47664057267/job/146127933056) |
| T024 | Ownership module missing | [`806c439`](https://github.com/opensoft/openPractice-code/actions/runs/47666472183/job/146135476771) at 15:22:11 | `58a8c43` at 15:23:21 | [`58a8c43`](https://github.com/opensoft/openPractice-code/actions/runs/47666622647/job/146135951679) | [`1230293`](https://github.com/opensoft/openPractice-code/actions/runs/47667034049/job/146137269824) |
| T024 | Owner ending parser missing | [`364c41a`](https://github.com/opensoft/openPractice-code/actions/runs/47666716848/job/146136248681) at 15:24:35 | `0d71e9a` at 15:25:13 | [`0d71e9a`](https://github.com/opensoft/openPractice-code/actions/runs/47666811834/job/146136552570) | [`1230293`](https://github.com/opensoft/openPractice-code/actions/runs/47667034049/job/146137269824) |
| T024 | Ownership correction parser missing | [`d7878f8`](https://github.com/opensoft/openPractice-code/actions/runs/47669782304/job/146145968024) at 15:54:52 | `e365ffe` at 15:56:39 | [`e365ffe`](https://github.com/opensoft/openPractice-code/actions/runs/47669983522/job/146146607860) | [`e365ffe`](https://github.com/opensoft/openPractice-code/actions/runs/47669983522/job/146146607860) |
| T029 | Same-person graph module missing | [`ff9748f`](https://github.com/opensoft/openPractice-code/actions/runs/47676840808/job/146168493616) at 17:04:22 | `8664193` at 17:05:42 | [`8664193`](https://github.com/opensoft/openPractice-code/actions/runs/47677008853/job/146169031616) | [`1b06c3d`](https://github.com/opensoft/openPractice-code/actions/runs/47677605971/job/146170915387) |
| T022, T023 | Two type errors in linked-party authority and privacy | [`5793a0b`](https://github.com/opensoft/openPractice-code/actions/runs/47680827217/job/146181215112) at 17:43:29 | `ca7b125` at 17:44:52 | [`ca7b125`](https://github.com/opensoft/openPractice-code/actions/runs/47680981879/job/146181716115) | [`3dc9b90`](https://github.com/opensoft/openPractice-code/actions/runs/47681707998/job/146184027224) |
| T030 | Pair separation function missing | [`690dea6`](https://github.com/opensoft/openPractice-code/actions/runs/47682860449/job/146187675012) at 18:03:39 | `2877c95` at 18:06:46 | [`2877c95`](https://github.com/opensoft/openPractice-code/actions/runs/47683211574/job/146188794650) | [`2877c95`](https://github.com/opensoft/openPractice-code/actions/runs/47683211574/job/146188794650) |
| T047 | Recovery import failed | Local `67e4c38` at 23:09:28 | `6b142d4` at 23:13:12 | [`6b142d4`](https://github.com/opensoft/openPractice-code/actions/runs/47714881746/job/146288705532) | [`ae53a52`](https://github.com/opensoft/openPractice-code/actions/runs/47715593067/job/146290986489) |
| T023 | Guarantor proposal returned an API error | Local `e83c302` at 01:21:53 | `70da9a9` at 01:26:45 | [`b139e68`](https://github.com/opensoft/openPractice-code/actions/runs/47729797449/job/146336303231) | [`aaf6e13`](https://github.com/opensoft/openPractice-code/actions/runs/47731342068/job/146341192051) |

Seven of the nine runs in the unit column failed later in the combined
bench and staff browser step. Only `e365ffe` and `2877c95` passed end
to end at that point. The last column has eight distinct successful
jobs because one covered two changes to ownership records.

The T047 fixture initially lacked the state needed to model a restore.
Local output recorded two errors at 23:10:18 and six passes at 23:10:39.
The shipped recovery module passed seven tests in CI. For T023, the
guarantor test file stayed unchanged from `e83c302` to the initial
implementation `70da9a9`. The portable step at `b139e68` passed after
further changes.

### What the runs prove

The 31 distinct test names appear as passing in the unit and full
workflow columns and in the local replay on `091bca7`. Comparing parsed
Python methods found three changed recovery tests between the test
commits and CI. One more method, covering representative independence,
changed by the candidate. Matching method bodies cannot establish that
fixtures and dependencies stayed identical.

Of 34 unit references in the 76-scenario registry map, 12 cite one of
these 31 tests. The separate replay of 159 distinct unit tests covered
all 34 references on the candidate. This is partial scenario evidence.
The HTTP, browser and live integration checks retain their own scope.

QA also reproduced nine failed assertions using later tests on earlier
source. The original local output records six by name before their fixes.
One covers an existing contact hold (`8db0388`), four cover the default
self-guarantor account (`c1f13cc`) and one covers the disposition of
retirement work (`9481ae8`). The other three remain retrospective.
They concern a former self-guarantor’s contact, conflicting account
reservations and the charge-history check for PR-15-L416.

### Outstanding approval

The nine test-only commits have dated failure evidence across six tasks.
The test suite can fail on an unavailable import before an assertion runs.
These records do not establish when implementation started or who
approved the tests. The review lists on associated code PRs #30, #31
and #88 were empty at readback. The release owner must locate the
original approvals and any remaining failure records or record a
disposition for missing evidence. T049, T050 and T051 remain open.

| Private QA evidence | SHA-256 |
| --- | --- |
| `split-b12-r74-original-ci-091bca7.json` | `222e3e3206a201d722654228a8606d5ff58b227cde12d622323bfebcab2133c5` |
| `split-b12-r74-history-091bca7.json` | `77c2f29eb6099cd746bec79480a005d1a1d907d4d5a2404019873a388d3200c3` |
| `split-b12-r74-verify-091bca7.py` | `e399e97f8abe5793ad27bcf49e020f25cb1210c3176630cfe93efeb728d82bb5` |
