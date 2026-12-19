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
