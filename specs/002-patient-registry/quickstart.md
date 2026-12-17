# Quickstart: Verify Administrative Patient Registry

These are the target commands and evidence sequence for the build handoff. Task IDs identify the harness and suites that implement them. Run only against operator-approved disposable synthetic sites.

## 1. Prepare standalone registry

1. Check out the paired `002-patient-registry` leg revisions and record the ratified spec SHA. Resolve the code base and lock runtime inputs under `code/deploy/registry/` (T001–T003). Verify actual Frappe and Python, DB/Redis image digests, and Flutter versions.
2. In the bench, use `bench --site "$REGISTRY_SITE" install-app open_practice` and `bench --site "$REGISTRY_SITE" migrate` on the fresh site. Confirm `bench --site "$REGISTRY_SITE" list-apps` shows Frappe and openPractice only. The harness configures QA HTTPS, encrypted data/log policies and disposable credentials.
3. Use the `code/tests/registry/` fixtures to create two distinct practices, opaque office IDs, named registrar, reviewer, restricted staff and read-only auditor identities, and zero live downstream integrations. Include an eligible outside accountant fixture only for the corresponding authority cases. Mark every identity, datum and case as synthetic.
4. Verify session login and explicit grants. Open the same-origin Flutter app. Search, register, edit history, deactivate and reactivate. Test inactive and cross-role search, scoped reads, protected denial, holds and audit. Demonstrate link, split, independent review, duplicate retirement and hard deletion with both passing and refusal fixtures.

## 2. Run evidence suites

For [v0.2.0](../../releases/v0.2.0.md), verify the exact code and spec revisions and match the approved target image digest and installed manifest to the protected QA job. Use `code/.github/workflows/registry-v16-qa.yml` with the v0.1.1 source in `code/deploy/registry/runtime-v16-lock.yml`. The job runs `code/deploy/registry/run-bench-tests.sh --published-v16 "$TARGET_DIGEST" "$APP_MANIFEST"` on the isolated runner. The default `registry-qa.yml` suite covers Frappe 15 separately.

Use `bench --site "$REGISTRY_SITE" run-tests --app open_practice` for framework integration tests and run `flutter test` in `code/apps/registry_staff/`. The harness runs the same generated request/response fixtures, paused two-transaction tests and hosted browser cases. Capture the test IDs and RED/GREEN evidence against each [traceability row](traceability.md). Verify T-14 chain commitments, scoped redaction and denial of bypasses. Exercise encrypted backup and failed-migration recovery, then restore a snapshot taken before deletion and revocation. Reconcile the restore feed and authorization before opening access. [Security review](security-review.md)

## 3. Rehearse the v0.1.1 upgrade and recovery

1. On a disposable synthetic site, verify a fresh installation. On a separate v0.1.1 source site, complete signup and setup. Record the setup, office and verified Company identifiers in restricted QA evidence. Confirm an encrypted backup and a recovery point before migration.
2. Apply the selected Frappe 16 candidate and replay the migration. Verify one registry practice and office binding, the same Company link, and stable patient and handoff counts. Verify the configured idle policy after setup and again after replay.
3. Confirm that setup alone grants no registry access. Grant a named registrar scoped access and repeat search, registration and lifecycle checks in Flutter. Verify denial for an unassigned user and for another practice. Check the audit trail and disabled outbound actions.
4. Restore the source backup in isolation. Compare the practice, Company link, patients and handoffs with the source. Record the exact revisions and digests, recovery point, operator, independent review, retention decision and release-owner decision. Repeat hosted smoke and recovery on the exact promoted assembly before any approved release. Record source package verification separately.

The alpha.1 to alpha.2 rehearsal and the candidate reports below retain their original release scope. A changed artifact requires fresh qualification.

### Isolated QA on 535c0bf

**December 14, 2026 Pacific. The technical rehearsal passed. T049 remains open.**
The run used private assembly `807841dd1c2f2d2a265ec746d5cb885c0f10218f`,
code `091bca7099d14e3ca68332ce2ff25f44fc5831ce` and spec
`3dd6e463a301090c3218b7c2f5422c6af0304f4d`. All data was synthetic.
This run is separate from the December 13 API rehearsal below.

| Stage | Running image digest |
| --- | --- |
| Pre-registry signup and recovery | `sha256:85b53a8949d8e83e0239078cc4663e2f8d474784e8f1bf7281a2bb4dc0938e42` |
| Migration, replay and browser tests | `sha256:535c0bf0e0880f5ac4c0ffd322c046c1a0a477cd259bf39c401235d8b277dd0d` |

The source ran Frappe 16.65.0. Of 181 source application files, 177
matched `606466c` after normalizing line endings. Four came from QA staging.
A group practice verified email in the private inbox after a manual queue
flush and saved one openHR Company binding.

1. **Recover before switching.** QA authenticated three AES-256 archives.
   All three altered copies failed authentication. With the source offline,
   a separate database and cache restored the setup, Company reference,
   saved T-13 result, frozen claim digest and both file markers. Maintenance,
   quarantine, muted mail and scheduler pause stayed on. QA verified the
   separate protected configuration and encrypted archives before switching.
2. **Upgrade twice.** The same bench switched to the published target.
   The first migration created one registry binding. Replay preserved the
   practice, primary office, clinic and Company identifiers. The independent
   registrar grant followed migration. The setup account gained no patient
   access. All 451 application files and 46 mounted web files matched.
   The 45 public files matched over HTTPS. The private build marker returned 404.
3. **Exercise the registry.** Chromium used the Flutter registration,
   edit, deactivate and reactivate flows. Four browser contexts preserved
   patient identity, the edited preferred name and both status changes.
   The assigned reviewer opened a pending case. Patient search, patient read,
   case list and case detail each returned 403 for the setup-only owner and
   the other practice's registrar. The second practice's own list returned
   200 and the unrelated case returned 404 in that scope.
4. **Reuse the guarantor and run sessions.** Separate staff verified and
   registered the same party. The parent relationship and account survived.
   Contact and coverage changes required two additional office grants,
   both disabled after the test. Exact duplicates required a recorded
   decision. Clinic and assisted living each ran in person and by telemedicine.
   All 24 timestamps survived reload. Session end left billing on hold.
   Each wrap-up recorded one `ready_for_billing` transition. All four
   repeated wrap-ups were refused. No new billing cases appeared.
5. **Reopen setup.** The target scheduler delivered five more messages to
   the isolated inbox. Solo and group owners completed email verification,
   practice details and review without operator invitations. After the first
   solo Company write lost its reply, retry found the same request and one
   Company. The original owner returned through the fixture Keycloak issuer.
   Provider invitation resumption, switching, sign-out and access-request-only
   behavior passed. Solo email return preserved the office and Company.

The bench used six namespace policies and no public route. Registry testing
used loopback HTTPS. Signup used loopback HTTP with a TLS issuer. No
unexpected destinations appeared in the established TCP samples. Short
connections can fall between samples. QA stopped the five signup services
left by the launcher and confirmed the test listeners closed. The final
audit chain counts were 139 and 5. The session histories and recovery
files still matched. The journal and key storage were disposable.

**Automatic shutdown, December 14, 2026 Pacific.** At 9:29 p.m. the
five pods were running with the recorded images. At 9:34 p.m. the same
pods had reached their four-hour limits. Kubernetes reported
`Failed / DeadlineExceeded` for each pod. All seven containers had
terminated, the last at 9:34:07 p.m. The restart counts had not changed
between the two observations. The deadline ended the temporary runtime
after the tests had finished.

The namespace and six network policies remained. The resource check found
no Deployments, ReplicaSets, StatefulSets, DaemonSets, Jobs, CronJobs,
Services, Ingresses or persistent volume claims.
The three local encrypted archives and checkpoint still matched their
recorded SHA-256 digests. Both protected files were present. QA left them
encrypted and did not repeat the restore after shutdown. The earlier
restore used disposable storage. Long-term recovery and resource cleanup
remain unverified.

