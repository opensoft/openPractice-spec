# Test 14 · Native chart handoff

**Closed for the isolated synthetic MVP on December 18, 2026 Pacific.** Brett, owner of openPractice and openChart, accepted the exact revisions, issuer pair and four contract digests below. The local revisions below start at openPractice code 8cd1fe5 and openChart code 0af3754. The published assembly 707396f and the active checkout pins are outside this trial.

## Exact admission

- Practice `7a9c6febc60ae3314c5d97f6f374080c4d488b53`
- Chart `42f53aa0fe33d3fec90771ae6448d308d7618ffe`
- Practice spec `d6b46b8c659dd83bad0d52e2c5ba742768abb506`
- Chart boundary `781e40d303499f2fac8211ef29ae2b3e833e4c4c`
- Constitution `08c291f5eeb8c37e5312455739cf553a71cf9347`
- Encounter source `fbba5a3f2996841aab947026cd19876b26776534`

The isolated tenant is `SYN-TEST`. The issuer pair is `SYN-PRACTICE` and `SYN-CHART`. The authorized office is `synthetic-office-20` in `synthetic-practice-20`. The operator explicitly assigns permitted subjects, target records or creation permission, and maps active links to synthetic encounters and mock subscribers. Named staff and clinicians act separately. The chart role is `OC Patient Link Integration`. Enablement is opt-in.

| Contract | SHA-256 |
| --- | --- |
| clinical-facts-1.0 | `9ae9648bd803f3bae6ee04fc0123409b741b8466a9a013f19d4dd91def07900d` |
| clinical-facts-2.0 | `716d24015cb1a25455241f54681435ee1b79bad0bc028c3438e1710b4317da73` |
| patient-link-1.0 | `82d87592de7101a5aa0ac4a4c926a4c5ebced906f48508ca4961685905f600a3` |
| documentation-status-1.0 | `173ae7bdb56fca3a15e9a6bf4f5807417e8071158ac8ec0ef00301d2ac1cbe6d` |

The first three schemas retain their previous bytes. The separate status contract matches both specifications and both implementations. Only explicit, current and correctly scoped clinician-started documentation can show an unsigned hold. No draft content is exchanged.

## Verification

Two clean Frappe 16.65.0 runs used separate chart and practice sites, disposable databases, an internal network, encrypted database connections, and no exposed ports. Each run checked 460 packaged practice files, 35 staff assets and 61 chart files.

* Named staff compared an existing chart and created a new chart. A stale comparison produced no chart write. The test discarded three replies after the native receiver committed its decisions. Staff recovered each decision, with a fresh comparison after the stale decision. Exact retries and a new process returned the original decisions. Only two active identifiers and two linked patient records existed before review fixtures were added.
* Chromium exercised preview, explicit confirmation and recovery after reopening the patient. The form disabled confirmation until staff checked it. Each lost reply produced an indeterminate response. A separate API check routed name disagreement, birth date disagreement and missing birth date to identity review. Conflicting retries and other-office requests left active records unchanged.
* The clinic and assisted-living visits stayed separate across sign-in and reload. Both explicitly unsigned encounters held billing. The filing clock crossed one deadline. Missing status or a mismatched contract stayed neutral. Restoring access kept unsigned documentation on hold.
* Both clinical wire versions required the matching final signature. Concurrent billing requests created one draft per visit. The two distinct synthetic claims and four simulated acknowledgments remained readable after restart. Correction, withdrawal, review priority, clinician retention and duplicate handling passed. No payer transmissions occurred.
* The practice suite passed 1,128 tests with no skips. Staff formatting and analysis passed along with 140 Flutter tests, including 18 link tests. The chart validator and ten standalone tests passed. One upstream-dependent standalone test skipped. Installed chart behavior was checked on both native runs.

| Receipt | Events | Altered receipts refused | Receipt SHA-256 |
| --- | ---: | ---: | --- |
| `op-t14-names-44e8e659d0` | 114 | 40 | `87b9dc1cf62573bc8e5b8a1ad5e226f8feead848d56765e39c8a2887d52a7db5` |
| `op-t14-forms-dd57a4eef7` | 117 | 41 | `8d656caef3080bb35f791177fd14ea3b706e430caee331b962c13508ba417594` |

Cleanup verified zero trial containers, networks and volumes. Local source refs, build caches and aggregate evidence remain. Live admission, resolving reviewed identities, multiple issuers, operational patient data, payer submissions, deployment, publication, shared QA and production are outside this result. The decision covers only this trial. Publication, deployment and live payer submission remain on hold.

## Pinned assembly rerun on December 22, 2026 UTC

**Test 14 passed on isolated Frappe 16.65.0 sites with synthetic patients.** This rerun leaves the December 18 owner decision scoped to the original trial.

