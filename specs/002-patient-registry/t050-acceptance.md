# T050 patient registry acceptance evidence
**Current scope** · [T050 closed for the isolated synthetic MVP on d9c7902](traceability.md#t050-owner-decisions-for-d9c7902). Earlier evidence and pending decisions below describe their recorded revisions. T051 remains on hold.
This local record covers synthetic tests on 2026-12-12 UTC. Match the case ID in
the table below to the [ratified scenarios, task IDs and owners](traceability.md).
The source is [the approved registry at 748903b](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md).
All 76 scenarios have a test reference or a partial control below. The release
decision remains open under [T049 through T051](tasks.md).

The [protected audit checks and CI history](t050-audit.md) extend PR-10 and
PR-13. The original test references below remain tied to their recorded tree.

The [synthetic fixture inventory](t050-fixtures.md) extends PR-14-L207.
It identifies the fields still awaiting the data review.

## Fresh package and encrypted recovery

On December 12, 2026 UTC, the local T045 and T048 checks used the same
candidate for a [published-source upgrade](quickstart.md#fresh-registry-package-on-the-published-signup-baseline)
and a fresh installation. Both runs used disposable synthetic services.

| Input | Verified value |
| --- | --- |
| Code | `0429d901e1fd272644669702e791883d726ff4fc` combined with `82a5544feb313d789034b9d74bd57ea7fdf77d9b` as Git tree `89e6bf99e6af56f3e826a81abc30ea4dd49fe76e` |
| Local image | `sha256:5a0c429d1d4b7860930c2521d7ae4f51bc9500ab66e4c3351b3da3d5c6f3b537` |
| Installed files | 383 Git files and 35 compiled staff assets. The sorted file-to-SHA-256 map had digest `9e8f83574640d51d1e0d9a6c15447621992a2b161c54baf8f31ebe3ccd545296`. |
| Upgrade | `op-handoff-7b64e4efb3a2` verified the package before and after both migrations. The run record had SHA-256 `2c7e1fb4a9ad5eac19290b3d070d6addfe2fd01f074ce118889181936ea6f230`. |
| Fresh installation | `op-native-0a20daacd85a` ran Frappe 15.128.0 and openPractice. The test probe stayed outside the application directory. No ERPNext installation, external EHR or live integration was needed. |
| Recovery | The recovery record had SHA-256 `e7ac71551428dd7b703d49544136f3330b5b09d6e16aef4932b53dae67117b83`. |

The following controls ran in `tests/registry/bench_acceptance.py` from that tree.

- **Binding** — `verify_setup_binding` (L588) and `verify_registrar_provisioning`
  (L854) checked migration replay, one primary clinic, explicit approval and
  idempotent grants. `check_bound_patient` (L7187) exercised registration,
  readback and denials for the other two users.
- **Restore** — `check_backup_replay` (L2977) authenticated two encrypted database
  backups and refused plaintext. The first encrypted file retained its exact
  hash after import. Eight quarantine probes returned HTTP 503. A forced
  post-schema failure and successful retry left quarantine in place. The
  worker probe was refused until release.
- **Replay** — The older backup required one signed removal and two protections.
  Replaying the same checkpoint a second time applied none. Unsigned legacy
  charge work, stale checkpoints and altered held work blocked readiness.
  The second restore used a current backup. Missing practice coverage and
  altered evidence each prevented release.
- **Isolated release** — A synthetic operator approval restored access for
  the granted user. The removed record returned 404, the revoked permission
  remained denied, and the dependent retained the parent guarantor. Delivery
  and charge work stayed held. The worker probe then ran once.

The staff site passed 96 HTTPS checks and the Chromium workflow, including
the [role change between pages](#change-of-access-between-pages). The
installed files agreed before installation, after migration, after recovery
and after the browser checks. The diagnostics checks found zero Frappe Error Log entries. Proxy log
output was empty. The runner removed the test containers and network. The
execution trace had SHA-256
`bb1ce6d4a40501b3d1e3f7be10879e3538a6236220428641f6dfb0cbfe307fc2`.

These observations extend SC-004 and the isolated part of SC-005. Hosted
T049, the T050 reviewer and data decisions, and T051 release approval remain
open.

## Paging and diagnostic evidence

On December 12, 2026 UTC, the local test change `548ad0dd568d2fec0181a0123739730a7e307ee0`
combined with `82a5544` as tree `43be7a4d6fde88cb3aac409c4ea36a51f1ed8a7a`.
Only `tests/registry/browser_acceptance.py` changed from tree `361c67e`.
The installed application sources and compiled staff assets match the
[fresh package](#fresh-package-and-encrypted-recovery).

**Why the test changed.** In the native `89e6bf9` trace, the two queue reloads
finished before the 26 overdue items were created. The test checked a revoked
grant on **Load more**, but never followed a valid cursor at line 989.
The revised test seeds the overdue work first. It compares the complete ordered
lists across both reloads, checks for missing and duplicate references and
verifies the first and last entries are visible together.

**Local UI result.** Chromium 159.0.8154.6 ran the compiled Flutter interface
with intercepted responses. The browser showed 25 items and then two more
on each reload. A simulated `refresh_search` cleared the stale page. Reload
showed only the assigned work. Browser storage and service worker checks passed.
Three negative controls demonstrated that the test rejects overlapping pages,
a missing overdue item and a repeated cursor. The result file `ui-queue-43be7a4.json`
has SHA-256 `ad1dfac1fd86b5fb3a341c214102eda2914af42bed7bf1cb8a90dacd7938f8d4`.

**Limits.** The intercepted UI run excludes login, cross-practice authorization,
server audit and routing. The [earlier native permission check](#change-of-access-between-pages)
remains separate. The first multi-site setup reused an existing practice owner
and stopped at the uniqueness check. The corrected setup used an unassigned
synthetic account. A workstation restart interrupted testing. No final result
was recovered for the corrected proxy run or the revised native browser run.
R-PR-03 still needs a nonempty proxy and application log sample for this package
and separate deployed observations. Hosted T049 and T050 sign-off remain open.

## Corrected assertion counts and live owners

The earlier count attributed nested assertions only to the enclosing test.
Matching each line to its innermost function in the original `179bd31` trace
found all 21 in nine helpers. That raises the observed count from 611 to 632.
The later `d4fbf94` trace had the same 21 plus the unvisited paging guard at
`browser_acceptance.py:988`.

For `89e6bf9`, the native trace `op-native-0a20daacd85a` and a fresh run of
36 portable tests cover 649 distinct assertion lines. Of 81 mapped functions,
80 returned under observation. The remaining server helper,
`assert_audit_evidence`, has caller evidence only at
`bench_acceptance.py:8402,8433`. In the directly traced functions only the
paging guard at line 989 lacked a hit. The map `registry-scope-89e6bf9.json`
has SHA-256 `778fbf68a1ccbd06aa5640a31b6141c39123d7e24e574ff5eb9db3e006360000`.
Line execution establishes neither full branch coverage nor owner acceptance.

All 76 IDs, including the original 30, match the [task and owner table](traceability.md).
**23** rows explicitly assign a live effect to another owner. The previous
count omitted PR-15-L340, where Feature 1 covers unlinking and the hold while
Messaging owns the live check. The following groups count each such row once.
Use the named owner's evidence or an approved disposition for each effect.

| Owner of live evidence | Scenarios | Count |
| --- | --- | ---: |
| Messaging or statements | PR-05-L63, PR-05-L67, PR-15-L272, PR-15-L336, PR-15-L340, PR-15-L348 | 6 |
| EHR link or revenue cycle | PR-11-L147, PR-15-L320, PR-15-L360, PR-15-L368, PR-15-L372, PR-15-L388, PR-15-L392, PR-15-L424 | 8 |
| Finance or agent authorization | PR-15-L276, PR-15-L280, PR-15-L284 | 3 |
| Patient gateway and work inbox | PR-15-L288, PR-15-L316 | 2 |
| Administrative appointments | PR-15-L324, PR-15-L364 | 2 |
| Agent enrollment | PR-15-L328 | 1 |
| Revenue cycle finalization | PR-15-L400 | 1 |

## Held mail and original guarantor assignment

On December 12, 2026 UTC, local code `8db03889919a6ae41c128234b652801803cbf440`
combined with `82a5544` as tree `8dba1b8863433c14ed8e7035e9581920917b6541`.
Six synthetic cases in `tests/registry/test_contact_holds.py` exercise the
[delivery and review contract](contracts/registry-api.md#party-communication-instructions)
through the registry resolver. The tests use SQLite for graph queries,
supply edge and pair states as inputs and substitute Frappe storage and audit.
The snapshot check reads the registry projection for an active synthetic EHR link.

**Regression.** The tests against `548ad0d` failed once. Review of a letter
held under implicit self-guarantee accepted a later explicit assignment to
the same party. The review now returns `action_held` and preserves the
original work and relationship. A new request uses the current assignment.
An unchanged implicit assignment still allows review when the recipient
confirms their own alternate address.

| Ratified cases | Registry result | Evidence still needed |
| --- | --- | --- |
| PR-05-L63 and PR-15-L272 | The resolver selected only the confirmed alternate for the patient and self-guarantor. The earlier native check at `bench_acceptance.py:6522` selected that guarantor's alternate for their child's statement. | The statement owner verifies the actual destination and suppression of home mail. |
| PR-05-L67 | A voicemail request and retry returned the same hold without a destination. A separate voice call remained permitted. | Messaging verifies that the reminder leaves no voicemail. |
| PR-15-L336 and PR-15-L340 | A linked party's restriction blocked the recipient's home address without sharing the alternate. An incomplete disposition failed. After release, a fresh request used the recipient's own home. The original letter needed its named reviewer's approval. A later restriction reopened it. | Messaging verifies suppression and routing. Independent review of all acts remains separate. |
| PR-15-L348 | The old and new letters had distinct holds. A disposition missing the new letter returned `incomplete_disposition`. Open and retained protections preserved `no_home_mail`. A separate local instruction carried the same flag without importing an address. | Messaging verifies delivery suppression. The EHR owner verifies EB-06 receipt. |

In the earlier isolated run `op-native-0a20daacd85a` on `89e6bf9`, linked
postal work was reviewed **before** the split. The split checks used email
(`bench_acceptance.py:6226–6238, 6275–6277, 6299–6321, 6357–6363`).
The new postal cases need a fresh native run. No letter, reminder or EHR
message was sent in the portable tests.

The local and combined code trees each passed 726 distinct Python tests and 21 Desk tests. One Unix
permission test and four live provider tests were skipped on Windows.
The local report `contact-holds-8dba1b8.json` has SHA-256
`994117d3cca9abc696993e3b304bc5e4735b3113e0ae15da20815b0c59eed4ac`.
The cross-check verified 44 test references across the 23 live obligations
against the new portable results and the earlier isolated trace. Each live
effect still needs evidence from its owner or an approved disposition.

### Appointment observations in the earlier isolated run

For PR-15-L324, `bench_acceptance.py:7209–7218, 7248–7265, 7303–7319`
verified the parent relationship, ordinary booking, retry and progression to
wrap-up. For PR-15-L364, `browser_acceptance.py:951–975` verified that a
future booking blocked a pending signature and survived retry. Both records
stayed active and the same work reference returned. These are observations
on `89e6bf9`. The scheduler owner still needs to demonstrate cancellation
or rebooking followed by fresh eligibility checks and confirm live handling.

### Same-day retirement check

The portable follow-up on December 12, 2026 UTC tested PR-15-L364 and
[PR-15-L412](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L412-L414).
Local code `7793a36936c82d34d8d0bfb6cf88cd93ca12ea8a` combined with `82a5544`
as tree `c1c063a69fb65839243465c7de8e9c4c0f2306f1`.

Two regression cases failed against `8db0388`. The query looked only at days
after the practice date. At 18:00 in Denver, both an 18:01 booking and a
legacy 19:10 booking with an offset were missed. The corrected check uses
one clock reading for the practice date, local time and dependency evidence.

- After a booking appeared between comparison and signature, the comparison
  no longer offered a decision. Submitting the earlier comparison returned
  `future_appointment`. The work request named the proposer. Both records
  stayed active without a gateway handoff.
- A refreshed scheduling fixture placed the booking on the staying record.
  Review became available. A separate uncharged visit still blocked retirement.
  With a cancelled future booking absent from the fixture, an earlier slot
  alone did not block review.
- The check treats an unreadable same-day slot as blocking. For a repeated
  or skipped wall minute, the check uses the later possible instant. A local
  UTC timeline check covered every minute on March 8, March 13 and November 1
  in Denver using both plain and offset minute formats. All 46,080 comparisons
  and 48 invalid-slot checks passed.

The four new tests are in `tests/registry/test_decline_retirement.py`.
Both local and integrated trees passed 730 distinct Python tests and 21
Desk tests. The five skips matched the [held mail run](#held-mail-and-original-guarantor-assignment).
The report `booking-retirement-c1c063a.json` has SHA-256
`33a79e70b966b969f1269b4ec1b25eaaba25ccb976c8add9c134aa887a9a140c`. The test supplied scheduling
rows and intercepted work creation. Native database locking, durable work
creation on this revision and staff cancellation or rebooking remain open.

### Own-record routing and nonhuman roster entries

The local `verify-roster-routes-c1c063a.py` check used the same
`registry/authority.py` bytes as the earlier isolated run. It tested 60
synthetic rosters in both orders. Twenty selected an independent human,
six selected the one-person route with an eligible outside accountant,
18 waited for an accountant and 16 waited for independent review.
The paired orders had identical routing and roster evidence.

| Cases | Registry evidence | Remaining owner check |
| --- | --- | --- |
| PR-15-L276, PR-15-L280 and PR-15-L284 | Neither an alias nor an agent sponsored by that identity supplied independence. A missing or conflicted accountant kept the one-person route closed. | Finance and agent authorization verify write-offs, refunds and their final audit. |
| PR-15-L288 and PR-15-L316 | The check excluded an affected reviewer or accountant. In the earlier isolated `bench_acceptance.py:6669–6730` coverage case the proposer waited for a peer or the one-person route. An eligible accountant saw and acknowledged the notice. | The patient gateway and work inbox verify the actual address proposal, representative decision and role audit. |
| PR-15-L328 | In the earlier isolated `verify_nonhuman_roster` check at lines 340–384, adding sponsored agent and integration fixtures left the party set unchanged. Their human grants failed and attempts to attach a party failed. | The actor service verifies enrollment through its own entry point. |

These controls do not exercise financial activity, gateway commands or
live enrollment. Each owner still needs to verify their operation.

### Own-record authority after the proposer changes roles

On December 13, 2026 UTC, private code `1bf6b14` offered a one-person
coverage decision after the proposer's role changed from front desk to
manager. The decision succeeded and created a notice. This contradicted
the [registry API](contracts/registry-api.md) rule on acting capacity at line 83.

The same five-file correction passed on the standalone registry
`64fb10b` and combined candidate `edf78b1`. The queue checks signed
proposal metadata in a batch without opening patient values. Pending decisions
and proposal retries compare the original proposer, role and office
or practice scope with current authority. Restoring the original grant
requires no change to the proposal. Replaying a completed decision
under unchanged authority returns the existing summary.

A local test exercised 43 registry API calls against each candidate using
simulated Frappe sessions and synthetic records in SQLite. A changed role
or a change in either direction between office and practice scope kept
approval on hold. Without an eligible accountant the request waited.
After restoration, one coverage proposal recorded the patient and staff
roles and created one notice. It survived reopening and only the assigned
accountant acknowledged it. An eligible peer decided the second proposal.
Replaying both decisions preserved two decisions and one notice. The
practice audit verified 27 events.

For [PR-15-L288 and PR-15-L316](traceability.md), synthetic
permissions exercised the routing and decision eligibility functions.
The only eligible staff member needed an independent outside accountant.
The affected representative was ineligible to confirm their own authority.
The qualified peer was eligible. The coverage API refused both unrelated payloads.
The patient gateway and work inbox still own actual address and proxy
decisions, provenance, notification and escalation. Neither was activated.
Native validation of these revisions, hosted T049, all eight T050
dispositions and T051 approval remain open.

## Reissued facts and unresolved charge work

### Charges after a split or ledger change

On December 12, 2026, four synthetic tests exercised the [charge safeguard](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L228-L234)
and [duplicate correction rule](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L249-L252).
The fixture in `tests/registry/test_charge_reconciliation.py` uses the registry
resolver, SQLite and synthetic Frappe and ledger inputs.

- **PR-15-L320** first receives the old encounter after unlinking, before
  review. It creates assigned work. Redelivery returns the same work.
  Early release fails. The test supplies the reviewed pair decision and
  releases only the named work before checking normal finalization.
- **PR-15-L372, L392 and L424** distinguish two facts, preserve the earlier
  filing deadline on retry and escalate only the due item. If the ledger
  stops listing the charge, a new reference for that date still returns
  the saved hold or both matching holds. An unrelated day remains clear.
- **PR-15-L388** follows the original encounter on the staying patient
  across a changed fact reference and service date. The work calls for a
  fresh read, void or credit, and rebilling. Another encounter stays clear.
  A retraction on the inactive duplicate updates pointers only.

Three of the four tests failed against `7793a36`. The handoff returned
`normal_finalization` where billing still required a hold. The handoff now
consults the same saved decisions before allowing finalization. The original
first-arrival check passed on both revisions.

Local code `71626b645adbf93c6194e119bf36f58d73173a45` and its combined
tree `766d20a5c32ea7cd9d6d82920be91bed589606a3` with `82a5544` each passed
734 distinct Python tests and 21 Desk tests. The five previous skips
remained unchanged. The new Frappe assertions in `check_link_boundary_effects`
and `_verify_billing_holds` compiled. Their isolated execution is pending.
The local result file `charge-reissue-766d20a.json` has SHA-256
`3069d8761a4c3324a009aed85100b291c3ed4b47fb0f098d0eb1aaea81e120fd`.

### Registry evidence for EHR and revenue cycle owners

The following observations come from the earlier isolated run
`op-native-0a20daacd85a` on tree `89e6bf9`. Line numbers refer to that
version of `tests/registry/bench_acceptance.py`. The local review checked
the saved trace, both split controls and the portable results above.

| Case | Registry observation | Evidence still owned by the downstream feature |
| --- | --- | --- |
| PR-11-L147 | Lines 5351–5431 released Monday's synthetic claim once after a Wednesday death. Thursday remained blocked even with prior approval. | Payer transport and processing of the earlier service. |
| PR-15-L320, L372, L392 | Lines 5785–5794 and 5820 held same-date facts, including a new reference and a retry after unlinking. The first arrival after unlinking is covered separately above. | The EHR fold, revocation and republication with changed references and service details. |
| PR-15-L360 | Lines 5795–5810 recorded a conflict between active links, escalated it and refused retirement. A separate local test exercised eight active or pending combinations with matching or different targets. Only active links queued snapshots. Different targets produced one assigned conflict even in reversed order. | Preservation of the real pending request and continued delivery of EHR facts. |
| PR-15-L368 | Lines 5236–5243 allow retirement with a synthetic claim in flight. | Continued processing of the open claim on its original patient. |
| PR-15-L388, L424 | Lines 5270–5287 and 5545–5595 recorded the correction and retraction work, retained the hold after escalation and blocked billing. | The EHR read, actual void or credit and subsequent rebill. |
| PR-15-L400 | Lines 5826–5860 and the isolated controls `op-diag-85b6d3b080c7` and `op-diag-27480c564579` distinguish signed release of named work from restoration of history alone. A separate pair stays protected. | Revenue cycle finalization of the released work. |

All [23 live obligations](#corrected-assertion-counts-and-live-owners)
remain assigned. These results do not complete the hosted upgrade, openChart
ratification or the T050 release review.

## Change of access between pages

The 2026-12-12 UTC local follow-up to [the future appointment case](#future-appointment-and-duplicate-work)
used code `0429d90` combined with `82a5544` as tree `89e6bf99e6af56f3e826a81abc30ea4dd49fe76e`.
The disposable Frappe run `op-diag-b9efefb6b68e` used synthetic staff and bookings.
The 383 files from Git and 35 staff web assets matched the installed copy.
The combined file manifest had SHA-256 `9e8f83574640d51d1e0d9a6c15447621992a2b161c54baf8f31ebe3ccd545296`.

1. In `tests/registry/bench_acceptance.py`, the disposable manager seeded
   26 overdue items for a different reviewer. The booked pair stayed separate.
2. In `tests/registry/browser_acceptance.py`, `verify_queue_scope_change`
   checked that the first 25 results included another reviewer's overdue work.
   The fixture removed the manager grant while retaining retirement access.
3. **Load more** returned HTTP 409 with `refresh_search`. The previous
   reference and **Load more** disappeared. **Reload work** showed only
   assigned work, including the original hold. The fixture restored the grant.

The widget test in `apps/registry_staff/test/identity_reviews_test.dart`
first reproduced the old reference remaining on screen. It now checks the
retry omits the old page token. All 50 widget tests and static analysis
passed. The isolated run passed 96 HTTPS checks, the browser workflow and
diagnostics. The refresh occurs on a server response. This test does not
establish immediate removal on an idle screen. [T050](tasks.md) remains open.

## Future appointment and duplicate work

The local 2026-12-12 UTC run covered FR-010 and the registry side of
[PR-15-L364](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L364-L366)
and [PR-15-L412](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L412-L414).
Local code `f2a2efdb4bd1eaa7366e440025af387396c80133` combined with `82a5544`
as tree `d4fbf940ec29ba2ce1fa44c566e81f9e2dcfb84d`.
See [staff instructions](quickstart.md#find-a-blocked-retirement-after-reloading).

| Check | Observed result |
| --- | --- |
| Competing booking | In `tests/registry/browser_acceptance.py:916–975` an independent signer compared and confirmed the records. The registrar then saved a 09:10 appointment for the duplicate. Approval returned 409 with `future_appointment` and a work reference distinct from the relationship review. |
| Retry and reload | Reloading the comparison returned no signing proof or decision controls. A new proposal was refused with the same work reference. Both records stayed active with unchanged revisions and parties. The saved appointment matched the original response, including its patient and time. |
| Queue scope | In the same file at lines 978–1008 the proposer reloaded the workspace twice. The work reference, reason, owner and due time agreed across both reads. Only the seven allowed work fields were present. A different practice ID and an unauthorized caller each produced 403. |
| Protected audit | In `tests/registry/bench_acceptance.py:1839` the server fixture found one open hold, one saved appointment and two attributable refusal events. No retirement event existed for the duplicate. The practice audit verified. |
| Recovery | A separate in-memory exercise refused changes to either participant, practice, owner, reason, type, state and due time, plus a missing item and an extra unsigned item. The earlier snapshot stayed quarantined. The intact snapshot verified twice with the same checkpoint. |

Before the change the three granted Flutter cases could not find the queue.
The updated view passed the 49-test suite and static analysis. Four queue
checks also passed at 360 × 740 with long references. Removing revocation
clearing, pagination continuity or the read-only guard in temporary copies
failed the corresponding test. The restored tests passed.

The isolated Frappe 15.128.0 run `op-diag-9b62a4ccb235` used the same base
image as the receipt run below. The pinned Flutter build changed two of the
35 web assets. All 418 files matched their expected hashes before and after
applying the build and test files to the disposable copy. The install,
migration, 96 HTTPS checks, Chromium and diagnostics passed. The run removed
its temporary containers and network. The portable runs passed 718 distinct
Python tests and 21 Desk tests. Four live provider checks remained skipped.

The 76-row index adds both browser functions to L364 and L412. Of 80 mapped
functions, 79 returned under tracing. The audit server helper still has
caller evidence only. The trace reached 625 assertion lines and missed 22,
including the queue's extra-page guard. A separate Flutter test covered
pagination using two synthetic pages. The index has SHA-256
`113560bfba5213e87f74540050ccd5c093b04fb7846238678347ce9b09bfb73b`.

The earlier approval exercise still ages a different booking at
`bench_acceptance.py:5202`. The new case leaves its booking intact.
Cancellation and rebooking remain with the administrative appointment owner.
The older Desk **Cancel** button only closes the booking form. Hosted T049,
independent T050 decisions, release approval and openChart ratification
remain open.

## Scenario execution and final removal receipt

On 2026-12-12 UTC, local code `0c2983bbaba29dcecad64d9f6ffbb4eb4404e8c6`
combined with `82a5544` as tree `179bd31559f8a4554d76163b2ad371d96400d59f`.
The source map used spec tree `d631feac31b2523a131e1a8f823e2122c7fefc15`.
The [earlier 30 scenarios](https://github.com/opensoft/openPractice-spec/blob/de65b804297fc5875ca016a2aceab789e47a0412/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md)
all have the same titles in the 76 at `748903b`. Five moved from lines
170, 174, 185, 189 and 196 to 171, 175, 188, 192 and 207 respectively.
Only the scenario at the original line 189 changed its wording. PR-13-L192
now requires the final receipt to explain which shared facts were kept and why.

| Scenarios with a mapped assertion reached | Portable only | Isolated site only | Both | Total |
| --- | ---: | ---: | ---: | ---: |
| Original titles | 7 | 16 | 7 | 30 |
| All ratified titles including the original 30 | 9 | 42 | 25 | 76 |

The run matched each ID to its title, task and owner in [traceability](traceability.md).
Of 78 distinct functions in the updated map, 77 returned under tracing,
including 36 portable tests. The server helper `assert_audit_evidence` has
only caller evidence at `bench_acceptance.py:8343,8374`. The separate
protected-document checks ran nine edit and delete challenges and four
missing-material checks. For PR-08-L112 use the two tests at
`test_patients.py:33,43` described in the [fixture update](t050-fixtures.md#session-desk-and-registry-identity-checks).
The table below still reports the earlier revision.

The [corrected count](#corrected-assertion-counts-and-live-owners) includes
21 nested assertions for 632 observed lines. Shared tests can exercise
several scenarios. For SC-001, 23 rows
still assign live behavior to other owners. For example, PR-15-L364 reaches
a 409 and a work item for a future appointment. The test ages that booking
at `bench_acceptance.py:5173`. Staff rebooking or cancellation remains unproved.

### What the user saw after removal

In `tests/registry/browser_acceptance.py:1150–1168` the signed removal receipt
matched the refreshed scope. Chromium checked the tombstone reference, removal
of the patient role and patient audit values, and the backup retention notice.
The receipt explained that the guarantor role still uses the shared identity
and that a separate guarantor relationship still needs the account and contact.
The removed name was absent, its patient lookup returned 404 and the dependent
kept the same parent as guarantor. This covers PR-13-L192 and part of L196.

The Flutter test at `apps/registry_staff/test/lifecycle_test.dart:285–300`
checked the receipt after a stale review and a retry. In disposable copies,
omitting a removed item, a retained item or a reason failed the test each time.
All 45 widget tests passed before the omissions. After restoring the source,
the focused receipt test passed again. Static analysis was clean. The staff
files matched the combined tree.

### Local run and limits

- Isolated run `op-diag-e8f6e19a3dc2` used Frappe 15.128.0 on image
  `sha256:756d007ab422478680bdfea28c1a736c8e3841c3680c766fa09f5c8302d3beef`.
  The disposable copy included test changes. All 418 files matched expected
  hashes before and after the overlay. A fresh install, migration, the claim
  batch test, 96 HTTPS checks, Chromium and diagnostic checks passed. No
  disposable containers or networks remained.
- 717 distinct Python tests passed on Windows and 29 on Linux. One Linux
  permission test was additional, giving 718 distinct passes. All 21 Desk
  tests passed. Four live openHR and QuickBooks Time tests were skipped.
  After isolating the authority test's mock imports, all 24 import orders
  of the authority, coverage, audit and split-review modules passed.
- The local line log has SHA-256
  `5c6b1de413244f81782c4334d1ab1e37c1ba74638a4adeb621e2ded78e733a43`.
  The scenario index has SHA-256
  `d67b10fe5c3241f8f867f34c88962045bb90883b45e5f34427f525ef8b59e551`.
  No live payer submission or hosted upgrade ran. Hosted T049, named T050
  reviews, T051 and openChart ratification remain pending.

## Tested revisions and results

| Input | Observed result |
| --- | --- |
| Spec | Registry documentation based on `b96bfc8bbb66ebafc64668fe00daba0ff3745005`. |
| Installed package | Application tree `faf40400dd549fd42eda198ab03969d61164cd44`. It combines code main `82a5544feb313d789034b9d74bd57ea7fdf77d9b` with local `eac73cf`. Base image `sha256:756d007ab422478680bdfea28c1a736c8e3841c3680c766fa09f5c8302d3beef`. Package manifest SHA-256 `acfa312dcec61c36e9dee04bf23f065d5fcefb26dc921dde16adf7e31d1760e3`. |
| Tests | Local test commit `bfe2b8ec505d38fe01056ba1fa7a515043827751` on `4d334870bbe3b724a982a36f713c8f81a891d70f`, combined with the same main to produce tree `3671703de598b255d4a66f344970531f808f0e4d`. Only `tests/registry/bench_acceptance.py` differs from the installed tree. Its SHA-256 is `2d363eef9cb2aed2095daa7d55287ea486f1955bf5a168a2380de11683eec0af`. |
| Portable tests | 695 distinct Python tests and 21 Desk tests passed. Five Python skips covered one Unix permissions check on Windows, three live openHR cases and one live QuickBooks Time case. The suites overlap. The sorted Python test inventory has SHA-256 `d83f4193af3a6ed7ebfc7e871b80fe56307773a733227e6f26e0432516eec0fe`. Historical EHR and draft Thread schemas are test inputs. |
| Fresh disposable site | `op-diag-de0049e8ebd4` passed migration, 93 HTTPS checkpoints and Chromium 159.0.8154.6. The browser exercised registration, ALF telemedicine, wrap-up, draft reload, download, cross-practice denial, grant revocation and restoration. The mixed result of 24 accepted and one rejected claim used simulated reports. |
| Diagnostics | The console, page, HTTP and Frappe log checks passed with zero Frappe Error Log records. Proxy output was empty. The marker detector also passed 39 probes and a clean control. The runner verified disposal of the four containers and private network. |

The local portable record is `registry-portable-3671703.json` (SHA-256
`155508f4b2de78993bf29a370c625a5ed8ac2e2f54a7a4ea2f70ac7c0c06aa2a`). The native runner
`diagnostic-r50run1.py` has SHA-256
`56318db14052b8dae05026104587e4aba01c41f7e7a563436c8688626d5406f0`. Its HTTPS output digest is
`316ced67dafd25fc687fe4e34ab40b0a0ef8521d42fce242870b3b32060d3053`.

## From guarantor verification to release

Paths in this table start at `src/open_practice/` in the combined tree. The
claim controller is `open_practice/doctype/openpractice_claim_batch/openpractice_claim_batch.py`.

| Decision | Implementation | Acceptance check |
| --- | --- | --- |
| Reuse or distinguish a party | `registry/api/v1.py` at 396 and 476, `_register` and `_verify_guarantor` | PR-15-L264 and L268 exercise two named sessions, an exact match with a separate patient, the verifier's evidence, retry and the dependent's unchanged assignment. |
| Preserve other roles | `registry/lifecycle.py` at 26, 85 and 135, `allows_activity`, `_other_roles` and `_create_role_work` | PR-15-L428 and L432 retain history. The death case leaves separate open guarantor and EHR link reviews. |
| Check date at preparation and release | `registry/sessions.py` at 271, `prepare_mock_billing`, and `site.py` at 48 and 101, `_registry_link` and `load_site_registry_identity` | PR-11-L147 wraps Monday and Thursday before a retroactive Wednesday death. Only Thursday has prior approval. The retry and release for Thursday fail. Staff can still prepare Monday after deactivation. These are effective service dates. The test does not change the machine clock. |
| Verify the subscriber again | `billing.py` at 219, `prepare_test_batch`, and the identity lookup above | `_check_subscriber_substitution` (5362) selects a different eligible patient with matching name, birth date and sex. Both submits fail. `_assert_release_refused` (5349) verifies the draft, unchanged binding and absence of a frozen billing record, PHI snapshot, file digest or case link. |
| Reconstruct and restrict access | Claim controller at 236, 305 and 377, `_can_read_frozen_batch`, `registry_batch_permission_query` and `_read_frozen_pair`. `registry/audit.py` at 694, `verify_practice` | Restoring the original mapping releases the same draft with its own coverage version. Two downloads match byte for byte and match the frozen SHA-256. `check_frozen_claim_pages` (3940), `check_frozen_claim_office_scope` (4001) and `check_mixed_claim_readback` (4852) cover pagination, office grants and mixed results separately. |

The test file contains one G0008 service on 2025-06-02 with Z23 and ISA15
`T`. The roster and POS 60 are fixtures. Neither establishes a payer rule.
The test compares the mock chart target with a seeded marker. The separate
mismatch control showed that the mock can still export with a different
retirement marker. An authoritative EHR identity check, openChart ratification,
the approved Colorado inputs, a Novitasphere upload and real correlated 999
and 277CA reports remain outstanding.

## Reading the scenario table

For the local Frappe 16 run on `8516d7c`, use the
[updated test locations and results](t050-controls.md#registry-checks-on-8516d7c).
The table here keeps the earlier locations and the scope of each observation.

Test paths start at `tests/registry/`. Unqualified functions are in
`bench_acceptance.py`. Lines refer to the combined test tree. The inventory
check matched each case and title to the ratified source, each portable test
to a passing test ID, and each bench or browser helper to a static call path.
The native results describe the whole run. A function reference alone cannot
prove that every branch executed or that every downstream effect occurred.

A separate HTTPS probe `op-diag-f91d4636afc5` ran PR-08-L112 with the same
package and test inputs. The local runner `diagnostic-r50near1.py` (SHA-256
`cf360aee7c7480d0743ea3bedba1f6416c798fa3d903a98ecd66b96f4f897983`) used
`check_distinct_guarantor` (6757) to establish two exact candidates. One
changed surname letter with the same given name and date of birth returned
no candidates, score or selection token in either search mode. The exact
readback, role rows, identity edges, dependent and audit check stayed intact.
The lookup uses equality on a normalized name key and birth date in
`registry/patients.py` (197) and `registry/guarantor_registration.py` (17).
This supplemental case is separate from the 93 checkpoints.

| Case | Test and starting line | Observed scope or remaining boundary |
| --- | --- | --- |
| `PR-01-L6` | `check_registry_api` (L7415)<br>`check_bound_patient` (L7102) | A named registrar registers and reads an administrative patient on standalone Frappe. |
| `PR-01-L10` | `test_patients.py / test_unknown_and_clinical_fields_never_enter_demographic_projection` (L86) | The registry rejects clinical fields at the demographic boundary. |
| `PR-02-L21` | `check_payer_identity_projection` (L4097) | Staff retain reported identity and pronouns. Payer output excludes both. |
| `PR-02-L25` | `test_patients.py / test_optional_reported_identity_is_not_inferred_from_administrative_sex` (L58) | Omitted reported attributes remain unset. |
| `PR-02-L29` | `test_patients.py / test_single_legal_name_and_optional_reported_fields_remain_independent` (L42)<br>`check_registry_api` (L7415) | Single-name storage and registration avoid placeholders. |
| `PR-03-L36` | `check_payer_identity_projection` (L4097) | Staff read back the Spanish tag. Message rendering belongs to the communication service. |
| `PR-03-L40` | `test_patients.py / test_unknown_and_clinical_fields_never_enter_demographic_projection` (L86) | The field whitelist refuses sexual orientation and sex assigned at birth. |
| `PR-04-L47` | `test_contacts.py / test_revised_postal_address_keeps_the_original_version_and_dates` (L37)<br>`check_contact_history` (L7624) | A move retains the previous address and its dates. |
| `PR-04-L51` | `test_contacts.py / test_second_preferred_phone_splits_the_first_and_audits_both` (L54) | A second preferred phone changes the earlier preference with audit evidence for both. |
| `PR-05-L63` | `check_confidential_communication` (L6398) | The delivery decision selects the alternate destination. No statement is sent. |
| `PR-05-L67` | `test_privacy.py / test_prohibitions_outrank_alternates_and_apply_only_to_their_channel` (L59) | Voicemail is refused even with an alternate number. The calling service owns delivery. |
| `PR-06-L74` | `check_guarantor_assignment` (L6834)<br>`check_guarantor_role_read` (L6902) | Staff see a parent assignment. The role reader receives only the scoped guarantor projection. |
| `PR-06-L78` | `check_guarantor_assignment` (L6834) | Replacing a parent with self preserves the historical assignment. |
| `PR-07-L93` | `test_coverage.py / test_overlap_same_priority_on_boundary_is_refused_without_new_data` (L179) | The boundary-day priority conflict fails without inserting coverage. |
| `PR-07-L97` | `check_claim_coverage_history` (L4340)<br>`_verify_coverage_release` (L4390) | Frozen references retain both prior coverage versions. Stale approval blocks release. |
| `PR-07-L101` | `test_coverage.py / test_zero_coverage_and_day_boundaries_preserve_self_pay` (L74)<br>`check_coverage_history` (L7744) | The registry accepts zero coverages and preserves the self-pay interval. |
| `PR-08-L108` | `browser_acceptance.py / verify_inactive_registration` (L1031) | Chromium exposes the inactive candidate. The API refuses missing and invalid reasons before distinct registration. |
| `PR-08-L112` | `check_registry_api` (L7415)<br>`test_patients.py / test_exact_matching_respects_meaningful_accents_punctuation_and_name_kind` (L31) | The portable and bench controls distinguish name forms and accents. The separate surname probe above covers the one-letter change. |
| `PR-09-L119` | `check_native_registry_permissions` (L7529) | Native resource, Desk and report requests for registry records fail even when ordinary controls work. |
| `PR-10-L132` | `check_registry_api` (L7415)<br>`assert_audit_evidence` (L886) | The staff change carries the actor and protected before and after values. |
| `PR-10-L136` | `check_audit_boundary` (L8305)<br>`test_audit.py / test_chain_rejects_edited_event_or_truncated_database` (L194) | Verification rejects metadata changes and truncation. The [subsequent native test](t050-audit.md#additional-local-acceptance) checks Administrator edit and delete refusals. |
| `PR-10-L140` | `assert_audit_evidence` (L886) | Removing the protected value without redaction fails verification. |
| `PR-11-L147` | `check_prior_visit_release` (L5207)<br>`_check_cutoff_and_subscriber` (L5266) | After Wednesday deactivation, Monday releases once and Thursday fails even with prior approval. No payer transport. |
| `PR-11-L151` | `check_patient_lifecycle` (L5513) | The open-balance and in-flight claim markers survive. Actual amounts, statement contents and downstream processing need ledger evidence. |
| `PR-11-L155` | `check_patient_lifecycle` (L5513)<br>`test_lifecycle.py / test_reactivation_preserves_prior_inactive_service_dates` (L21) | Reactivation reopens the same booking while the historical gap stays ineligible. |
| `PR-12-L171` | `check_hard_delete_removal` (L2821) | A second authorized decision releases the eligible synthetic removal. |
| `PR-12-L175` | `check_hard_delete_eligibility` (L2702)<br>`browser_acceptance.py / verify_inactive_registration` (L1031) | A historical chart link blocks removal. The browser continues with deactivation. |
| `PR-12-L179` | `check_hard_delete_eligibility` (L2702) | A concurrent hold wins before commit. The original role and revision remain. |
| `PR-13-L188` | `check_hard_delete_removal` (L2821)<br>`test_redaction.py / test_signed_redaction_removes_patient_value_and_key_and_keeps_other_role` (L77) | Patient-only values and keys are removed with a signed tombstone. |
| `PR-13-L192` | `check_hard_delete_removal` (L2821) | The receipt explains backup aging. No early physical deletion is claimed. |
| `PR-13-L196` | `check_hard_delete_removal` (L2821)<br>`test_redaction.py / test_signed_redaction_removes_patient_value_and_key_and_keeps_other_role` (L77) | The eligible patient role is removed while shared guarantor data remains. |
| `PR-13-L200` | `test_hard_delete.py / test_missing_unknown_malformed_or_expired_history_stops_removal` (L42)<br>`check_hard_delete_eligibility` (L2702) | Missing or indeterminate lifetime activity prevents deletion. |
| `PR-14-L207` | `test_synthetic_fixtures.py / test_repository_manifest_passes` (L22)<br>`test_synthetic_fixtures.py / test_rejects_invalid_scope_dates_audit_and_dependency_values` (L25) | Fixture checks reject invalid scope and dependency facts. Human data clearance stays open. |
| `PR-15-L264` | `check_guarantor_reuse` (L6349)<br>`check_prior_visit_release` (L5207) | Verification reuses the existing party, keeps the dependent relationship and attributes the match to the verifier. |
| `PR-15-L268` | `check_distinct_guarantor` (L6757)<br>`_check_subscriber_substitution` (L5362) | The coded distinct registration creates another party. Matching demographics do not authorize substituting that patient at release. |
| `PR-15-L272` | `check_confidential_communication` (L6398)<br>`test_privacy.py / test_restriction_follows_patient_to_guarantor` (L23) | The restriction follows the parent into the guarantor role. The statement owner must verify actual delivery. |
| `PR-15-L276` | `check_own_coverage_review` (L6559)<br>`test_authority.py / test_another_eligible_human_owns_the_review_even_if_an_accountant_exists` (L71) | A peer decides a protected change. Finance owns write-off execution and its final audit. |
| `PR-15-L280` | `test_authority.py / test_linked_alias_and_their_sponsored_agent_do_not_supply_independence` (L94)<br>`test_authority.py / test_agents_block_the_alternative_only_with_an_independent_or_unknown_sponsor` (L115) | Neither a linked alias nor a sponsored agent supplies independent authority. Live financial routing stays separate. |
| `PR-15-L284` | `test_authority.py / test_missing_or_conflicted_accountant_keeps_the_act_held` (L83)<br>`check_own_coverage_review` (L6559) | The one-person path waits without an eligible accountant. Registry commands cannot execute refunds. |
| `PR-15-L288` | `check_own_coverage_review` (L6559)<br>`test_authority.py / test_missing_or_conflicted_accountant_keeps_the_act_held` (L83) | The review and accountant notice path runs on a coverage proposal. Patient-app proposal execution belongs to the gateway. |
| `PR-15-L292` | `check_owner_link_recording` (L3680)<br>`test_owner_links.py / test_record_accepts_only_factual_ownership_and_provenance` (L19) | Factual ownership includes provenance and grants no extra staff authority. |
| `PR-15-L296` | `check_owner_ending_review` (L3407) | A conflicted owner cannot decide an ordinary ending directly. |
| `PR-15-L300` | `check_owner_link_recording` (L3680) | The first-owner exception is used once across competing writes and later endings. |
| `PR-15-L304` | `check_owner_ending_review` (L3407) | A dated ending yields scoped notices and accountant acknowledgement. |
| `PR-15-L308` | `check_owner_error_fallback` (L3543)<br>`check_owner_link_changes` (L3598) | Correcting another owner's link retains independent decisions and acknowledgement work. |
| `PR-15-L312` | `test_authority.py / test_only_grant_holders_count_but_the_notice_evidence_keeps_everyone` (L75)<br>`check_own_coverage_review` (L6559) | Only qualified grant holders count. The notice retains roster evidence. Actual refunds remain outside the registry. |
| `PR-15-L316` | `test_authority.py / test_affected_representative_cannot_supply_an_independent_decision` (L123)<br>`check_own_coverage_review` (L6559) | Representative conflicts exclude the actor. The gateway owns the actual representative decision. |
| `PR-15-L320` | `check_link_boundary_effects` (L5668) | A repeated same-date fact after unlink remains held against the prior charge. |
| `PR-15-L324` | `check_bound_patient` (L7102) | A staff parent books a routine session with the ordinary scheduling grant. |
| `PR-15-L328` | `verify_nonhuman_roster` (L314) | Sponsored entries create no party and cannot use human grants. Enrollment belongs to the roster service. |
| `PR-15-L332` | `check_linked_role_guard` (L5884) | Named comparison, verification and link approval preserve the separate parties. |
| `PR-15-L336` | `check_linked_safeguards` (L5974)<br>`test_privacy.py / test_inherited_flags_protect_delivery_using_only_the_recipients_alternate` (L37) | Group restrictions apply without borrowing someone else's alternate destination. |
| `PR-15-L340` | `check_linked_safeguards` (L5974)<br>`check_split_disposition` (L6180) | A mistaken link does not route mail to a different party. Delivery needs a new permitted decision. |
| `PR-15-L344` | `check_mistaken_retirement` (L4967) | A second reviewer declines retirement. Both roles remain active while the split is protected. |
| `PR-15-L348` | `check_safe_link_ending` (L6080)<br>`check_split_disposition` (L6180) | Contact restrictions and held work survive the split. Messaging and the EHR own actual receipt. |
| `PR-15-L352` | `check_duplicate_retirement` (L5065)<br>`check_survivor_billing` (L5382) | An independently retired duplicate leaves the survivor and its link intact. The new mock visit bills once. |
| `PR-15-L356` | `test_duplicate_retirement.py / test_active_link_precedence_and_pending_withdrawal` (L38)<br>`check_duplicate_retirement` (L5065) | Active-link precedence prevents retiring the linked patient. |
| `PR-15-L360` | `test_duplicate_retirement.py / test_conflicting_authoritative_targets_are_preserved_for_ehr_review` (L46)<br>`check_link_boundary_effects` (L5668) | Conflicting known targets stay protected for EHR review. The EHR owns actual resolution. |
| `PR-15-L364` | `test_duplicate_retirement.py / test_current_appointments_uncharged_visits_and_unbilled_charges_block` (L55)<br>`check_duplicate_retirement` (L5065) | A future booking blocks retirement. Live rebooking belongs to the scheduler. |
| `PR-15-L368` | `test_duplicate_retirement.py / test_in_flight_claim_and_balance_can_stay_on_the_retired_record` (L60)<br>`check_duplicate_retirement` (L5065) | An in-flight claim can remain on the retired role. Subsequent payer processing is outside this decision. |
| `PR-15-L372` | `check_link_boundary_effects` (L5668)<br>`test_dependency_boundaries.py / test_existing_charge_dates_require_two_record_owners` (L49) | Same-date charges with separate owners create reconciliation work. Live EHR duplicate resolution remains separate. |
| `PR-15-L376` | `check_linked_role_guard` (L5884)<br>`check_linked_safeguards` (L5974) | Transitive links carry restrictions and own-record conflicts and guard against a second patient role. |
| `PR-15-L380` | `check_safe_link_ending` (L6080)<br>`check_linked_safeguards` (L5974) | Own-link decisions retain independence and protections. Financial write-offs remain outside the registry. |
| `PR-15-L384` | `check_linked_role_guard` (L5884) | A second patient role is refused with attributable review work. |
| `PR-15-L388` | `check_retired_encounter_charge` (L5185)<br>`_verify_billing_holds` (L5460) | A correction or retraction on the original encounter holds charging. Live EHR reread and void or rebill remain external. |
| `PR-15-L392` | `test_dependency_boundaries.py / test_new_resource_cannot_bypass_same_date_charge` (L59)<br>`check_link_boundary_effects` (L5668) | A new reference on the same date cannot bypass reconciliation. |
| `PR-15-L396` | `check_safe_link_ending` (L6080)<br>`check_split_disposition` (L6180) | A signed ending creates owned pair review work and retains applicable safeguards. |
| `PR-15-L400` | `check_split_disposition` (L6180)<br>`check_link_boundary_effects` (L5668) | Independent disposition is scoped to the compared pair and named charge work. |
| `PR-15-L404` | `test_same_person.py / test_alternate_path_survives_ending_one_edge` (L32)<br>`test_split_reviews.py / test_alternate_path_creates_no_crossing_pairs` (L64) | An alternate path keeps the group connected and creates no crossing pair. |
| `PR-15-L408` | `check_linked_safeguards` (L5974)<br>`check_safe_link_ending` (L6080) | The linked conflict still governs protected decisions after unlink. |
| `PR-15-L412` | `check_duplicate_retirement` (L5065)<br>`test_duplicate_retirement.py / test_current_appointments_uncharged_visits_and_unbilled_charges_block` (L55) | Changed activity invalidates the comparison and keeps the role protected. |
| `PR-15-L416` | `test_split_reviews.py / test_dependency_disposition_requires_every_item_and_ready_history` (L43)<br>`check_link_boundary_effects` (L5668) | An incomplete work inventory or missing charge history cannot release the hold. |
| `PR-15-L420` | `check_safe_link_ending` (L6080)<br>`check_link_boundary_effects` (L5668) | Overdue reviews appear in the manager queue while restrictions stay in force. |
| `PR-15-L424` | `check_link_boundary_effects` (L5668)<br>`check_retired_encounter_charge` (L5185) | The filing threshold escalates charge work without automatic release. |
| `PR-15-L428` | `check_patient_lifecycle` (L5513) | Ordinary departure preserves the dependent account, contact history and relationship. Real balances remain with the ledger. |
| `PR-15-L432` | `check_patient_lifecycle` (L5513)<br>`_check_cutoff_and_subscriber` (L5266) | Distinct assigned work covers the recorded roles and peer markers. Death does not silently reassign the dependent. |

## Combined registry and claims checks on 1700731

On December 15, 2026, the local Frappe 16.65.0 test installed the private
candidate on a fresh site with synthetic patients and staff. The release
owner has not selected this revision. The [hosted upgrade on 535c0bf](quickstart.md#isolated-qa-on-535c0bf)
and recovery results apply to their original image pair.

| Input | Revision or SHA-256 |
| --- | --- |
| Code | `1700731fe15efd807d24da8b618d73da14ffb1b7` |
| Spec under test | `3dd6e463a301090c3218b7c2f5422c6af0304f4d` |
| Local assembly | `6d6ed7b56af6b7c96b38f96b0d2b54891ae90959` |
| Source bundle | `00685bf4c9c563989991ada4696092f66a5a4b83cd8aea47f575e1af9a35aefd` |
| File manifest | `2214f87099faa7c7e229184b30e0aef4d94e12aa29b68c4da963b08150ded88a` |

**Package correction.** An earlier claims API check used a staff build from
before the scheduled coverage fix. Its results cover the API alone. The
combined run matched all 417 packaged sources against Git and all 35
staff files against the build from the unchanged Flutter sources at
`1c77d63`. The web application and its build marker changed. The verified
staff JavaScript digest is
`7dec831dead68aa13daef08bc25c9349982b878255557a3875e5ac9013d38544`.

**FR-002 and PR-07-L97.** A registrar edited a scheduled coverage version
and reopened the dated view. The correction preserved the current policy,
the secondary policy and the prior version. A separate synthetic claim
case retained the original coverage references and frozen file after a
correction. These tests use different patients.

**Claim results.** The 25-claim fixture included a number shared by two
accepted claims. One of those claims also had a second reference. Two
audited HTTPS sessions returned the same 24 acceptances and one rejection.
Both withheld the conflicting numbers and retained a separate unique
number. A biller in a different practice received HTTP 403. Replaying the
simulated 277CA preserved the recorded 999 and 277CA hashes. Desk retained
the results across reload. Keyboard selection opened the accepted case
before reload and the rejected case afterward. Removing the evidence
role hid the results while the batch stayed readable. Restoring the role
returned the action. Live payer acceptance remains open.

**Test coverage.** Linux passed 1,154 tests. The same four live openHR
and QuickBooks Time checks remained skipped. The native run passed 103
standard HTTP checks, the additional claim result check, 32 Chromium
checks and 18 diagnostic controls. All 196 timed actions completed.
The slowest took 3.451 seconds.

The 76 registry scenarios still reference 72 controls. All 34 mapped unit
tests passed. The HTTP, browser and caller records support the remaining
scenarios to the extent each recorded step ran. The 542-file inventory
includes one new reconciliation test file. Checks for 125 fixture markers
and the existing member identifier pattern found no matches in the 46
web files. The [data review](t050-fixtures.md), independent review,
eight risk decisions and release approval remain open.

The local evidence index `split-b12-r86-evidence-1700731.json` records
the underlying receipt hashes and coverage limits. Its SHA-256 is
`2eb6b47eab1f6344b6ad3af297f06392ab76f8d683317cfce81c8373a328201d`.

## Coverage and guarantor reviews on 301c5b6

**December 15, 2026 Pacific. Local synthetic evidence for FR-002 and FR-011,
tasks T023, T026 and T028.** The [detail flags and decision rules](contracts/registry-api.md#coverage-and-guarantor-review-decisions)
apply to local code `301c5b610e8bddec65c3733c193a414c70e1f559`, tested with
spec `3dd6e463a301090c3218b7c2f5422c6af0304f4d` under private assembly
`079d2b252b59c82fd7d671ecd74a0bf225e39f2e`.

- **Scheduled correction on the earlier `1700731` package.** A staff member
  proposed a change and a second reviewer approved it. The independent
  review kept the member identifier masked. Dated reads showed the original
  coverage before the start, the correction through the end and no coverage
  the next day. All three versions remained in the history.
- **Outdated coverage on `301c5b6`.** On `1700731` a competing approval
  left a stale proposal pending with no way for the assigned reviewer to
  reject it. The new test in `tests/registry/test_authority.py`,
  `test_only_current_reviewer_can_dismiss_stale_coverage_without_applying_it`,
  failed before the fix and passed afterward. On Frappe 16.65.0 a reviewer
  closed the stale case in Chromium. Two retries returned the same decision.
  A conflicting approval failed. The audit retained one approval and one
  rejection. The queue emptied without a change to the patient revision or
  coverage history. In a separate case, `verify_stale_coverage_rejection`
  in `tests/registry/browser_acceptance.py` checked the effect of an
  intervening guarantor approval.
- **Decision matrix on `301c5b6`.** All 18 authority tests passed. A separate
  function test covered 27 combinations of request, route and proposal
  state. Changing only the proposed guarantor’s party revision or legal
  name blocked approval while preserving the eligible reviewer’s option
  to reject. In each of the 18 eligible cases, retries with a different
  patient party or office failed. Restoring the original values returned
  the recorded result. Each case retained one decision. Nine cases without
  an independent reviewer or eligible accountant stayed pending. The test
  used a synthetic roster and mocked storage, audit and proposal inputs.
  The native checks above supply the database and browser evidence.

The local receipts below can be verified against their SHA-256 digests.

| Receipt | SHA-256 |
| --- | --- |
| `split-b12-r87-scheduled-1700731.json` | `6b50a376b7f507051d4c083965eea0d5fc516d4a5ed750cbbf9a9dea41d15729` |
| `split-b12-r88-evidence-301c5b6.json` | `a4dde9429f85e389ae5e2a5167d490cf7ac3503b1a565b5fa7377420909f2183` |
| `split-b12-r89-subject-301c5b6.json` | `a6443cb2fed4de84aa8b3f9b9b08ecdaa9aa22b6fd9ca9cf1b3824bd2d39fada` |

## Remaining acceptance work

- **SC-001** requires reconciliation of partial controls, original failing and
  passing test evidence, and downstream owners. The table records current
  controls. A fixture setup failure does not count as a product regression.
- **SC-002 and SC-003** have isolated audit, authorization and lifecycle evidence.
  Keep the [eight risks](security-review.md#t050-local-registry-and-claim-evidence)
  open for named decisions and the data review.
- **SC-004** has local staff, encrypted restore and migration recovery evidence.
  The release owner still needs the exact accepted package and deployed checks.
- **SC-005** retains the [earlier isolated upgrade](quickstart.md#packaged-isolated-t049-for-the-mixed-format-session-desk-candidate).
  The [isolated QA run on 535c0bf](quickstart.md#isolated-qa-on-535c0bf)
  covered the Company binding, registrar grant, denials, source restore,
  migration replay and running digest. It used code `091bca7`. The later
  local changes need separate qualification if selected. T049 still needs
  formal acceptance. T050 and T051 remain open.