| Restricted QA evidence | SHA-256 |
| --- | --- |
| `split-b12-r65-hosted-535c0bf.json` | `d7f6ab487ab49b1aa4b2b0f6b5c16b63ff5e177035125be5a28ce7b135a0c383` |
| Source checkpoint `recovery/checkpoint.json` for `openpractice-t049-cfc8-qa` | `402bc188aed5d73242e84f6c0876779064f94d756170cfcbfc31ca43d5e4082e` |
| [`split-b12-r66-data-535c0bf.json`](t050-fixtures.md#isolated-qa-on-535c0bf) | `310927c1a5b1dadaac8eb8d754fef04202c90abb2500cffae0429b482cbf9b42` |
| `split-b12-r72-shutdown-535c0bf.json` | `f9d433aee8bf3c9af73e601ba900da8bfbeb99b173c599ac9bd0076dcaa1219b` |
| `split-b12-r71-fixtures-091bca7.py` | `9705120a6c0122d0410e56b58f632b7c5ddefeaa970190b04874709a616a1aae` |
| `split-b12-r71-fixtures-091bca7.json` | `87d284a45b4458929982393754cd9703496174bf730bb774a95878c9adff6d00` |
| `split-b12-r71-results-091bca7.md` | `e18a218a045ce3c69ec0b6f2fe04c94ba7484e78ae43db24822cb7c1a4a8118f` |

QA retained the synthetic setup, office and Company references
separately under user protection. The release owner still needs to confirm
the exact source and target. Record the named operator, independent security
reviewer and cleanup disposition. The [T050 decisions](security-review.md#isolated-qa-on-535c0bf)
remain open. T051 requires qualification on the promoted assembly.

### Hosted T049 rehearsal on the selected image pair

On December 13, 2026, a synthetic Group practice completed the upgrade in isolated AKS QA. The operator used a private HTTPS route. The running image digests below matched the selected images on the backend, proxy and site initializer. The separate recovery backend and initializer ran the source digest.

| Stage | Code | Running image digest |
| --- | --- | --- |
| Signup and source recovery | `606466c36947509fe1b96d357788ad969f83a2f3` | `sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806` |
| Registry upgrade | Build `cf86`, local combined commit `f477e48f57ceda107687f4562acf30e35d14a7e4`, tree `9db1ca95ea6b874b2df7e055d2729d5709c76909` | `sha256:60f851774b1a3fcd9a5d3560734293411324d3a758161aa36c8a2d1a0eeb21af` |

The run used spec `0745edb6a49b939dda6a5e3ef2dbfabb6172ee4d`. The build record ties the target to source archive SHA-256 `23d1dbe8744ceac60820b1802ed72a8eccf4ba6592b3aa10c3f4b21c154ea7e7`. An offline comparison matched all 366 packaged source files in that archive to the target tree. The separate build record is included in the receipt index below.

| Check | Hosted observation |
| --- | --- |
| Signup | The owner verified the work email in a private test inbox after a manual queue flush. Reload preserved the connection to one openHR Company. |
| Recovery | The operator closed the source and verified three encrypted archives. Five transferred checksums matched. A separate database and Redis restored the setup, Company reference and both file markers with maintenance, paused scheduling, muted email and recovery quarantine in force. |
| Migration replay | The route returned 503 before migration and after the second run. The binding stayed stable across both runs with one practice, one primary office, one matching clinic and the original Company link. |
| Named access | After the synthetic grant, the registrar searched, registered and read the synthetic patient through the API in Chromium (200). Search and read each returned 403 for the setup-only owner and the second practice's registrar. The latter could search their own practice (200). |
| Audit and disposal | The scope digest stayed constant at sequences 0, 1 and 5. The grant prefix survived. The subsequent cleanup receipt supersedes the initial resource hold. Both namespaces, all three disks and the temporary recovery directory were removed. |

The first two records identify hosted run `op-t049-20261213-2320-d8ab`. The third identifies the earlier `cf86` build.

| Record | SHA-256 |
| --- | --- |
| `split-hosted11-results-20261213.json` | `3f5a13575423f2753b350424aaa7d9ba6d0c8a363ccccda1b444b4c59dca0b39` |
| `split-hosted11-cleanup-20261213.json` | `cc9504c55f2624a6bee8f708bfae536f874fdf94dde53e37f15add9b304c27e1` |
| `isolated-t051-f477e48/qualification-proof.json` | `a414988bdfbb5beb946fd254f5bd626f5ac198da49f41c135d646a1ffa200e9e` |

**Scope of the December 13 run.** These receipts establish the hosted API rehearsal for this earlier pair only. See [the later isolated run](#isolated-qa-on-535c0bf) for the browser checks and remaining review. For the next supervised run, retain the restricted setup, office and Company identifiers and the names of the operator and security reviewer. Record each of the following on the same upgraded site.

1. Search and register through Flutter, repeat the lifecycle smoke and confirm the saved state after reopening.
2. Use an authorized account to locate and open a synthetic review case. Check that neither the setup-only owner nor the other practice's registrar can discover the case in a list or retrieve it directly. Repeat both patient denials.
3. Verify that no registry traffic reached live systems throughout the test. Keep the outbound traffic observations and the audit verification with the running image digests.

The synthetic grant carries no release authority. T050 still needs risk dispositions and data review. T051 requires fresh smoke and recovery on the exact promoted assembly before release approval.

## Initial local build evidence

The registry code branch fast-forwarded from the seed to reviewed code main `99f4f614d6283db9c4bc9d7ccd6e2a9f2dfb1a8b`. Main has staffing and adapter modules and does not yet package an openPractice site app. The first test-first increment adds minimal Frappe app metadata and the internal authorization decision for trusted named staff grants. The [pushed handoff](https://github.com/opensoft/openPractice-spec/commit/60ad5e65e4e87a5a3e1ae8c5f2dd4fcde4b44c0d) continues to govern this work.

Native Python 3.12 recorded RED before the module and metadata existed. Two additional fail-closed tests reproduced grants with unknown active state and incomplete office scope before the guards were tightened. GREEN is 17 registry unit tests. Eight existing offline staffing and loopback adapter tests also passed against their current published schema. The wheel check verifies packaged resources and import. Frappe bench installation, HTTP authorization and CSRF, database tests and deployments still need separate verification on the pinned runtime. T002, T003, T006 and T010 remain open.

## Pinned authorization bench evidence

GitHub Actions passed the feature-branch run on code `7cb47fbdb5791d27d1425720c63fe4a025357de0`. A disposable internal Docker network ran Frappe 15.128.0, Python 3.11.18 and Bench 5.31.1 with the locked MariaDB and Redis images. The fresh site installed and migrated successfully. Its application list contained exactly `frappe` and `open_practice`. [Run 46332700202](https://github.com/opensoft/openPractice-code/actions/runs/46332700202/job/141565948814)

- The database fixture loaded the four registry scope and grant tables, verified the two practices and the named staff grants, and refused revoked and wrong-scope access using persisted state.
- The HTTP fixture used real Frappe login cookies and CSRF validation. It verified authorized staff access and refusals for guest, setup-only, unscoped System Manager, wrong-practice or office, revoked grant, API-key transport and raw DocType access. The probe is injected only into the disposable bench and exercises the app's authorization adapter.
- The same run passed 26 portable tests. To repeat the bench independently on Linux with Docker, run `bash deploy/registry/run-bench-tests.sh` from the code leg. The runner provisions synthetic services and cleans them up at the end.

This records authorization-foundation evidence. The patient API, audit, the remaining secure bench configuration and the integrated alpha.1-to-alpha.2 smoke still have their own acceptance tasks.

## Audited v1 patient API increment

The pinned Frappe bench passed for code `d5a1eba184f8eb968ac8ad4c71ce4810bfde1369`. Frappe 15.128.0, Python 3.11.18 and Bench 5.31.1 ran with the MariaDB and Redis images from the runtime lock. A fresh installation and migration, 49 portable tests, and the actual HTTP and audit acceptance all passed. [Passing run](https://github.com/opensoft/openPractice-code/actions/runs/46335591469/job/141575084157) · [Missing-API RED](https://github.com/opensoft/openPractice-code/actions/runs/46334358865) · [Replay privacy RED](https://github.com/opensoft/openPractice-code/actions/runs/46335238881)

- `search_candidates` returns exact current patient matches in the caller's scope and uses encrypted, short-lived, session-bound handles. Creation requires practice-wide search authority and the registration grant for the target office. The API holds an unreviewed matching nonpatient party for later identity review. Scoped staff can still search their authorized offices.
- `register_patient`, `read_patient` and `update_patient` enforce current authorization, closed administrative fields, revision checks, and safe command replay. A retry returns only the opaque patient identifier and revision. The bench exercised the self-guarantor default, absent coverage, wrong-scope and raw-access denial, stale revisions and conflicting retries.
- The audit chain attributes protected reads and writes to the named actor. It seals prior and new values separately and verifies each published checkpoint against the owner-local anchor. The bench detected altered events, deleted audit values and truncation. Missing anchor tests withheld read results and rolled back the update. Portable tests also covered indeterminate outcomes after a possible commit and anchor reconciliation.

The verified API scope is current demographics and new-party registration. Related-role discovery and reuse, dated contacts and coverage, protected identity and lifecycle actions, and sanctioned audit redaction and restore retain their own acceptance tasks. The bench used synthetic fixtures. The alpha.1 upgrade and signup-to-registry acceptance are still release gates.

## Dated contacts and coverage evidence

The pinned bench passed at code `52b6b765a14bd1717714f9831a607e91a5be0bc9`. The run verified Frappe 15.128.0, Python 3.11.18, the pinned database and cache, fresh installation and migration, and 69 portable tests. The test-only commit first reproduced the missing `change_patient_fact` RPC after the prior acceptance passed. [Hosted RED](https://github.com/opensoft/openPractice-code/actions/runs/46339710953) · [Passing hosted run](https://github.com/opensoft/openPractice-code/actions/runs/46340100086/job/141589481665)

- Through real staff sessions, dated phone, email and postal changes preserved earlier values. Dated reads verified the old and new postal address, an email deactivation and reactivation, and the old and new preferred phone. The encrypted audit values captured both the promoted and demoted phone preferences.
- Coverage corrections kept the original version ID, member data and recorded dates. The API refused an inclusive same-priority overlap and identified its opaque conflicting fact ID within the patient's scope. A committed change appended one local event with the affected dates. Retrying did not append a second version or event.
- Historical reads recorded the disclosed version IDs in the audit chain. The bench verified encrypted before and after values, scoped denials, revision fences, safe replay and rollback when the audit checkpoint was missing.

The initial coverage API supports self subscribers. Governed non-self subscriber relationships, guarantor changes and confidential communication instructions remain tracked separately.

## Practice setup binding evidence

The pinned Frappe 15.128.0 bench passed on code `15bdc4efdc1d47179b270888b311662a5c384703`. The four binding tests reproduced the missing adapter before implementation and passed as part of the 73-test registry suite. [Binding commit](https://github.com/opensoft/openPractice-code/commit/15bdc4efdc1d47179b270888b311662a5c384703) Â· [Pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47606163053/job/145945099828)

- The bench seeded a synthetic pre-registry practice setup with an existing fictional openHR Company link. The registry upgrade patch created one opaque practice, organization party and primary office. A subsequent migration and two replays preserved the same identifiers and the original office, legal entity and Company connection.
- Saving a second synthetic setup as connected through the normal Frappe document hook created a separate practice and office. Neither the migration nor the save hook created any roster entry or staff grant.
- The bench granted a named registrar access separately. Real versioned HTTP calls searched, registered and read a synthetic patient in the bound practice. The setup-only account and an account scoped to another practice were both denied.

The fixture exercised the patch in a disposable combined application. The later bench run below exercises the actual provisioning command. The release checklist still requires the exact qualified alpha.1 upgrade and a hosted browser run from signup through registry registration.

## Offline registrar provisioning on the migrated setup

The test-first run on code `b0b3e09` reached the migrated synthetic setup and stopped at the missing provisioning command. The pinned Frappe 15.128.0, MariaDB and Chromium suite passed on `11f956a`. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47750084332/job/146400668743) · [Passing suite](https://github.com/opensoft/openPractice-code/actions/runs/47750446326/job/146401809088)

- Migration and replay preserved the practice, office, entity and Company link. The server resolved the primary office from the saved registry binding. Onboarding and migration issued zero registrar grants.
- In the disposable synthetic site, the trusted offline operator applied an explicit approval for an existing named human registrar. The checkpoint advanced by exactly one event. Audit readback identified the approving roster, recipient roster and issued grant IDs, and verified the independent anchor. The same approval returned the same receipt. Reassigned or overlapping approvals, self-approval, cross-practice identities and use from an HTTP request were refused.
- The authorized registrar searched for, registered, read, deactivated and reactivated synthetic patients through the versioned API using the issued grants. The registration grant held only for the primary office. Setup-only and second-practice sessions could not search or read the bound practice's patient. The staff Chromium suite passed.

This completes the disposable-bench provisioning and binding implementation evidence for T045. The later [published-image rehearsal](#rehearsal-with-published-image-digests) reconciles the implementation with the exact approved source. T049 tracks the dedicated hosted rehearsal.

## Hosted setup readback before the registry upgrade

On December 7 UTC, all five PracticeLab app deployments were ready on image `sha256:ee4794e9f7c5d0b643a678f1bc63aa19e08246b5ee4e68ca7f2a3e0dba87885c`, which the QA overlay pins for code `606466c`. A read-only Frappe check found exactly one known synthetic setup with the office, legal entity and openHR Company fields required by the registry adapter. Its connection status was `Company connected`. The running site reported Frappe 15.128.0 and Python 3.11.18. The registry schema was absent. [QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610) · [Persistence source](https://github.com/opensoft/openPractice-code/pull/29)

The published PracticeLab Patch 1 records code `c6f1d49` and image `sha256:dfdcdb6b3785d3ea61abbbbe0189b38382a5bbf3307d4dfaa4b23e3bf8fe2e52`. The earlier registry integration candidate `11f956a` included the published Patch 1 source and diverged from the live persistence branch after their common ancestor `d777162`. The readback proves the observed setup shape, and the exact alpha.1 source and dedicated upgrade rehearsal still need qualification. [Patch 1 release](https://github.com/opensoft/openPractice-code/releases/tag/practicelab-qa-2026.12.04-patch.1) · [Historical source comparison](https://github.com/opensoft/openPractice-code/compare/606466c36947509fe1b96d357788ad969f83a2f3...11f956a7bd1623454d4e4ff76072a1333ddb656d)

Azure Container Registry readback confirmed that the two Linux amd64 manifests still exist. Successful build `cf3n` produced `apps/open-practice@sha256:ee4794e9f7c5d0b643a678f1bc63aa19e08246b5ee4e68ca7f2a3e0dba87885c` for the deployed `606466c` baseline. The earlier Patch 1 manifest resolved independently to its recorded digest. Use the release-approved source revision and corresponding manifest when running the exact-image rehearsal for T045. [Deployed image record](https://github.com/opensoft/Opensoft-Tenant/pull/610) · [Patch 1 image record](https://github.com/opensoft/openPractice-code/releases/tag/practicelab-qa-2026.12.04-patch.1)

### PracticeLab QA source reconciliation

Combined code `ea63ef0ba5290fe084f3f03a746cb6b7d179f4c7` includes the registry and frozen Colorado claim candidate at `2738eb9` and the deployed PracticeLab source at `606466c`. The pinned Frappe and Chromium run passed 153 registry tests, 22 billing and X12 tests, synthetic staff registration and role reuse, protected session-desk access, and the mock openChart handoff to a frozen 837P with correlated synthetic reports. The PracticeLab run on that same merge passed scheduling regressions, saved procedures and staffing results, self-service setup, Keycloak access, and openHR Company creation, linking and retry. [Registry acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47757846879/job/146425179944) · [PracticeLab acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47757846837)

The existing acceptance includes fresh installation and the registry migration with synthetic fixtures. T049 still requires the signup-to-registry rehearsal on the approved dedicated site, with the exact alpha.1 artifact and the running target image digest recorded.

### Two-version PracticeLab source rehearsal

Run `47759289568` upgraded a disposable Frappe 15.128.0 site from exact PracticeLab app source `606466c36947509fe1b96d357788ad969f83a2f3` to registry code `ac4536517637c4ebbee93ccaa931ca30371bb4f7`. The old application used the synthetic NPI route and onboarding methods with a controlled openHR result. It persisted the setup, its Company link and a completed synthetic T-13 result before the registry schema existed. [Pinned upgrade run](https://github.com/opensoft/openPractice-code/actions/runs/47759289568/job/146429731383)

- The first migration kept the exact setup record and Company link, bound it to one registry practice, primary office and organization party, and preserved the full original T-13 result. The setup-only operator had no registry roster grant and was denied patient read authority.
- The second migration kept the same registry identifiers, setup revision and staffing result. The same job passed 153 registry unit tests, 22 billing and X12 tests, Frappe database and HTTPS acceptance, and Chromium staff registration, booking, wrap-up and access boundaries.

Combined candidate `c4e4be7c3c2af39a8994252433cdf4753dcbd6fa` contains the reviewed clinic and Colorado control-range changes. Its disposable upgrade from `606466c36947509fe1b96d357788ad969f83a2f3` preserved the original setup, openHR Company link and saved T-13 record, created the primary clinic, and denied patient access to the setup-only operator. Migration replay kept the registry practice, office, organization and clinic IDs. The fresh acceptance site in the same run passed 154 registry and 22 billing and X12 tests, Chromium clinic booking, and the synthetic 837P case. The final reserved control number released once, an exhausted range produced no frozen file, and correlated synthetic 999 and 277CA reports were retained against the frozen submission. PracticeLab smoke also passed on the combined candidate. [Exact-source upgrade and registry acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47768656403/job/146459603019) · [PracticeLab smoke](https://github.com/opensoft/openPractice-code/actions/runs/47768746623)

After assisted living facility registration merged, code `9369b0c0984ce0cfea7c1ca7a3ca558e259e263d` passed the same two-version rehearsal from `606466c36947509fe1b96d357788ad969f83a2f3`. The upgraded disposable site retained the setup, Company link and T-13 result. The fresh acceptance site in the same run verified office-scoped ALF booking and agreement history and correlated the synthetic 999 and 277CA reports to the frozen Colorado 837P. The browser read back the ALF agreement and appointment after reload. [Combined registry acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47782227851/job/146503712195) · [PracticeLab smoke](https://github.com/opensoft/openPractice-code/actions/runs/47782283658)

These rehearsals use disposable sites. The [published-image rehearsal](#rehearsal-with-published-image-digests) provides the exact-source integration evidence for T045. T049 requires an approved dedicated site, the complete hosted signup and setup journey, a named registrar and the negative access checks on the running candidate. Record the approved source and target image digests and apply the [hosted audit preflight](security-review.md#hosted-upgrade-preflight).

#### Upgrade across two packaged containers

On December 7, the disposable rehearsal built separate PracticeLab images with the pinned openHR package from source `606466c36947509fe1b96d357788ad969f83a2f3` and registry candidate `39a07483b81ae09f148ad93bed1eff1637c6a7a7`. The source container completed synthetic email verification and practice setup using a controlled mailbox and Company response. The candidate replaced the source container on the same sites volume. Migration and replay preserved the setup, Company link, primary clinic, registry identifiers and saved T-13 result. A separately granted registrar registered and read back a synthetic patient. The setup-only administrator and second-practice registrar were denied. [Two-image CI acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47832520993/job/146674823695)

PR #42 merged the reviewed tree at `3da5fe4550e190b9d909a34d74532e3bf91245bb` and the automatic candidate-branch run passed the same image replacement and access checks. That run verified source image ID `sha256:f992d1aa6383e61a7ad0414a118c63232c89e2c8ed9d5ff1514357a773b53e35` and target image ID `sha256:ad32fff88efa34a1b9992d34b68cfc8d3bb374e342450ead0f47647282a9d955`. The hosted gate still requires the approved source and target registry digests, dedicated synthetic site and independent audit journal. [Code PR #42](https://github.com/opensoft/openPractice-code/pull/42) · [Post-merge acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47835152236/job/146683981654) · [Hosted preflight](security-review.md#hosted-upgrade-preflight)

#### Rehearsal with published image digests

Code PR #48 merged at `3cf765201a003cdc508af530ca3c129f413b0f24`. The runner verifies the repository digests and platform of pre-pulled published images and records the exact image IDs used. Its preflight exercised valid references and refusal of mutable tags, missing images, and platform or digest mismatches. The same code tree passed pinned fresh install and the packaged upgrade from rebuilt `606466c` source. [Code PR #48](https://github.com/opensoft/openPractice-code/pull/48) · [Fresh install](https://github.com/opensoft/openPractice-code/actions/runs/47875096265/job/146824530511) · [Source-build upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47875122643/job/146824634452)

T045 passed on December 7, 2026, after the owner selected the published `606466c36947509fe1b96d357788ad969f83a2f3` baseline for the isolated rehearsal. A fresh GitHub-hosted Linux runner pulled `acropensoftxfactoryqa.azurecr.io/apps/open-practice@sha256:ee4794e9f7c5d0b643a678f1bc63aa19e08246b5ee4e68ca7f2a3e0dba87885c`. Docker verified source image ID `sha256:3fbe21f58b996b087d76ecad6ca1dd207ee12e629982927838346bcdbb6dc271`. The runner built candidate `3cf765201a003cdc508af530ca3c129f413b0f24` as local image ID `sha256:6c97c244e3bd33df546552b7a7b2f2a484d222052de3df4e0339f1a1b565ac4b`. [T045 acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47884420579/job/146857530606)

The published source verified the synthetic prospect's work email and saved the setup, openHR Company link and completed T-13 result. The candidate migrated the same site and kept those records. Migration replay kept the registry practice, office, organization and clinic IDs. An independently approved registrar registered and read a synthetic patient on the migrated practice. The setup-only owner and second-practice registrar were denied access, and the protected audit verified. The bench also passed recovery and Chromium acceptance. T049 still requires the dedicated hosted run with its approved source and deployed target digests. [Published-image rehearsal instructions](https://github.com/opensoft/openPractice-code/blob/3cf765201a003cdc508af530ca3c129f413b0f24/deploy/registry/README.md#rehearsal-with-published-images)

The separate post-merge CI at `3cf7652` passed on attempt 2, including both recovery restores, Chromium and the Frappe and Nginx diagnostics scan. The first attempt stopped when Frappe did not create the encrypted database backup, and the verification rejected it. The rerun used the same code revision. [First attempt](https://github.com/opensoft/openPractice-code/actions/runs/47882992348/attempts/1) · [Passing post-merge job](https://github.com/opensoft/openPractice-code/actions/runs/47882992348/job/146857536169)

#### Fresh registry package on the published signup baseline

On December 12, 2026 UTC, isolated T045 run `op-handoff-7b64e4efb3a2`
used the [published source](#rehearsal-with-published-image-digests) at
`606466c36947509fe1b96d357788ad969f83a2f3` and the local
[registry package](t050-acceptance.md#fresh-package-and-encrypted-recovery).
The source repository digest was
`sha256:ee4794e9f7c5d0b643a678f1bc63aa19e08246b5ee4e68ca7f2a3e0dba87885c`.
The registry manifest identified the same configuration digest as the
December 7 runner's image ID.

The initial source check stopped before signup. The Linux Git archive had
different line endings in 162 files. A Windows Git archive of the same
revision with `core.autocrlf=true` and `core.eol=crlf` matched all 181
published files byte for byte. The target was checked separately against
the LF archive of the combined tree and the compiled web assets.
Neither image was edited during the test.

- The signup fixture redeemed a synthetic work-email link, saved the practice
  and connected a Company through a mock openHR connector. It saved a T-13
  result and froze a G0008/Z23 claim on the source.
- The source container stopped before migration. The target reused the sites
  volume and database. Both migrations preserved the setup, Company link and
  saved T-13 result. The practice, office, organization and primary clinic
  identifiers stayed stable on replay. Booked and legacy AP-10 windows survived
  a definition change. The midnight case retained its 2 and 8 RN-minute split.
- The upgraded exporter reproduced the original 837P bytes and SHA-256 after
  the roster changed. Replay correlated the simulated 999 and 277CA with the
  submission, portal reference and outbound digest. Three reconstructions
  were attributed to the biller. No file went to a payer.
- A separately granted registrar registered and read a patient. Both the
  setup owner and a registrar at another practice were denied search and
  read access. The protected practice audit verified.

The runner used the `seed`, `migrated`, `replay` and `handoff` phases in
`tests/registry/practicelab_upgrade.py`. The test containers, volume and
network were removed. Hosted T049 still needs a dedicated site and a real
Company binding on the approved images. This run did not contact Teams.

#### Isolated T049 rerun on published images

On December 8, 2026, Azure Container Registry Task `cf6f` passed on Linux amd64
with disposable synthetic services. Both images came from
`acropensoftxfactoryqa.azurecr.io/apps/practicelab-shared-qa`.
[Published image evidence](security-review.md#published-colorado-billing-address-candidate-f4a4b82)

| Phase | Code | Image digest |
| --- | --- | --- |
| Source | `606466c36947509fe1b96d357788ad969f83a2f3` | `sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806` |
| Target | `f4a4b82027cd70242167a1e79e19f2886e45a0ec` | `sha256:778e9adcd728c02b4e4ac0ac96fbff6f448d3b3e11e7f71b126191db9b01134f` |

- The source sent a synthetic work-email verification message to the isolated
  inbox. The signup flow redeemed the verification link and saved the practice
  setup with a Company in the separate openHR site.
- With the source endpoint closed, the operator scripts produced and
  authenticated a native AES-256 Frappe database backup. Before migration, the
  target matched the source SHA-256 and reauthenticated the encrypted file
  through the registry recovery verifier.
- The target migrated the same site twice. The saved setup and openHR Company
  link persisted, and replay preserved the registry practice, primary office,
  organization and clinic identifiers. The runner verified the mounted audit
  key and private writable journal. The target endpoint stayed closed until
  migration, replay and explicit release.

ACR task `cf6h` repeated signup, the openHR Company connection, backup
authentication and migration replay on the same published image pair. After
release in the disposable runner, an explicitly approved registrar signed in
over HTTPS, registered a synthetic patient and read the record back in the
migrated practice. The setup-only owner and a registrar from a second practice
were denied both search and patient read in that scope. The second registrar
could search their own practice. All three users had independent authenticated
sessions, and the migrated practice's audit journal verified after the checks.

ACR task `cf6j` verified the rollback checkpoint before upgrading. An
independent MariaDB service on the disposable runner restored the native
AES-256 source database backup and its archived public and private files
using the published source image. The restored setup, stored openHR Company
link and both file markers matched the source checkpoint. The recovery site
stayed offline under maintenance, scheduler and email holds. On the original
test bench, the target then authenticated the same backup, passed migration
replay and repeated the registrar and denial checks.

Read the runs with `az acr task logs --registry acropensoftxfactoryqa --run-id cf6f`,
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6h` and
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6j`.
Hosted T049 remains pending. The dedicated hosted site still requires runtime
digest and mount readback, hosted signup, the named registrar and both denial
checks. [Hosted audit preflight](security-review.md#hosted-upgrade-preflight)

#### Isolated operator rehearsal for the published 982ea11 candidate

ACR task `cf77` passed on the exact source and target digests in the
earlier offline T049 packet. The synthetic source verified email
signup and linked the Company in isolated openHR. The original native
AES-256 database backup authenticated. An independent quarantined
database restored the original setup, Company linkage and both file
markers. The target reauthenticated the backup, migrated twice and held
the browser gate until explicit release. The approved registrar
registered and read the synthetic record over HTTPS, the setup-only
owner and a second-practice registrar were denied, and the independent
audit journal verified. Hosted T049 remains pending.
[Published image and exact digest pair](security-review.md#published-five-site-registry-candidate-982ea11)

#### Isolated operator rehearsal for the published 05632fa candidate

The offline T049 packet pairs the published PracticeLab source based on
`606466c` with the private registry candidate `05632fa`. It passed Kubernetes
schema and isolation checks on all 16 resources in each phase. The source
render matches the previous verified packet. The target changes three bench
image references to the new digest.

| Phase | Published image digest |
| --- | --- |
| Source, `apps/practicelab-shared-qa` | `sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806` |
| Target, `apps/frappe-one-bench` | `sha256:f83e23bdd6b67e14aa3565bcfa7fe1da4b5979bd2093f158c6ae157b1a873b63` |

ACR `cf7g` passed the disposable rehearsal on both published digests. The
source completed synthetic email verification and practice setup with its
openHR Company. Its native AES-256 backup authenticated and restored the setup,
Company link and both file markers in a separate quarantined database. The
target authenticated the same bytes, replayed migration and stayed closed
until explicit release. The named registrar registered and read the synthetic
record in an HTTPS session. The setup-only owner and other-practice registrar
were denied in separate sessions, and the independent audit journal verified.

The hosted operator still needs to approve the dedicated resources and check
running digests, admission, the independent journal and private key mount.
[Exact candidate reviewer index](security-review.md#t050-review-index-for-published-candidate-05632fa)

#### Published registry candidate e3d5660

Code `e3d56602272d132d6e5885722604b38bdda8c4ae` enables all four existing
ClaimLab exporter cases in the registry CI command. The [reviewed code
change](https://github.com/opensoft/openPractice-code/pull/83) touched only the
test module. ACR build `cf7k` published the private candidate at
`sha256:b6b92889d469f499875db022ad3d4686264b07c6563d8e9ad3a1ec35d557aa74`.
It verified 366 exact packaged Git files, 35 compiled staff browser assets,
all 69 inherited image layers, and all 23 packaged tests for the exporter and
Novitas acknowledgments.

The [post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48180397321/job/147881493681) passed all 47 portable billing and exporter tests, the staff browser, migration replay and correlation of the original synthetic 999 and 277CA.

The offline T049 rehearsal uses the source in the previous table and the new
target digest above. All 16 resources per phase passed schema and isolation
checks. Compared with the previous packet, the source render is
byte-for-byte identical and the target changes exactly three bench image
references. The local assembly rehearsal confirmed code tree
`c08e7ea233b2e0a07262174daae6e703aa0230b3` and passed its naming, manifest, and
lockstep pin checks. Hosted T049 and reviewer and release decisions remain
pending.

ACR `cf7p` passed the isolated operator rehearsal on this digest. Synthetic
signup saved a Company in isolated openHR. The native AES-256 backup
authenticated and restored the setup, Company link and both file markers in a
separate quarantined database. The target reauthenticated the original backup,
replayed migration and stayed closed until explicit release. The approved
registrar registered and reopened a synthetic patient. Separate HTTPS sessions
denied the setup-only owner and other-practice registrar. The independent
audit journal verified. The earlier run `cf7n` stopped before signup because
the runner package omitted two fixture directories. The rerun included and
verified all 12 files from the prior successful context.

ACR `cf7m` restored and migrated all five synthetic sites from shared image
`sha256:6b88e820d3c2d111231fc4528397dfd8813e119228ce2cbd6abd0027fbf0ba57`.
It verified the database and both file markers at each site, all 20 cross-site
denials, the original T-13 receipt with its Redis key absent, and the two and
eight RN-minute split across midnight after replay. Replay kept the original
frozen 837P and both correlated synthetic reports. Desk refused a modified
frozen file and held reports with mismatched interchange parties. Payer test
upload and original payer acknowledgments remain pending.

#### Published registry candidate 5c7bec6

Code `5c7bec608b2951344438546973b5573838d78d72` preserves the recorded
seconds in a staffing shortfall. In the approved 09:12:30 arrival case,
the Session Desk shows 09:10 to 09:12:30 and 2.5 RN-minutes. The earlier
whole-minute 09:12 case still shows two RN-minutes. The overlapping
procedures still require two qualified RNs and 20 RN-minutes.
[Reviewed change](https://github.com/opensoft/openPractice-code/pull/84) ·
[Exact browser acceptance](https://github.com/opensoft/openPractice-code/actions/runs/48187797171/job/147907349871) ·
[Exact post-merge registry bench](https://github.com/opensoft/openPractice-code/actions/runs/48189983484/job/147914954782)

ACR build `cf7s` published the private candidate at
`sha256:e61b3a04af86792e9f179aee59fec370df97844b5da00e59cd198ee5fe66dd08`.
All 33 packaged staffing tests passed. The build matched 366 packaged
Git files and 35 staff browser assets and retained all 71 base layers.
The same 25 saved synthetic Meds Rx flu claims rebuilt the original frozen
SHA-256 and correlated both fixture acknowledgment types.

The offline hosted T049 packet passed schema and isolation validation on 16
resources in each phase. The source render stayed byte-for-byte identical.
The target render changed only the three bench image references from the
prior packet. Hosted T049 still requires the approved site and actual running
digests.

ACR `cf7u` passed isolated T049 on the published source and this exact
target. It verified synthetic signup, the linked openHR Company and the
authenticated native AES-256 backup. Independent quarantined rollback
restored the original setup, the Company link and both file markers.
The target verified the original backup and survived migration replay.
The separate HTTPS sessions confirmed the approved registrar could use
the migrated practice and denied the setup-only and other-practice
accounts. The independent audit journal verified after release.

ACR `cf7t` restored the five synthetic sites from the prior shared image,
including the database and both file markers at each site. It denied all 20 cross-site credential attempts and read the original T-13 receipt with its Redis key absent. The restored
Frappe report kept 09:12:30 and 2.5 RN-minutes after the first migration and
after migration replay. The two and eight RN-minute midnight split and the
original frozen claim with its correlated synthetic 999 and 277CA also
survived replay.

#### Published registry candidate 90b4e59

Code `90b4e59de19beecc8fffc13eef62827f140a8766` shows UTC offsets in Session
Desk staffing rows on local clock-change days. The Frappe browser case
booked a procedure spanning the fall change and showed `01:55 UTC-06:00` to
`01:05 UTC-07:00` as ten elapsed RN-minutes. Each of the two half-hour
buckets retained five RN-minutes. The case also showed the offset for a
booking inside the repeated hour. The ordinary overlap retained two
qualified RNs and 20 RN-minutes. [Code PR #85](https://github.com/opensoft/openPractice-code/pull/85) ·
[Frappe browser acceptance](https://github.com/opensoft/openPractice-code/actions/runs/48198507138/job/147944451007)

Private ACR build `cf7y` published `apps/frappe-one-bench` at
`sha256:8aff814c30618730a1e8dd311df995d8c516cdf4a6fd5d4b700ef599c74c1c3b`.
It matched all 366 packaged Git files and 35 staff assets, retained all 75
base layers, and passed 33 packaged staffing tests. A separate packaged
check verified elapsed demand and bucket boundaries across both local clock
changes. The first build `cf7x` rejected a Windows-converted source archive
before publishing. The successful build used canonical Git bytes.

The exact post-merge Frappe bench passed on `90b4e59`. Migration replay
preserved the synthetic practice setup, openHR Company link, primary clinic,
saved T-13 record and original staffing windows. It also retained the original
frozen claim and both correlated synthetic acknowledgment reports.
[Post-merge Frappe acceptance](https://github.com/opensoft/openPractice-code/actions/runs/48200066066/job/147949809565)

Hosted T049 remains pending. The earlier rehearsal packet uses the published
`5c7bec6` target. The combined candidate below has a separate local render
preview for the proposed hosted rehearsal.

#### Combined registry and standalone install candidate

This isolated build combines registry code `90b4e59de19beecc8fffc13eef62827f140a8766`
with code main `82a5544feb313d789034b9d74bd57ea7fdf77d9b`, which includes the
standalone install fix. Private ACR build `cf86` verified the local combined
tree `9db1ca95ea6b874b2df7e055d2729d5709c76909` and published
`apps/frappe-one-bench` at
`sha256:60f851774b1a3fcd9a5d3560734293411324d3a758161aa36c8a2d1a0eeb21af`.
It checked 366 packaged Git files, 35 staff browser assets, and 33 staffing
tests. All 78 base layers were retained.
[Standalone install fix](https://github.com/opensoft/openPractice-code/pull/86) ·
[Assembly baseline](https://github.com/opensoft/openPractice/pull/77)

The separate T049 preview rendered 16 resources per phase with source
`sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`
and the combined target `sha256:60f851774b1a3fcd9a5d3560734293411324d3a758161aa36c8a2d1a0eeb21af`.
The local render used the QA cluster schema. The preview did not include
hosted execution. The later [December 13 hosted rehearsal](#hosted-t049-rehearsal-on-the-selected-image-pair)
used this image pair on a dedicated synthetic site.

- Fresh-install run `cf8a` installed only Frappe and openPractice and migrated
  the registry without either PracticeLab or Novitas enabled. It confirmed no
  PracticeLab demo records were seeded and refused the Novitas roster read.
  The first run `cf87` reached the post-migration probe, which started Frappe
  outside the bench sites directory. The retry corrected the probe and used
  the same image digest.
- Operator run `cf89` verified synthetic email signup and the openHR Company
  link. It authenticated the AES-256 backup, restored it in a separate
  quarantined database, and verified the migrated setup, practice, office,
  and clinic through replay. It also verified the independently granted
  registrar, both denial cases, and the independent audit journal.
- Native transfer run `cf8j` repeated the isolated operator rehearsal on the
  published `606466c`-based source
  `sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`
  and the combined target `60f8517` above. Synthetic signup saved the linked
  openHR Company. The source authenticated the database and both native file
  archives with AES-256. The independent quarantined restore matched the
  three archives, backup receipt and setup checkpoint against the source
  checksums before import. It recovered the setup, Company link and both
  file markers. The target preserved the practice, office and clinic through
  migration replay and passed named registrar access, both denial cases and
  the independent audit journal check. The isolated encrypted source rollback
  recovered the original setup, openHR Company link and both file markers in
  the separate quarantined database.
- Five-site restore run `cf88` verified each database and both file markers,
  denied all 20 cross-site credential attempts, and read the original Teams
  T-13 receipt with its Redis key absent. Both offset-aware clock-change
  splits and the exact historical 837P with its correlated synthetic 999 and
  277CA survived replay.

- Native openHR staffing run `cf8f` restored the synthetic openHR database
  from the published `6b88e82` QA source into the combined image. Frappe
  `15.128.0` and HRMS `15.64.3` used the openHR fork revision
  `0a54d2c7b8b6043e2705b6f557b6ed65260670dd`. Two qualified RNs were needed
  for 20 RN-minutes from 09:10 to 09:20. The callout left ten RN-minutes
  uncovered while the float was pending. Only the manager-submitted native
  shift closed that gap. Approved 09:12 arrival left a two-RN-minute
  shortfall from 09:10 to 09:12. The original published roster, revisions
  and approved attendance projection matched byte for byte before and after
  the restored scenario. Separate Company data and read-only users could
  not change the result. Attendance withdrawal and correction also passed.
  [Earlier published-image T-26 evidence](https://github.com/opensoft/openPractice-spec/pull/160)

The [hosted API rehearsal](#hosted-t049-rehearsal-on-the-selected-image-pair)
passed on this pair. The remaining T049 checks, named T050 decisions,
T051 release approval and live Novitasphere acceptance remain open.

#### Isolated T049 on the Session Desk candidate

Private ACR run `cf8q` succeeded on December 11, 2026. It used the same
published alpha.1 source and published `60f8517` target base listed above.
The runner built a temporary target with the seven changed files in the
Session Desk overlay and verified each file's SHA-256. The tested code tree
was `2d337db5af4fb3cbcfd8576b576b61433b119181`, used by local assembly
preview `6ba75ae05821b438ffc897100a3b1612748efe99`.

Signup sent the synthetic verification email and saved the openHR Company
link. The database and both file archives authenticated with AES-256. The
quarantined restore matched five files to the source checksums before
import and recovered the setup, Company link and both file markers.
Migration preserved the original setup and openHR Company link. The
registry practice, office and primary clinic IDs recorded after the
first migration remained unchanged on replay. The named registrar passed,
setup-only and cross-practice access were denied, and the independent
audit journal verified.

The runner published no target image. Hosted T049 remains open until the
approved dedicated site runs the exact published images and records the
running digests and acceptance results. The named T050 dispositions and
T051 release approval remain pending.

#### Native T-26 with mixed-format saved procedures

Isolated run `cf8r` passed on local combined code tree
`d654eb9c498a26e9d508c02d09bbc1ed0da5dfef`, which includes the Staffing QA
fix at `ef2042706744d7d6ddc9c418315d4993cbbdc3e9`. It used the published
`6b88e82` source and a temporary exact-file overlay on published base
`60f8517`. The runner did not publish another image.

The fixture booked both procedures for `09:10` through the Session Desk
API and then set one saved row to the historical `09:10-07:00` form.
openPractice calculated demand for 2 qualified RNs and 20 RN-minutes
from 09:10 to 09:20.
The RN callout left 10 RN-minutes uncovered while the replacement was
pending. Confirming the qualified float closed planned coverage. Approved
09:12 arrival left 2 RN-minutes uncovered. The original openHR staffing
projection and both appointment IDs and stored times survived readback.

The separate Chromium smoke restored both selections after reload and
sent the original appointment IDs to the rehearsal buttons. It covered
the mixed pair with the new options response and a canonical pair with
the older response. This evidence covers the isolated native adapter and
browser fixture. The hosted T049 and release approval requirements remain
open. The T-28 owner decision remains pending.

#### Packaged isolated T049 for the mixed-format Session Desk candidate

Run `cf8t` rebuilt the package for code tree
`d654eb9c498a26e9d508c02d09bbc1ed0da5dfef` from published base `60f8517`.
It verified 367 tracked package files and 35 inherited staff browser assets.
The source was the published alpha.1 image
`sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`.

Synthetic signup delivered its verification email and saved the openHR
Company link. The database and two native file archives authenticated
with AES-256. A quarantined source restore matched five files to the
source checksums and recovered the original setup, Company link and both
file markers. Migration preserved the setup and Company link. The registry
practice, office and primary clinic IDs recorded on first migration stayed
stable on replay. The named registrar passed, the setup-only and
cross-practice actors were denied, and the independent audit journal
verified.

The registry runner used a temporary package. Hosted T049 still requires
the approved published digests, a dedicated QA site and a retained
recovery checkpoint.

#### Session Desk booking retries and time display

On December 11, 2026, the [isolated upgrade from `606466c` to `ef20427`](https://github.com/opensoft/openPractice-code/actions/runs/48869323668/job/150281243951)
rebuilt both images from Git. Signup, the synthetic Company link, T-13,
primary clinic registration, registrar access and both denials passed.
The upgraded exporter reconstructed the frozen 837P after a roster edit.
Migration replay preserved the original synthetic 999 and 277CA correlations.

Local tests on [`9b47186`](https://github.com/opensoft/openPractice-code/commit/9b47186c19208d33cc998fa6c69f066697f88e18)
then verified the following fixes with synthetic data.

- [Session Desk in Chromium](https://github.com/opensoft/openPractice-code/blob/9b47186c19208d33cc998fa6c69f066697f88e18/deploy/practicelab/session_desk_legacy_smoke.py)
  showed all three appointments after reload. Retrying `09:10` selected
  the existing `09:10-07:00` appointment. All three stored rows and their
  histories matched the originals.
- [Staffing QA in Chromium](https://github.com/opensoft/openPractice-code/blob/9b47186c19208d33cc998fa6c69f066697f88e18/deploy/practicelab/staffing_qa_smoke.py)
  showed `09:10 Mountain time` for both simulated providers before and
  after reload, including when the first saved time was `09:10+00:00`.
  The test also passed against the older booking options response.
- [Staff client tests](https://github.com/opensoft/openPractice-code/blob/9b47186c19208d33cc998fa6c69f066697f88e18/apps/registry_staff/test/session_test.dart)
  distinguished a booking conflict from a stale stage. The [session card test](https://github.com/opensoft/openPractice-code/blob/9b47186c19208d33cc998fa6c69f066697f88e18/apps/registry_staff/test/registration_test.dart)
  showed the clinic minute and labeled the saved offset separately. All
  31 Flutter tests passed with SDK 3.50.1.

These checks use disposable fixtures. Hosted T049 and live payer acceptance
remain pending.

### PracticeLab registry image

Code `c2c79233d49b32bb353cae200d44d80a295b69d9` ran the registry browser suite using the PracticeLab image recipe. The build required the compiled staff assets and installed cryptography 50.0.0. The disposable run verified Frappe 15.128.0, signed-in staff access, audit, ALF registration and booking, and the frozen Colorado claim and synthetic acknowledgment round trip. CI reported local image ID `sha256:289229d194653c79bb15b6cea7a0866cbe793a4698fa37ab73a63221aec17a70`. [Packaged image acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47782651220/job/146505100319) · [Build recipe](https://github.com/opensoft/openPractice-code/blob/c2c79233d49b32bb353cae200d44d80a295b69d9/deploy/registry/README.md#pinned-bench-and-staff-browser)

After the packaging change merged, the draft registry candidate at `7364461634281cde0da53ee6e7694a64763586b4` passed the two-version rehearsal using the PracticeLab image recipe. The disposable upgrade from exact source `606466c36947509fe1b96d357788ad969f83a2f3` preserved the practice setup, Company link and saved T-13 result and registered the primary clinic. The same run passed the staff Chromium flow, both ALF booking modes, and the synthetic 837P and acknowledgment checks. CI recorded local image ID `sha256:0fef2ef9670e9591dc7577b7120f19e22c8133ff6917e99fd7590766697c30a1`. The hosted upgrade still requires a qualified source artifact, approved dedicated site and registry image digests under T049. [Packaged two-version run](https://github.com/opensoft/openPractice-code/actions/runs/47784612912/job/146511605364) · [Packaging PR](https://github.com/opensoft/openPractice-code/pull/35)

### Signup and registrar access on one migrated practice

The disposable rehearsal at code `1ccbbfe44c088c477d92f1eafd8e12bca7cce1b3` used the installed Frappe request handlers on exact source `606466c36947509fe1b96d357788ad969f83a2f3`. A synthetic prospect requested signup, followed the verification reference captured from the outgoing email, set a password, and signed in. The same named user saved the practice through the setup API and connected a Company through a simulated openHR response. The fixture retained the original setup, Company link and saved T-13 result. [Signup and upgrade acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47787277538/job/146520500147)

Migration kept those original records and created one registry practice and primary office. A second migration kept the same identifiers and clinic. An offline approval granted a separately enrolled registrar access to that office. The registrar signed in, registered and read a synthetic patient on that migrated practice, and the independent audit anchor verified. The signup owner had no registry access, and a registrar who could search a different practice was denied both search and patient read on the migrated practice. [Registrar and denial results](https://github.com/opensoft/openPractice-code/actions/runs/47787277538/job/146520500147) · [Rehearsal PR](https://github.com/opensoft/openPractice-code/pull/36)

The signup and migrated-practice calls run within the disposable Frappe process. The same job also runs the registry Chromium suite against a separate disposable site. T049 covers the hosted signup and the registrar checks on the approved dedicated site.

The draft registry candidate repeated the same journey after PR #36 merged at `c7b5582a43ab5421aa9dd44ffcc994add335b7ae`. The exact candidate run preserved the setup, Company link, primary clinic and T-13 record during migration and replay. The separately approved registrar registered and read the patient on that same practice, the signup owner and foreign registrar were denied, and the audit anchor verified. The full job also passed the separate staff browser and synthetic Colorado 837P checks. [Post-merge acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47789506615/job/146527954025)

## Registered patient through the Session Desk

The pinned Frappe 15.128.0 bench passed the scoped scheduling test at code `146553e02a8731646abbf79be8591f8141eb1f8c`. The bench registered a synthetic patient in the primary office linked to a completed practice setup. It then used the same patient ID for an in-person and a telemedicine session at both the clinic and a registered assisted-living facility. [Code candidate](https://github.com/opensoft/openPractice-code/commit/146553e02a8731646abbf79be8591f8141eb1f8c) Â· [Pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47606986798/job/145947732002)

Each session progressed through scheduled, available, ready, started, ended and wrapped. The bench verified one appointment per identical booking, required chart completion at wrap-up, and read back the original registry patient ID with the final billing-ready status.

On December 7, 2026, the pinned Frappe and MariaDB bench on code `73af8c2d1a99fa60e090bcc2becf61c8c4bf3e9a` held two named schedulers at the practice lock while both submitted chart-confirmed wrap-up for the same synthetic clinic appointment. One request made the appointment billing-ready. The other request and a subsequent retry returned `session_conflict`. The saved appointment kept one wrap-up timestamp. Its staff identity and the successful request's protected audit entry identified the same scheduler, and the audit chain verified. The PracticeLab browser suite passed on the same revision. [Pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47942665928/job/147059912574) · [PracticeLab smoke](https://github.com/opensoft/openPractice-code/actions/runs/47942741073) · [Reviewed code PR](https://github.com/opensoft/openPractice-code/pull/57)

The staff workspace now refreshes the selected day's sessions when a transition receives `session_conflict`. The Flutter regression on `c5d855f` starts on **Session ended**, submits chart confirmation, and receives a stale response because another scheduler completed the wrap-up. It verifies one advance request, one fresh session read, the updated **Ready for billing** state, and the authorized flu billing handoff on the same appointment. The regression first failed on `d7d4b29` because no second read occurred. All 29 staff app tests, static analysis and the release web build passed with Flutter 3.50.1. [Code and test](https://github.com/opensoft/openPractice-code/pull/69)

The test covered setup-only and desk-only accounts, a named scheduler operating under a different practice and office, a foreign practice patient, and a facility without a registration for the selected office. Native resource access and the legacy Session Desk could not expose or change the scoped appointment. The response carries the opaque registry reference while patient identity details remain behind the registry read API.

The pinned Frappe and Chromium run at `c06913eb9c7b369074c24ca5ba66c2221e53cb3a` verified booking from a completed setup without a separate clinic fixture. The regression tests first reproduced the missing registration for new and previously bound setups. The backfill kept one stable clinic ID on replay, and a newly completed setup received its own clinic. The clinic used the saved office label and stayed out of the legacy facility directory. A separately granted scheduler booked the clinic and an explicitly registered ALF in both modes and read back the same location and appointment after retries and reload. A scheduler from another practice could neither list nor book the clinic. In Chromium, the registrar selected the primary office and booked an in-person appointment after completing the ALF telemedicine flow. [Pinned bench and browser run](https://github.com/opensoft/openPractice-code/actions/runs/47766636335/job/146453209824) · [PracticeLab smoke](https://github.com/opensoft/openPractice-code/actions/runs/47766645675)

The bench used a disposable site. Hosted upgrade acceptance remains under T049.

### A booked session after patient deactivation

The pinned Frappe 15.128.0 run on December 8, 2026 verified the dated
activity guard through the Session Desk API at code `d9e1917`. A named
registrar booked a future clinic session for an active synthetic patient.
After deactivation, the arrival transition returned HTTP 409
`patient_inactive`. Listing the same day returned the original booking
with its scheduled stage and identifier. After a dated reactivation
effective on the session date, the same appointment became available.
A new booking for the inactive period was still refused and the earlier
service remained eligible for charge finalization. [Pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/48151640710/job/147780012073)

The Flutter regression first reproduced the generic error on `b181d2a`.
The staff client now explains that the patient record was inactive on the
session date for both booking and arrival. All 30 Flutter tests and
static analysis passed on Flutter 3.50.1. The independent PracticeLab
regression and browser checks passed at the same code head. Code PR #81
merged into the registry candidate at `982ea11` after exact-head Codex
review and verification of the combined staffing and Session Desk tree.
[Code PR](https://github.com/opensoft/openPractice-code/pull/81) ·
[PracticeLab evidence](https://github.com/opensoft/openPractice-code/actions/runs/48151655879) ·
[Ratified PR-11](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L144)

### Office-scoped assisted living facility registration

Code `a02200a98f2869fa057992c9bce64b3fc5314ec6` passed the pinned Frappe 15.128.0 and Chromium suite. A named scheduler registered a synthetic ALF for the selected office. Retrying with the same normalized name, address and agreement reused the location ID. The scheduler recorded an agreement and the server refused a conflicting edit based on the earlier revision. The protected audit recorded the named scheduler and the previous and new agreement, and verified its independent anchor. Setup-only and legacy Desk accounts could not register the site. A different practice could neither list, change, nor book it. [Pinned Frappe and Chromium evidence](https://github.com/opensoft/openPractice-code/actions/runs/47780183641/job/146496975555)

The API booked in-person and telemedicine appointments at the new ALF and returned the original booking on retry after the agreement edit. In Chromium, staff registered the ALF, changed its agreement, booked and wrapped a telemedicine session, then reloaded. The same facility agreement and billing-ready appointment were visible. Staff could still book the clinic created from the completed setup. [PracticeLab regression](https://github.com/opensoft/openPractice-code/actions/runs/47780192327) · [Code PR](https://github.com/opensoft/openPractice-code/pull/34)

## Staff registry browser and Session Desk evidence

The pinned Frappe 15.128.0 bench and Chromium browser passed at code `37321b1501b2fd79cff9e883342c849d380fcb18`. The same run verified 73 portable registry tests, four Flutter transport tests, static analysis and the release web build at the pinned Flutter revision. [Pinned bench and browser run](https://github.com/opensoft/openPractice-code/actions/runs/47609227694/job/145954817446)

- A named synthetic registrar opened **Patient Registry** from PracticeLab Home, searched by legal name and birth date, and registered the patient after the scoped search returned no exact match.
- That patient's ID was carried into an ALF telemedicine booking. The registrar advanced it through availability, patient readiness, start, end, and chart completion confirmation. The page displayed **Ready for billing**. After reload, the registrar found the same patient and the API and browser read back the original appointment and billing-ready stage.
- The authenticated Flutter client used same-origin POST requests with the Frappe CSRF token and no patient identifiers in URLs. The registry page and protected responses used no-store headers. The browser recorded no local or session storage writes or service worker registration. The setup-only account had no registry search controls.
- The PracticeLab scheduling regressions and synthetic browser workflows passed on `72f44d531b9d0cceaea9850ae4d8f7075e563621`. The subsequent commit changed only the registry browser test's input timing. [PracticeLab regression run](https://github.com/opensoft/openPractice-code/actions/runs/47608811339)

This verifies the standalone Flutter scaffold and client checks for T005 and T014. The portable session cases exercise denied or expired responses and transport failure, and the browser checks protected data storage. Server-side idle expiry remains under T003 and T010. The exact hosted alpha.1 upgrade and separately granted registrar journey remain release gates.

## Server-side idle-session expiry

The test-first bench on code `f2a1a4d126aa6772c0cbf806f767c985ae62d77c` found that the unconfigured Frappe site used a 170-hour idle period. The pinned registry fixture now sets and reads back its 15-minute policy through Frappe System Settings. [Test-first bench](https://github.com/opensoft/openPractice-code/actions/runs/47732808792/job/146345836080)

Code `269f4fc79f971c7ea098075b849ef0a4765dd59a` passed the pinned Frappe and Chromium suite. The acceptance test uses a one-minute window on the disposable site and restores the pinned value before the staff browser suite. It starts three named staff sessions and confirms they can read the same synthetic patient. Two sessions idle past the deadline. Frappe denies the protected read and write, returns no patient values and preserves the anchored audit sequence, patient revision and original value. The third session makes a registry read partway through and can still read after the original deadline. [Pinned Frappe and browser acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47734414196/job/146350984304)

Code `8080cc6a28cd217dc5d6cf81674d07b4921259e6` strengthened the expiry test by retaining the original cookies in the two expired clients. Both native Frappe session rows existed before the requests. Frappe denied the read and write and removed both rows. The patient record and audit sequence remained intact, and recent activity kept the control session usable. [Retained-cookie expiry evidence](https://github.com/opensoft/openPractice-code/actions/runs/47737039436/job/146359395562)

This verifies the standalone T010 implementation and the idle-expiry cases in T003 and T006. Hosted qualification still needs readback of the hosted site's own policy. The transport, storage and native access results follow below.

## Trusted HTTPS on the disposable registry bench

The test-first run at code `8d504e7c7c1f6541147263e994aa820e0c216c01` refused the existing loopback HTTP origin after install and migration. The runner now uses a dedicated test root and a digest-pinned TLS proxy for the registry client paths. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47736060718/job/146356278609)

Code `85a92206ee80d452da29e865365a6f11b1715249` passed the pinned API and Chromium suite through the same loopback proxy. Both clients verified the certificate against the temporary test CA and checked the session cookie's `Secure` and `HttpOnly` flags. The transport probes negotiated TLS 1.2 and 1.3 and refused TLS 1.1, a mismatched hostname and an untrusted root. Chromium exercised registration, the session desk through billing-ready wrap-up and reload, and the staff review flows over HTTPS. This covers the transport portion of T003. Database encryption and hosted acceptance have their own checks. [Passing proxy and browser suite](https://github.com/opensoft/openPractice-code/actions/runs/47736284685/job/146356977367)

## Encrypted storage on the disposable registry bench

The test-first run at code `5b12e91521ec885915c9bbde93915e2142c07ef5` installed and migrated the site and found zero encrypted InnoDB dictionary entries. The first encryption run at `d89835cc5d4ff32ad7482e96f5510617e94e3185` verified the key mount restrictions and read back 291 encrypted dictionary entries. The difference between the base-table and dictionary counts held acceptance. [Unencrypted baseline](https://github.com/opensoft/openPractice-code/actions/runs/47738763725/job/146364864475) · [Initial encryption run](https://github.com/opensoft/openPractice-code/actions/runs/47738880483/job/146365218830)

The direct engine inventory at code `0aeefc596b44ed33c450f56871c8879cf117166e` identified three legacy tables. Frappe's site-level command converted `tabData Import Log`, `tabError Log` and `__global_search` to InnoDB. MariaDB read back 293 InnoDB base tables and 305 encrypted dictionary entries with active schemes and key versions. The server required InnoDB encryption and had encryption policies active for redo, temporary data and binary logs.

The database service mounted its per-run key volume read-only. A separate unprivileged container user could not read the key, and Frappe had no key mount. The same run passed trusted HTTPS, native idle expiry, anchored audit, encrypted backup and recovery, and the Chromium staff workspace through session wrap-up and reload. This completes the disposable bench checks for T003. Hosted storage and key custody remain part of release qualification. [Passing pinned Frappe and Chromium suite](https://github.com/opensoft/openPractice-code/actions/runs/47739538586/job/146367310126)

Code `611dc805b2967be878f6e09c5f76b0d6c3b56896` replaced the backup file-type assertion with a GnuPG decryption check for both snapshots used by recovery. It requires successful AES decryption with the source site's disposable key and discards the plaintext stream. The run passed encrypted backup restore and quarantined replay. [Pinned backup and recovery evidence](https://github.com/opensoft/openPractice-code/actions/runs/47742165385/job/146375610544)

## Native Frappe entry points and scoped registry access

The pinned Frappe and Chromium suite at code `661a7cb8bea4aac4f7c1d71cde583d9635e8b28d` verified the existing registry permissions through native Desk form loading, report queries and Data Import draft creation. The System Manager could perform the matching actions for an ordinary synthetic Contact. For the synthetic registry patient role and party, both the named registrar and System Manager were refused. Registry values, revision, import count and the verified practice audit sequence remained intact. [Pinned native access and browser acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47741181960/job/146372480956)

The same suite exercised the other T006 cases through the versioned boundary and Frappe session checks. It verified CSRF, active and revoked grants, idle expiry, cross-practice and setup-only refusals, unsupported fields, limited error responses and denied direct resource reads and writes. These are disposable-bench checks.

## Recovery of a committed write with an unconfirmed audit anchor

The pinned run at code `0ebd9b627fd9eadc23c2a89944af42afe1dc872d` interrupted audit checkpoint publication for one request through the real Frappe handler. It used a named synthetic registrar and a dedicated synthetic patient. The API returned HTTP 503 with `outcome_indeterminate`, a request ID and no protected values. A separate database connection found the committed preferred-name change, new revision, receipt and attributable encrypted before and after values. The independent file still matched its earlier state, and verification refused the unanchored tail.

The same registrar signed in again over HTTPS and submitted the exact request with the original key. The retry returned the stored patient reference and committed revision. A changed request under that key returned `idempotency_conflict`. The final database readback confirmed the same receipt and one mutation. The independent verifier accepted that event and the separate replay event. Existing checks in the same run exercised protected read auditing, pre-commit rollback, unsupported fields, revoked grants and tamper detection. [Pinned audit recovery and staff browser suite](https://github.com/opensoft/openPractice-code/actions/runs/47744828776/job/146384125165)

## Installed registry schema and practice migration

The test-first MariaDB readback at code `19049a9082b4ab40bfd528271e312885a6fdd9b2` found four missing indexes. Code `058d842d812dded1c514b10c0d6d260608c782bb` added indexes for office practice, roster practice and user, and a staff grant's roster binding. The final schema readback verified these and the existing practice, party, audit, review and local intent indexes immediately after app install and again after migration. The check confirmed every installed registry DocType had empty direct permissions and disabled imports by default. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47744136085/job/146381932839) · [Passing schema and staff browser suite](https://github.com/opensoft/openPractice-code/actions/runs/47744828776/job/146384125165)

The existing practice migration replays the legacy setup binding. It preserves the openHR Company reference, creates one practice and primary office, and leaves access dependent on a separately assigned staff grant. Local boundary intents supply the registry's outbox records. Live peers and the hosted alpha.2 upgrade have their own release checks. [Practice binding evidence](#practice-setup-binding-evidence)

## Synthetic fixture manifest and validation

The standalone runner validates `tests/registry/fixtures/standalone.json` before building the bench. The same manifest supplies the two practice and office scopes, named registrar accounts and grants, synthetic dates, audit recovery values and local dependency inputs used by the disposable site. It keeps the existing fixture identifiers so the API and browser still exercise the same records.

The portable fixture tests refuse external email domains, unmarked and repeated identifiers, unexpected or duplicate fields, invalid or out-of-order dates, unmarked audit values, an external openHR endpoint and a lifetime case that no longer exercises unknown evidence. Code `a92131d49655dfe548ae86f1bf23faab3ae2994e` passed the fixture preflight, 153 registry tests, the isolated Frappe seed, migration, audit and Chromium acceptance. [Passing pinned fixture and browser suite](https://github.com/opensoft/openPractice-code/actions/runs/47746338629/job/146388884747)

## Administrative editing and dated record evidence

The pinned Frappe bench and PracticeLab regression workflows passed at code `6d06ab86a308669bcd811be10707f4fc38a1dea5`. The pinned run passed 73 portable registry tests, the six Flutter tests, static analysis, and the release web build. [Pinned registry and browser](https://github.com/opensoft/openPractice-code/actions/runs/47610097564/job/145957566926) · [PracticeLab regressions](https://github.com/opensoft/openPractice-code/actions/runs/47610097219)

- The named synthetic registrar opened the patient record after completing and reloading the same ALF telemedicine appointment. The registrar changed the preferred name. The update produced a new patient revision.
- The registrar created an email effective 2025-01-01 and revised it effective 2025-03-01. The saved versions share one lineage and have distinct version IDs. Reading 2025-02-01 returned the earlier address with an inclusive end of 2025-02-28. The current view showed the revised address and the history view showed both versions.
- A named staff member with read and search grants saw the record without editing controls. The setup-only account had no registry search access. The browser used same-origin POST requests and no-store responses. The widget tests checked the revision passed to each write, distinct idempotency keys, and the required reload after a stale edit was rejected.
- The record view supports administrative demographic fields, dated phone, email and postal changes, and read-only coverage history. Browser write acceptance exercised the preferred name and email. The portable and API evidence remains the underlying coverage for the other supported contact types.

The remaining T021 work is tracked below. The qualified hosted upgrade and registrar provisioning remain release gates.

## Staff coverage editing evidence

The pinned Frappe bench and Chromium passed at code `dc2bffb508e0e1bf89bdf212a0b16d9e52cc379d`, including the 73 portable and seven Flutter tests. The PracticeLab browser and scheduling regressions passed at application commit `8465d576642f62e6f33cbf97272402828afbd284`. The later commit changes the browser test's error locator. [Pinned coverage run](https://github.com/opensoft/openPractice-code/actions/runs/47611223905/job/145961118490) · [PracticeLab regressions](https://github.com/opensoft/openPractice-code/actions/runs/47610833605)

- The named synthetic registrar selected a same-practice organization and added self-subscriber coverage effective 2025-01-01. The correction effective 2025-03-01 kept the lineage and produced a new version. The as-of view for 2025-02-01 showed the original member value, effective through 2025-02-28.
- The attempted primary overlap returned HTTP 409 with `coverage_overlap` and the scoped conflicting lineage. The browser kept the draft, and the follow-up read verified that the patient revision and both recorded versions were intact.
- Ending coverage effective 2025-04-01 appended an inactive version. Reactivating it effective 2025-05-01 reused the same lineage and the corrected member value. Read-only staff received the name referenced by the patient's record. The organization picker and write actions required the coverage edit grant.

The controlled Frappe and browser acceptance used synthetic data. The guarantor and subscriber scenarios have their own results below.

## Separate registration after an exact patient match

The pinned Frappe bench and Chromium passed at code `0046c88a794217a57995e1ae0514a8abfe41ffd7`. The browser used a named synthetic registrar to search for an existing patient. It verified that canceling the separate registration dialog created no patient. Confirming `verified_distinct` sent the current match handle, coded reason and idempotency key. The patient received a different ID and the next exact search returned both records. A read-only account had no separate registration control. The Flutter test also exercised an inactive exact match and passed with the seven existing tests. [Pinned browser evidence](https://github.com/opensoft/openPractice-code/actions/runs/47642843896/job/146060924632)

This verifies the separate-patient path in T017, T019 and T021. The verified reuse case below exercises the existing-party path.

## Verified reuse of an existing guarantor

The pinned Frappe API and Chromium passed on code `021632a438779375983de071dca9be9efc5ac3cf`. The first test commit failed because the starting registry lacked the guarantor assignment model. The passing run included 73 portable tests, eight Flutter tests, and the staff browser suite. [Initial test run](https://github.com/opensoft/openPractice-code/actions/runs/47646461934) | [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47647282800/job/146075006899)

- The existing synthetic guarantor had no date of birth on file. The authorized search returned the legal name, missing birth date, guarantor role and short-lived token. It disclosed no dependent, assignment or account references.
- A verifier with the office grant attested to matching identity evidence. The registrar used the resulting reference to add one patient role to that same party and fill the verified birth date. The original parent relationship, guarantor account and effective date stayed intact. Retrying the registration returned the existing patient ID.
- The protected audit trail identified the named verifier and the registrar separately, linked both events to the same evidence record, and preserved the source reference. The independent audit anchor verified the trail. A forged actor field, a token from another login, an ungranted verifier and an unverified evidence reference were refused.
- In Chromium, the verifier issued the reference in the staff workspace and a registrar signed in separately to add the patient role. The browser confirmed the returned party ID matched the original guarantor.

The registry branch passed the same synthetic API, database, anchored audit, and Chromium checks at `1230293ed2378963481e713a69ffd092f79f26c9` and again at `8c1f82d753fc4db7bf60d936c140dbc78a8495da`. [First pinned rerun](https://github.com/opensoft/openPractice-code/actions/runs/47667034049/job/146137269824) · [Second pinned rerun](https://github.com/opensoft/openPractice-code/actions/runs/47675792403/job/146165164536)

The pinned Frappe and Chromium run at `3bb3007318125572e3a6bf5fcc302b168c4ec9d2` confirmed exactly one patient role on the original party. The existing parent assignment, billing account and effective date stayed intact. The protected audit linked both operations to the same evidence reference and identified the verifier and the registrar separately. The same registration retry returned the original patient ID. [Pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47684566292/job/146193086865)

The pinned rerun at code `a235d81a4f4d0aef4066f820477def980c3c7be9` passed the synthetic API, MariaDB, protected audit, and Chromium checks. One new patient role used the existing party, and its original parent assignment, effective date and guarantor account survived. The audit linked the authenticated verifier and registrar to the same evidence reference. [Pinned rerun](https://github.com/opensoft/openPractice-code/actions/runs/47710486869/job/146274776335)

The pinned suite at code `8080cc6a28cd217dc5d6cf81674d07b4921259e6` passed the scenario through the Frappe API and staff browser over HTTPS. MariaDB confirmed exactly one patient role on the original synthetic party and read back the original dependent's parent assignment, account and effective date. The verification record resolved to the named verifier's sign-in. The protected audit tied the verifier and registrar to the same evidence reference and verified the audit anchor. An identical registration retry returned the same patient ID. Separate Chromium sessions exercised the verifier and registrar actions. [Current Frappe and Chromium evidence](https://github.com/opensoft/openPractice-code/actions/runs/47737039436/job/146359395562) · [Earlier pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47727160383/job/146327982319)

The post-merge run on `f82fb4bf0e6f72eaecb91df6c6df5baf72c6a1c6` repeated the reuse checks after the packaged PracticeLab upgrade. It preserved the dependent's assignment, account and effective date, created one patient role on the existing party, and tied verification and registration to the authenticated staff members in the protected audit. Chromium exercised those actions in separate sessions. [Post-merge acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47868389427/job/146800818669)

This is the verified guarantor reuse acceptance for T017, T019 and T021. The hosted upgrade remains a separate release gate.

## Dated guarantor assignment and replacement

The pinned Frappe and Chromium run passed on code `d0121925f14b3666ba647572886ffbbd741a6fa6`. It included 73 portable tests, eight Flutter tests, and the previous verified reuse regression. [Red run](https://github.com/opensoft/openPractice-code/actions/runs/47647830846) | [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47648186388/job/146077916797)

- The registered synthetic patient started with self as guarantor. A named authorized registrar added a new parent effective January 1, 2025. The parent's email stayed on the protected guarantor account and a retry returned the same patient and revision.
- The registrar replaced the parent with self effective March 1, 2025. The February 28 read showed the parent and the March 1 read showed self. The history response returned both assignment IDs. The database check verified that the original row was preserved, the new account belonged to the patient, and the anchored audit verified.
- The API refused a read-only staff write and held an attempt to add another unverified same-name party. The completed parent assignment no longer made the parent an active guarantor registration candidate after the replacement. In Chromium, staff exercised the parent form, the replacement and the read-only historical view.

This run covers ordinary new-parent and self assignments with dated replacements. Later runs below cover verified use of an existing person and coverage for another person's subscription.

## Verified coverage for a nonpatient subscriber

The pinned Frappe and Chromium run passed on code `36875c63fc952aa52d2e93087b8c65fed296881f`. The first acceptance run failed because the starting registry lacked the subscriber-verification operation. The passing run included 73 portable tests, eight Flutter tests, and the prior registry browser scenarios. [Red run](https://github.com/opensoft/openPractice-code/actions/runs/47648849920) | [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47649128439/job/146080883136)

- The named verifier recorded a synthetic parent as subscriber for a dependent. The registrar used the resulting reference to create primary coverage with the child's relationship and the parent's legal name, birth date and administrative sex. The subscriber became a party without a patient role.
- A subsequent member-ID correction kept the verified identity and created a distinct version on the original lineage. The February 28 read still returned the original membership value. The March 1 read and the coverage history returned the corrected current value and both original and corrected versions. The database check confirmed both dated events, the preserved subscriber snapshot and the anchored verification audit.
- The server refused a cross-practice party, ungranted verification, a forged reference, birth-date tampering and a cross-practice read. The coverage returned the subscriber snapshot without the evidence reference. In Chromium, a verifier issued the reference, a registrar added secondary coverage using it, and the staff view showed the subscriber and relationship.

This verifies the nonpatient-subscriber path for new coverage and a correction using the same subscriber. The matching existing-party positive case, reactivation of ended non-self coverage and the remaining governed identity scenarios stay open.

## Verified use of an existing person for a new guarantor assignment

The test-first run reached the new verification request and received HTTP 417 from the missing operation. On code [bf2a044](https://github.com/opensoft/openPractice-code/commit/bf2a0440718c8a34cb2c91857add14a01b41724d), the pinned Frappe database and HTTP checks passed. The first browser run then timed out looking for the displayed verification reference. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47649820709) · [Server acceptance log](https://github.com/opensoft/openPractice-code/actions/runs/47650312098/job/146084596370)

- The verifier selected an existing synthetic parent for a second dependent. The assignment kept the party and protected guarantor account, along with the account’s original contact and the first dependent’s dated history.
- The service refused an incorrect legal name, an ungranted verifier and attempts to reuse the verification for another patient, date or contact. Retrying the accepted write returned the saved revision without adding an assignment.
- The protected audit linked the assignment to the verification record and identified the registrar, verifier and evidence source. The stored audit anchor verified.

The corrected run passed at code [a245212](https://github.com/opensoft/openPractice-code/commit/a24521204627c3cd3b76c956c50aebb52aa6c287). Chromium checked the accessible verification reference in the verifier’s session, then a separately signed-in registrar used it to assign the same party. The portable suite and the pinned Frappe install, migration, authorization and protected audit checks also passed. [Passing acceptance run](https://github.com/opensoft/openPractice-code/actions/runs/47651095698/job/146087089347)

This adds evidence for the existing-person assignment under T016 and its staff workflow under T021. The existing-subscriber and ended non-self coverage workflows remain on the registry checklist.

## Restoring coverage for an existing verified subscriber

The test-first run registered a synthetic dependent, verified an existing party as subscriber, created the coverage, and ended it. The existing API then rejected the restoration request with a verification payload as HTTP 400. It had no path to accept fresh subscriber evidence on reactivation. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47651754801)

The pinned Frappe and Chromium run passed on [code b513c11](https://github.com/opensoft/openPractice-code/commit/b513c1113356087b94cff6f0f50ddae78972b97e). The first candidate passed the Frappe checks. Its browser test needed to scroll through the full fixture history before opening the form. The corrected version scrolls the record back to the form when a registrar starts restoration. [Passing acceptance run](https://github.com/opensoft/openPractice-code/actions/runs/47652532749/job/146091578322)

- The initial synthetic policy reused the known subscriber’s party. Ending and restoring coverage retained that party, the plan, and the stable coverage ID. The database showed three immutable versions and three change events.
- The original coverage was still active on February 28, 2025. Coverage was absent throughout March and active again from April 1. Missing verification, evidence from the earlier revision, and a request to reuse the previous snapshot without fresh evidence were refused.
- The anchored audit tied the restored version to the fresh verification and identified the verifier, the registrar and the evidence source. Chromium exercised both staff sessions and confirmed the dated gap.

## Concurrent registration and scoped exact search

This acceptance uses two named synthetic registrars with independently obtained match checks. A separate test database connection holds the practice row and observes both web requests waiting on distinct MariaDB connections before releasing the row. The fixture runs only on the disposable bench. The standalone runner uses two workers so it can exercise the same contention as the browser-enabled runner.

The first CI attempts stopped before the race because the HTTP fixture was launched outside the Frappe sites directory. The test runner now starts the fixture in the same sites directory it uses for the other database checks. [First race run](https://github.com/opensoft/openPractice-code/actions/runs/47653355023) · [Expanded search fixture run](https://github.com/opensoft/openPractice-code/actions/runs/47653476450)

The pinned Frappe and Chromium suite passed at [code 1d2c9ed](https://github.com/opensoft/openPractice-code/commit/1d2c9ed128770281a2bb6149bff9d3b53a079c2b). [Passing CI run](https://github.com/opensoft/openPractice-code/actions/runs/47654006281/job/146096164444)

- MariaDB observed both registration requests waiting on the same practice lock. After release, one request succeeded and the other returned a stale-search conflict with no result. A new search in the losing session found the one patient. Retrying the winning request returned its original receipt. Database and anchored audit checks confirmed one party, one patient role, and one creation attributed to the winning registrar.
- An office-scoped registrar received 25 exact matches on the first page and one inactive exact match on the last page. Each row exposed only the patient reference, legal name, birth date, and active status. A match in another office was outside the grant and excluded. A second session could not use the cursor. The per-page audit recorded only the returned patient and party subjects.
- The same suite reran exact normalization, meaningful-accent refusal, reasoned distinct registration, and verified promotion of a guarantor whose birth date had been absent. The verified promotion kept the guarantor’s party, relationship and account and recorded the named verifier.

This closes T017 and T019 for exact search and verified role promotion. The acceptance runs in the existing Frappe and Chromium suites. The later same-person group, privacy, hosted upgrade and deployment checks remain in their assigned tasks.

## Registry transaction isolation across practices

Code `611dc805b2967be878f6e09c5f76b0d6c3b56896` held the first practice's MariaDB row and confirmed that its first registration was waiting. A second practice obtained a successful registration response for the same synthetic identity before release. The first practice's second registration then reached the same lock. After release, exactly one registration inside the first practice won and its original receipt replayed. Database readback confirmed separate parties and the second practice's own patient role. Both practice audit anchors verified. [Pinned transaction and browser suite](https://github.com/opensoft/openPractice-code/actions/runs/47742165385/job/146375610544)

The same run verified stale revisions, refusal of a changed request with the same idempotency key, rollback of a coverage change during an audit outage, and MariaDB savepoint rollback of a staged patient removal and audit redaction. These results complete the standalone T007 checks.

## Guarded transactions and local outbox evidence

The versioned registry boundary takes the active practice row lock before the command resolves current authority, record revisions, dependency evidence and scoped idempotency receipts. The pinned transaction tests showed same-practice contention, independent progress in a second practice, stale-write refusal and rollback. The removal scenarios blocked on missing, unknown, expired, conflicting or linked activity evidence. The audit recovery scenario confirmed that a retry of the exact committed command uses its existing receipt. These checks complete the standalone T011 implementation. [Pinned Frappe and MariaDB acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47744828776/job/146384125165)

Code `7fab614b0a2f9fa3bb77d88e07b7bbb8dc9a5cc3` verified the local outbox by reading the signed journal and matching each held work commitment to its persisted boundary intent. The source decision preceded the flags-only queued event, which preceded the work commitment in the verified checkpoint. The initial link's work commitments preceded the later release decision and refresh. The same run verified encrypted audit values, scoped redaction and tombstones, and quarantine replay from encrypted backups. This completes T012 for the local registry. Delivery to a live system remains with the owning integration. [Pinned outbox, recovery and browser evidence](https://github.com/opensoft/openPractice-code/actions/runs/47746511396/job/146389433446)

## Registry identity in the frozen synthetic Colorado 837P

The test-first run created a named staff registry record with independent administrative sex, self-reported identity, pronouns and a Spanish language preference. It then attempted the normal billing-case approval with an explicit synthetic roster link. The starting exporter ignored that link and a biller from another practice could approve the case. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47654897102/job/146098948274)

The linked test route resolves registry demographics within the biller's grant, checks their agreement with the synthetic roster, and freezes the claim through the existing billing case and claim batch workflow. The fixture uses the mock openChart diagnosis Z23 and one G0008 administration line with the synthetic Meds Rx profile.

The pinned Frappe and Chromium suite passed at [code 0c91587](https://github.com/opensoft/openPractice-code/commit/0c9158703147b003460b7b1b552129cccc2c8aa1), with 74 registry tests and 14 billing and X12 tests passing. [Passing CI run](https://github.com/opensoft/openPractice-code/actions/runs/47655039777/job/146099416510)

- Case approval refused the biller from another practice and accepted the named biller with the registry office grant. Removing the link or changing the registry administrative sex so it disagreed with the roster held release before a snapshot was written.
- The frozen 837P included the registry administrative sex code F in the subscriber demographic segment. Both self-reported markers remained available in the staff record and were absent from the redacted billing record, protected snapshot and 837P.
- Reconstruction returned the same file after changing the live registry value and removing the synthetic binding. The reconstructed file matched the original SHA-256 digest.
- The pinned Frappe test at code `67d5238` verified the exporter-change case. The changed exporter generated different bytes for a new batch. After the synthetic roster changed and was removed, an authorized biller reconstructed the earlier submission from the original frozen pair. The bytes and SHA-256 matched the released file, and the later exporter was never called for reconstruction. A reviewer without the billing evidence role was denied. The same test correlated and retained the synthetic acknowledgment bytes. Code PR #38 merged the exact tested tree. [Pinned Frappe evidence](https://github.com/opensoft/openPractice-code/actions/runs/47808260295/job/146591702592) · [Code PR #38](https://github.com/opensoft/openPractice-code/pull/38)

This closes T015 alongside the standalone administrative-model and language-tag tests. This run uses a local synthetic roster and mock chart handoff. The registry-session handoff and local acknowledgment results follow below. The live Novitasphere upload and payer acknowledgments remain separately tracked.

## Correlating 999 and 277CA with the frozen Colorado 837P

The pinned Frappe and MariaDB suite on `af57953` used the registry-linked synthetic Meds Rx claim generated from mock openChart. It imported locally constructed X12 reports through the biller operation and verified the evidence rows and the frozen export digest. The combined branch exercised the new acknowledgment path alongside the registrar, session desk and browser regression suite. [Pinned CI](https://github.com/opensoft/openPractice-code/actions/runs/47752558590/job/146408522247)

- The 999 matched the outbound functional group and its transaction control when present. The 277CA checked the original batch trace and the complete set of claim traces. Portable negative cases rejected mismatched controls, wrong partners, a 277 claim inquiry response, incomplete claim results, and simulator JSON. The 277CA classified transaction, provider and claim outcomes only at their recorded scopes.
- A biller recorded a synthetic portal reference. Manual choices could no longer establish an acknowledgment, and the migration preserved earlier manual values as legacy entries. The biller imported the 999 before the 277CA. Replaying the same report returned the same result. A changed report for the same acknowledgment and an account missing the billing evidence role were refused.
- The two restricted evidence records retained the exact report bytes, their separate SHA-256 digests, the original export digest, the portal reference and the named biller. The protected records denied the biller's ordinary document read permission.

Code PR #50 merged at `7177b24de02a4deefb5d969d17ab9ddf5eee975e` after the pinned fresh-install and packaged-upgrade runs. The synthetic Frappe import exercised a receiver rejection with a consistent billing-provider rejection, matching the hierarchy documented by Novitas. The report's federal tax ID matched the frozen billing-provider loop. A different ID left claim acknowledgment pending. The accepted import stored the original bytes and report digest with transaction-level rejection, and an identical replay kept the same result. [Novitas receiver and provider example](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00004758#page=9) · [Pinned packaged upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47895505260/job/146896853742)

The Chromium Desk fixture imported a complete claim result where the provider loop carried no separate status, as in the CMS Part B example. It verified the 999 and 277CA on the original frozen submission after reload. The same run retained the mixed 25-claim result. [CMS Part B example](https://www.cms.gov/Regulations-and-Guidance/guidance/transmittals/downloads/r579otn.pdf#page=118) · [Pinned fresh install and browser](https://github.com/opensoft/openPractice-code/actions/runs/47895479744/job/146896748757)

The automatic post-merge run at `7177b24` also passed the packaged upgrade from the PracticeLab source. Frappe retained both reports, refused the mismatched billing provider, and passed the mixed 25-claim batch. Chromium retained both matching synthetic acknowledgments after reload. [Exact post-merge run](https://github.com/opensoft/openPractice-code/actions/runs/47897800468/job/146904973523)

Code PR #51 merged at `dd90ba6607f12924c53ce25b8d201e24a3df7991` with the same tree as reviewed commit `c010a206d1f3899ea44b42db197d85a9cf6685b6`. On the pinned fresh install and packaged upgrade, Frappe refused import and replay when the saved 999 bytes were missing, invalid or replaced. The claim acknowledgment stayed pending when the saved 999 could not be verified. Frappe also refused to update a batch when a saved 277CA status differed from the status in its original bytes. Restoring the original fixture report and status allowed an identical replay. Chromium retained both valid acknowledgments after reload, and the 25-claim batch kept its mixed result. [Code PR #51](https://github.com/opensoft/openPractice-code/pull/51) · [Codex review](https://github.com/opensoft/openPractice-code/pull/51#issuecomment-7493121651) · [Pinned fresh install](https://github.com/opensoft/openPractice-code/actions/runs/47898505343/job/146907429286) · [Packaged upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47898545021/job/146907583972)

The exact merged registry candidate `fdbc59222740c47f21a46b35a817515fd53c9fb1` passed the automatic packaged upgrade from the rebuilt PracticeLab baseline. Frappe retained the matching synthetic 999 and 277CA, refused the mismatched billing provider, and verified the mixed result for the 25-claim transaction. Chromium downloaded the frozen file in Desk and read back both acknowledgments after reload. [Post-merge candidate run](https://github.com/opensoft/openPractice-code/actions/runs/47904010048/job/146923939896)

The pinned rehearsal at code `3c33efa4531f573857ab0fda93fe394542c77eea` checked the 277CA quantities when they are present in the receiver and billing-provider summaries. In the 25-claim Meds Rx test batch, the receiver summary reported one rejection while the claim details accepted all 25. The import failed and left the accepted 999 as the only evidence. A consistent 277CA with 24 accepted claims and one rejection recorded the rejected batch result. An identical replay preserved the report digest and its correlation to the same portal reference and frozen export. The upgrade from rebuilt `606466c` also reconstructed the historical 837P byte for byte after editing the live roster. [Pinned upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47947936743/job/147078198275) · [Code PR](https://github.com/opensoft/openPractice-code/pull/58) · [Novitas quantity reference](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00004758#page=8)

This proves the local correlation and evidence path. Hosted acceptance still needs the approved Colorado roster and submitter profile, the enrolled test upload, and the original Novitas 999 and 277CA from that transmission. The integrated session handoff evidence follows below. [Novitas JH test instructions](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00198701#page=15)

### Conflicting 277CA claim and service-line outcomes

The portable regression reproduced a false acceptance on the previous parser.
A synthetic 277CA marked a claim accepted and included a service-line
rejection. Code `3f95e193552f78f672a875530b212ad5e8f4e311` refuses the
contradictory report. A consistent claim rejection with rejected service-line
details still correlates as a claim-level rejection and retains its original
report digest. All 40 portable checks passed, including the pinned clinical
facts schemas.
[Code PR #75](https://github.com/opensoft/openPractice-code/pull/75) ·
[X12 interpretation of 005010X214 service-line rejection](https://x12.org/resources/requests-for-interpretation/rfi-2203-277ca-non-rejecting-issues)

The Frappe importer regression first records a matching accepted 999. It
then refuses the contradictory 277CA without saving an acknowledgment or
changing the claim's pending status. The isolated upgrade also verifies
historical 837P reconstruction after live roster edits. The enrolled
Novitasphere upload and original payer reports remain pending.
[Fresh install](https://github.com/opensoft/openPractice-code/actions/runs/48117225470/job/147657809722) ·
[Upgrade from rebuilt `606466c`](https://github.com/opensoft/openPractice-code/actions/runs/48117278093/job/147658008627)

### Conflicting categories in a 277CA status segment

A synthetic 277CA with an acceptance action and a rejection category in
STC10 or STC11 was accepted by the previous parser. The previous parser
also accepted evidence of a rejection action with an additional A2
acceptance category. Code `d969f10491edcc028a75a06fb846fcac31ebfdcb`
checks the explicit categories in STC01, STC10 and STC11. A consistent
rejection with supplementary detail still correlates and retains its original
report digest. All 42 portable checks passed using the two exact
clinical-facts schemas.
[Code PR #79](https://github.com/opensoft/openPractice-code/pull/79) ·
[X12 interpretation of 277CA rejection categories](https://x12.org/resources/requests-for-interpretation/rfi-2203-277ca-non-rejecting-issues) ·
[Novitas example with an additional rejection category](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00004758#page=13)

The fresh pinned Frappe bench and the isolated upgrade from rebuilt
`606466c` passed on the reviewed code head. After importing a matching 999, the regular Frappe import refused a
contradictory 277CA and kept the claim acknowledgment pending. A consistent
mixed report then saved and replayed with the original report digest. The
same run reconstructed the earlier frozen 837P after a live roster edit.
Hosted T049 and the enrolled Novitasphere test remain pending.
[Fresh pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/48136081159/job/147724814518) ·
[Isolated upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48136177072/job/147725160896) ·
[Exact-head Codex review](https://github.com/opensoft/openPractice-code/pull/79#issuecomment-7527718325)

Code PR #79 merged into the registry candidate at `b181d2a1eee8e0c5392b4387d53996b222273ae5`
with the exact reviewed tree. The post-merge pinned bench reran both new
status-category checks and the 25-claim import. It verified that migration
and replay preserved the original 837P and both correlated synthetic
acknowledgment reports. [Post-merge upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48139726531/job/147737745756)

### Mismatched interchange partners in the 999 or 277CA

The Colorado test importer checks that the acknowledgment's ISA06 and ISA08
identify the frozen submission's original receiver and sender in that order.
The functional-group partners, transaction controls and claim traces still
identify the corresponding report within the interchange. The Novitas 999
examples show the payer and submitter IDs in both headers.
[Novitas 999 guide](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00004759#page=13)

Four portable cases changed only one ISA partner at a time. The previous
parser accepted each case. The reviewed fix refuses all four. All 43 portable
billing, X12 and mock-openChart checks passed against both pinned
clinical-facts contracts. [Code PR #82](https://github.com/opensoft/openPractice-code/pull/82)

The pinned fresh Frappe bench refused a mismatched 999 while both outcomes
were pending and refused a mismatched 277CA after the matching 999 was
recorded. In both cases it left the stored evidence unchanged. The first
isolated upgrade ran the same import check successfully. Its later native
restore attempted to read an authenticated encrypted backup as gzip and
stopped. [Pinned fresh bench](https://github.com/opensoft/openPractice-code/actions/runs/48165824678/job/147830349331) ·
[First isolated upgrade attempt](https://github.com/opensoft/openPractice-code/actions/runs/48165929291/job/147830725820)

The isolated migration rehearsal preserved the earlier frozen 837P and its
original synthetic 999 and 277CA through replay. Code PR #82 merged into the
registry candidate at `05632fa362deea6775ae1584b9a2ee7a4c1959d4` with the
reviewed tree. The enrolled upload, original Novitas reports and hosted
T049 remain pending.
[PracticeLab acceptance](https://github.com/opensoft/openPractice-code/actions/runs/48165836660) ·
[Exact-head Codex review](https://github.com/opensoft/openPractice-code/pull/82#issuecomment-7531852101)

The second isolated upgrade attempt passed the registry recovery and claim
checks on the reviewed code. It replayed the signed removal from the encrypted
backup in quarantine and retained the matching synthetic 999 and 277CA after
reloading Desk. [Passing isolated upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48165929291/job/147835638008)

ACR build `cf7d` published the private QA image for code `05632fa362deea6775ae1584b9a2ee7a4c1959d4`
at `sha256:f83e23bdd6b67e14aa3565bcfa7fe1da4b5979bd2093f158c6ae157b1a873b63`. The build verified 366 packaged Git files, 35 staff browser
assets, and all 19 acknowledgment tests in the image.

ACR `cf7e` ran the Frappe claim-batch and protected recovery tests on that
immutable image. The importer held both acknowledgments with a mismatched
interchange partner and kept the original report and outbound digests on
valid imports. The recovery test authenticated the AES backup, replayed the
signed deletion under HTTP and worker quarantine, remained closed across a
failed migration, and verified the retained revocation and held delivery after
authorized isolated release. Hosted T049 and the enrolled Colorado upload and
payer reports remain pending.

### Provider NPI preflight on the Colorado test release

On code `07a27d313c33afc41bb80c453d34c1abc4d38060`, the portable regression reproduced acceptance of invalid billing and rendering NPI check digits before the fix. The fix applies the existing CMS check to both fields when preparing a new release. The fixture now uses a checksum-valid rendering identifier. The earlier synthetic 837P still reconstructs to its recorded SHA-256. All 33 portable billing, clinical-facts and X12 tests passed against the two exact clinical-facts schemas. [Code PR #64](https://github.com/opensoft/openPractice-code/pull/64) · [Novitas JH 837P rules](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00198701#page=28) · [CMS check-digit rules](https://www.cms.gov/regulations-and-guidance/administrative-simplification/nationalprovidentstand/downloads/npicheckdigit.pdf)

The pinned Frappe test rejected the invalid rendering NPI before it stored a PHI snapshot or release digest. The billing case remained available, and repairing the settings released the original batch at its first configured test control number. Chromium downloaded the frozen file and retained both matching synthetic acknowledgments after reload. The tested tree merged into the registry candidate at `9fc9322f22e8deab6ae7d5a71599319d796472aa`. The enrolled Novitasphere upload remains pending. [Pinned Frappe and Chromium run](https://github.com/opensoft/openPractice-code/actions/runs/47965900282/job/147139536039)

### Payer approval and the Colorado roster digest

Record the payer reference and the SHA-256 of the exact local CSV after matching its rows to the payer-approved test roster. The portable reproduction at code `f8551fa57d1d6d32a07bd2464669ec0f9acac0d1` loaded a replacement roster under the original reference. At `00fde3acf5847796468db25310a7bcf5d57f80d9`, the site guard refused the replacement and required the digest for legacy reference-only settings. All 36 portable billing and X12 tests passed, including both exact clinical-facts schemas. [Code PR #67](https://github.com/opensoft/openPractice-code/pull/67)

The pinned Frappe acceptance checks a refused batch with no release digest or restricted snapshot and an available case. A separately approved replacement must also pass the case's existing roster binding check. The upgrade rehearsal keeps the prior reference-only configuration and reconstructs the historical 837P after a live roster edit. Hosted acceptance requires the actual approved roster, enrolled test transmission, and original acknowledgment reports. [Pinned Frappe acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47985414192) · [Packaged upgrade rehearsal](https://github.com/opensoft/openPractice-code/actions/runs/47985435006)

### Verify the frozen file when recording a Novitasphere transmission

On December 8, 2026, the pinned Frappe bench changed a synthetic name in the
restricted snapshot after the batch was released. The test-only revision
`a876c33` reproduced Desk saving the transmission reference without detecting
the changed bytes. At `1cf2b3a`, Desk reconstructed the persisted frozen
submission, rejected the mismatched digest, and kept the reference and upload
digest empty. Restoring the original snapshot allowed the same reference to
be saved against the release SHA-256. Both the standalone Frappe test and the
registry billing flow passed, and the registry flow retained matching synthetic
999 and 277CA reports. [Reproduction](https://github.com/opensoft/openPractice-code/actions/runs/48006453362) ·
[Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/48006521947/job/147273967854)

Code PR #68 merged the exact tested tree into the registry candidate at
`d7d4b298e28d36037a431b32437b7ded487686a7`. The enrolled Novitasphere test
upload and original payer acknowledgments remain pending. Hosted registry
upgrade T049 remains pending. [Code PR](https://github.com/opensoft/openPractice-code/pull/68) ·
[Post-merge registry run](https://github.com/opensoft/openPractice-code/actions/runs/48008132793)

### Billing Evidence role for the transmission reference

A staff member needs the **OpenPractice Billing Evidence** role to record
the Novitasphere transmission reference on a released batch. Desk makes
the field read-only for a billing-only reviewer. Frappe checks the role
before reading the frozen payload to verify the upload digest. The review
still requires the applicable registry scope.

The test-only run at `e39a491` reproduced a billing-only reviewer saving
the reference. The lifecycle test failed with `PermissionError not raised`.
The old bench command returned success despite the failed assertion.
[Baseline Frappe log](https://github.com/opensoft/openPractice-code/actions/runs/48033154853/job/147363062135)

At `72ebdf3` the same reviewer received a permission error. The batch kept
`Awaiting upload`, with an empty transmission reference and upload digest.
The biller with Billing Evidence saved the authorized reference, verified
the frozen digest, and imported the corresponding synthetic reports. The
bench reproduced the original frozen export and verified the TA1, 999 and
277CA paths. [Passing Frappe log](https://github.com/opensoft/openPractice-code/actions/runs/48033414753/job/147363965449)

The registry CI script now requires a passing claim-batch test summary.
A failing, skipped, or empty test result makes the required check fail even
when the Frappe command returns zero. [Code PR #70](https://github.com/opensoft/openPractice-code/pull/70)

### Billing provider street address for a new Colorado 837P

Enter the enrolled billing provider's physical street address in EDI Settings.
The exporter writes it to loop 2010AA. Common P.O. box, lockbox and lock bin
formats are rejected before the batch is frozen.
[CMS 5010 address guidance](https://www.cms.gov/regulations-and-guidance/administrative-simplification/versions5010andd0/downloads/5010_8-31-11national_call_qa.pdf#page=2)

All eight box address variants reproduced the defect on the previous candidate.
The 38 portable billing, X12 and acknowledgment checks passed on the corrected
candidate with both pinned clinical-facts schemas. The tests accepted a valid
Box Canyon street address and reconstructed the historical P.O. box file with
its original SHA-256. [Code PR #71](https://github.com/opensoft/openPractice-code/pull/71)

The pinned Frappe regression at `d88b8ee` checks that a rejected batch stays in
draft without a restricted snapshot, release digest, or claim association.
It then corrects the address and releases the batch on the original first
control number. [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/48043210966/job/147397588557)
The enrolled Colorado upload and hosted T049 remain pending.

### TA1 interchange rejection for a frozen Colorado submission

Novitas can reject the interchange before issuing a 999 or 277CA. Use **Import Novitas acknowledgment** on the released Desk batch to retain the original TA1 against the existing portal reference and release digest. A correlated rejection shows the TA1 note code and **Not generated** for both downstream reports. [Novitas JH acknowledgment guide](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00198701#page=28) · [Novitas TA1 example](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00004762#page=6)

The portable regression on code `f2edfea46cc99f9662aa0b1a404f725811eae80a` matched the rejected test interchange by its trading partners, control number, date and time. It refused a stale control, conflicting report usage and a TA1 embedded in a 999 functional group. All 36 portable billing, clinical-facts and X12 checks passed. [Code PR #65](https://github.com/opensoft/openPractice-code/pull/65)

The pinned Frappe test exercises authorized TA1 import, immutable replay, restricted report storage and the separate 999 and 277CA path. It checks that a matching rejected TA1 retains its original bytes and digest, changes the batch to rejected, and leaves both downstream reports as **Not generated** after reload. A 999 or 277CA for that same transmission conflicts with the TA1. The enrolled test remains open. [Pinned Frappe acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47970548241/job/147155231965)

### 999 file rejection before claim acknowledgment

On a released Colorado test batch, import the original 999 against the saved
Novitasphere transmission reference. A verified file rejection sets the file
acknowledgment to **Rejected** and the claim acknowledgment to **Not generated**.
An accepted 999, including one accepted with errors, leaves the 277CA pending
until it is imported. [Novitas 277CA guidance](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00004758#page=4) ·
[Novitas 999 guidance](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00004759#page=11)

For an older rejected batch, the migration verifies the frozen 837P against its
release digest and rechecks the original 999 against that submission. It
updates the claim status only when the evidence matches. If it cannot verify
the report, it leaves the prior status for review.

The pinned Frappe bench on `f27616b` reproduced the old **Pending** status
after a rejected 999. Code PR #72 merged the corrected tree at `599c699`.
Fresh install and the packaged upgrade both retained the original 999 bytes
and digest, refused a 277CA for that transmission, and returned the same result
on replay. The migration left an unreadable historical 999 pending, then fixed
the historical status after the original report was restored. Both digests
survived migration replay. The enrolled upload and payer acknowledgment checks
remain pending. [Reproduction](https://github.com/opensoft/openPractice-code/actions/runs/48074966312/job/147507407414) ·
[Fresh install](https://github.com/opensoft/openPractice-code/actions/runs/48075206054/job/147508239562) ·
[Packaged upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48075246019/job/147508386957) ·
[Code PR #72](https://github.com/opensoft/openPractice-code/pull/72)

## Wrapped registry session to frozen Colorado submission

Code `2738eb9` passed the pinned Frappe, MariaDB and Chromium suite using the synthetic Meds Rx flu case. A named staff member with scheduling and billing access booked an in-person ALF session for a linked registry patient. The API held the handoff before wrap-up. After chart completion, the biller prepared one draft and an identical retry returned the same case. Session readback exposed that case only to eligible staff. The foreign biller and scheduler without the billing role were denied. [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47755262231/job/146417045435)

The saved appointment supplied the service date and synthetic subscriber link. The mock openChart facts supplied Z23, and the draft proposed one G0008 line for staff review. Coverage and place of service were completed explicitly before the biller released the case. The bench preserved the frozen payload after a registry edit and imported matching synthetic 999 and 277CA reports against the recorded export digest. The Flutter widget test exercised **Prepare flu test claim** and opening the saved case. [Registry API](contracts/registry-api.md#practicelab-flu-test-billing-handoff)

On December 7, Chromium and Frappe 15.128.0 passed the staff workflow at code `096c27c972e0a101c31c2dc68a035848b8316255`. The named biller booked an in-person clinic session for the synthetic subscriber and completed the session and chart wrap-up. After **Prepare flu test claim** created the draft, a browser reload restored the same appointment and billing case. **Review billing case** opened that draft in Frappe Desk. The record retained the original appointment and service date, one diagnosis, and the G0008 line. Coverage verification and place of service still required biller review. The same suite verified frozen reconstruction and correlated the synthetic 999 and 277CA. PR #40 merged the tested tree into the registry candidate at `07a99125acb40cf569783e47ae6cd1ebf1961a2a`. The enrolled Novitasphere upload remains open. [Pinned browser and API acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47821232811/job/146635974754) · [Code PR #40](https://github.com/opensoft/openPractice-code/pull/40)

### Frozen 837P and acknowledgment import in Desk

On December 7, Chromium and pinned Frappe 15.128.0 exercised the same synthetic clinic session from wrap-up to biller approval. The biller confirmed fixture coverage and selected the test place of service. The browser populated the new batch's case row through the Desk form model, then used the standard save and submit actions. The download returned the original test 837P with G0008 and Z23. Its SHA-256 matched the released digest. [Pinned browser acceptance at `118f78d`](https://github.com/opensoft/openPractice-code/actions/runs/47856454811/job/146758615357)

The browser saved a synthetic transmission reference against that digest and imported the synthetic 999 and 277CA through the Desk file picker. The 999 left the claim pending. The matching 277CA advanced the result to accepted. After reload the batch retained both statuses, the transmission reference, and the same export and upload digests. Code PR #44 merged the tested source tree at `c4da46fc88b7eeebc15e04a4ea9a3711ac891d9a`. The post-merge two-image rehearsal and Desk workflow passed on that revision. [Code PR #44](https://github.com/opensoft/openPractice-code/pull/44) · [Post-merge CI](https://github.com/opensoft/openPractice-code/actions/runs/47859487688/job/146769408374)

A separate local check used mock openChart and built-in synthetic subscriber data to freeze 25 G0008 claims in one test transaction set. It reproduced the bytes and digest and correlated fixture reports for full acceptance and for a rejection on the last claim. Novitas generally requires 25 representative claims for formal testing and can adjust the count case by case. The enrolled upload still needs approved subscriber data and the original Novitas acknowledgments. [Local check source at `f3f370f`](https://github.com/opensoft/openPractice-code/commit/f3f370fca8024bfa467d645bcbe7c03e3f60f100) · [Novitas JH 837P testing guidance](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00198701#page=15)

### 25-claim Colorado registry rehearsal

On December 7, the pinned Frappe 15.128.0 run at `e6018b984db72f9259611d9d79ae7553bf8a5f91` exercised the usual Novitas JH formal test volume. A named biller registered 25 synthetic patients, booked and wrapped 25 in-person ALF appointments, and prepared and approved the matching mock openChart G0008/Z23 cases. Changing the last case's subscriber binding held the entire batch. No restricted snapshot, file digest or case-to-batch links were created. [Pinned registry acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47865616729/job/146791013587)

Restoring the matching binding released one test transaction with 25 claims. The reconstructed bytes matched the release SHA-256 even with the live subscriber mapping removed. The fixture 999 accepted the file and left the claim result pending. The fixture 277CA rejected the last claim, and the batch stored the rejection and both report digests under the same transmission reference and outbound digest. The packaged upgrade and 25-claim rehearsal passed again on merge `f82fb4bf0e6f72eaecb91df6c6df5baf72c6a1c6`. The bench generated its own roster. The enrolled upload and original Novitas reports remain external acceptance. [Code PR #46](https://github.com/opensoft/openPractice-code/pull/46) · [Post-merge acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47868389427/job/146800818669) · [Novitas JH testing requirements](https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName%3A00198701#page=15)

### Office authorization for frozen claim evidence

On December 7, both pinned Frappe 15.128.0 runs on `e6b3baab5d0884b208ff397d0f7e721163ec1a88` proved the frozen submission retained its original registry office scope. A synthetic biller with billing and evidence roles in a second practice could not download the 837P, record a portal reference, or import a 999. Revoking the original biller's office read grant blocked reconstruction. With access restored, the authorized biller reconstructed identical bytes after a live subscriber mapping change and imported both synthetic reports. The registry grant check also worked for prior frozen records with a linked booking or a retained manual-case binding. [Fresh install](https://github.com/opensoft/openPractice-code/actions/runs/47861917619/job/146777976187) · [Packaged upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47861963876/job/146778155734)

The Desk regression repeated the download and both report imports after the authorization change. Code PR #45 merged the verified tree as `ab9165f445532c918082a212d0f51ac89237dd63`. The two-image upgrade and the office authorization and Desk checks passed on the merge revision. The enrolled upload and original Novitas reports remain external acceptance. [Code PR #45](https://github.com/opensoft/openPractice-code/pull/45) · [Post-merge CI](https://github.com/opensoft/openPractice-code/actions/runs/47864889443/job/146788448831)

### Mock openChart signature and wire format

At code `42acaa8095cc77b3728f50b72725d98c33f2c458`, CI validated the four synthetic encounter response shapes against the clinical-facts 1.0 schema at assembly spec pin `e54702f`. Its SHA-256 digest matches the digest cited by the openChart companion change at `afcca3b`. The billing reader refused a blank, oversized or non-string clinician reference and a malformed, impossible or zone-free signature timestamp. Valid UTC and offset signatures still produced Z23. The pinned Frappe suite also repeated the browser billing handoff, frozen reconstruction and synthetic acknowledgment correlation. PR #41 merged the exact tested tree at `5e190736589245ae39d7f152b3ba0e9929dfba8c`. These checks cover the mock billing path. [Contract regression](https://github.com/opensoft/openPractice-code/actions/runs/47826049914/job/146652540973) · [Pinned registry acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47826028015/job/146652463484) · [openChart companion digest](https://github.com/opensoft/openChart-spec/blob/afcca3be7f466b5e90ceaa491df991dc72752694/openspec/changes/define-openpractice-boundary/specs/openpractice-patient-linkage/spec.md)

The mock handoff regression at `151d474de569a9811fd3812dc6344a5514dc59a7`
requires a positive integer version on the encounter and on each diagnosis, plus
a nonblank diagnosis reference. A Boolean diagnosis rank is refused. A separate
comparison generated the office and Meds Rx G0008/Z23 files with the old and
new readers. Each valid fixture kept its original review revision and exact
837P bytes. All 39 portable billing and acknowledgment tests passed with the
ratified and proposed clinical-facts schemas.
[Code PR #74](https://github.com/opensoft/openPractice-code/pull/74)

The pinned Frappe run with the rebuilt `606466c` source checked an approved
Meds Rx case whose mock diagnosis returned a Boolean rank at release. The batch
stayed in draft without a restricted snapshot, file digest or case association.
Restoring the valid rank let the same draft release at its first eligible
interchange control. The upgrade also reconstructed a historical 837P after a
live roster edit and matched the original bytes and digest. Colorado acceptance
still requires the enrolled upload and original payer acknowledgments.
[Packaged Frappe upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48092158638/job/147568421487)

### Submitter-reserved interchange range

On code `c1a803d0f9e530fd4fb28f6b5b6c4a8c3bf25e2f`, the disposable Frappe 15.128.0 bench exercised the optional inclusive last interchange control number through a registry-backed billing case. The original behavior allowed a batch above the reserved limit to release. The corrected run released the batch at the exact limit. It rejected the next draft before writing its restricted snapshot or export digest, and the rejected attempt left the billing case available for the permitted batch. Blank limits preserve the original sequence. [Prior behavior on the pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47761927138/job/146440697479) · [Corrected pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47762159090/job/146438912684)

The same corrected run passed all 153 registry and 22 billing and X12 unit tests, Chromium staff acceptance, and synthetic 999 and 277CA import for the released file. PracticeLab browser and scheduling regressions and Codex review passed on that code. The code is tracked in [PR #30](https://github.com/opensoft/openPractice-code/pull/30).

### Reserved interchange controls are assigned at release

In the previous implementation, the batch draft sequence shifted the first reserved number. The isolated regression confirmed that a valid first release failed with an exhausted-range error after another draft existed. [Regression on the previous implementation](https://github.com/opensoft/openPractice-code/actions/runs/47923194238/job/146991477535)

The pinned Frappe run on `ba5bec9cd70fa584521b0dced5c24cf477c1918f` reserved one synthetic control number and prepared two approved billing cases. An earlier draft stayed pending while the other batch released at the configured number. A release attempt for the remaining case left it in draft with no restricted snapshot or export digest. Extending the range by one let that same draft release at the next number. The original 837P reconstructed byte for byte and retained its matching fixture 999 and 277CA. A separate 25-claim batch used the first number in a new range and kept the mixed acknowledgment result. [Fresh Frappe and Chromium](https://github.com/opensoft/openPractice-code/actions/runs/47923418460/job/146992291116)

The isolated upgrade from rebuilt PracticeLab source `606466c36947509fe1b96d357788ad969f83a2f3` repeated the reserved-range, reconstruction and acknowledgment cases. PracticeLab smoke and Codex review passed. Code PR #53 merged the identical tested tree at `7e84537bf7cd53ed89b8d3b93dd722c87c298855`. [Isolated upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47923489004/job/146992560042) · [PracticeLab smoke](https://github.com/opensoft/openPractice-code/actions/runs/47923454503) · [Code PR #53](https://github.com/opensoft/openPractice-code/pull/53)

### Reconstructing an 837P frozen before the upgrade

The isolated rehearsal rebuilt the PracticeLab source image from `606466c36947509fe1b96d357788ad969f83a2f3` and froze a synthetic Meds Rx G0008/Z23 claim before replacing the source container. The fixture kept the original 837P bytes, SHA-256, interchange control, restricted snapshot reference and synthetic transmission reference inside the disposable bench.

On code `5c08e414fd605a613d34911e92d61b4aa1f37ead`, the upgraded site changed a synthetic subscriber name in the live roster and rebuilt the original file through the authenticated download endpoint. The bytes and digest matched exactly, and the submission still resolved to the original restricted snapshot. Migration replay preserved the archived manual statuses and the download audit. A user with billing access alone was denied reconstruction. The authorized biller then imported the fixture 999 and 277CA, and readback tied both to the original submission, transmission reference and digest. [Two-image rehearsal](https://github.com/opensoft/openPractice-code/actions/runs/47935685495/job/147035562478) · [Test change](https://github.com/opensoft/openPractice-code/pull/55)

The enrolled Novitasphere upload and the original payer acknowledgments remain the external acceptance for Colorado.

## US1 registry acceptance reconciliation

The portable tests and pinned Frappe and Chromium run at [code 0c91587](https://github.com/opensoft/openPractice-code/commit/0c9158703147b003460b7b1b552129cccc2c8aa1) cover the remaining US1 implementation items. [Pinned acceptance run](https://github.com/opensoft/openPractice-code/actions/runs/47655039777/job/146099416510)

| Item | Verified coverage |
| --- | --- |
| T016 | Portable contact and coverage tests exercise preference changes, dated history, self-pay, overlapping priorities, preservation of used versions and dated events. The Frappe scenarios verify self, new parent and existing-party guarantor assignments, along with verified non-self subscriber coverage. |
| T018 | The migrated registry installs required and indexed patient-role and dated-fact DocTypes. The patient role has a unique party field. The guarantor and coverage histories retain original versions, and effective dates are enforced through the registry commands. |
| T020 | Named API sessions read and update scoped patient records and typed facts. The acceptance checks stale revisions, duplicate coverage intents, closed projections, authorized history and protected audit. |
| T021 | Chromium covers search, registration, dated edits and history, distinct registration, guarantor assignment and role promotion, coverage changes and the saved session desk workflow. The Flutter suite covers client transport, stale edits and overlap feedback. |

The qualified hosted alpha.1 to alpha.2 upgrade, separately granted registrar journey, US2 authority and confidentiality, and release checks remain on their own acceptance items.

## Scoped guarantor read and patient audit

The test-first run reached a current synthetic guarantor assignment after the named verification and patient-role promotion both passed. The starting API returned HTTP 417 because the scoped role-read operation was absent. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47655923594)

The first implementation run reached the operation but received the generic unavailable response because the role view was missing its JSON import for the stored legal name. The correction retains the protected error response and adds the missing import. [First implementation run](https://github.com/opensoft/openPractice-code/actions/runs/47656122044)

The pinned Frappe and Chromium suite passed at [code da29210](https://github.com/opensoft/openPractice-code/commit/da292108c61bf96d574254d1c884a9c3403544f7). [Passing CI run](https://github.com/opensoft/openPractice-code/actions/runs/47656584833/job/146104299829)

- A role-only reader received the guarantor's legal name, current relationship and effective date with the scoped references. Patient demographics, the patient-role ID, dependent data and account or contact details were absent. The same reader could not open the full patient record.
- The API denied a missing grant, another practice, a setup-only user, another office, a mismatched party and an expired assignment. The successful scoped read produced one protected patient-read audit entry with the named actor, acting role, exact relationship and the guarantor's patient-role ID. The audit anchor verified.
- An ordinary staff read of the dependent also recorded the related patient role when it disclosed the guarantor name. Chromium opened the scoped details from the current staff patient record.

This covers the first T022 cross-role read scenario. The later bench below adds the delivery-policy checks.

## Dated confidentiality and held contact work

On the test-first run, the existing command returned `action_held` for communication instructions. The pinned Frappe and Chromium suite passed at [code 2ed6191](https://github.com/opensoft/openPractice-code/commit/2ed61913a927ed2c479bf266e3c7afb7975c9a28). The run also passed 81 registry tests and 14 billing and X12 tests. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47658195255) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47658536620/job/146110503453)

- After adding a synthetic parent's patient role, a named registrar recorded `no_home_mail` and an alternate address. The resolver selected that address when preparing a postal statement to the same party as the child's guarantor. The parent's home address remained excluded. The ordinary staff search and patient read omit the instructions unless the actor explicitly requests them under the appropriate grant.
- Two conflicting alternate addresses or the absence of an authorized alternate held the contact. Repeating a held intent returned its existing work reference, including after a conflicting instruction was ended. The list returned the open work for the named requester without a destination. The database and audit fixtures verified ownership, protected history, and patient-read audit for the related party.
- A dated exception for the recipient's patient role allowed their own mail during the authorized dates. The child's statement was still held. Portable tests cover the inclusive exception dates, resumed restrictions, the stricter result when another instruction applies, voicemail, text and email prohibitions, alternate-only handling and a home address relabeled as an alternate.

This is the same-party registry decision and held-work acceptance under T022 and T025. The next acceptance below adds staff entry through the current guarantor and review of the held contact.

## Guarantor instructions and review of a held contact

The pinned Frappe and Chromium run at [code 6d524ea](https://github.com/opensoft/openPractice-code/commit/6d524eaa9b1d37d956eea4df30702d8d78481d9c) passed fresh install, migration and the scoped HTTP and browser scenarios. The run passed 82 registry tests and 14 billing and X12 tests. The first test run rejected the new guarantor scope. An intermediate run passed the Frappe scenario and exposed a Chromium assertion that matched both the visible success message and its accessibility announcement. The successful browser test reopened the scoped record and checked the saved instruction version. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47659374621) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47660500424/job/146116689790)

- A named member of staff recorded a restriction and alternate email for a synthetic guarantor with no patient role. The instruction was owned by the guarantor's party, and the dependent's own instructions stayed empty. The API refused ungranted access, mismatched or expired assignment references, and stale instruction versions.
- A held postal contact stayed open until its named owner selected a permitted channel. The owner could approve the authorized email, and the delivery decision used only that approved destination. A direct destination override and the prohibited postal route were refused. After the alternate email changed, resolving the original contact reopened the work. The protected audit identified the reviewer and the relationship.
- Chromium reopened the record and read back the new guarantor restriction before approving the reopened hold. The staff list then showed no open contact holds for that record.

This is synthetic registry and staff-workspace acceptance under T022 and T025. The next acceptance below covers patient-role entry in the same workspace. Enforcement across separate linked parties and the live statement and reminder handoffs remain open.

## Patient communication settings and history

The pinned Frappe and Chromium run at [code 649c877](https://github.com/opensoft/openPractice-code/commit/649c877c7ae87ac6fdcdafe7bc52a2b204644840) passed 82 registry tests, 14 billing and X12 tests, fresh install, migration and browser acceptance. The earlier browser run could default to the secondary office, where the registrar correctly had no registration action. The passing harness selects the synthetic primary office explicitly. [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47662015087/job/146121457215)

- A named registrar opened the protected settings, recorded a restriction and an authorized alternate phone, revised the phone and ended the instruction. January 31 returned the original version, and the version history retained both saved versions. The current view showed no active instruction after the end date.
- Ordinary patient access stayed available to the staff reader without the communication grant. Their response contained no communication instructions, and the staff page offered no entry to the protected settings.
- The API refused a stale instruction version and recorded protected reads under the communication grant with the related party and version references. The guarantor and held-contact regression passed on the same bench.

This covers staff entry from both roles and same-party delivery decisions under T022 and T025. Those tasks retain the remaining linked-party and downstream acceptance. The next registry slice is T023 and T026 for own-record decisions and the outside-accountant alternative.

## Own coverage review and outside-accountant acknowledgement

The pinned registry bench passed at [code 1e0c5ba](https://github.com/opensoft/openPractice-code/commit/1e0c5ba2c26542279e5b44ca31516096b89db525). It ran 87 registry tests and 14 billing and X12 tests, with both fresh install and migration. The own-coverage scenarios exercised the real API, MariaDB and anchored audit. The existing staff browser suite also passed. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47662909219) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47664057267/job/146127933056)

- A staff member's direct change to their own self-subscriber coverage was held. The submitted review kept an authenticated copy of the exact command. A second named staff member with the office's coverage grant approved it and the registry committed one coverage version. The proposer could not approve while that person held the grant. A substitute command was refused, and replaying the decision did not add another coverage version.
- After the second grant ended, a correction waited without an eligible outside accountant. The bench verified that an accountant with another practice role could neither qualify the one-person alternative nor acknowledge its notice. Once the outside accountant was eligible, the sole coverage grant holder approved the exact correction and the registry opened a notice naming the roles in use and the other roster entries without patient or coverage fields.
- The notice remained open until the eligible outside accountant acknowledged it. The audit verified the named coverage reviewer, the staff member acting on their own patient record and the named accountant. Portable cases also cover the same party under a second binding and an agent with the proposer's sponsorship or with independent or unknown sponsorship.

This provides the own self-subscriber coverage API and acknowledgement evidence for T023 and T026. The next acceptance below covers the staff review screens. Shared work-inbox escalation, additional owner and representative decisions, linked-party safeguards, and production accountant qualification retain separate acceptance.

## Outside-accountant independence after an identity link

The pinned registry run at code `0a5cbb82efca7f7869d6a59fa8f51e4db9d9de4e` exercised a synthetic accountant notice after an identity link made the accountant a staff alias. The API denied both listing and acknowledging the notice. After the fixture removed the link, the same still-open notice was available to the eligible accountant. The named acknowledgement and protected audit verified. [Pinned Frappe and Chromium run](https://github.com/opensoft/openPractice-code/actions/runs/47727160383/job/146327982319)

The same run refused refund, representative-authority and unrelated address commands through the coverage review API. A staff parent used the ordinary scheduling grant to book a dependent's session. The portable authority cases covered an affected representative and agent sponsorship alongside the named human decisions. This closes the T023 registry tests. The live financial and patient gateway actions retain their own acceptance.

## Protected guarantor changes

The test-first authority case reproduced the rejection of a guarantor proposal at code `e83c302`. With the implemented flow, a synthetic staff patient submitted a new dated guarantor assignment. The Frappe API held the direct write and kept the original assignment effective while the case was pending. An independent holder of the guarantor grant approved the stored command. A replay returned the original decision. A competing case became stale, could not be approved and could be rejected by the current reviewer. The proposal readback omitted the contact destination.

The same synthetic bench exercised a staff guarantor changing a dependent's assignment. With the peer grant disabled and the outside accountant unavailable, the proposal waited. After the accountant became eligible, the recorded one-person alternative applied. The notice stayed open for acknowledgement and contained roster evidence. The historical parent assignment and account, the written change, and the named approval verified in the database and the protected audit. [Frappe API and audit evidence](https://github.com/opensoft/openPractice-code/actions/runs/47729921619/job/146336701944)

Code `aaf6e136cb01ab39dee574b62239fc1f606e4263` passed the pinned Frappe and Chromium suite. The proposer submitted the dated assignment from the patient record and could view the request in the office queue. A separately signed-in guarantor reviewer opened that same request, read the effective date and proposed relationship, and approved it. The proposed change stayed pending until that decision. The queue cleared after approval. This completes the standalone review behavior under T026. [Passing API and staff browser run](https://github.com/opensoft/openPractice-code/actions/runs/47731342068/job/146341192051)

## Staff coverage review and accountant notice screens

The pinned Frappe and Chromium run passed at [code 026edc6](https://github.com/opensoft/openPractice-code/commit/026edc69462ee23f6e653c4a49b9093d9ee5f3d9). It passed 87 registry tests and 14 billing and X12 tests. Flutter analysis and all 11 widget tests passed locally. The two initial widget cases failed on the old workspace, which still displayed patient search in offices limited to coverage review or accountant notices. [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47665401215/job/146132093046)

- A staff member used their own patient record to submit a coverage correction. Their existing coverage stayed effective while the submission was pending. The assigned reviewer found the request in their office's queue. The detail showed the member ID ending, and the decision was bound to the review revision. The proposer could inspect the pending case without receiving the approval controls.
- The assigned reviewer approved the masked proposal. A fresh browser session signed in as the staff member and read back the applied member ID on their own patient record.
- An outside accountant entered the office's notice view, saw the roster-role evidence, and acknowledged the open notice. The browser confirmed that the acknowledged notice left the open list. Patient search and coverage decisions were unavailable from that accountant scope.

The staff own-coverage and accountant-notice journeys are covered under T028. Owner-link workflows, escalation in the shared work inbox, and the production accountant qualification path remain open.

## Factual owner recording and ordinary endings

The pinned Frappe run passed at [code 1230293](https://github.com/opensoft/openPractice-code/commit/1230293ed2378963481e713a69ffd092f79f26c9). It passed 91 registry tests, 14 billing and X12 tests, fresh install, migration, scoped database checks, authenticated HTTP, and the existing staff browser suite. [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47667034049/job/146137269824)

- Two requests to record distinct owners contended for the practice lock. Both distinct owners were recorded, and exactly one request used the first-record exception. A factual owner without a grant could not use the management endpoints. Existing named roster roles received in-app notices with opaque references and dates.
- A sole synthetic manager could record the first owner. Loss of the audit anchor rolled the attempt back without consuming the exception. The committed retry retained its receipt, named actor and evidence. A separate eligible manager then appended an ordinary ending. The original link stayed in history, and subsequent recording left the first-record marker on the original link.

The next acceptance covers the protected ending decisions and the preparation of affected-owner notices.

## Protected owner endings and notice preparation

The pinned Frappe bench passed at [code e677493](https://github.com/opensoft/openPractice-code/commit/e677493dc048d00ee5b945aa017d3530d7621aee). It passed 91 registry tests, 14 billing and X12 tests, fresh install, migration, authenticated HTTP, and database and audit readback. The existing staff browser regression also passed. The test-first run reached the missing review RPC. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47668072933) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47668837710/job/146142958703)

- An owner's proposed ending stayed pending while the link remained active. A named independent manager approved it, and the approval appended one ending with the original proposal and decision attributed separately. An identical retry returned the saved decision.
- With the other manager's grant disabled, the sole eligible manager could not approve until an independent outside accountant joined the roster. The allowed decision created an open practice-wide notice with contemporaneous roles. The named accountant acknowledged it, and it left the open queue.
- A controller rejected a recorded-in-error proposal and the link stayed active. On a separate reviewed submission, the controller approved the correction. The registry prepared a notice for the named party and another owner still in force. The contact policy selected permitted alternate mail and the owner without a usable destination produced open work assigned to the deciding controller. The outside accountant saw that work without the destination or mistake text. The protected audit and decision receipts verified.

The following acceptance covers dated changes to the same ownership link.

## Dated ownership corrections

The pinned Frappe run passed at [code e365ffe](https://github.com/opensoft/openPractice-code/commit/e365ffe16136b16411533ec77f8e775263f3e5c9). It passed 92 registry tests, 14 billing and X12 tests, fresh install, migration, the real HTTP and MariaDB assertions, the anchored audit, and the existing Chromium regression. The test-first commit failed at the missing correction parser. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47669782304) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47669983522/job/146146607860)

- A manager corrected a synthetic third party's ownership date twice on the same link. A replay kept the same result. The original date and each correction were readable, and separate notices reached the roster in the app. Active-owner readback showed the party become effective on the final corrected date.
- The first-ever link kept its original record and permanent marker through a historical date correction. Its existing ending and reason stayed intact. A start date on or after the ending and an interval crossing another link for the same party were refused.
- A manager's own-link correction stayed pending until another named manager approved the saved proposal. The audit tied the resulting revision to that proposer, reviewer and evidence. An ending using the old revision was refused, and the updated revision allowed an ending that preserved the corrected start.

The next acceptance covers notice execution through the standalone synthetic transport.

## Owner notice handoff and receipt reconciliation

The pinned Frappe bench passed at [code f1ad678](https://github.com/opensoft/openPractice-code/commit/f1ad678a2a5932f5c7cbe94f259094ae107fb82b). It passed 92 registry tests, 14 billing and X12 tests, fresh install, migration, authenticated HTTP, database and independently anchored audit checks, and the existing Chromium regression. The test-first bench failed when it reached the missing delivery port. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47670975451) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47671427150/job/146151208412)

- Only the assigned decider could hand off the notice. A missing audit anchor prevented a transport call and left the notice ready. Changing the approved alternate address after reservation reopened the notice without using the stale destination. A fresh attempt used the current alternate address, saved the receipt, and replayed without retransmission.
- A missing destination left open work. After a permitted destination became available, definite non-delivery could be tried again under a separate attempt. An uncertain outcome stayed visible to the decider and accountant. A missing lookup receipt left it unresolved. A verified receipt closed it without sending again, and the decision receipt remained linked to the original attempt in protected audit.

The transport in this acceptance was synthetic. Live channel integration, work escalation and the dedicated staff screens remain open. Same-person and unresolved-split authority checks depend on the later identity-link phase.

## Staff owner records, review decisions and notice work

The pinned Frappe and Chromium run passed at [code c3cf9ed](https://github.com/opensoft/openPractice-code/commit/c3cf9ed121b9381952673617d73bff57d19891d9). It passed 92 registry tests, 14 billing and X12 tests, fresh install, migration and authenticated HTTP. Analysis and all 15 Flutter tests passed. The four new widget cases first failed because the owner views were absent. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47672515014) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47674546501/job/146161180580)

- A manager used the selected practice to record an existing synthetic owner by party reference. The manager submitted a correction to their own record and reopened the pending case after browser reload. The case offered no decision controls to the proposer. The second named manager rejected it, and opening the original record confirmed its start date stayed intact.
- The proposing manager requested a recorded-in-error ending for a different synthetic owner. The assigned reviewer approved it through the scoped queue. The queue omitted the proposal, and the approval applied the exact reviewed command.
- The outside accountant opened the selected practice's undelivered work view. Each notice had its own accessible work reference. The view had no contact values, patient search, or owner write and decision controls.

This covers the staff ownership and scoped oversight journeys under T028. The following run verifies overdue work escalation. Live transport and same-person safeguards retain separate acceptance.

## Scoped overdue ownership work

The pinned Frappe bench and Chromium passed on code `8c1f82d753fc4db7bf60d936c140dbc78a8495da`. The run passed 92 registry and 14 billing and X12 tests, fresh install, migration and authenticated HTTP. Flutter analysis and all 16 widget tests passed. The test-first widget failed at the missing **Overdue owner work** control. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47675625367) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47675792403/job/146165164536)

- Overdue reviews, undelivered notices and open owner acknowledgements appeared in due-time order to the practice manager and authorized controller. The queue masked contact values and proposals. Staff from another practice and the outside accountant were refused this oversight view.
- The original item, hold and assigned decider were preserved. The proposer and read-only controller could not approve. A named reviewer disposition, the designated accountant's acknowledgement, or a verified delivery receipt removed the corresponding item.
- Chromium opened the queue from the selected practice and displayed the overdue work reference with no decision controls. Together with the prior staff browser run, this completes the standalone T028 acceptance. Live transport and shared work-inbox reminders and named-cover routing retain separate acceptance.

## Patient-role guard across active same-person links

The pinned Frappe bench passed on code `1b06c3dd2bc9259d580d76247283a496627efa8b`. It passed 94 registry tests, 14 billing and X12 tests, 16 Flutter tests, fresh install, migration, authenticated HTTP and the existing Chromium suite. The test-first run failed at the missing graph implementation. The first implementation run reached the new fixture after the payer test had changed the registrar's Frappe roles. Moving the identity case before the payer fixture let it use the original authenticated session. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47676840808) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47677605971/job/146170915387)

- After staff had searched for and verified the synthetic guarantor's identity, the bench's protected fixture connected that party to an existing patient through a third party. Registration checked the current links under the practice lock and returned `linked_patient_role` with an opaque work reference. It preserved the existing patient role, the guarantor assignment and the candidate's missing birth date.
- A retry returned the same work reference. Database readback found one open item owned by the requesting registrar. The independently anchored audit held both refusals, and the response exposed neither the linked party nor the patient reference. The fixture also confirmed that an ended edge did not join an unrelated party to the active component.
- The portable graph tests exercised an alternate path and a disconnected component. The new HTTP test uses synthetic stored edges. Staff comparison, named approval, the live link-versus-registration race, scoped split review, and the remaining group safeguards stay on the T029/T033 worklist.

## Scoped same-person review and named approval

The pinned Frappe bench passed on code `1438fc838201b39ab608bcea79e6c4c5ce5fe0d3`. It passed 94 registry tests, 14 billing and X12 tests, 16 Flutter tests, fresh install, migration, authenticated HTTP, and the existing Chromium regression suite. The test-first run reached the unimplemented review kind. An intermediate fixture expected the same reviewer for two pairs with different office scope. The final fixture used the assigned signer for each pair. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47678625068) · [Passing pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/47679636726/job/146177423733)

- The proposer opened a review for two synthetic parties and a matching evidence reference. The signer received both labeled identity projections and the evidence reference. Approval required the comparison and a confirmation. The proposer, an ungranted account, a reviewer outside the displayed patient's office, and a roster member whose party was involved could not decide or receive unauthorized details.
- A birth-date update made the first comparison stale. The signer approved a fresh proposal. A second scoped signer linked two other accessible records without receiving the indirectly linked patient's identifiers. An identical approval replay returned the same edge. Database and anchored audit readback confirmed the canonical parties, the expected named signer for each edge, and the protected source evidence. The guarantor assignment and existing patient role kept their original records.
- The pinned MariaDB case put the real approval and registration requests behind the same practice lock. One operation committed. The other either received the linked-patient-role hold or had its comparison invalidated by registration. The readback checked the winning operation's group and patient-role state and independently verified audit integrity.

The next run verifies group privacy and own-record protections in other workflows. Grouped staff display, ending and disposition, and the Flutter review remain open. The one-person notice path is wired to the existing accountant flow and retains its own synthetic acceptance.

## Confidentiality and own-record safeguards across active links

The pinned Frappe run passed at `3dc9b9066ec669d9b4b724cad02e0158dec7b605`. It passed 96 registry tests, 14 billing and X12 tests, 16 Flutter tests, fresh install, migration, authenticated HTTP, and the existing Chromium regressions. The test-first run failed at the missing inherited-restriction and grouped-authority interfaces. The first bench fixture reused a patient with an alternate address from an earlier owner-notice scenario. The passing run used a fresh synthetic group and office. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47680827217) · [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47681707998/job/146184027224)

- Staff signed links from a roster party to its patient party and from that patient party to a separate guarantor record. The delivery resolver initially allowed the patient's home address and the guarantor's own email. A dated instruction seeded on the roster party introduced `no_home_mail` and `no_email`. The resolver held both contacts and returned work assigned to the registrar. The audit referenced the applied instruction. It gave neither contact the roster party's alternate.
- The registrar recorded and reviewed a dated alternate on the patient party. Only then did the resolver allow the patient's own alternate. The guarantor's email work stayed open. The patient record displayed its own instructions.
- The linked staff member could submit a coverage review but could neither write coverage directly nor decide the review. The patient-party roster member was also excluded, and the independent reviewer approved. A direct change to the child's guarantor assignment was refused. The linked owner-date correction required a separate manager's decision. Database and anchored audit checks verified the resulting holds, role records and attributed decisions.

This verifies the local delivery and own-record portions of PR-15 in T029, T032 and T033. The next run exercises link ending and the split hold. Grouped staff search, the Flutter identity review, and effects for ledger and EHR workflows remain on the acceptance checklist.

## Signed link ending and retained pair protections

The pinned Frappe bench passed on code `2877c95b9a2f77f56ab0cdff4c5975a3e9b48901`. It passed 98 registry tests, 14 billing and X12 tests, 16 Flutter tests, fresh install, migration and the existing Chromium regression suite. The test-first run failed at the missing split graph operation. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47682860449) · [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47683211574/job/146188794650)

- A synthetic staff member proposed ending a link that involved their own party. The assigned independent reviewer compared both parties and signed the ending. An exact retry returned the same receipt. The active alternate path preserved the group and its contact restriction, and the ending created no split case.
- The reviewer then signed an ending that separated the patient from the other two parties. The active groups changed. Both crossing pairs remained protected under one due review. The registry still held a newly requested email, a direct own-coverage change and the attempt to add a patient role to the separated guarantor. The original roles, assignment, and signed link history remained traceable.
- Database and anchored audit readback verified the ending reason and signer, the two protected pairs, and references to the affected contact work and instruction versions. The practice manager's overdue queue showed the pending case and pair count without disclosing the parties.

This covers the end and hold behavior under T030, T033 and T034. Independent per-pair disposition and release, grouped staff review screens, and EHR and ledger effects retain their own acceptance.

## Independent disposition of separated pairs

The pinned Frappe run passed on code `3bb3007318125572e3a6bf5fcc302b168c4ec9d2`. It passed 98 registry tests, 14 billing and X12 tests, 16 Flutter tests, fresh install, migration, authenticated HTTP, and the staff Chromium regression suite. The test-first run reached the split review and received HTTP 400 for the unimplemented review kind. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47684277193) · [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47684566292/job/146193086865)

- The independent reviewer confirmed distinct identities for each of two protected pairs. After the first release, the remaining pair still held a new email request. After the second release, the registry allowed a new request to the patient's own email and restored access to the staff coverage action. The existing contact work stayed held for recheck. Both decisions kept charge protection held.
- The API refused an out-of-office read, a decision from the ending signer or an actor with an own-record conflict, missing distinct-identity confirmation, an invalid reason, incomplete work references, and a stale comparison. Exact replay returned the original receipt after the case closed. The database and anchored audit verified the signer, evidence references and dispositions.
- A second signed split recorded retention for one pair and release for the other. The case resolved when both decisions were recorded. The retained safeguard still held a new email request.

The pinned rerun at code `e162d266388677c19fcd856b438d247c63e2f909` also passed the signed link-ending and alternate-path checks, independent per-pair dispositions in the API, and the staff Chromium review. This completes the registry's T034 pair protections, overdue review and scoped release acceptance. The EHR, ledger and hosted upgrade have separate acceptance. [Pinned rerun](https://github.com/opensoft/openPractice-code/actions/runs/47713287980/job/146283732508)

## Staff-only grouped search and record display

PR-15 groups linked parties for staff within the access granted for each role. Search returns the group when an exact match points to a visible linked party, and the patient record displays its own group. The original party, patient record, and guarantor assignment retain their identities. [Ratified PR-15](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L225)

- The test-first bench returned HTTP 400 when the staff client requested grouping. The widget test also found no grouped result before the change. [Test-first bench](https://github.com/opensoft/openPractice-code/actions/runs/47685706299)
- The signed synthetic group joined a patient, a guarantor and a roster party. The authorized staff account could find the same group through either visible name. The primary-office-only account saw its expected exact guarantor candidate and received no cross-office patient projection or group metadata. The grouped response omitted the roster party and contact details. The protected audit identified the roles, references and grants used. Dropping a redundant edge preserved the visible group, and the true split removed the grouping immediately while the unresolved safeguards continued to hold. [Frappe HTTP and audit checks](https://github.com/opensoft/openPractice-code/actions/runs/47686078130/job/146197775934)
- The first Chromium attempt lost its guarantor fixture when the registration race applied a more recent assignment. The race now has its own dependent. The next browser run exposed a card that combined labels into one accessibility control. Each searchable patient and each record label now has its own accessible element. The corrected Chromium flow passed locally with a mocked registry, including separately selectable patient records in one group. [Fixture rerun](https://github.com/opensoft/openPractice-code/actions/runs/47686996949/job/146200661529)

Code `9d280c4c53dd3e37ef18a80fec9e4fdb793bed57` passed the pinned Frappe and Chromium suite. The browser found the group through the guarantor, selected the linked patient, and opened the original record with the other role labeled. Fresh install, migration, 98 registry tests, 14 billing and X12 tests, and 17 Flutter tests passed. The bench also reran the signed link and registration race, verified guarantor reuse, and independent split disposition. [Passing pinned suite](https://github.com/opensoft/openPractice-code/actions/runs/47687609163/job/146202601988)

T029 and T033 are verified for the registry. Staff review and disposition screens, duplicate retirement, EHR and ledger effects, and hosted upgrade keep their own acceptance.

## Staff link and split decisions

The T037 workflow starts from two authorized exact search results, or from a selected patient's active link. It uses the named staff comparison, evidence and approval rules in PR-15. Staff reopen cases from their scoped queue. A split comparison records a decision for one pair at a time and preserves held charge protection.

The test-first Frappe run reached the missing review queue and received HTTP 417. The three Flutter tests first failed at the absent staff review routes. They passed with the new screens. The tests exercise a proposer who can view the comparison, a named reviewer whose stale signature is refused until they reload, and a split reviewer who confirms evidence while preserving current work references. [Test-first Frappe run](https://github.com/opensoft/openPractice-code/actions/runs/47688716258)

The first implementation run passed fresh install, migration and authenticated API acceptance. Chromium found that the nearby record and link buttons could activate the wrong page. The staff page now separates the two actions. Both actions passed a local Chromium check with a mocked registry before the pinned rerun. [First implementation run](https://github.com/opensoft/openPractice-code/actions/runs/47689269983/job/146207764715)

The pinned run at `2afb32285b3b9fa8e7f5c7ecba89142ff1c9ed01` passed 98 registry tests, 14 billing and X12 tests, 20 Flutter tests, fresh install, migration, the authenticated API and the full staff Chromium suite. The bench refused a selection token copied into a different staff session. Queue responses were limited to the proposer and current authorized reviewer and used references and timing without the identity details or source evidence. [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47690031311/job/146210141780)

- A named registrar selected the synthetic patient and guarantor from exact search and proposed their link. The registrar saw both identities in a comparison. Approval was available to the assigned staff reviewer, who confirmed the evidence and approved the link in a separate session.
- The registrar loaded that patient's active links and proposed ending the exact edge with a coded reason. The same assigned reviewer approved the ending. A third named staff member opened the resulting split case, confirmed distinct-identity evidence, and released the selected pair's registry protections. The case resolved with charge protection held.
- The protected audit and independent anchor verified the proposer, link signer, ending signer, and split signer, plus the disclosed patient role on the active-link read and the evidence reference on the disposition. The original patient role and guarantor assignment retained their parties.

This covers the link, ending and split-decision screens under T037. Duplicate-retirement approval and the broader dependency-boundary and hosted upgrade acceptance remain open.

## Protected duplicate retirement

PR-11 and PR-15 require the staying and retiring roles to belong to one active identity group. The authorized signer compares the two roles. The registry verifies that relationship review work exists before committing the dated decision. [Ratified registry spec](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L239)

The test-first Frappe run passed the setup-only refusal, then failed when the old API returned HTTP 400 instead of the expected 409 for two roles in different groups. The passing pinned suite at code `adb4d45e31fff353fb81ebe8ce83946293e398b1` ran 104 registry tests, 14 billing and X12 tests, 20 Flutter tests, fresh install, migration, scoped database and authenticated HTTP checks, and Chromium staff regression tests. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47691271331) · [Passing pinned suite](https://github.com/opensoft/openPractice-code/actions/runs/47692533303/job/146218053963)

- The bench refused a retirement that would discard the active EHR link, held unavailable or expired evidence, required withdrawal of a pending same-target request, and assigned conflicting-target work for EHR identity review. The owner overdue queue displayed scoped references.
- Native future bookings, controlled uncharged visits and unbilled charges blocked retirement. An in-flight claim and an open balance stayed associated with the duplicate. A future booking inserted after comparison and a signer grant revoked after comparison each prevented the signature from taking effect.
- The eligible staff signer recorded the dated decision after relationship review. Existing history and ownership stayed on their original records, activity after cutoff was refused, an exact retry returned the original receipt, and the audit anchor verified.
- The sole eligible link signer could proceed only with scoped outside-accountant oversight. The alternative recorded a notice without patient details, and the accountant acknowledged it without a patient-read grant.

This is T031 and T035 API acceptance on the isolated pinned bench. T037 covers the staff approval screen. Trusted production EHR and revenue-cycle evidence, peer effects, and hosted acceptance each need their own verification.

## Staff duplicate retirement

A staff member with the practice retirement grant starts from the current patient record and selects an active patient role from the same visible group as the record to keep. The proposal includes the date and both record revisions. A held proposal shows the reason and the work reference. The proposer can open the scoped comparison, and the authorized signer must confirm the roles side by side before approving.

The two test-first Flutter cases reached the missing retirement review route and failed. They passed once the route was implemented. The tests check signer eligibility, wait for explicit confirmation, verify the guarded command and its idempotency key, and clear the previous comparison after a new booking blocks the command. Flutter analysis and the full local suite passed with 22 widget tests. A Chromium run against mock RPCs exercised choosing the staying record, a held proposal, retry after the condition cleared, and the dated approval receipt.

The first pinned run found that an office reader with a practice retirement grant received the proposal action on an unlinked record. The action now requires a current patient record and a visible active patient role in its group. The corrected pinned run at code `60678444988baa2b7db326cec0f6691649f0bf6d` passed 104 registry tests, 14 billing and X12 tests, 22 Flutter tests, fresh install, migration, authenticated HTTP and the staff browser suite. [First pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47693936933/job/146222495883) · [Passing pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47694495990/job/146224270380)

- Chromium confirmed that an unlinked patient record had no proposal action. Once both synthetic roles were linked, the registrar selected the staying record, entered the date, saw the held work reference while evidence was unavailable, and submitted the proposal after controlled evidence became available.
- The registrar could compare the two roles. The separate signer saw the labeled comparison, confirmed it, and recorded the retirement. The API readback kept the surviving role active and preserved both party references. The protected audit verified the named proposer and signer.

The staff approval portion of T037 passed on the isolated registry bench. T032 and T036 cover the remaining dependency effects and acceptance.

### Find a blocked retirement after reloading

From the registry workspace, select the practice and office, then choose
**Duplicate record work**. Match the full work reference from the refusal.
The card shows the recorded reason and due time. A past-due item is marked
**Overdue**. Use **Load more** if the reference is on a later page.

The [work list](contracts/registry-api.md#duplicate-retirement) is read-only.
It shows assigned open work, including scoped EHR conflicts for identity
reviewers. The practice manager can also see overdue work. No patient name,
birth date or patient identifier appears in the list.

The reason describes why the work opened. Check the current records before
acting. For a pending proposal, use **Duplicate retirement reviews** and
**Compare records**. A future appointment blocks approval. The queue cannot
move or cancel an appointment. The [isolated browser check](t050-acceptance.md#future-appointment-and-duplicate-work)
keeps the same saved booking during two reloads.

#### Reload work after a change in access

If **Load more** reports that the list changed or expired, the app clears
the previous cards and removes the button. Select **Reload work** to see the
first page with your current permissions. If you lose manager access, you
may still see your own assignments. A missing card alone does not mean the
issue was resolved.
See the [change of access check](t050-acceptance.md#change-of-access-between-pages).

## Identity link EHR conflict work and snapshot refresh

The ratified PR-15 requires a linked patient's EHR snapshot to refresh when staff record a link or when split review changes the restrictions it carries. Joining records with different EHR targets requires owned review work. The registry preserves both records and their EHR links. [Ratified registry requirements](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L223)

The first portable run failed because the conflict policy was absent. The test-first bench at `793ff49` reached signed link approval and found zero owned EHR conflict items where it expected one. With the projection policy in place, portable tests pass for known conflicts, absent or equal targets, and dated role exceptions in a flags-only projection. [Test-first pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47695634438/job/146227834052)

The initial implementation run created the conflict work and both protected refresh intents. The subsequent retirement test used the left record's revision from before its communication instruction changed. The fixture now uses current revisions. The pinned run at `65edcf978c80916562e52200c996ad66f1ba9898` passed 106 registry tests, 14 billing and X12 tests, 22 Flutter tests, fresh install, migration, scoped HTTP and database checks, and the staff Chromium suite. [Initial implementation run](https://github.com/opensoft/openPractice-code/actions/runs/47695779144/job/146228300324) · [Passing pinned suite](https://github.com/opensoft/openPractice-code/actions/runs/47696389145/job/146230228353)

- Linking the synthetic pair created one EHR conflict item assigned to the named signer. The practice manager saw it after its deadline. Later duplicate retirement was held against the same item. Both patient roles and both EHR links stayed active.
- The link created two refresh intents, one per active EHR link. Protected readback verified the closed flags-only payload. The signed ending kept both restrictions in place and created zero new refreshes.
- Independent release changed the restriction for only the receiving record and created one refresh for that record. The pair's charge protection stayed held. Exact retries of the link, ending and release kept the same effects. Generic record reads of the intents were refused, and the audit anchor verified.

This is the link/split projection and EHR conflict portion of T032 and T036. Same-date charge reconciliation, filing-threshold escalation and duplicate gateway handoff still need local acceptance. The EHR integration owns the live source and delivery.

## Same-date charge holds and retired encounter reconciliation

PR-15 requires held reconciliation for a protected pair when an incoming fact shares a service date with the other record's charge. The payer's filing threshold escalates the work. An independent distinct-identity decision can return identified same-date work to the ordinary billing checks. Prior encounter ownership controls how corrections and retractions are handled after duplicate retirement. [Ratified requirements](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L227)

The test-first portable suite failed at the missing charge-history and reconciliation policies. The tests then passed for distinct charge owners on one date, a new encounter reference on an already-charged date, incomplete history, the earliest filing threshold, and a matching original encounter first billed on the now-retired duplicate.

The first pinned run recorded the existing same-date work and reached the incoming-fact test. The fixture client shadowed its test RPC, which Frappe refused. The corrected run at `e988c8495bced32b03051477ae2f380ad474b13b` passed 109 registry tests, 14 billing and X12 tests, 23 Flutter tests, clean install, migration, scoped HTTP and database checks, and the Chromium staff suite. [First pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47697870344/job/146234920704) · [Passing pinned suite](https://github.com/opensoft/openPractice-code/actions/runs/47698442682/job/146236699543)

- Signing the link raised work for pre-existing charges owned by both records on one service date. A new fact with a different encounter reference on that date was held. A new fact on a different date returned to ordinary finalization checks. Replaying the held fact returned its existing work.
- The manager queue recorded filing-threshold escalation while the work stayed held. Ending the identity link also preserved the hold. The independent split signer could return the listed same-date work to finalization after reviewing both records. A decision missing the current work references was refused. The approved payload replayed to the same receipt. Widget tests confirmed that staff can retain the charge hold or explicitly return the listed work.
- A correction and a retraction under the staying record's link for the retired duplicate's original encounter each produced held work for rereading, voiding or crediting the original charge, and rebilling from the staying record. A retraction under the inactive duplicate returned pointer-only handling. Filing escalation kept the former work held. The audit verified the source encounter, target role, required action order and preserved role ownership.

This covers the synthetic charge, filing, and retired encounter portions of T032/T036. The duplicate gateway handoff and live revenue-cycle and EHR delivery remain unverified.

## Controlled duplicate gateway handoff

The ratified registry PR-15 covers a retired duplicate whose existing gateway link is still serving a patient. It calls for verified replacement and named revocation while applying inactive-link access and notice rules. The local registry contract records review work and effects for later ownership by the gateway integration. [Ratified registry rule](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L254)

The test-first portable run failed at the missing gateway link and notice policies. The policies then passed tests for missing verification, a different account issuer, a replacement result that could not be correlated, exact-link revocation, missing or failed delivery, full grace after allowed delivery, and an active clinical continuity marker.

The exact pinned run at `833e9ff3b12b5ed53ebc203f56df573d2d96890e` passed 111 registry tests, 14 billing and X12 tests, 23 Flutter tests, fresh install, migration, scoped HTTP, durable audit and staff Chromium checks. [Passing pinned Frappe run](https://github.com/opensoft/openPractice-code/actions/runs/47699992992/job/146241615743)

- The duplicate-retirement receipt identified a handoff only when the controlled source showed an active prior link. Its protected audit bound the retirement, both registry roles, the exact prior link and the account. Setup-only access was denied. The authorized reviewer could inspect the two scoped records and the trusted verification reference.
- The old link kept urgent escalation, billing contact and own-records access. Routine clinical messaging and medical-AI consults stayed granted after delivery failed. A delivered notice with elapsed approved grace withheld them, and a current continuity marker restored them. The gateway view returned inherited restriction codes while the related email destination stayed protected.
- A named reviewer queued the replacement only after the proof showed verified identity for the staying role and same account. A result from a different request could not authorize revocation. After the matching replacement was read back, the named reviewer queued revocation of the exact prior link. While the result was pending, the prior access rules still applied. Controlled revocation readback ended that link's access. Exact retries preserved both intent references.
- In the scenario with an existing active replacement for the same account, the named reviewer queued only the prior-link revocation. Both registry roles retained their original ownership and the audit verified each queued decision.

This completes the local T032/T036 dependency acceptance. The gateway owner still needs the exact ratification and a compatible duplicate-retirement revocation reason. The current PG-07 wire enum has no reason for that case. [Gateway owner record](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-patient-gateway-and-escalation/owner-ratification.md) · [Gateway schema](https://github.com/opensoft/openPractice-spec/blob/de65b804297fc5875ca016a2aceab789e47a0412/openspec/changes/define-patient-gateway-and-escalation/contracts/openpractice-patient-gateway-1.0.schema.json#L1198)

## Ordinary dated deactivation and reactivation

The test-first pinned run reached the missing deactivation command. The passing run at code `d02852b7f3ab96c2702ebf67fbf9433131e8bee1` exercised the implemented API, MariaDB, protected audit, and claim release with synthetic data. It also passed the 115 registry tests, 14 billing and X12 tests, and the existing Flutter and Chromium staff regression suite. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47702928412/job/146250859491) · [Passing pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47704075270/job/146254482494)

- The synthetic patient had a February 16 cutoff. Bookings on February 14 and February 16 succeeded, and the February 14 charge assessment could proceed. February 17 was refused for both bookings and new charges. Reactivation took effect on February 18. The February 17 service remained ineligible after restoration, and the authorized history showed both dated commands and the original cutoff.
- A separate registry-bound billing fixture refused a claim release for service after the cutoff and generated the frozen test 837P when that service date was eligible. The death scenario preserved the synthetic balance and in-flight claim evidence, the EHR link, and the original parent guarantor assignment and account. Owned review work identified the guarantor assignment and EHR link in protected records. The audit verified the named staff member and before and after values. Exact command retries returned the original receipt.
- An ungranted direct command, a generic duplicate request, and a direct document update attempting duplicate retirement were refused. An independent grant holder approved the exact own-record deactivation. A modified effective date was refused. Where the approved one-person alternative applied to reactivation, the outside accountant received and acknowledged a notice with the roster evidence. The patient’s existing coverages stayed intact.

This is the isolated backend acceptance for T038 and T041. T043 tracks the staff lifecycle and hard-delete views. Live peer handling and hosted upgrade acceptance remain open.

## Patient audit redaction and tombstone

The first portable run failed because audit values had no explicit ownership field and the redaction command was missing. The pinned run at code `99310609c157004bf0b19d00d9a248922eac04c5` passed the new audit tests, all 124 registry tests, 14 billing and X12 tests, the existing Flutter and Chromium regressions, and the synthetic MariaDB removal fixture. [Passing pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47705494727/job/146258973520)

- In the synthetic fixture, MariaDB rolled back a staged removal of the patient role, encrypted value, key, and signed audit pair together. The committed removal left the original event and commitment intact while removing the role, ciphertext, and key. The independent anchor verified the redaction and paired PHI-free tombstone. The tombstone recorded the actor, coded reason and backup-aging boundary.
- The separate guarantor account and its decryptable audit value survived. The verifier rejected a mismatched commitment even when signed, a redaction without its tombstone, and a restored role, ciphertext or key. An independently authorized value stayed outside the patient removal scope, and an ambiguous legacy value held the operation.

This covers the audit and atomic database portions of T040. The guarded removal results below verify the scoped API confirmation and receipt. Recovery replay remains open.

## Hard-delete eligibility and the concurrent hold

The first portable run failed because the eligibility policy was missing. Portable tests now cover every PR-12 lifetime source, incomplete and expired evidence, and a changed report version. Code `b95b3a96f5bc5053999c0ae7225a9bde662f3f60` passed 129 registry tests, 14 billing and X12 tests, fresh install, migration, the authenticated HTTP and MariaDB checks, and the Flutter and Chromium staff regressions. [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47707963672/job/146266747612)

- Prior registry appointments, an ended same-person edge, a historical EHR link, and an open identity review stopped eligibility. Missing, unknown or expired source reports also stopped it. An existing in-flight claim stopped eligibility when the controlled lifetime report indicated absence.
- The independent reviewer could confirm the inspected case. The proposer and an ungranted staff member were refused, as were an altered reason and a missing confirmation. A replacement report required a new review, even when the replacement was clear.
- The confirmation waited on the MariaDB practice lock while a legal hold committed. It then refused the reviewed action, preserved the original role and revision, and recorded the refusal under the confirming staff member. The audit chain and original values verified.

This covers the eligibility and recheck portions of T039. See the guarded removal results below for the eligible deletion and receipt.

## Guarded patient-role removal and restore record

The test-first bench reached the reviewed case and failed because the API did not return a removal scope. The pinned run at code `a235d81a4f4d0aef4066f820477def980c3c7be9` passed 130 registry and 14 billing and X12 tests, the synthetic Frappe API and MariaDB checks, and the Flutter and Chromium regressions. [Test-first run](https://github.com/opensoft/openPractice-code/actions/runs/47709228771/job/146270765745) · [Passing pinned run](https://github.com/opensoft/openPractice-code/actions/runs/47710486869/job/146274776335)

- A named reviewer inspected and confirmed the eligible removal. The role, patient contact, unused coverage and self-guarantor assignment were removed. The standalone party was also removed. The PHI-free receipt matched the reviewed categories, carried the backup-aging boundary, and was identical on retry. An altered replay was refused.
- When an independent guarantor assignment was added after the first review, the API required a fresh comparison. The confirmed removal preserved that party, its separate account and contact, the dependent’s parent assignment, and the independently owned audit value.
- The independent audit anchor retained the signed removal inventory, redaction and tombstone without the removed field values or keys. The restore regression read this record after restoring an earlier database snapshot and detected the stale state.

This completes the controlled eligibility, removal, audit and receipt checks in T039, T040 and T042. T043 tracks the staff views, and T047 tracks applying the independent records during recovery. Ambiguous legacy audit ownership still holds removal pending resolution. Live lifetime evidence and the hosted upgrade remain open.

## Staff lifecycle and reviewed removal

The four lifecycle widget cases first failed at the missing staff controls and queue. The pinned Frappe and Chromium run at `e162d266388677c19fcd856b438d247c63e2f909` passed the staff workflow and all 27 Flutter tests. It also passed 130 registry tests, 14 billing and X12 tests, fresh install, migration, and the scoped HTTP and MariaDB suites. [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47713287980/job/146283732508)

- The registrar opened a synthetic patient with a historical EHR link. The removal request was refused and the patient record offered dated deactivation. Deactivation set the chosen date, and the desk reflected the inactive role. Reactivation recorded the later date and restored the role's active status.
- A second synthetic role had clear lifetime evidence. The proposer could view the pending case. The assigned reviewer alone received the signed scope and confirmation control. An unrelated office role could not list the queue.
- An independent guarantor relationship added after the first comparison made the original confirmation stale. The reviewer obtained a fresh scope, saw the retained guarantor account and contact, and explicitly confirmed again. The receipt matched the scope, showed the tombstone reference and stated the backup-aging boundary. The dependent's original party relationship and the independent audit value verified.

Widget coverage also checks that a response with an indeterminate outcome can be retried with the same intent and idempotency key. This completes the isolated T043 staff flow. Recovery replay and the hosted alpha.2 upgrade remain open.

## Quarantined replay of a patient removal

The test-first run stopped at the missing recovery module. The pinned run at code `ae53a52795ea1207c1ebd5d57be698fdbf9c6ce2` passed 137 registry tests, 14 billing and X12 tests, and the existing Flutter and Chromium regression suite. The replay rehearsal used the pinned Frappe and MariaDB runtime and a dedicated synthetic restore site. [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47715593067/job/146290986489)

- An encrypted database backup captured the reviewed patient role before its approved removal. The restored site contained that role and its old encrypted audit data. The independent journal and the trusted checkpoint came from the source after removal and stayed outside the database backup. The encrypted archive had the same SHA-256 before and after import.
- Replay reapplied the original signed removal, erased the restored patient-only rows and their audit values and keys, and verified the resulting chain at the trusted checkpoint. The dependent's guarantor relationship and separate account survived. An exact retry had no additional changes to apply.
- The recovery clone refused HTTP access before and after replay. An injected migration failure left it quarantined through the successful retry, and a Frappe background job never reached its synthetic outbound action. The portable tests also reject a truncated signed anchor, a journal gap and a mismatched inventory, and verify rollback when integrity checks fail after the writes are staged.

This covers the pre-delete, migration, quarantine and journal-verification scenarios. The next rehearsal verifies a grant revocation and a held contact.

## Quarantined replay of a grant revocation and delivery hold

Code `e3b465e8ac199d9efb939c2eed6f3a79f00364d9` passed the pinned Frappe, MariaDB and Chromium suite. The runner took a fresh encrypted backup while a dedicated synthetic reader's office-scoped grant was active. The contact work was absent at the snapshot. After the snapshot the source recorded a named grant revocation, opened a held contact, and completed a separate patient removal. The journal omitted the reader's sign-in address and the raw contact reference. [Passing run](https://github.com/opensoft/openPractice-code/actions/runs/47719026927/job/146302038147)

- Before replay, the restored authorization resolver still granted the reader the old scope. After replay, it denied that scope and preserved the other registrar's office access. The restored audit event identified the named approver and the head matched the independent checkpoint.
- The held contact returned the original work reference without a destination. The patient-only removal and separately authorized guarantor account verified in the same restored database. An identical retry applied no additional events. HTTP and background jobs remained quarantined through the failed-migration rehearsal and retry.
- The portable recovery suite also exercised reopening formerly reviewed work, refusing a reinstated approval on replay retry, and rolling back the grant update when the restored contact scope conflicted. The first Frappe run exposed an overlapping grant in the test identity. The passing fixture used a dedicated reader with one grant. [Initial Frappe run](https://github.com/opensoft/openPractice-code/actions/runs/47718420257/job/146300089677)

This completes T047. T048 still requires recovery evidence for other applicable holds and a verified gate before normal access or downstream workers resume. The hosted rehearsal remains open.

## Protected work and all-practice recovery verification

Code `d59c398ccaeb6371651c4e09d5290ac141634095` passed 142 portable registry tests, the pinned Frappe and MariaDB rehearsal, and Chromium staff acceptance. Split decisions, charge holds, owner notice attempts, and local EHR and gateway work now publish keyed state commitments. Protected fields stay in the encrypted database. [Passing run](https://github.com/opensoft/openPractice-code/actions/runs/47720544445/job/146306957263)

- The isolated restore still replayed the signed removal, revoked grant and held contact. The readiness verifier checked every practice against the independently captured source heads and refused a missing practice checkpoint.
- The source accepted an additional charge hold after the earlier encrypted backup. The older restore could neither pass verification nor reconstruct that protected change from the journal. After import of a newer encrypted recovery point, the restored work stayed held and all practice heads verified. Changing the work to return for finalization caused verification to fail and the transaction to roll back. The independent journal omitted the synthetic service date and source fact reference.
- Portable tests also reject an altered split charge state and a restored owner notice changed from an indeterminate attempt to ready for delivery. The isolated site remained quarantined throughout. This is verification of recorded work commitments. T048 also needs coverage for applicable legacy holds and the release rehearsal before normal access or dispatch is enabled.

## Legacy hold inventory from the trusted source

Code `318eb34d0a63680fdd641235b8ae9f184d495422` passed 143 registry tests, 14 billing and X12 tests, and the pinned Frappe, MariaDB and Chromium rehearsal. The original encrypted backup already contained a synthetic charge hold whose sealed audit event predated the work commitment. The restored site replayed the later removal and revocation. Readiness verification refused the unsigned legacy hold. [Passing run](https://github.com/opensoft/openPractice-code/actions/runs/47722758550/job/146313981044)

A named operator committed the legacy inventory on the approved source against its independently captured head. The original restore replayed the resulting commitment, verified all practice inventories and preserved the held charge. A changed charge status failed verification and rolled back. The journal omitted the synthetic charge and filing dates. Portable cases also refused self-attestation from a quarantined site and an injected work item, and recovered an interrupted publication without a duplicate event.

The first run rejected a deliberately aged synthetic duplicate work item whose due-date change lacked a commitment. The passing fixture records that simulated change. The isolated site stayed quarantined. T048 still requires the approved release rehearsal and post-release authorization and outbound checks. [Initial run](https://github.com/opensoft/openPractice-code/actions/runs/47722123753/job/146311942563)

## Authorized release of the isolated restore

The pinned Frappe, MariaDB and Chromium suite passed at code `b96eadd5e3faa9011d5ce9d52cf7a19b2f9d22ca`. It reran the encrypted pre-delete and pre-revocation recovery, the protected work reconciliation, 144 portable registry tests, and 14 billing and X12 tests. [Passing run](https://github.com/opensoft/openPractice-code/actions/runs/47725609965/job/146323065837)

- The offline release command refused a missing practice checkpoint and an altered charge hold. The restored site continued to return HTTP 503. With verified evidence for every practice and a synthetic approval reference, the command wrote a signed, site-bound receipt. Portable tests also refused a failed configuration write, a copied receipt on a different site, and an altered receipt.
- After release, a named registrar read the surviving dependent with the original guarantor relationship. The deleted patient role returned HTTP 404, and the revoked reader received HTTP 403 after authenticating. Contact resolution returned the same held work reference without a destination. The legacy and post-snapshot charges stayed held.
- The restored site ran one inert worker job and its independent audit head advanced after the authenticated requests. The harness addresses the restored Frappe app directly for the cookie-based requests and checks its audit head to prove which site served them. Earlier runs exposed missing worker context and requests routed to the source bench. [Worker fixture run](https://github.com/opensoft/openPractice-code/actions/runs/47724271741/job/146318786583) · [Site routing fixture run](https://github.com/opensoft/openPractice-code/actions/runs/47724888570/job/146320739599)

This completes T048 for the isolated registry. T049–T051 track the hosted upgrade, security review and release qualification. Live integration recovery remains with its respective integration owner.

## Standalone registry runtime and staff smoke

Code `ae53a52795ea1207c1ebd5d57be698fdbf9c6ce2` passed T002 and T046 in an isolated synthetic bench. The runner checked Frappe 15.128.0, Python 3.11.18, Bench 5.31.1, the pinned MariaDB and Redis image digests, and the Flutter SDK commit. The fresh site installed and migrated with only Frappe and openPractice. No live downstream services were configured. [Runtime lock](https://github.com/opensoft/openPractice-code/blob/ae53a52795ea1207c1ebd5d57be698fdbf9c6ce2/deploy/registry/runtime-lock.yml) · [Passing run](https://github.com/opensoft/openPractice-code/actions/runs/47716890611/job/146295169284)

The API and Chromium verified synthetic staff access, registration, administrative session booking and wrap-up, dated contacts and coverage, lifecycle decisions, and protected record access. The standalone checks are complete. T049 tracks the exact hosted upgrade from the qualified alpha.1 build.

## Isolated T049 recovery for cd36321

On 2026-12-17, Codex ran a disposable synthetic rehearsal for Brett in a
dedicated QA namespace. The source was v0.1.1 at
`sha256:e28e0ace54c8b75cc7ef4dadb2ea7cb89b862f978ed5ca5890726637dd0b5a69`.
The target ran code `cd3632193d5d01d19bd575712a7079b00b066278` with
criteria `5c2450851ec0818e1912f2697784b9523c5ee9f2` at
`sha256:1f2e350651df54e253519f34965fdb52c8df14ff2f77f552367b2245dd5f0997`.
The original envelope still reports 0.2.0rc1. Use the digest to distinguish
this isolated candidate from the earlier RC.

Fresh install, signup, setup, migration and replay retained the practice
binding, linked Company, four original desk patients, two original visits,
one pending booking, the six-stage wrapped handoff and original claim bytes.
The target retained two unassigned legacy visits. An independently granted
registrar could work in the bound office. Setup-only and foreign users
could not read the protected record. Case access remained scoped.

Three encrypted archives rejected tampering. An independent, quarantined
source restore used a separate database and cache before and after replay.
The checkpoint at 2026-12-17T13:50:58.439673+00:00 was
`f09a4966dc93ec1c2623e5cb2daeb1a272e8e1d91a2bae7ccfda7cc0ee78b6a3`. Six observations agreed
on the original records. The pod held ephemeral recovery material only.
The pod and namespace were removed after the checks.

The upgraded site's native session setting initially read 170 hours. Before
acceptance, apply the selected site's policy in System Settings and read
it back in Frappe. Verify fresh and migrated sites separately. This run
pinned 15 minutes on the disposable upgraded site. In a temporary one-minute
window both idle requests returned 403 after 63 seconds and the active
control retained its revision. The setting returned to 900 seconds.
Chromium exercised the packaged Flutter UI for registration, demographic
edit, deactivation, reactivation, signed-in reopen and logout. The second
run advanced the verified audit sequence from 39 to 61. The former session
could no longer read the record. The diagnostic scan found zero selected
matches in 21 log files. The Error Log table contained zero rows.

Brett accepted the **December 16** recovery to `7854475` at
`0e782f079c5acf32aae405ebcfd29cd7acd1c6f687d0708ca7d0de4ebf9aacfe`.
He confirmed his accountability as QA operator and release owner, authorized
the independent Codex security agent for that technical review subject to
governance, and retained its three encrypted archives and protected
configuration through January 16, 2027 with review before disposal. The
release owner subsequently accepted the December 17 point
`f09a4966dc93ec1c2623e5cb2daeb1a272e8e1d91a2bae7ccfda7cc0ee78b6a3`
and its ephemeral disposition. The independent security agent accepted the technical
rehearsal. T049 is closed for this exact digest and point. Retain the sanitized
receipts. This acceptance does not transfer to another candidate. No release or
production authorization was requested or granted by this rehearsal.

The private evidence folder `v16-native-2703d97/qualify-t050-1e59089` contains
the following sanitized receipts and an offline verification script.

| Private record | SHA-256 |
| --- | --- |
| `hosted/upgrade-a-recovery.json` | `1b042c1466c2f53d5d70c5da0d400ef78b60959c8bc8d13b948f28f750d9af08` |
| `hosted/upgrade-a-pinned-flutter.json` | `0b92c831a2d4a43944764f6ad518f5724f6770b4ed79f8b9cd90e932ad344afd` |
| `hosted/upgrade-a-final-diagnostics.json` | `70d6440662a5cf4acf105fc0059cb80eac00b3e2ec75239aaa35185ec9bd26ab` |
| `hosted/scope.json` | `b4d69fd92eb57a7b6ca8c9cf9ed02c2234cfe7cff62a0934fbeaa292431ef4bc` |

## Isolated recovery on d9c7902

On December 17, 2026 Pacific, Codex ran a fresh installation and ten recovery
steps for Brett on synthetic records. The separate T049 acceptance of
`f09a4966dc93` on `cd36321` remains closed. On December 17, 2026 Pacific,
Brett, the accountable operator and release owner, accepted this exact
point and the temporary recovery material disposition. The independent
security reviewer `/root/security_reviewer` accepted the technical evidence.
The encrypted temporary backups and configuration ended with the pod.
No restore copy remains for this point. Retain the sanitized evidence and
hashes. The separate December 16 retention terms still apply.

T049 is closed for `d9c7902`. The private owner record is
`v16-native-2703d97/decision-d9c7902/T049-accepted.md`
with SHA-256 `d3303ae35bdfa3059a05daedda28128246d0ae56d6de968aa4094eba0809f7f2`.
Brett has since accepted both [T050 dispositions](traceability.md#t050-owner-decisions-for-d9c7902)
for this isolated synthetic MVP only. T051 remains on hold.

| Identity | Value |
| --- | --- |
| Code | `d9c7902a089115a360d38dfc9b405da0248df5d1` |
| Criteria | `5c2450851ec0818e1912f2697784b9523c5ee9f2` |
| Source v0.1.1 | `sha256:e28e0ace54c8b75cc7ef4dadb2ea7cb89b862f978ed5ca5890726637dd0b5a69` |
| Target | `sha256:b9b65ba4ad56e817c138571254dabbe0b20ff5b3e49599c15b18033acaacd9d2` |
| Recovery point | `8e4f4c5af67fb37e4c05296f2b090ab05ef428a9cae80f8eda8ad6e574da53e3` |
| Captured | 2026-12-17T14:58:48.140555+00:00 |

The direct upgrade, replay and rollback preserved the Company binding,
four original patients, two original appointments, claim digest and six
wrapped stages. Three encrypted archive checks rejected all three modified
copies. The independent restore used a separate database and cache. Only
sanitized evidence remains after removal of the isolated namespace.

On the upgraded site, Flutter registered and edited a patient, deactivated
and reactivated the record, reopened it and signed out. The idle control
ran for 63 seconds against a temporary one-minute policy. Read and
write returned 403 after expiry while the active session remained valid.
The final site check confirmed a 15-minute expiry, CSRF enforcement and
a verified audit commitment.

| Private record | SHA-256 |
| --- | --- |
| `hosted/upgrade-a-recovery.json` | `723f3a11b03c143f68cc58b173b3c6be4af6b70f3be241b4bed203a4c9fbe047` |
| `hosted/upgrade-a-policy.json` | `2377cbb00a08d46ef2bcb24497911d7276b9bd14a98521ab35cd5a767521b5a6` |
| `hosted/upgrade-a-pinned-flutter.json` | `0fba35788cbaf878640ac9e4e93fa35da2f42d0b2beb1cb9a846ea6211e2fef7` |
| `hosted/upgrade-a-final-diagnostics.json` | `928855bf6f6db84a34614b554be5149c127a22614acfd2f1a9e20fe6a313e425` |
| `hosted/scope.json` | `007c2b5729d8ed00aa723b41e42553786f79847a5e9dd91e8792f2a86a44c761` |