| Project | Assembly | Code | Spec |
| --- | --- | --- | --- |
| openPractice | [`89d7a6a`](https://github.com/opensoft/openPractice/commit/89d7a6a2d02be057c466e5c38e158b03139e9dff) | `702f712` | `604c505` |
| openChart | [`03acc82`](https://github.com/opensoft/openChart/commit/03acc824c9fcece056e17e83a033dbe86af262d8) | `2b15aeb` | `2ec5cfb` |

- **First-time matching.** Two patients shared a birth date. Staff explicitly confirmed one existing chart link and one new chart. When a chart changed, the stale comparison wrote no link and staff had to compare again. After three lost replies, a fresh process recovered the original decisions and found exactly two active identifiers. A name mismatch, a birth date mismatch and a missing birth date each triggered identity review.
- **Approval retries.** The two services rejected all 16 invalid approval cases without changing the ledger. Missing practice approval blocked the first attempt before transmission. Loss of chart approval after the receiver acted left the second attempt pending. Once approvals were restored, the third attempt succeeded with the original message ID and identical bytes. The receiver added one receipt. Replay left the ledger unchanged.
- **Unsigned holds.** The clinic and assisted living visits stayed on hold after reload, even when one filing deadline elapsed. Neither unsigned nor unconfirmed documentation produced a draft. Signing one visit left the other on hold.
- **One draft per finalized chart.** Both clinical-facts versions (1.0 and 2.0) returned billing facts for the matching encounter, including confirmation of clinician finalization and diagnosis `Z23`. For each visit, two simultaneous billing requests and a later retry returned the same draft. A fresh process found two distinct drafts with empty charges and zero claim batches.

The final focused run passed all 495 tests with zero skips using the pinned schemas. The verifier rejected 31 incomplete evidence samples. Both runs used internal networks with no published ports. Cleanup removed 10 containers, two networks, 20 temporary volumes and the local test image.

| Local evidence | SHA-256 |
| --- | --- |
| `op-9421-staff-a5944ad76f.json` | `5aab073f28b1961e4ef602b7f9c718e93210a2731439028cb1b4c6e43977b77f` |
| `op-9421-restore-fb99de620990.json` | `441f68c3078ce95997f0aa00d4bf192fe28ef6ad6f7c156cf593ffd0c0b54472` |
| `focused.json` | `b8c2837b104d560fbe740f202bda1c4b2276d6e4c5fc06353c5d13c4a949dddf` |
| `verified.json` | `1bd7bbb63042ab9c45ccdf540d1ba58aca498cb39633371c89950a692fd29ac7` |

**Live Colorado Novitasphere acceptance remains pending.** No claim was uploaded and no live 999 or 277CA was received. Shared QA and production were unchanged.

## Test 14 after openPractice PR 95

**Passed on December 22, 2026 at 14:02 UTC.** This rerun used synthetic patients on isolated Frappe 16.65.0 sites after [assembly PR #95](https://github.com/opensoft/openPractice/pull/95) advanced the practice spec. The December 18 owner decision still covers only the original trial.

| Project | Assembly | Code | Spec |
| --- | --- | --- | --- |
| openPractice | [`31376ec`](https://github.com/opensoft/openPractice/commit/31376ec216023a95013f062afe2abb0534021f10) | `702f712` | `c53c203` |
| openChart | [`03acc82`](https://github.com/opensoft/openChart/commit/03acc824c9fcece056e17e83a033dbe86af262d8) | `2b15aeb` | `2ec5cfb` |

- **First-time matching.** Two patients shared a birth date. Staff confirmed a link to an existing chart for one patient and created a chart for the other. A stale comparison wrote no link. After three lost replies and retries, the test counted exactly two active external identifiers before restart. A fresh process then recovered all three original decisions. A name mismatch, a birth date mismatch and a missing birth date each triggered identity review.
- **Approval retries.** Across both services, all 16 invalid approval cases were rejected without changing the ledger. Missing practice approval prevented the first send. After the receiver replied on the second attempt, the test cleared chart approval in the sender’s local copy of the approval record. Delivery remained pending. Once approval was restored, the third attempt succeeded with the same message ID and identical bytes. The receiver recorded one new receipt. Replay left the ledger unchanged.
- **Unsigned holds.** The clinic and assisted living visits stayed on hold after reload. Unsigned and unconfirmed documentation produced zero drafts. Finalizing one chart left the other visit on hold.
- **One draft per finalized chart.** Clinical-facts versions 1.0 and 2.0 returned billing facts for the matching encounter, confirming clinician finalization and diagnosis `Z23`. For each visit, two concurrent requests from separate sessions and a later retry returned the same draft. A fresh process found two distinct drafts with empty charges and zero claim batches.

All 495 focused tests passed with no skips. The verifier rejected 31 incomplete evidence samples. Both runs used internal networks with no published ports. Cleanup removed ten containers, two networks, 20 temporary volumes and the disposable image.

| Local evidence | SHA-256 |
| --- | --- |
| `op-9521-staff-9df95d3916.json` | `8c9501083b8d32b6f41e2f550cf7770444bfca3e20274af22d50760ddb20554f` |
| `op-9521-restore-abafd0dae867.json` | `ea9126f0c91071c1e4567e576f482e75794fe6d2b7cc9496a9acb9f4f1c3256a` |
| `focused.json` | `eb3d6172b1bb32c6069571742de1a73ed73f8dc5190d32fee9fefe1c35cdc75f` |
| `verified.json` | `e3d1fedc6681f67fa8d9cc3254c69794a450bf736e2fb9cc5314c71420d8a4fd` |
| `local-cleanup.json` | `cee3cc016d359603211227bc7b5bc4f99dc83d475e5ddb12019c94865f07ffb8` |

**Live Colorado Novitasphere acceptance remains pending.** No claim was uploaded and no live 999 or 277CA was received. Shared QA and production were unchanged.
