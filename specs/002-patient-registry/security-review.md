# Patient Registry security review

- **Scope** · Feature 1, `002-patient-registry`, `v0.1.0-alpha.2`
- **Status** · Planning-stage design review complete. Implementation review and merge sign-off pending.
- **Inputs** · [Feature specification](spec.md), [implementation plan](plan.md), [living risk analysis](../../security/risk-analysis.md), and the [ratified foundation](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/design.md).

## Scope and access boundaries

The backend under `code/src/open_practice/registry/` enforces registry policy, stores records and commits decisions with audit evidence. The same-origin Flutter client under `code/apps/registry_staff/` uses the versioned staff API. The Frappe session identifies a named human. The server resolves their roster binding and explicit practice-scoped grants for each request. Practice setup supplies stable practice and office identifiers. The registry consumes those identifiers and its own grants. The existing onboarding session owns signup, practice setup and openHR.

The review covers administrative data and PHI, confidentiality, identity matching, protected lifecycle actions, audit and evidence, and backup recovery. Dedicated QA uses visibly synthetic fixtures and disabled live registry integrations. Roles in a synthetic test model their documented authority. The test deployment establishes preview acceptance.

## Design review

| Risk | Planned control | Evidence required from implementation |
|---|---|---|
| R-PR-01 · Session and scope | Resolve practice and actor from authenticated server state and explicit grants. Verify access to each subject, action and projection. Treat practice setup and recorded legal ownership as separate from membership and registry authority. Apply same-origin session cookies, CSRF protection for mutations and server-enforced idle expiration. | Allow a named authorized registrar and deny guest, expired, revoked, setup-only, wrong-office and wrong-practice access as applicable. Prove that changing request identifiers or client state cannot widen access and that invalid or missing CSRF protection blocks state changes. |
| R-PR-02 · Data bypass | Expose registry reads and writes only through policy-bearing endpoints. Refuse generic DocType reads and writes, Desk lists and reports, imports, exports and administrative edits of audit records. Commit the read event before releasing a protected projection. Commit mutations with their audit, refusal or work evidence as applicable. | Test each supported Flutter path and corresponding endpoint, protected search and list rows and reads through another role. Exercise denied alternate entry points and audit failures. Prove that neither a protected response nor mutation succeeds without its required evidence. |
| R-PR-03 · Disclosure | Project exact-match candidates by scope, with a limited view for cross-role or missing-DOB candidates. Apply role and same-person protections to decisions and views. Pass restriction flags only to downstream doubles. Hold a contact without an allowed channel of its own. Strip patient values, secrets and sensitive identifiers from diagnostics, traces, error responses and client telemetry. | Inspect allowed and denied bodies, browser state, proxy and app logs, and synthetic outbound payloads. Exercise cross-role audit, scope-limited graph display, conflicting restrictions, explicit dated role exceptions, held-contact work and the pending split. |
| R-PR-04 · Authority and races | Resolve named human grant and signing capacity and recheck conflict, independence, scope, linked state and holds at commit within a per-practice transaction and lock. Use the approved recorded one-person alternatives only where allowed and with separate outside-accountant review when required. A split release needs a disinterested tier-4 signer who did not sign the unlink. | Verify the applicable independent review and exception cases, accountant absence, historical edges, active and changed groups, stale or unavailable input, overdue review and concurrent writes. Include an attempted bypass using generic deactivation, a repeated request, and a competing grant, activity or hold change. |
| R-PR-05 · Audit integrity and redaction | Keep audit event metadata and keyed commitments in the append-only, tamper-evident chain. Store each redactable value as a separately encrypted payload with its own deletable key record outside the chain. During a qualifying deletion commit, remove patient-only values and their key records and append the attributable redaction event and PHI-free tombstone. Preserve audit and legal provenance required by a separately authorized role. Verify the chain against a durable independent append-only anchor under the practice operator's control. | Verify actor, role, time, source, reason and prior/new value capture. Deny supported admin edits. Detect tampered or missing entries, truncation, unauthenticated redaction and loss of values or keys without sanctioned evidence. Demonstrate exact patient-only removal, surviving shared-role history and a scoped confirmation with backup aging. |
| R-PR-06 · Recovery | Back up encrypted stores and maintain a durable, independent append-only feed for accepted redaction, revocation and hold changes. Keep the feed's contents free of patient field values and keys. Restore in isolation, compare checkpoints, apply post-snapshot events and verify the resulting audit chain, patient-role state and current authorization before enabling access or delivery. Refuse enablement while the feed or required evidence is incomplete. | Restore a snapshot taken before hard deletion and another before a revocation. Prove deleted role data and audit values cannot return through the restored service, the revoked identity receives no access, held delivery stays blocked, and a missing checkpoint prevents enablement. |
| R-PR-07 · Runtime and fixture controls | Use TLS 1.2 or newer and verify encryption at rest for the data store, audit, independent evidence and backups. Restrict key and secret access. Keep client PHI out of persistent caches and protected content out of build artifacts and test output. Separate QA and production configuration and credentials. | Verify deployed settings, idle expiration, unauthorized key and secret access refusal, synthetic markers and absence of live data, and clean release and diagnostic artifacts. |
| R-PR-08 · Dependency uncertainty | Distinguish known absence, present, conflict and unknown or stale state. Execute registration and review on standard Frappe; express later integration checks through controlled synthetic boundaries. A configured source that cannot establish authoritative state holds the protected action and raises attributed work. A deadline escalates a duplicate-charge hold. | Run without an EHR or remote ERPNext. Exercise future appointments, uncharged visits, in-flight claims, active and historical links and holds, same-target pending withdrawal, different-target conflict, unavailable adapters and a filing-threshold escalation. Prove no downstream charge or delivery is automatically released. |

## Observed implementation evidence

These results come from disposable synthetic runs. Each linked record identifies its tested code and CI run. The release review still needs the exact hosted candidate, deployed configuration and named reviewer.

| Risk | Observed checks | Remaining review evidence |
|---|---|---|
| R-PR-01 | Named grant, expiry with the original session cookies, CSRF, revoked grant, setup-only login and cross-practice refusal. The disposable signup practice retained its scope through migration, and only the explicitly granted registrar registered and read its synthetic patient. [Native boundary](quickstart.md#native-frappe-entry-points-and-scoped-registry-access) · [Session expiry](quickstart.md#server-side-idle-session-expiry) · [Same-practice upgrade](quickstart.md#signup-and-registrar-access-on-one-migrated-practice) | Read back the hosted idle policy and verify the named registrar, setup-only and second-practice sessions on the upgrade candidate. |
| R-PR-02 | Denial through native Desk forms, report queries, Data Import drafts and direct resources. An interrupted audit publication returned no protected values, and retry confirmed the original committed write. [Native boundary](quickstart.md#native-frappe-entry-points-and-scoped-registry-access) · [Unconfirmed audit write](quickstart.md#recovery-of-a-committed-write-with-an-unconfirmed-audit-anchor) | Confirm the deployed surface and review the alternate-entry-point and fail-closed cases for the candidate. |
| R-PR-03 | Office-scoped exact and grouped projections, an audited cross-role read, a named verifier for guarantor reuse, and held contact when a destination was ambiguous. The standalone diagnostic scan and frozen claim office checks passed. [Exact search](quickstart.md#concurrent-registration-and-scoped-exact-search) · [Grouped display](quickstart.md#staff-only-grouped-search-and-record-display) · [Contact safeguards](quickstart.md#dated-confidentiality-and-held-contact-work) · [Diagnostics](#synthetic-diagnostics) · [Frozen claim scope](quickstart.md#office-authorization-for-frozen-claim-evidence) | Inspect the deployed proxy and application diagnostics, browser persistence and owning-system payloads against their rollout scopes. |
| R-PR-04 | Same-practice writes serialized while a second practice progressed. An arriving legal hold stopped the reviewed removal. Split disposition used an independent signer. [Transaction isolation](quickstart.md#registry-transaction-isolation-across-practices) · [Concurrent hold](quickstart.md#hard-delete-eligibility-and-the-concurrent-hold) · [Split disposition](quickstart.md#independent-disposition-of-separated-pairs) | Review the complete authority matrix, including the accountant alternative and the inputs that stand in for owning systems. |
| R-PR-05 | A committed removal preserved chained commitments, removed the patient-only ciphertext and keys, retained the separately authorized guarantor value and verified the signed tombstone. The verifier refused tampering and restored patient-only rows. [Redaction and tombstone](quickstart.md#patient-audit-redaction-and-tombstone) | Confirm the hosted independent anchor and the approved backup-aging and retained-value disposition. |
| R-PR-06 | Encrypted pre-removal and pre-revocation snapshots, verified replay, refused incomplete or altered evidence, and approved release of the isolated restored site. [Restore and revocation](quickstart.md#quarantined-replay-of-a-grant-revocation-and-delivery-hold) · [Isolated release](quickstart.md#authorized-release-of-the-isolated-restore) | Verify recovery and the release receipt against the qualified hosted candidate. |
| R-PR-07 | Trusted TLS 1.2 and 1.3, encrypted database and backups, refused unprivileged key reads, and validated synthetic fixtures. [HTTPS](quickstart.md#trusted-https-on-the-disposable-registry-bench) · [Storage](quickstart.md#encrypted-storage-on-the-disposable-registry-bench) · [Fixtures](quickstart.md#synthetic-fixture-manifest-and-validation) · [Generated Colorado rows and pre-freeze integrity](t050-fixtures.md#generated-colorado-fixtures-and-frozen-claims) | Verify the hosted certificate, storage, key custody and synthetic data and artifact checks. |
| R-PR-08 | Standalone install without live dependencies, held EHR conflict work, ordered local outbox commitments and escalated charge work when the filing threshold passed. [Standalone runtime](quickstart.md#standalone-registry-runtime-and-staff-smoke) · [EHR conflict](quickstart.md#identity-link-ehr-conflict-work-and-snapshot-refresh) · [Outbox](quickstart.md#guarded-transactions-and-local-outbox-evidence) · [Charge hold](quickstart.md#same-date-charge-holds-and-retired-encounter-reconciliation) | Check the integrated deployment's configured dependencies and reconcile acceptance of any live effects with their owning features. |

### T050 evidence on the merged registry candidate

The pinned Frappe run tested registry candidate `fdbc59222740c47f21a46b35a817515fd53c9fb1` on December 7, 2026. It rebuilt the PracticeLab source image from `606466c36947509fe1b96d357788ad969f83a2f3`. The disposable upgrade preserved the setup, Company, primary clinic and saved T-13 result on migration replay. It admitted the separately granted registrar and denied the setup-only owner and the registrar from the other practice. All 163 portable registry tests passed. This is the exact code candidate for the evidence below. [Pinned Frappe run](https://github.com/opensoft/openPractice-code/actions/runs/47904010048/job/146923939896) · [Published-source T045 rehearsal](quickstart.md#rehearsal-with-published-image-digests)

| Risk | Evidence observed on this revision |
| --- | --- |
| R-PR-01 | Native Frappe sessions enforced CSRF and explicit scope. The pinned bench verified idle expiry, named registrar access, and both migration denial cases. |
| R-PR-02 | Native Desk forms, reports, imports and direct resources denied access. When the audit anchor could not confirm a write, the API returned 503 and the same-key retry anchored the original mutation once. |
| R-PR-03 | Guarantor reads disclosed the assigned role and audited the patient record. Chromium verified named guarantor reuse and scanned browser diagnostics. The run also scanned Frappe, Error Log and Nginx diagnostics. |
| R-PR-04 | Competing registrations created one patient. The second practice could still write. Separate cases verified an outside-accountant acknowledgment, independent split disposition, and refusal when a concurrent hold arrived. |
| R-PR-05 | Guarded removal preserved an independent guarantor. Redaction and the tombstone committed together, and the verifier detected restored patient-only data. |
| R-PR-06 | The bench authenticated the native encrypted backup and refused plaintext. Isolated restores replayed signed removal, denied the revoked actor, retained held delivery, and refused stale or altered later work. A signed release restored permitted access. |
| R-PR-07 | The disposable bench tested TLS 1.2 and 1.3, encrypted InnoDB tables and private mounted keys. It refused TLS 1.1, wrong names, untrusted roots and an unprivileged read of the database key. |
| R-PR-08 | EHR conflict work and synthetic outbox commitments stayed local. A duplicate charge remained held through the filing threshold until a signed, scoped disposition. |

The separate PracticeLab smoke ran on the same `fdbc592` revision. Its browser completed a Session Desk booking and wrap-up, checked Staffing QA, verified self-service signup and provider invitation, and exercised the Keycloak access cases and openHR Company create, link and lost-response retry. Both native T-26 cases passed, including two-company isolation. The regression job ran 175 tests with four skips and passed the pinned openChart clinical-facts schema check for the mock handoff. Both jobs used disposable fixtures. [Browser smoke](https://github.com/opensoft/openPractice-code/actions/runs/47920447131/job/146981716491) · [Regression and contract checks](https://github.com/opensoft/openPractice-code/actions/runs/47920447131/job/146981716801)

T049 still needs the dedicated hosted upgrade and the running target digest. T050 still needs deployed configuration and diagnostic evidence plus the named reviewer's dispositions. [Hosted preflight](#hosted-upgrade-preflight)

### Synthetic diagnostics

On December 7, the disposable Frappe 15.128.0 and Chromium run at code `5887c676a4fd3bb3924e374dd0919afb60ebcc9d` registered and edited a synthetic patient. It checked structured given and family names, preferred name, birth date, both email versions, coverage member IDs and the generated patient ID. The scan found none of the tested values in Chromium console messages and script errors, the Frappe HTTP and application logs, the Frappe Error Log records or Nginx error output. Browser storage and service-worker checks passed. The bench proxy has access logging disabled. [Pinned acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47845118578/job/146718740743)

The first run detected the disposable staff password in a Bench log. Site creation and both recovery restores now pass credentials to the Frappe command in process. The fixture writes the audit key through site configuration. The final bench scan checked the staff and database root passwords and the audit key. Both recovery restores completed. Failure messages report the surface and field category. [Initial finding](https://github.com/opensoft/openPractice-code/actions/runs/47841185497/job/146704964043) · [Code review and fix](https://github.com/opensoft/openPractice-code/pull/43)

The two-image rehearsal passed the PracticeLab upgrade and repeated the disposable diagnostics checks on the reviewed revision and on the merged candidate `9b72564250f509dac0fd52339374a4c91de2ccf5`. Both runs exercised the two recovery restores. T049 still tracks the hosted upgrade, and T050 still requires the deployed diagnostics and reviewer disposition. [Reviewed revision](https://github.com/opensoft/openPractice-code/actions/runs/47845133491/job/146718806887) · [Post-merge CI](https://github.com/opensoft/openPractice-code/actions/runs/47847912056/job/146728522910)

### Verified database backup encryption

The first post-merge run on `3cf7652` stopped when native Frappe did not produce its encrypted database backup. A separate synthetic GnuPG probe reproduced missing output with a passphrase beginning with a dash. Code PR #49 merged at `cb27357c01b5bbe5dc0aa53c124b9b9645d7ff71`. The offline preflight checks Frappe's encryption setting and refuses keys its native command can misinterpret. The separate verification command authenticates the AES OpenPGP dump with the configured key, discards the decrypted data, and returns only status. [First CI attempt](https://github.com/opensoft/openPractice-code/actions/runs/47882992348/attempts/1) · [Code PR #49](https://github.com/opensoft/openPractice-code/pull/49)

The pinned fresh-install, packaged-upgrade and exact post-merge runs authenticated the native encrypted snapshots and refused a synthetic plaintext dump. Both restores preserved deletion and revocation, replayed the protected evidence with access and outbound jobs held, and passed the approved isolated release check. Hosted backup custody and recovery verification remain required. [Fresh install](https://github.com/opensoft/openPractice-code/actions/runs/47888286129/job/146871259191) · [Packaged upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47888311360/job/146871360259) · [Exact post-merge run](https://github.com/opensoft/openPractice-code/actions/runs/47891208836/job/146881653492) · [Recovery procedure](https://github.com/opensoft/openPractice-code/blob/cb27357c01b5bbe5dc0aa53c124b9b9645d7ff71/deploy/registry/recovery.md#checkpoint-and-backup)

## Isolated QA on 535c0bf

The [December 14 rehearsal](quickstart.md#isolated-qa-on-535c0bf) and
[fixture inventory](t050-fixtures.md#isolated-qa-on-535c0bf) supplement the
[local scenario map](t050-acceptance.md). The private evidence links all 76
registry scenarios to controls. Some checks are indirect. The map identifies
35 local checks across the eight risks. Hosted coverage is narrower. All eight [owner decisions](../../security/risk-analysis.md)
remain open.

| Risk | Observed in isolated QA | Evidence or decision still needed |
| --- | --- | --- |
| R-PR-01 | Eight patient and case denials, own-practice controls and removal of scheduling rights passed. | Review the grants, session controls and practice boundaries on the accepted build. |
| R-PR-02 | The authorized workflow recorded its transitions. | Verify surface restrictions and handling of audit failures on the release configuration. |
| R-PR-03 | No selected fixture marker appeared in the sampled diagnostics or web assets. | Review the flagged source examples, unsampled outputs, projections and delivery paths. |
| R-PR-04 | The verifier and registrar were distinct. Four replays preserved the revision. A match retry returned the original result. Both stale requests returned HTTP 409. | Review concurrent decisions and independent authority across all protected paths. |
| R-PR-05 | The audit verifier read both practice chains after signup. | Review completeness, independent retention, key custody and durable verification. |
| R-PR-06 | The offline source restore held all four restrictions and recovered both file sets. | Confirm external checkpoint custody, held work and recovery on the accepted release. |
| R-PR-07 | Temporary certificates were renewed, database and issuer TLS verified and isolation policies read back. | Review deployed transport, storage, caches, key mounts, environment separation and the data decision. |
| R-PR-08 | The synthetic frozen claim and saved staffing result survived the upgrade. | Verify authoritative chart links, integration holds and original payer reports separately. |

The implementation review, data decision and risk dispositions belong to the
named owners. No release approval follows from this rehearsal.

## Hosted upgrade preflight

The [December 13 hosted rehearsal](quickstart.md#hosted-t049-rehearsal-on-the-selected-image-pair) records the selected image digests, four denied requests across two accounts, the independent source restore and verified cleanup. Earlier pending entries below describe their own builds. Only synthetic approval was exercised. The implementation review and the eight T050 decisions remain open.

### Mounted audit-key acceptance

Code PR #47 merged the reviewed tree at `df0b44496d7871ed5d9648676455dda670551357`. The pinned fresh-install, packaged-upgrade and exact post-merge runs read the audit and token key from a private file outside the bench sites directory. Both isolated database restores used the original key through that file and passed replay and protected audit validation. Chromium exercised the registrar flow, and the sampled diagnostics omitted the key and synthetic patient data. The Bench preflight reports the key source and private journal access. The hosted site still needs independent journal persistence and an approved secret mount. [Fresh install](https://github.com/opensoft/openPractice-code/actions/runs/47870957726/job/146809963722) · [Packaged upgrade](https://github.com/opensoft/openPractice-code/actions/runs/47870976323/job/146810041570) · [Exact post-merge run](https://github.com/opensoft/openPractice-code/actions/runs/47874115276/job/146821112634) · [Recovery procedure](https://github.com/opensoft/openPractice-code/blob/df0b44496d7871ed5d9648676455dda670551357/deploy/registry/recovery.md)

### Source verification in the disposable upgrade

The pinned upgrade run on code `8d55f657b57dc6f39b4f29dcbff0615b36d1e507` compared the running images' tracked app files byte for byte with their declared Git commits, before synthetic signup or migration. The check matched the following files and identified both images by their local image IDs. [Exact rebuilt-source rehearsal](https://github.com/opensoft/openPractice-code/actions/runs/47954205240/job/147099882618) · [Code PR #60](https://github.com/opensoft/openPractice-code/pull/60)

| Role | Git commit | Local image ID | Matching files |
| --- | --- | --- | ---: |
| Rebuilt PracticeLab source | `606466c36947509fe1b96d357788ad969f83a2f3` | `sha256:4e677619cfca8ed412dcf9aebe78b5bb87daf8d6ae88f4f6cbbb876078041b13` | 181 |
| Registry candidate | `8d55f657b57dc6f39b4f29dcbff0615b36d1e507` | `sha256:845c88ebda2db61e59ec1d3ee2c92f71e01e165530df68395f6271fd7d545897` | 365 |

The local checks refused swapped packages, missing or changed bytes, duplicate entries, and unexpected files inside the checked application packages. Generated staff browser assets have their own build directory and are covered by the full image digest. The disposable upgrade then preserved signup and setup, admitted the separately granted registrar, and denied both the setup-only user and the registrar from another practice. Hosted T049 still requires the approved registry digests and the dedicated site below.

### Shared clinical QA after Tenant PR #667

On December 8, 2026 UTC, a read-only AKS check found the Flux workloads ready at Tenant revision `3bf31da1a2af44b5e9c2c979821c329a635d838e`. The six ready application deployments and their running pods used `apps/practicelab-shared-qa@sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`. The public openPractice and PracticeLab ping endpoints each returned HTTP 200. [Shared bench change](https://github.com/opensoft/Opensoft-Tenant/pull/667) · [Applied shared image pin](https://github.com/opensoft/Opensoft-Tenant/blob/3bf31da1a2af44b5e9c2c979821c329a635d838e/gitops/azure/practicelab/overlays/qa/onboarding-image.yaml)

The shared image's registry manifest begins with all 25 layers of the prior standalone `606466c` image and adds three layers. The pinned Dockerfile copies HealthLinc and OpenChart into that base. The separate `d0e1032` artifact from Tenant PR #645 remains published at `apps/open-practice@sha256:2f4cd3586b0271291cb4dae7f9d4b7c1a17a6ea959543e48bc30a57dea8f77b5`. Its old pin conflicts with the shared image transformer. The replacement deployment needs a combined image and qualification of restored copies of all four sites under the shared bench procedure. [Pinned build inputs](https://github.com/opensoft/Opensoft-Tenant/blob/dd6436e132bebadf19bd37f8548c390e3ded9f4a/gitops/azure/practicelab/image/Dockerfile) · [Shared bench procedure](https://github.com/opensoft/Opensoft-Tenant/blob/dd6436e132bebadf19bd37f8548c390e3ded9f4a/gitops/azure/practicelab/README.md#shared-qa-bench) · [Standalone deployment PR](https://github.com/opensoft/Opensoft-Tenant/pull/645)

All six application deployments still mount the same bound sites claim with `dir_mode=0770` and `file_mode=0660`. The shared mount fails the private journal permission requirement. T049 still needs a dedicated synthetic site, approved source and target digests, and a separate audit journal and key mount. The published-source T045 result and the [post-merge disposable check at registry code `f8551fa`](https://github.com/opensoft/openPractice-code/actions/runs/47976505957/job/147175079962) remain evidence for their respective environments.

### Isolated synthetic restore on the shared candidate

On December 8, 2026, Azure Container Registry run `cf4p` completed on Linux amd64. It backed up four synthetic sites with the same installed app lists as hosted PracticeLab, openHR, openChart, and HealthLinc. It used the published shared source `sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806` and restored them through the staged `d0e1032` shared candidate `sha256:19397e191b4cc4af61e1192d2150fa740ea7978244da473ca2842aa5348fa2fe` in a separate MariaDB container.

All four restored sites migrated on Frappe 15.128.0. Each retained its own installed app list, database marker, and public and private fixture files. The fixture used native `.tgz` file archives and checked each marker in the archive and on disk after restore. The Frappe backend selected the four synthetic hostnames correctly. Each site's token worked on that site and received HTTP 401 or 403 on each of the other three, for 12 cross-site denials. The task used synthetic data throughout. [Frappe 15.128.0 file extraction](https://github.com/frappe/frappe/blob/v15.128.0/frappe/installer.py)

At Tenant revision `3bf31da1a2af44b5e9c2c979821c329a635d838e`, substituting the candidate digest changed only 11 shared application image references in each Kustomize render, for the PracticeLab overlay and the full QA workload. Before promoting the shared image, qualify approved copies of the four QA sites under the Tenant runbook. The dedicated registry T049 still needs its own approved source and target images, isolated site and journal verification. [Tenant shared bench procedure](https://github.com/opensoft/Opensoft-Tenant/blob/dd6436e132bebadf19bd37f8548c390e3ded9f4a/gitops/azure/practicelab/README.md#shared-qa-bench)

### Shared image for registry candidate 4e9f5ca

On December 8, 2026, ACR build `cf4r` staged Linux amd64 image
`apps/practicelab-shared-qa@sha256:82c4df09679fade2ec985bcec436d7c19005830fd0d4e970526057e0e6886d37`
from registry candidate
[4e9f5ca](https://github.com/opensoft/openPractice-code/commit/4e9f5ca2fae9fb87fd81f24f953b7a2896f50724).
Its manifest retained all 28 layers of the published shared source
`sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806` in
order. The build matched 365 packaged files against the Git source, passed all
29 staff app tests with the pinned Flutter SDK, and verified Frappe 15.128.0
and imports for all four sites' apps.
[Pinned Frappe and browser CI](https://github.com/opensoft/openPractice-code/actions/runs/47987416505/job/147211141568)

The PracticeLab overlay and full QA workload at Tenant `3bf31da` each rendered
with exactly 11 changed shared image references when substituting this digest.
The renders matched byte for byte after normalizing those image references.
[QA image pin](https://github.com/opensoft/Opensoft-Tenant/blob/3bf31da1a2af44b5e9c2c979821c329a635d838e/gitops/azure/practicelab/overlays/qa/onboarding-image.yaml)

ACR task `cf4s` passed using synthetic sites with the installed app lists of
PracticeLab, openHR, openChart, and HealthLinc. It restored all four backups into
a separate MariaDB service. Each restore preserved its site database marker and
both public and private file markers. Each hostname admitted its own token and
denied the other three, for 12 cross-site denials.

The PracticeLab case used the existing signup and upgrade fixture from the exact
registry candidate. Its work-email verification used an in-memory mailbox, and
Company setup used the fixture connector.

- Replaying migration preserved the practice and office identifiers, primary
  clinic, setup record, Company link and completed Staffing QA result. The
  original synthetic T-13 receipt was readable with its Redis key absent.
- The candidate recognized the private audit key file and journal. A named,
  independently granted registrar registered and read a synthetic patient. The
  setup-only owner and a registrar from another practice were denied.
- The upgraded exporter reconstructed the identical frozen G0008/Z23 837P and
  digest after a roster edit. It denied the reviewer download and correlated
  fixture 999 and 277CA reports to the original submission.
- The restored admin's NPI lookup accepted the synthetic identifier. The
  authenticated name and location search returned the expected organization
  from an isolated registry response.

Hosted T049, deployed diagnostics and the T050 reviewer disposition remain
pending. A hosted rollout still requires qualification of approved copies of
the four QA sites, and the Colorado filing acceptance requires the enrolled
Novitas test upload and payer acknowledgments.

### Shared image for registry candidate d7d4b29

Azure Container Registry build `cf59` published code
`d7d4b298e28d36037a431b32437b7ded487686a7` on December 8, 2026 as
`apps/practicelab-shared-qa:candidate-d7d4b29-shared-3bf31da`, with digest
`sha256:3e657500b9f44b599f5a1d5e267889b356b8cfd793974f3314b35b430717b2c3`.
The build overlaid the two changed claim-batch files on the already qualified
`4e9f5ca` image, verified all 365 packaged source files, and confirmed that
the installed staff web assets and Frappe 15.128.0 imports were present. The
registry readback returned the same tag digest and preserved all 35 parent
layers in order. [Code change](https://github.com/opensoft/openPractice-code/pull/68) ·
[Post-merge pinned bench](https://github.com/opensoft/openPractice-code/actions/runs/48008132793)

ACR task `cf5a` seeded PracticeLab, openHR, openChart and HealthLinc synthetic
sites on the published rollback image
`sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`.
The new digest restored and migrated all four sites onto a separate MariaDB
service. It preserved each app list and both archive markers, and 12 cross-site
token requests were denied. PracticeLab retained the setup, Company, primary
clinic and original T-13 receipt with its Redis key absent. The named registrar
could register a patient and both denial cases passed. Both NPI paths passed.
The original frozen 837P reconstructed byte for byte after a synthetic roster
edit and retained the correlated fixture 999 and 277CA.

A separate disposable site running the new digest ran the packaged claim-batch
test. After a synthetic name in the restricted snapshot changed, Desk refused
the transmission reference and left the upload fields empty. Restoring the
original bytes allowed the same reference to be recorded. The test also
verified the roster digest requirement and rejected TA1 behavior.
[Upload evidence regression](quickstart.md#verify-the-frozen-file-when-recording-a-novitasphere-transmission)

Kustomize with kubectl 1.34.1 at Tenant `3bf31da` changed exactly 11 shared
image references in each of the PracticeLab overlay and the complete QA
workload render. Byte comparison found no other render changes. Tenant PR #672
stages this digest at `53fe041cfdb5bcb4141ba25f66407f1a9c3d5b57`.
All seven QA roots and four production roots rendered locally. Replacing the
candidate digest with the prior shared image digest reproduced every render
byte for byte. Both GitHub validation jobs were queued at the staged head.
The shared rollout requires operator approval and verification of restored
copies of the four QA sites. Hosted T049, deployed diagnostics and the T050
reviewer disposition, and the enrolled Novitas upload with original payer
acknowledgments remain pending.
[Staged Tenant PR](https://github.com/opensoft/Opensoft-Tenant/pull/672)

### Staged proxy diagnostics on the published candidate

On December 8, 2026, ACR run `cf5h` started the published `d7d4b29` image at
`sha256:3e657500b9f44b599f5a1d5e267889b356b8cfd793974f3314b35b430717b2c3`.
The image's own Nginx startup script rendered the shared QA template from
Tenant PR #672 head `53fe041cfdb5bcb4141ba25f66407f1a9c3d5b57`.
The Git blob of the input template was
`d166f59848d19f3f92040c1c081e692e53b34c2d`.
The test ran with a private local audit key and journal, synthetic site
databases and loopback application services. The earlier fixture starts
`cf5e`, `cf5f` and `cf5g` ended during setup. The final run corrected the
Frappe working directory and supplied the journal path as a string.
[Staged proxy template](https://github.com/opensoft/Opensoft-Tenant/blob/53fe041cfdb5bcb4141ba25f66407f1a9c3d5b57/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template)

- Both openPractice hostnames reached the same PracticeLab site. The
  openChart and HealthLinc hostnames reached separate synthetic Frappe sites.
  Each hostname accepted its own site's token and denied both other sites'
  tokens, for eight denials across the four hostnames. An unlisted hostname
  received HTTP 421.
- A named registrar authenticated and opened the staff workspace through the
  openPractice alias. The response and registry API required `no-store`.
  Nginx served the staff bootstrap JavaScript byte for byte from the packaged
  app. A synthetic registration through the alias was readable through the
  canonical hostname and denied in the other practice.
- The proxy diagnostics contained the registration request path. The Nginx
  and Frappe scans found no tested synthetic name, date of birth, patient ID,
  password, audit key or site token. The Frappe Error Log was checked for the
  patient and key markers as well.

This is disposable evidence for the R-PR-01, R-PR-03 and R-PR-07 review.
The harness simulated trusted HTTPS forwarding. The rollout still requires
readback of the deployed ingress, storage and logs, verification on approved
restored sites, and the named T050 reviewer's dispositions. Hosted T049 and
release T051 remain pending.

### Published Session Desk candidate 330de38

On December 8, 2026, ACR build `cf5j` published Linux amd64 candidate
`apps/practicelab-shared-qa@sha256:a6317f705d4fe20d2209ebf8e7b2fd9645719f34fe24d324de133b5255bcdf1e`
from [code `330de38`](https://github.com/opensoft/openPractice-code/commit/330de38c61b33ee1ae18fcb953b4a1f51f2b729e).
It rebuilt and replaced the registry staff web assets on the published
`d7d4b29` image. The build passed 29 staff tests and static analysis with
Flutter 3.50.1 at `ae9b586`. It matched 365 packaged Git files and all 35
new web asset hashes. The registry resolved the candidate tag to the build
digest and preserved all 37 parent image layers in order.
The exact post-merge registry bench passed the pinned Frappe, browser and
two-scheduler acceptance on `330de38`.
[Post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48022913914/job/147328230686)

ACR run `cf5m` restored synthetic PracticeLab, openHR, openChart and
HealthLinc backups from the published rollback image onto the new digest
using a separate MariaDB service. All four preserved their app lists and
public and private archive markers. Each hostname denied the other three
sites' tokens. PracticeLab preserved the setup, Company, primary clinic and
T-13 result across migration replay. The scoped registrar and denial cases
passed. The frozen G0008/Z23 837P reconstructed byte for byte after the
synthetic roster edit, with the fixture 999 and 277CA still correlated to the
original claim.

In ACR run `cf5r`, Chromium loaded the bundled staff app through the
candidate's Nginx proxy and used two named synthetic scheduler sessions
against Frappe. One scheduler saved the chart-confirmed wrap-up while the
other had the confirmation dialog open. The stale browser sent one advance
request, received HTTP 409 and made one new session read. It displayed
**Ready for billing**, removed the wrap-up button and announced its refresh
through the polite live region. Earlier attempts corrected the Chromium
profile and the harness selectors for the combined appointment label and
live announcement. This was a disposable browser run through an isolated
loopback gateway.

A scratch Kustomize render at Tenant main `3bf31da` rendered the seven QA
roots and four production roots. Comparing this candidate with the shared QA
baseline changed only 11 application image references in each of the
PracticeLab overlay and the full QA workload root. All other renders
matched, and restoring the baseline digest reproduced every original
render byte for byte.

ACR run `cf5s` checked the same published `330de38` digest using the
exact Nginx template from Tenant PR #672 at `53fe041c`. Both openPractice
hostnames reached the same synthetic PracticeLab site. OpenChart and
HealthLinc reached separate sites. The four hostnames returned eight
cross-site authorization denials, and the unlisted hostname returned HTTP
421. A named registrar registered through the alias and read the same
record through the canonical hostname. The other practice was denied. The
staff page and registry response used `no-store`, and the proxy served
byte-identical packaged Flutter bootstrap. The proxy, Frappe logs and
Frappe Error Log scan found no tested patient values or credentials.
This evidence supports R-PR-01, R-PR-03 and R-PR-07 in T050 on the
isolated runner with simulated HTTPS forwarding.
[Exact proxy template](https://github.com/opensoft/Opensoft-Tenant/blob/53fe041cfdb5bcb4141ba25f66407f1a9c3d5b57/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template)

Tenant PR #672 remains open with its `d7d4b29` digest. The shared rollout
requires operator approval and qualification of approved copies of all four
QA sites. Hosted T049, deployed T050 evidence and named review, and release
T051 remain open. [Held Tenant PR](https://github.com/opensoft/Opensoft-Tenant/pull/672)

### Protected recovery on the published candidate

On December 8, 2026, Azure Container Registry run `cf5u` ran the pinned database restore cases for
T047 and T048 inside the published `330de38` image at
`sha256:a6317f705d4fe20d2209ebf8e7b2fd9645719f34fe24d324de133b5255bcdf1e`.
It used disposable Frappe and MariaDB sites, a private synthetic audit key
outside the sites directory, and a separate copy of the independent audit
journal for replay. The first run `cf5t` received HTTP 403 when the targeted
harness omitted the pinned review-grant setup. The rerun included the
existing synthetic grants and used the same image and acceptance code.
[Pinned recovery acceptance](https://github.com/opensoft/openPractice-code/blob/330de38c61b33ee1ae18fcb953b4a1f51f2b729e/tests/registry/bench_acceptance.py#L2727)

- Native Frappe produced two encrypted database backups. The verifier
  authenticated the AES backups and refused a plaintext fixture. The original
  encrypted backup's SHA-256 was identical before and after restore.
- The restored site kept its HTTP and worker quarantine through an injected
  migration failure and a successful retry. Replay restored the newer audit
  checkpoint, enforced the deletion and grant revocation, and preserved the
  independent guarantor relationship and held delivery.
- Release refused incomplete practice checkpoints and altered charge work.
  With the newer encrypted recovery point and a synthetic approval, the
  permitted registrar and worker resumed. The deleted patient remained
  unavailable, the revoked read remained denied, and delivery and both charge
  records remained held.

This adds exact-image evidence for R-PR-05, R-PR-06 and R-PR-07 under T050.
Hosted T049, deployed recovery and the named T050 disposition, and T051
release approval are pending.

### Published billing evidence candidate 11d9083

On December 8, 2026, ACR build `cf5v` published Linux amd64 code
`11d9083` as
`apps/practicelab-shared-qa@sha256:78b305c090c0b57db8d08f22169708c468da6fbbc99fdf1b999773b2257621c4`.
The build matched all 365 packaged Git files, all 35 staff browser asset
hashes, and all 40 layers of the published `330de38` parent. The patched
package contains the three changed claim-batch files. The registry tag
resolved to the build digest. [Code PR #70](https://github.com/opensoft/openPractice-code/pull/70) ·
[Exact post-merge tests](https://github.com/opensoft/openPractice-code/actions/runs/48037811636/job/147378979567)

ACR run `cf5w` restored synthetic PracticeLab, openHR, openChart, and
HealthLinc backups from the published `606466c`-based shared QA image
onto that digest using a separate MariaDB service. It preserved app lists
and public and private file markers and verified 12 cross-site denials.
Both synthetic NPI lookup paths and the saved T-13 receipt with its Redis
key absent passed. The packaged billing test denied a billing-only
reviewer's transmission save, kept the reference and upload digest empty,
and accepted a duly authorized reference after verifying the frozen
digest. The historic G0008/Z23 837P and its correlated synthetic 999 and
277CA survived the migration and live roster edit.
[Billing evidence scenarios](quickstart.md#billing-evidence-role-for-the-transmission-reference)

A scratch Kustomize render of the staged Tenant revision `53fe041c` with
the candidate digest changed exactly 11 image references in each of the
two affected renders, the QA workload root and the PracticeLab overlay.
The remaining QA roots and all four production roots matched. Substituting
the rollback digest reproduced the Tenant main renders byte for byte.

Tenant PR #672 still stages `d7d4b29`. Shared QA promotion requires
operator approval and qualification of approved copies of the four
sites. Hosted T049, the named T050 disposition, and T051 remain pending.
[Held Tenant PR](https://github.com/opensoft/Opensoft-Tenant/pull/672)

### Published Colorado billing address candidate f4a4b82

ACR build `cf60` published Linux amd64 code `f4a4b82` as
`apps/practicelab-shared-qa@sha256:778e9adcd728c02b4e4ac0ac96fbff6f448d3b3e11e7f71b126191db9b01134f`.
The registry tag resolved to that digest. The build matched all 365 packaged
Git files, all 35 staff browser asset hashes and all 42 layers of the published
`11d9083` parent. The exact post-merge bench passed the isolated upgrade from
rebuilt `606466c` source, the rejected billing address check, encrypted recovery,
and the synthetic 999 and 277CA checks. [Code PR #71](https://github.com/opensoft/openPractice-code/pull/71) ·
[Post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48045370745/job/147405071100)

ACR run `cf61` restored and migrated synthetic PracticeLab, openHR, openChart
and HealthLinc backups from the published `606466c`-based shared image onto
that digest in a separate MariaDB service. App lists, public and private file
markers, and 12 cross-site denials passed. PracticeLab kept the original
Company, office and clinic identifiers. The named registrar was admitted and
the setup-only owner and second-practice registrar were denied. Both NPI lookup
paths and the saved T-13 receipt with its Redis key absent passed.

The packaged Frappe test refused a P.O. box before freezing the batch. It
also refused a billing-only upload reference and a reference against changed
frozen bytes. The migrated site reconstructed the original G0008/Z23 837P
after a live roster edit. Migration replay retained both correlated synthetic
acknowledgments. [Colorado acceptance scenarios](quickstart.md#billing-provider-street-address-for-a-new-colorado-837p)

A scratch render from Tenant `53fe041c` changed exactly 11 image references in
the QA workload root and 11 in the PracticeLab overlay. The other six QA roots
and four production roots matched. Substituting the rollback digest reproduced
Tenant main `3bf31da1` byte for byte.

Tenant PR #672 continues to stage `d7d4b29`. Shared QA promotion requires
operator approval and qualification of approved copies of the four sites.
Hosted T049, the named T050 disposition, and T051 remain pending.
[Held Tenant PR](https://github.com/opensoft/Opensoft-Tenant/pull/672)

### Published Colorado acknowledgment candidate 599c699

ACR build `cf6m` published Linux amd64 code
`599c6997c7be318aea93eff1ac9ba6f0c00eca44` as
`apps/practicelab-shared-qa@sha256:7e7633fcc492ae661065a9e7d1d29ebdde0247cf571aeeaa0699772cd8d79bbf`.
The tag `candidate-599c699-shared` resolved to that digest. The build verified
all 366 packaged Git files and all 35 staff browser assets. The manifest kept
all 46 layers of the published `f4a4b82` parent in order. [Code PR #72](https://github.com/opensoft/openPractice-code/pull/72) ·
[Post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48077950050/job/147517861414)

In ACR run `cf6p`, a named synthetic biller froze a G0008/Z23 test claim on
the published `f4a4b82` image and imported its matching rejected 999. The
restored database still showed **Pending** for the 277CA before migration. The
published target ran the historical status patch and showed **Not generated**.
The authorized biller reconstructed the original 837P without the live roster.
The original restricted snapshot reference, export SHA-256, raw 999 and report
SHA-256 matched before and after migration. Reimporting the 999 returned the
original receipt. A user without the Billing Evidence role was denied the
download, and the rejected batch refused a 277CA. Migration replay verified the
same result and both original digests. [Report workflow](quickstart.md#999-file-rejection-before-claim-acknowledgment)

Read the run with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6p`.
Hosted T049, T050 deployed evidence and review, and the enrolled Novitasphere
test remain pending.

#### Release rehearsals on 599c699

ACR runs `cf6r` and `cf6q` used the published `606466c` source at
`sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`
and the published `599c699` target above.

- In `cf6r`, a synthetic prospect verified their work email and saved a Company
  in the isolated openHR site. A separate quarantined MariaDB restored the
  authenticated native AES-256 source backup and verified the original setup,
  Company link and both file markers. The target authenticated the same backup
  bytes and preserved the setup, Company, practice, office and clinic through two
  migrations. Its proxy stayed closed until explicit release. The named registrar
  registered and read the synthetic patient. The setup-only owner and the
  registrar from a second practice were denied in separate HTTPS sessions.
  The independent audit journal verified after those checks.
- In `cf6q`, a separate runner restored PracticeLab, openHR, openChart and
  HealthLinc. All four app lists and public and private markers passed.
  Each site denied the other three sites' credentials. PracticeLab retained
  the original setup, Company link and T-13 receipt. Its receipt was accessible
  with the Redis key absent. The frozen test 837P and correlated synthetic 999
  and 277CA survived replay, and the candidate refused a new upload reference
  against changed frozen bytes.

The alternate T049 packet rendered 16 resources per phase with kubectl 1.34.1.
Its source matched the previous packet byte for byte. Substituting the former
target digest reproduced the previous target render. Hosted admission, operator
approval and hosted T049 remain pending. Shared QA still requires approval and
qualification of approved copies of its four sites.

Read the isolated runs with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6r`
and `az acr task logs --registry acropensoftxfactoryqa --run-id cf6q`.

### Dedicated site and artifacts

Before the consolidation, a December 7 AKS readback confirmed all five PracticeLab app workloads were ready on `sha256:ee4794e9f7c5d0b643a678f1bc63aa19e08246b5ee4e68ca7f2a3e0dba87885c`, matching the container registry tag for source `606466c`. Each workload mounted the bound `practicelab-sites-smb` claim. The bound Azure Files volume reports `dir_mode=0770` and `file_mode=0660`, and a read-only `stat` from the backend confirmed the mounted sites directory was `0770`. The standalone MariaDB StatefulSet had zero replicas. Tenant revision `578a479c40783b006b812ae58c250f59b43a1a42` routes the workload to the shared QA MariaDB service. The shared sites mount therefore fails the private audit journal permission check. [QA image pin](https://github.com/opensoft/Opensoft-Tenant/blob/578a479c40783b006b812ae58c250f59b43a1a42/gitops/azure/practicelab/overlays/qa/onboarding-image.yaml) · [QA database routing](https://github.com/opensoft/Opensoft-Tenant/blob/578a479c40783b006b812ae58c250f59b43a1a42/gitops/azure/practicelab/overlays/qa/kustomization.yaml) · [Sites storage mounts](https://github.com/opensoft/Opensoft-Tenant/blob/578a479c40783b006b812ae58c250f59b43a1a42/gitops/azure/practicelab/overlays/qa/sites-smb-mounts.yaml)

Before running T049, the QA and registry operators need an approved dedicated synthetic site and the exact alpha.1 and alpha.2 image digests. Verify database isolation and the encrypted recovery point for that site. Run `open_practice.registry.audit.verify_audit_configuration` through Bench on the candidate to confirm it reads the site's approved mounted key and can access the private journal. Verify independently that the journal persists across a database restore and enforces the required access and locking rules. Record the configuration status and opaque evidence references. [Recovery procedure](https://github.com/opensoft/openPractice-code/blob/cb27357c01b5bbe5dc0aa53c124b9b9645d7ff71/deploy/registry/recovery.md)

Use the old image to complete synthetic signup and setup. After migrating to the new image, reconcile the original setup and Company link to one stable registry practice and office. Exercise the explicitly approved registrar, the setup-only denial, and second-practice denial against the running application. Record the audited results, expected recovery checkpoint, operator, reviewer, and running digest under T049 and T050. [Registry release tasks](tasks.md#phase-7--integration-security-and-release)

### T050 review index for published candidate 599c699

This index ties the registry risk register to code
`599c6997c7be318aea93eff1ac9ba6f0c00eca44` and its published QA image
`sha256:7e7633fcc492ae661065a9e7d1d29ebdde0247cf571aeeaa0699772cd8d79bbf`.
The pinned post-merge Frappe and Chromium bench rebuilt that exact code. The
ACR rehearsals used the published image by digest. [Post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48077950050/job/147517861414) ·
[Published image](#published-colorado-acknowledgment-candidate-599c699) ·
[Release and security traceability](traceability.md#release-and-security-cases)

| Risk | Verified on the isolated candidate | Evidence for hosted review |
| --- | --- | --- |
| R-PR-01 | The bench enforced explicit scope, CSRF and idle-session expiry. In `cf6r`, the migrated practice admitted the named registrar and denied both the setup-only and second-practice users in separate HTTPS sessions. | Read back the deployed idle policy and repeat the named registrar and denial checks on the hosted upgrade. |
| R-PR-02 | The bench refused bypass through native Desk, reports, imports and direct resources. An unconfirmed audit write returned 503, and the same-key retry anchored the original mutation once. | Confirm the deployed entry points and attach the read/write denial and audit-failure evidence. |
| R-PR-03 | Guarantor reads disclosed only the assigned role. ACR `cf6t` served the no-store staff page and registry responses through the staged Nginx template. The staged proxy and Frappe log scan found none of the tested synthetic patient values, identifiers or credentials. | Inspect browser persistence and sanitized proxy and Frappe diagnostics on the deployed candidate. |
| R-PR-04 | Two competing registrations created one patient. An arriving legal hold blocked removal. The independent split and outside-accountant checks passed. | Review the named signers, accountant alternative and commit-time authority checks against the approved operating design. |
| R-PR-05 | A qualifying hard delete removed the patient-only role, preserved the independent guarantor, and committed the redaction and tombstone together. The verifier detected restored patient-only data. Isolated run `cf6r` verified the independent audit journal after the registrar checks. | Verify the deployed journal and key mount, and record the retention and backup-aging disposition. |
| R-PR-06 | ACR `cf6s` verified native encrypted recovery on the published image. The restored site stayed quarantined through an injected migration failure and retry. Release refused incomplete or altered later evidence, and the approved synthetic release kept deletion, revocation and held delivery in force. | Repeat recovery with the approved hosted storage and journal, and retain the release receipt. |
| R-PR-07 | The pinned bench verified TLS 1.2 and 1.3, refused TLS 1.1 and untrusted endpoints, and verified encryption on 295 registry database tables. The published artifact matched its tracked source and bundled browser assets. | Read back hosted TLS, storage and key-custody settings and verify the approved synthetic-data boundary. |
| R-PR-08 | The standalone bench ran without live integrations. EHR conflicts produced local held work, and duplicate charges stayed held through the filing threshold until a scoped signed disposition. | Confirm the hosted dependency settings and record any separately accepted owning-system effects. |

The `cf6t` diagnostic run used the exact staged Tenant PR #672 Nginx
template at `53fe041c` with simulated HTTPS forwarding. It verified both
openPractice hostnames, eight cross-site denials and the unknown-host
response. [Staged proxy template](https://github.com/opensoft/Opensoft-Tenant/blob/53fe041cfdb5bcb4141ba25f66407f1a9c3d5b57/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template)

Read the isolated runs with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6t`
and `az acr task logs --registry acropensoftxfactoryqa --run-id cf6s`.
The eight risks are open pending the named reviewer's dispositions and the
applicable hosted evidence.

### Registry candidate on the five-site QA image

Tenant PR #674 added Dartwing to the always-on Frappe bench and aligned the
two parked, on-demand QA overlays to the same image. Tenant `1bc3165` pins the
running shared image to
`apps/frappe-one-bench@sha256:6b88e820d3c2d111231fc4528397dfd8813e119228ce2cbd6abd0027fbf0ba57`.
The QA backend reported that image, and both on-demand deployments reported
zero replicas with that same pin. The earlier Tenant PR #672 targets the
four-site image and conflicts with the new image selection.
[Tenant PR #674](https://github.com/opensoft/Opensoft-Tenant/pull/674) ·
[Current shared pin](https://github.com/opensoft/Opensoft-Tenant/blob/1bc3165cbc4c7e06b3ba926f366f3b110a57c406/gitops/azure/practicelab/overlays/qa/onboarding-image.yaml)

ACR build `cf6u` published Linux amd64 registry code
`d1cbd125c452bfae4fa2c8acf8ca6b9650eb656e` at
`apps/practicelab-shared-qa@sha256:b9c2912ca0b8901aef47f4ac257b705bb17880433b474e30b2fffa5883f974e6`.
The build verified all 366 packaged Git files and retained the 35 staff
browser asset hashes. ACR build `cf6v` used Tenant `1bc3165` and changed the
Dockerfile's registry base digest to that artifact. The resulting image kept
all 55 verified registry layers and added the Dartwing libraries, Keycloak
module and asset manifest entries. The build verified the app imports,
Frappe 15.128.0, and Pillow image read, resize and WebP write. The published
candidate digest is
`apps/frappe-one-bench@sha256:61558628138f38fde2f247b3a0ea752bb8aa3f0758bc2d37797e26f30d59f5c9`.
[Registry code PR #74](https://github.com/opensoft/openPractice-code/pull/74)

In ACR run `cf6w`, the currently pinned shared image seeded and backed up
synthetic PracticeLab, openHR, openChart, HealthLinc and Dartwing sites. The
candidate restored and migrated all five to a separate MariaDB service. Each
site matched its installed apps, isolated database, and both public and
private file markers. Each site refused the other four sites' credentials,
for 20 denials across the five isolated hostnames.

The source exercised work-email verification, saved the isolated openHR
Company and PracticeLab setup, and froze a G0008/Z23 claim. Migration and
replay retained the setup, Company link, primary clinic and registry identifiers.
The authorized registrar registered and read the synthetic patient. The signup
owner and the second-practice registrar were denied. The saved T-13 receipt
read back with its Redis key absent. The historical 837P reconstructed after a
live roster edit and retained the correlated synthetic 999 and 277CA. The candidate
refused a new portal reference when the frozen bytes were altered.
[Post-merge registry bench](https://github.com/opensoft/openPractice-code/actions/runs/48095342311/job/147579813522)

Read the isolated run with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6w`.

An offline render based on Tenant `1bc3165` replaced exactly 11 image references
for the always-on bench and seven each for QA1 and QA2. The full QA workload
render matched the baseline after the 25 image references were substituted.
The archived patch includes the matching Dockerfile base and all three image
pins. Shared rollout still needs operator approval and qualification of
approved copies of the five sites. Hosted T049 remains pending.

### Published five-site registry candidate 982ea11

On December 8, 2026, Azure Container Registry Task `cf75` published code
`982ea1114ca33c4533ff00c5305bd883d92b78c1` at
`apps/frappe-one-bench@sha256:71be77c864009301bc6037abe439ba479a53221c7a4be6bc40b938e6edcdf022`.
It retained the 60 layers of the qualified five-site image
`sha256:61558628138f38fde2f247b3a0ea752bb8aa3f0758bc2d37797e26f30d59f5c9`
and verified 366 packaged Git files and all 35 staff browser assets.
The rebuilt staff bundle contains the inactive-patient date message.
Frappe 15.128.0 and all five sites' application imports passed.

The isolated GitHub run on the same merged code verified synthetic
signup and openHR Company setup, the 2/8 RN-minute split across local
midnight at migration and replay, the original frozen 837P and its
correlated synthetic 999 and 277CA, and the named registrar grant and
scope denials. The bench recorded the refused arrival keeping its
appointment and dated reactivation restoring availability.
[Exact merged candidate bench](https://github.com/opensoft/openPractice-code/actions/runs/48154145617/job/147788858474)

ACR task `cf76` restored and migrated synthetic PracticeLab, openHR,
openChart, HealthLinc and Dartwing sites from published source
`apps/frappe-one-bench@sha256:6b88e820d3c2d111231fc4528397dfd8813e119228ce2cbd6abd0027fbf0ba57`.
The five site databases and both file markers per site matched. Every
site refused the four other sites' credentials, totaling 20 denials.
Migration replay retained the original T-13 receipt with the Redis key
absent and the correlated synthetic 999 and 277CA. The exporter
reconstructed the byte-identical 837P after a synthetic roster edit.
Both migrations preserved the 2/8 RN-minute midnight split. The
packaged application refused to record upload evidence when the frozen
bytes had been altered.

The dedicated T049 offline packet pairs the published PracticeLab
source `sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`
with the new target. Schema and isolation validation passed on 16
resources per phase. The phases differ in three bench image references
and the phase annotation. ACR task `cf77` passed the disposable operator
rehearsal on those exact digests, including encrypted backup, quarantined
rollback, migration replay and the authorized registrar. Hosted T049,
the named T050 risk dispositions
and T051 remain pending.

### T050 review index for five-site candidate d1cbd12

The post-merge bench tested code `d1cbd125c452bfae4fa2c8acf8ca6b9650eb656e`.
Isolated ACR runs used the published five-site image
`sha256:61558628138f38fde2f247b3a0ea752bb8aa3f0758bc2d37797e26f30d59f5c9`.
The dedicated hosted T049 rehearsal and the named T050 risk dispositions
remain pending. The earlier index lists the hosted evidence required for each
risk. [Post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48095342311/job/147579813522) ·
[Published candidate and five-site restore](#registry-candidate-on-the-five-site-qa-image) ·
[Hosted review criteria](#t050-review-index-for-published-candidate-599c699)

| Risk | Evidence on the exact code or published image |
| --- | --- |
| R-PR-01 | The bench passed CSRF, explicit-scope and idle-session checks. In `cf6w`, the migrated practice allowed the named registrar to register and read the patient and denied the signup owner and the registrar from a second practice. |
| R-PR-02 | Direct resources, native Desk, reports and imports remained scoped. An unconfirmed audit write returned 503, and the same-key HTTPS retry anchored the original mutation once. |
| R-PR-03 | The bench limited guarantor reads to the assigned role. ACR `cf6x` served the no-store registry and accepted a scoped registration through the current Nginx template. Nginx and Frappe diagnostics contained none of the tested synthetic patient fields, patient ID or credentials. |
| R-PR-04 | The bench refused hard deletion during a concurrent hold, required the named independent reviewer for a guarantor change and kept the staff guarantor change held for an eligible accountant. |
| R-PR-05 | Atomic redaction and the tombstone detected restored patient-only data. Guarded hard deletion preserved the independent guarantor. The isolated five-site restore read the configured audit key from a private file outside the bench sites directory. |
| R-PR-06 | ACR `cf6y` authenticated the native AES backup, refused plaintext and enforced quarantine across an injected migration failure and retry. The authorized isolated release preserved the signed deletion, revoked access and held delivery. |
| R-PR-07 | The pinned bench verified encryption on 295 migrated registry tables. It accepted TLS 1.2 and 1.3 and refused TLS 1.1, wrong names and untrusted roots. |
| R-PR-08 | Signed identity changes queued local EHR conflict work. Corrections and retractions for the original duplicate encounter stayed held for reread and void or rebill. |

Run `cf6x` used the exact Nginx template and directory page from Tenant
`d04a9be`. Both openPractice hostnames and all three Dartwing aliases resolved to
their intended sites. Across the seven application hostnames, all 21 wrong-site
credential checks were denied. HealthLinc used its separate backend. The
directory served its pinned HTML and refused app API requests. Unknown hosts
returned HTTP 421.
[Tenant proxy template](https://github.com/opensoft/Opensoft-Tenant/blob/d04a9beec71ef64be828fa64c340c03b6f9387aa/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template)

Read the isolated runs with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6x`
and `az acr task logs --registry acropensoftxfactoryqa --run-id cf6y`.

### T050 isolated evidence for registry candidate `b181d2a`

The post-merge Frappe bench and Chromium run tested code
`b181d2a1eee8e0c5392b4387d53996b222273ae5` at tree
`1304c79a71170235e3a859aab56f6aa7076b5b14`. Compared with the
five-site `d1cbd12` source, this candidate saves staffing windows with a
booking and tightens Colorado 277CA status validation. The registry package,
the registry deployment inputs and the CI definitions are byte-identical
between the two code revisions. The current run checked the following
controls on a disposable synthetic bench, including the upgrade from
rebuilt `606466c` and migration replay.
[Exact post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48139726531/job/147737745756) ·
[Code changes since the five-site source](https://github.com/opensoft/openPractice-code/compare/d1cbd125c452bfae4fa2c8acf8ca6b9650eb656e...b181d2a1eee8e0c5392b4387d53996b222273ae5)

| Risk | Confirmed in the disposable bench |
| --- | --- |
| R-PR-01 | Frappe sessions enforced CSRF and explicit registry scope. Idle sessions lost access. The upgrade retained the practice setup and Company link, and offline registrar provisioning remained scoped, explicit and idempotent. |
| R-PR-02 | Native Desk forms, reports and imports respected scope. Raw resource requests were denied. An unconfirmed audit write returned 503, and retry confirmed the original mutation once. |
| R-PR-03 | Guarantor reads disclosed only the assigned role. The browser and synthetic site checks exercised scoped records and frozen claim access. Frappe, Nginx and Error Log scans omitted the tested synthetic patient data. |
| R-PR-04 | The second practice could register while the first was locked. A concurrent hold stopped hard deletion. Guarantor changes required the named reviewer or eligible accountant, and split pairs stayed held for independent disposition. |
| R-PR-05 | Atomic redaction and signed tombstone verification detected restored patient-only data. The audit key resolved through a private file outside the bench sites directory. |
| R-PR-06 | The bench authenticated its encrypted backup and refused plaintext. The restored site stayed quarantined through a failed migration and retry. Its authorized release preserved deletion, revocation and held delivery. |
| R-PR-07 | All 295 migrated registry tables were encrypted. The key volume was read-only and unavailable to an unprivileged database user. TLS 1.2 and 1.3 passed, and the two-practice fixture manifest verified synthetic scope. |
| R-PR-08 | Local outbox commitments followed their audited source events. Duplicate charges and corrections stayed held for their authorized disposition. The exact historical 837P and correlated synthetic 999 and 277CA survived migration replay. |

The [five-site image results](#t050-review-index-for-five-site-candidate-d1cbd12)
apply to the published `d1cbd12` image. Hosted T049, the hosted observations
against the selected artifact, and all named T050 risk dispositions remain open.
[Hosted review criteria](#t050-review-index-for-published-candidate-599c699)

### T050 review index for published candidate 982ea11

This review used code `982ea1114ca33c4533ff00c5305bd883d92b78c1`
and published image
`apps/frappe-one-bench@sha256:71be77c864009301bc6037abe439ba479a53221c7a4be6bc40b938e6edcdf022`.
The isolated GitHub bench, published restore and disposable operator
rehearsal used the exact versions recorded below. Each named risk
disposition awaits the reviewer after the hosted observations.
[Exact post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48154145617/job/147788858474) ·
[Published restore and operator rehearsal](#published-five-site-registry-candidate-982ea11) ·
[Hosted review criteria](#t050-review-index-for-published-candidate-599c699)

| Risk | Isolated evidence on the exact candidate |
| --- | --- |
| R-PR-01 | Named Frappe sessions enforced CSRF, explicit scope and idle expiration. In `cf77`, the approved registrar registered and read the synthetic record. The setup-only owner and other-practice registrar were denied in distinct HTTPS sessions. |
| R-PR-02 | Raw resource requests were denied. Native Desk forms, reports and imports kept the same registry scope. An unconfirmed audit write returned 503, and a retry with the same key anchored the original mutation once. |
| R-PR-03 | Guarantor reads exposed only the assigned role and audited the related patient record. ACR `cf79` verified the no-store staff page, exact packaged browser asset and scoped registration through the rendered Tenant proxy. The scan of Nginx and Frappe diagnostics found none of the tested synthetic patient fields, identifiers or credentials. |
| R-PR-04 | A concurrent hold prevented hard deletion. Guarantor changes stayed held for the named reviewer or eligible accountant, and split pairs retained their required independent disposition. |
| R-PR-05 | Redaction and the tombstone committed together and detected restored patient-only data. The audit key resolved from a private file outside the bench sites directory. |
| R-PR-06 | ACR `cf7a` authenticated its AES backup, refused plaintext and stayed quarantined across an injected migration failure and retry. Its authorized isolated release kept the signed deletion, revoked access and held delivery. ACR `cf77` separately restored the native AES-256 backup into an independent offline database and verified its audit journal after explicit release. |
| R-PR-07 | The bench verified encryption on all 295 migrated registry tables, a read-only key volume restricted to the database service, and trusted TLS 1.2 and 1.3. TLS 1.1, wrong names and untrusted roots were refused. |
| R-PR-08 | Local outbox intents followed their audited source events. Corrections and retractions for a duplicate encounter stayed held for reread and void or rebill. ACR `cf76` reconstructed the byte-identical 837P and kept both correlated synthetic reports through migration replay. |

The packaged proxy run tested seven hostnames across four app sites,
refused all 21 wrong-site credential attempts and refused an unknown
host. HealthLinc reached its own backend and the Frappe directory
served the pinned page and refused application API calls.
[Exact Tenant proxy template](https://github.com/opensoft/Opensoft-Tenant/blob/0fa94e1a7e045f265ae2ab1a8b876840a9c59d04/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template)

The offline rollout preview from Tenant main
`0fa94e1a7e045f265ae2ab1a8b876840a9c59d04` replaces exactly 11 shared-bench
image references and seven each on QA1 and QA2. The 25 substitutions account
for every change in the complete rendered QA workload. Tenant PR #690
stages the earlier digest and its two platform checks remain queued.
[Tenant rollout draft](https://github.com/opensoft/Opensoft-Tenant/pull/690)

### T050 review index for published candidate 05632fa

The review candidate is code `05632fa362deea6775ae1584b9a2ee7a4c1959d4` and
`apps/frappe-one-bench@sha256:f83e23bdd6b67e14aa3565bcfa7fe1da4b5979bd2093f158c6ae157b1a873b63`.
The package changed the 999 and 277CA interchange-partner check and its tests.
The exact post-merge bench verified the registry and browser controls. The
packaged run verified the new report check and protected recovery on the same
image. The named reviewer still owns the risk dispositions and needs the
hosted observations.
[Exact post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48168730465/job/147840588250) ·
[Packaged acknowledgment and recovery](quickstart.md#mismatched-interchange-partners-in-the-999-or-277ca)

| Risk | Evidence for the review |
| --- | --- |
| R-PR-01 | Named Frappe sessions enforced CSRF and explicit scope, refused API-key access, and denied reads and writes after idle expiry. In `cf7g`, the named registrar registered and read a synthetic record while setup-only and other-practice users were denied in separate HTTPS sessions. |
| R-PR-02 | Raw resource access was refused. An unconfirmed audit write returned 503, and the same-key HTTPS retry anchored the original mutation once. |
| R-PR-03 | Guarantor reads exposed only the assigned role and audited the related patient record. Packaged proxy run `cf7h` verified the no-store staff page, exact browser asset and scoped registration. The staged Nginx and Frappe diagnostic scan found none of the tested synthetic patient fields, identifiers or credentials. |
| R-PR-04 | A concurrent hold prevented hard deletion. Guarantor changes waited for the named reviewer or eligible accountant and preserved dependent history. |
| R-PR-05 | Redaction and the tombstone committed together and detected restored patient-only data. The runtime resolved the audit key from a private file outside the bench sites directory. |
| R-PR-06 | Packaged run `cf7e` authenticated the AES backup, refused plaintext, and preserved the signed deletion, revocation and held delivery after migration failure, retry and authorized isolated release. The `cf7g` source rollback restored the encrypted backup into an independent quarantined database. The target replay and registrar checks verified the separate audit journal. |
| R-PR-07 | All 295 migrated tables were encrypted in InnoDB. Trusted registry TLS 1.2 and 1.3 worked. TLS 1.1, incorrect names and untrusted roots were refused. |
| R-PR-08 | Local outbox commitments followed their source events. Corrections and retractions for an original duplicate encounter stayed held for reread and void or rebill. The frozen 837P and its synthetic acknowledgments survived migration replay. The new interchange check refused mismatched 999 and 277CA reports without adding evidence. The published five-site restore `cf7f` repeated those checks and refused upload evidence for altered frozen bytes. |

The offline T049 preview validated 16 resources in each phase. The prepared
target uses this exact digest with the published source image
`apps/practicelab-shared-qa@sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806`.
Against Tenant main `0fa94e1a7e045f265ae2ab1a8b876840a9c59d04`, the offline
shared QA preview changes 11 shared-bench image references and seven each on
QA1 and QA2. Those 25 substitutions account for every change in the rendered
QA workloads. The platform validation jobs and the hosted rehearsal still
await their operators.
[Tenant rollout draft](https://github.com/opensoft/Opensoft-Tenant/pull/690)

The `cf7f` rehearsal restored all five synthetic sites, verified each database and both file markers, and passed 20 cross-site denials. It read back the original T-13 receipt with its Redis key absent. The packaged proxy run on the exact Tenant configuration routed seven
hostnames across four app sites and refused 21 wrong-site credential attempts
and one unknown host. HealthLinc reached its separate backend. The Frappe
directory served its pinned page and refused app API requests.
[Exact Tenant Nginx configuration](https://github.com/opensoft/Opensoft-Tenant/blob/0fa94e1a7e045f265ae2ab1a8b876840a9c59d04/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template)

### T050 review index for published candidate e3d5660

Code `e3d56602272d132d6e5885722604b38bdda8c4ae` ran in
`apps/frappe-one-bench@sha256:b6b92889d469f499875db022ad3d4686264b07c6563d8e9ad3a1ec35d557aa74`.
The code delta from `05632fa` is confined to the ClaimLab test module. The
[exact post-merge Frappe and staff browser bench](https://github.com/opensoft/openPractice-code/actions/runs/48180397321/job/147881493681)
and [published-image qualification](quickstart.md#published-registry-candidate-e3d5660)
provide the following isolated evidence.

| Risk | Exact candidate evidence |
| --- | --- |
| R-PR-01 | Named Frappe sessions enforced CSRF and explicit scope, refused API keys, and refused idle reads and writes. Isolated T049 run `cf7p` used distinct HTTPS sessions for the approved registrar, setup-only owner and other-practice registrar. Five-site restore `cf7m` passed 20 cross-site denials. |
| R-PR-02 | The bench denied raw resource access. An unconfirmed audit write returned HTTP 503, and a same-key HTTPS retry anchored the original mutation once. |
| R-PR-03 | The guarantor read exposed only the assigned role and audited the related patient record. Proxy run `cf7r` mapped seven hostnames to four sites, denied 21 wrong-site credential attempts, refused an unknown host, and verified the no-store staff page and exact packaged asset. The Nginx and Frappe log scan found none of the tested synthetic patient fields, patient ID or credentials. |
| R-PR-04 | A concurrent hold stopped hard deletion. Protected guarantor changes held until the named reviewer or eligible outside accountant acted, and dependent history survived. |
| R-PR-05 | Redaction and the tombstone committed together and detected restored patient-only data. The audit key resolved from a private file outside the bench sites directory. |
| R-PR-06 | On the published image, `cf7q` authenticated native AES backup, refused plaintext, and re-applied signed deletion and grant revocation under quarantine. Injected migration failure kept the holds in place. Recovery refused stale or altered charge work. Authorized isolated release preserved deletion, revocation and the held delivery. `cf7p` separately restored the original setup, Company and file markers in an independent quarantined database. |
| R-PR-07 | The pinned Frappe bench verified at-rest encryption on 295 migrated tables. Trusted TLS 1.2 and 1.3 worked. TLS 1.1, wrong names and untrusted roots were refused. |
| R-PR-08 | The outbox commitments followed their source events. Correction and retraction of the original duplicate encounter held for reread and void or rebill. Migration replay kept the frozen 837P and both synthetic reports. `cf7m` and `cf7q` refused altered export bytes and mismatched interchange parties. |

Proxy run `cf7r` used the [exact Nginx configuration from Tenant main `ce87ac9`](https://github.com/opensoft/Opensoft-Tenant/blob/ce87ac95c1cc2a386fc9c22a3379946cb22802ab/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template), Git blob `939be0c1ff66d7d6f49bc077fb561d8c58b0e4fb`.

Hosted T049 still requires the approved site and running digests. The named
T050 reviewer records the dispositions and the deployed diagnostics, data and
configuration observations. T051 still requires release approval.

### T050 review index for published candidate 5c7bec6

Code `5c7bec608b2951344438546973b5573838d78d72` ran in
`apps/frappe-one-bench@sha256:e61b3a04af86792e9f179aee59fec370df97844b5da00e59cd198ee5fe66dd08`.
The [exact post-merge bench](https://github.com/opensoft/openPractice-code/actions/runs/48189983484/job/147914954782)
and [published-image qualification](quickstart.md#published-registry-candidate-5c7bec6)
provide the isolated evidence below.

| Risk | Exact candidate evidence |
| --- | --- |
| R-PR-01 | The bench enforced real Frappe sessions, CSRF, explicit scope and idle expiry and refused API keys. Isolated T049 `cf7u` checked the approved registrar and both denial cases. Five-site restore `cf7t` passed 20 cross-site denials. |
| R-PR-02 | Raw resource access was denied. An unconfirmed audit write returned HTTP 503, and a same-key HTTPS retry anchored the original mutation once. |
| R-PR-03 | Guarantor reads disclosed only the assigned role and audited the related patient record. Proxy run `cf7w` mapped seven hostnames to four sites, denied 21 wrong-site credentials and an unknown host, and verified the no-store staff page and exact packaged asset. The diagnostic scan found none of the tested synthetic patient fields, patient ID or credentials. |
| R-PR-04 | A concurrent hold stopped hard deletion. Protected guarantor changes waited for the named reviewer or an eligible accountant, and dependent history survived. |
| R-PR-05 | Redaction and the tombstone committed together and detected restored patient-only data. The audit key was read from a private file outside the bench sites directory. |
| R-PR-06 | Run `cf7v` authenticated the native AES backup, refused plaintext and kept quarantine through an injected migration failure and retry. It refused stale or altered charge work. Authorized isolated release preserved deletion, revocation and held delivery. Run `cf7u` independently restored the original setup, Company and file markers from the source backup. |
| R-PR-07 | The bench verified 295 migrated InnoDB tables were encrypted. Both the bench and `cf7v` accepted trusted TLS 1.2 and 1.3 and refused TLS 1.1, wrong names and untrusted roots. |
| R-PR-08 | The outbox commitments followed their source events. Correction and retraction of a duplicate encounter held for reread and void or rebill. Migration replay retained the frozen 837P and both synthetic reports. Run `cf7v` refused altered export bytes and mismatched interchange parties. |

Proxy run `cf7w` used the [Tenant main `4e74de7` Nginx configuration](https://github.com/opensoft/Opensoft-Tenant/blob/4e74de78b25db597ee769514d1a632efe7d7ec61/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template),
Git blob `939be0c1ff66d7d6f49bc077fb561d8c58b0e4fb`.

Hosted T049 remains pending. The named T050 reviewer still needs to record all
eight risk dispositions and the deployed diagnostic, data and configuration
observations. T051 requires release approval.

### T050 review index for the combined registry candidate

The isolated reviewer packet covers combined code tree
`9db1ca95ea6b874b2df7e055d2729d5709c76909` on
`apps/frappe-one-bench@sha256:60f851774b1a3fcd9a5d3560734293411324d3a758161aa36c8a2d1a0eeb21af`.
[Image qualification](quickstart.md#combined-registry-and-standalone-install-candidate)
records the source pair, fresh install and upgrade rehearsals.

| Risk | Isolated evidence on the exact image |
| --- | --- |
| R-PR-01 | HTTPS run `cf8c` verified named Frappe sessions, CSRF, grant scope, API-key denial and idle expiry. The approved registrar registered a synthetic patient and both denial actors were refused. Proxy run `cf8b` refused 21 wrong-site credentials and an unknown host. |
| R-PR-02 | Run `cf8c` refused raw resource access and verified native Desk, report and import permissions. An unconfirmed audit write returned HTTP 503, and a same-key HTTPS retry anchored the original mutation once. |
| R-PR-03 | Run `cf8c` limited guarantor reads to the assigned role and audited the related patient. Run `cf8b` served the no-store staff page and exact browser asset. Its diagnostic scan found none of the tested synthetic patient fields, identifiers or credentials in Nginx or Frappe output. |
| R-PR-04 | Run `cf8c` created one patient under competing MariaDB registrations, held protected guarantor changes for independent review, and refused hard deletion during a concurrent hold. |
| R-PR-05 | Run `cf8c` verified attributable encrypted audit evidence and an atomic redaction and tombstone that detected restored patient-only values. It verified that the audit key was read from a private file outside the bench sites directory. |
| R-PR-06 | Run `cf8c` authenticated the AES backup, refused plaintext and kept quarantine through an injected migration failure and retry. Verified release preserved deletion, revocation and held delivery. Run `cf89` restored the original setup and Company in a separate quarantined database. |
| R-PR-07 | Run `cf8c` accepted trusted TLS 1.2 and 1.3 and refused TLS 1.1, wrong names and untrusted roots. Run `cf8e` followed the existing conversion for three legacy Frappe tables and confirmed active tablespace encryption for all 295 application tables. Redo, temporary data and binary log encryption were enabled. The expected database key mount was absent in the disposable application container. |
| R-PR-08 | Run `cf8c` verified source-linked outbox commitments, held duplicate-charge corrections for reread and disposition, refused changed 837P bytes as upload evidence, and correlated synthetic reports. Run `cf88` retained the original frozen submission and both synthetic reports after migration replay. |

The proxy replay used the [Tenant Nginx template](https://github.com/opensoft/Opensoft-Tenant/blob/15ff351762c9c50c65102f91de9de0ca2cc2ec48/gitops/azure/practicelab/overlays/qa/shared-nginx.conf.template)
and [Frappe directory page](https://github.com/opensoft/Opensoft-Tenant/blob/15ff351762c9c50c65102f91de9de0ca2cc2ec48/gitops/azure/practicelab/overlays/qa/frappe-index.html).
Both files still matched Tenant main `37f36f5` after the runs. Run `cf8d`
measured the fresh schema before the legacy-table conversion. The passing
retry used the same image digest and the repository's existing conversion.

The [hosted rehearsal](quickstart.md#hosted-t049-rehearsal-on-the-selected-image-pair) later confirmed this image pair. The remaining T049 checks stay open. The named T050 reviewer still needs to record
the eight risk dispositions and the deployed diagnostic, data and
configuration observations. T051 requires release approval.

### T050 isolated evidence for the packaged Session Desk candidate

Disposable run `cf8u` rebuilt code tree
`d654eb9c498a26e9d508c02d09bbc1ed0da5dfef` from published base `60f8517`
and checked 367 packaged Git files and all 35 inherited browser assets.
It used separate databases for protected HTTPS recovery and native
MariaDB encryption. [Same-tree isolated T049 evidence](quickstart.md#packaged-isolated-t049-for-the-mixed-format-session-desk-candidate)

| Risk | Observed isolated evidence from `cf8u` |
| --- | --- |
| R-PR-01 | Real named sessions enforced CSRF, explicit grants, scoped reads and idle expiry. The named registrar succeeded. Setup-only and cross-practice actors were denied. |
| R-PR-02 | Native Desk, reports and imports enforced registry permissions. Raw resource access was refused. An unconfirmed audit write returned HTTP 503 and a same-key retry anchored the original mutation once. |
| R-PR-03 | Guarantor reads were scoped to the assigned role. Communication instructions remained with the role holder. The separate `cf8s` package probe verified the picker asset on the two expected hostnames through the staged proxy. Deployed diagnostic observations remain pending. |
| R-PR-04 | Competing registrations created one patient. Concurrent holds prevented hard deletion, and protected guarantor changes waited for independent review. |
| R-PR-05 | The bench verified an independent encrypted audit trail, tamper detection, and atomic redaction with a tombstone. The registry audit key resolved from a private file outside the bench sites directory. |
| R-PR-06 | Encrypted restore preserved revoked access, signed removal and held delivery. Quarantine stayed in place through an injected migration failure and successful retry. A separate authorized release restored only permitted access. |
| R-PR-07 | Trusted TLS 1.2 and 1.3 passed. TLS 1.1, wrong names and untrusted roots were refused. After the documented conversion of three legacy Frappe tables, all 295 application tablespaces reported active encryption. MariaDB reported redo, temporary data and binary-log encryption enabled. The application container had no database encryption key path. |
| R-PR-08 | The bench verified anchored outbox commitments, holds for duplicate-encounter charge corrections and retractions, scoped signed release of separate same-date charge work, refusal of altered frozen claim bytes, and synthetic 999 and 277CA correlation. Enrolled Novitasphere acceptance remains pending. |

No image was published. The named reviewer still needs to record all eight
risk dispositions and the deployed diagnostic, data and configuration
observations. Hosted T049 and T051 release approval remain pending.

### T050 local registry and claim evidence

The [scenario and implementation trace](t050-acceptance.md) records the exact
revisions for the 2026-12-12 UTC run `op-diag-de0049e8ebd4`. The application
tree was `faf4040` and the combined test tree was `3671703`. The observations
below concern synthetic data on a disposable site. Function names refer to
`tests/registry/bench_acceptance.py`.

| Risk | Observed control | Still required |
| --- | --- | --- |
| R-PR-01 | Named sessions and the migrated setup exercised registrar, setup-only, other-practice and office permissions. `check_frozen_claim_office_scope` checked both reconstruction and evidence access. | Repeat the grants and denials on the hosted upgrade. |
| R-PR-02 | `check_native_registry_permissions` exercised direct Desk, report and import paths. `check_audit_publication_retry` required HTTP 503 for unconfirmed audit publication and one anchored mutation on retry. | Verify deployed surface restrictions and audit failure handling. |
| R-PR-03 | Scoped guarantor and contact reads, the payer projection and Chromium marker checks passed. Frappe recorded no Error Log entries. The local proxy emitted no log bytes to inspect. | Inspect actual deployed diagnostics, delivery paths, fixtures and artifacts for the data gate. |
| R-PR-04 | Registration races, competing holds, a stale retirement decision and two changed-subscriber attempts exercised the protected state checks. | Review the concurrent decisions and the independent authority used for each protected path. |
| R-PR-05 | `check_audit_boundary` tested tampering and failure. `check_hard_delete_removal` and the practice verifier exercised redaction, tombstone and retained history. | Review audit completeness, retained keys and deployed independent verification. |
| R-PR-06 | `check_backup_replay` exercised encrypted restore, signed removal, revocation, held delivery, failed migration, retry and controlled release. | Confirm recovery and external checkpoint custody on the accepted release. |
| R-PR-07 | Loopback TLS, 295 of 295 application tablespaces and the redo, temporary and binary-log encryption checks passed. | Inspect the deployed certificate, storage, caches, key custody and environment separation. |
| R-PR-08 | The service cutoff and registry binding blocked release before freezing. The restored mapping preserved the original coverage version and bytes. Mixed claim results used simulated reports. | Qualify authoritative EHR identity and payer reports separately. Review dependency holds and deployed integration settings. |

The [subsequent native checks](t050-audit.md#additional-local-acceptance)
add the Administrator save and delete refusals, four missing-value and key
controls and the signed redaction receipt to R-PR-02 and R-PR-05. The
[historical results](t050-audit.md#historical-workflow-results) distinguish
failed workflows from the specific server observations recorded within them.

The [PR-14 source inventory](t050-fixtures.md) records the browser preflight,
remaining fixture exceptions and limits of the local scan for R-PR-07.
The [ClaimLab replay](t050-fixtures.md#claimlab-given-names-and-historical-replay)
covers individual markers on generated given names. The named data review
still covers the historical examples and fixed-format identifiers.

The [risk register](../../security/risk-analysis.md) retains each control owner
and open disposition. No independent review, data clearance, hosted T049 or
release approval is recorded by this run.

### Local checks for reviewer independence and charge holds

On December 12, 2026, two local checks used synthetic Frappe inputs and
verified the tested modules against combined code tree
`766d20a5c32ea7cd9d6d82920be91bed589606a3` from `71626b6` and `82a5544`.

**R-PR-04.** The coverage approval check varied office scope, active grants,
account status, shared identities, conflicting roles and agent sponsorship.
Of 280 combinations, 80 routed to an independent human and 20 allowed a
one-person decision with an outside accountant. The other 180 waited for
a reviewer or an accountant. Each one-person notice listed the other roster
entries and their roles. The test checked acknowledgment separately for an
assigned notice. Of 280 attempts, 56 passed the accountant eligibility check.
Removing the grant before acknowledgment prevented a write.

For [separated pairs](contracts/registry-api.md#independent-review-of-separated-pairs),
the identity checks held the ending signer, a linked identity, both parties
and an identity linked to one party. One independent identity cleared this
check. This exercise covers neither the complete office authorization path
nor a signed release.

**R-PR-08.** The [reissued fact checks](t050-acceptance.md#charges-after-a-split-or-ledger-change)
also ran with the acceptance ledger reader and SQLite. Across 24 cases, 20
unavailable, expired or malformed inputs held the work. A matching charge
created one same-date hold and one void and rebill hold in separate cases.
Both initially empty histories were clear. All 22 holds escalated just once
and remained in force after a fresh empty history arrived.

The local scripts are `verify-grants-766d20a.py` (SHA-256
`04ed9236d4812ea8c645bfbe92f436b56f7bb4bdfb38b3792a5a025e44191f2f`) and
`verify-ledger-766d20a.py` (SHA-256
`471853b9c9be793f59a5ed83bd0b218f37e1e715d8990f5698298abb297db7aa`). These tests leave both risk dispositions
open for independent review and deployed evidence.

### Registry error handling and browser privacy

On December 12, 2026, local synthetic checks for R-PR-03 reproduced two
failures. A diagnostic logger could fail before rollback and expose the
active exception to a log handler. After access was denied, browser autofill
could retain three patient fields even after the visible form cleared.

Code `c6df06b183c405284984d0e42c80e37207ff6024` rolls back first and
logs a bounded diagnostic outside the handler for unexpected exceptions.
Failures opening or writing to the logger preserve the generic 503 response.
The protected audit path is unchanged. Tests used a simulated framework,
seven error paths, a Python logging handler and two failing log sinks.

The diagnostic checks exercised 32 synthetic markers in six representations
(192 probes). Detection controls covered HTTP and proxy logs, current and
rotated application logs, site logs and both Error Log fields. All seven
injected leaks failed the check. The runner reports aggregate counts so that
empty sources can be distinguished from observed records. These controls
used temporary files and a simulated Error Log.

Code `3a999c7331094f6b4368672e48f0fadf99f779f0` disables autofill
on the remaining registry text fields. The [browser evidence](t050-fixtures.md#browser-inputs-after-access-loss)
covers both denied reads and the Back action. The integrated candidate passed
744 distinct Python tests and 21 Desk tests. One Unix permission test and four
live provider tests were skipped. R-PR-03 remains open pending native log
observations, deployment evidence and independent review.

### Late access loss and retirement approval

December 12, 2026. Local code `3b1fa70` and `3b4aa10` combined with
`82a5544` produced tree `a7b960b12c6c883ba6a186e08f339158e86ad7b8`.
The isolated Eagle image
`sha256:6ded821a3d3bf84cbbc1e00705663b902429957ba69d541555287cac55e6842e`
matched 383 packaged Git files and 35 rebuilt web assets.

**PR-15.** The first native run on tree `11492cd` refused a future booking
correctly but then returned HTTP 503 when signing after the hold cleared.
The local regression reproduced a missing `practice_calendar_day` in the
approval receipt. Restoring the import preserved the practice date check.
The test asserts a single handoff, the original receipt on retry, an inactive
duplicate and an active survivor.

**R-PR-01 and R-PR-03.** The [loaded-record checks](t050-fixtures.md#late-denial-with-a-loaded-record)
use controlled server responses. They cover navigation timing, retained
contact and coverage details and cancellation. A separate Chromium run,
`op-grant-41c3da5c3aea`, used an isolated Frappe site. A named synthetic
operator revoked only `patient.contact.update` after the registrar loaded
the record and edited the email. The driver held the write until Back
and forwarded it unchanged. Frappe returned HTTP 403 with
`permission_denied` and `no-store`. The workspace cleared the patient,
contact, coverage and draft. A fresh session could read the original
revision, contacts and coverage and had no contact edit action.

**T048 and audit recovery.** The first isolated replay reached all 96
HTTPS markers. Its line monitor expected the opening line of a multiline
assertion. The corrected monitor checked the two executable comparison
lines, 940 and 941, under Python 3.11.18. A fresh run on the same image,
`op-rpr03-aac54095269f`, passed all 96 markers. It verified approval
after the booking hold cleared, same-key replay, two audit inspections,
a dated audit check and six tamper controls.

Two native encrypted restores exercised deletion and revocation under
quarantine. Eight HTTP probes checked quarantine, including recovery
across a failed migration and retry. The isolated release preserved
revocation, deletion and held delivery. The installed package matched
all 418 files before installation, after migration and after recovery.

**T045.** Isolated run `op-handoff-a045b8f9fef7` verified the published
`606466c` image against 181 source files. Signup created a synthetic setup,
a Company link through a test connector and a saved T-13 result. Two
migrations preserved the setup, registry identifiers, primary clinic and
staffing result. Both preserved booked staffing windows and the 2/8 RN-minute
split at midnight. A separately granted registrar could register a patient.
The signup owner and registrar from another practice could not read it.

The old exporter froze a synthetic G0008/Z23 claim. The upgraded exporter
reconstructed identical bytes after a roster edit. The test correlated the
synthetic 999 and 277CA to that claim and verified audited downloads after
replay. The upgrade run removed its containers, volume and network.
Its local evidence file has SHA-256
`f3357a0ed34047dd10fe79b085ce35a1906b486e98ee5b2a1313ff07df47f8d6`.

**SC-004.** Chromium drove the restored site through registration,
guarantor verification and reuse, ALF telemedicine booking, wrap-up,
duplicate review, retirement and billing. Desk reopened the frozen flu
claim, downloaded the test file and retained both matching synthetic
acknowledgments after reload. A second practice could neither list nor
read the batch. The mixed batch retained 24 accepted claims and one
rejection. Removing and restoring Billing Evidence changed access to
the results while preserving the batch.

The runner verified the 418 files again after Chromium. Both isolated
browser runs scanned nonempty HTTP, bench and site logs for synthetic
markers. Neither produced proxy output or Error Log entries, so these
runs provide no content coverage for those two channels. Both sites
were removed. T050 and T051 sign-off, hosted T049, openChart
ratification and live payer acceptance remain pending.

| Local evidence | SHA-256 |
| --- | --- |
| `op-rpr03-aac54095269f-recovery.json` | `258b89d0343584cda20c6b4c50ff8a1e3205cac654d3e4b752b71b367e0eb9df` |
| `op-rpr03-aac54095269f-lines.json` | `2d09ef2151c97bfacffde2be48671200abcf17083e369127da3def859066a5d9` |
| `op-grant-41c3da5c3aea-grant.json` | `3589b20618bf6ebbeb1cc97176db131763d9fd8b3673626b2cf6bce259db977c` |
| `verify-acceptance-a7b960b.py` | `9e83b03278ef2ee21050290a6ff067e4291c7ac8fc65aac96379760ce58ede5e` |

## Review and sign-off

- The design review maps the Feature 1 attack surface to controls and implementation evidence. The risk register records each risk as open pending verification.
- For implementation review, attach the exact spec and code revisions, negative and concurrent test results, audit and recovery verifier output, and sanitized QA configuration evidence. Record the reviewer, disposition and release blockers in the review evidence before merge.
- Link the implementation security review and risk-analysis diff from the foundation `closure-evidence.md`. Keep release-candidate evidence tied to its tested commit and deployed digest.

## T050 evidence for cd36321

These independent local reviews apply only to the
[isolated candidate](quickstart.md#isolated-t049-recovery-for-cd36321).
The private evidence folder is `v16-native-2703d97/qualify-t050-1e59089`.
The security agent `/root/security_reviewer` reviewed eight risks.
The data agent `/root/data_reviewer` reviewed 322 locations.
Both agents accepted the exact candidate for isolated synthetic QA with
closed networking, ephemeral storage and the verified 15-minute site policy.
Security accepted the upgraded-site technical rehearsal. Brett's earlier
owner acceptance applies only to the December 16 point. The booked-clinician
claim guard on a separate draft and full download cache-header verification
remain outside the assessed scope.

- Security dispositions included 1 Accept for configured synthetic QA, 5 Accept for isolated synthetic QA, 1 Accept for disposable synthetic QA, 1 Accept for preconfigured synthetic QA.
- Data dispositions included 64 Clear - no fixture data, 218 Retain - isolated synthetic test, 20 Retain - controlled provider test, 5 Retain - documented format example, 7 Retain - fictional contact, 8 Exclude from tests - historical evidence.
- Both reviewers recorded the limits of their decisions in the reports.
  The evidence applies to synthetic tests. The security and release
  decisions for any promoted assembly remain separate.

A strict comparison checked 419 source files and 35 built Flutter assets.
The build removed the identified inherited cache entry and verified the
full inventory again after 276 installed tests. The portable suite passed
951 registry and 80 billing checks. Four controlled example
tests failed on the parent and passed on the corrected source. The
two-worker browser observed stale settings for 44.6 seconds. Billing
remained held through reload. Premature preparation returned 409.

The external 25-claim assertion failed with an unbound variable. Test
commit `685a8cf52a811286b079195fcb7accb778908c11` passed the expected
bindings into that function. No installed byte changed. The repeat used
the same image for setup, permissions, recovery, export and the staff
browser. The suite exited 0. The reporting wrapper exited 1 after
counting another concurrent registry test. The full sanitized console and
a separate resource inventory support the reconstructed receipt. Only the
other image's resources remained. The two published example member values cover 25 distinct
subscriber bindings. They do not establish unique member identifiers.
Prelinked chart tests share temporary site storage. Neither roster identity
nor a synthetic EDI test authorizes payer transmission or live billing.

| Private record | SHA-256 |
| --- | --- |
| `build.json` | `21266ee4d8962ff973b43cfed22f9aa9d76e7b415cd07abf929dfaaeb945a37e` |
| `regression.json` | `f76560f810145d625cd27ae327b31803ed419e18df87f6ffc0fdc184110a552d` |
| `pair.json` | `5f13bbf21a95191e71917fff5d859b6ddfe9357970319d3a0f0158f54c089c65` |
| `direct.json` | `beab2ca59684dfdc228181194e48a7b1a56139fe0d0a9d8d1e001aac9c35c63e` |
| `session.json` | `08394c6ae448cbcea5653ea3bca21d9e94052eb82e3d20a99bd6c41c416002d3` |
| `bench.json` | `d6672090bf765d43a8aa84b1a20eea4a348fab73cce6d7b54dbcfba281f6904b` |
| `bench-console.txt` | `57442f60e4b0f9cfbde04e43c88b61df113cc2678d30bad02fb6d4d5dcf96331` |
| `docker-state.json` | `dd247b021a7f2fd10138ee9264e8632280e3d3227454d0fdeef48103d08dfa2e` |
| `security-decision.md` | `e7c5272b854b3aaf4f0e40c750c971d9c19295ee8996f34881b9a56ca9474ffc` |
| `security-dispositions.csv` | `1f9f50bb5ef79404fde7d72da1ba8a8f3992d7ead941f312c1649bd1d170a572` |
| `data-decision.md` | `c56f39c933c248ab9220dc3bbec0927b6c63184d99e103e6eb51bab7aa7779c2` |
| `data-dispositions.csv` | `1e7c675ddeabae3efcbffdba0c1488b4c3b9a71d120bfc4bffd14adfaeb80061` |

## Isolated security and data review of d9c7902

December 17, 2026 Pacific. The isolated image `sha256:b9b65ba4ad56e817c138571254dabbe0b20ff5b3e49599c15b18033acaacd9d2`
used code `d9c7902a089115a360d38dfc9b405da0248df5d1` with criteria `5c2450851ec0818e1912f2697784b9523c5ee9f2`.
The two independent reviewers were `/root/security_reviewer` and
`/root/data_reviewer`. Their full decisions, eight risk dispositions and
332 line dispositions are in the private folder
`v16-native-2703d97/qualify-d9c7902`.

Both reviewers accepted this digest for configured, isolated synthetic QA only. Security also accepted the technical recovery evidence. Require a 15-minute site policy, restricted downloads, trusted renderer mappings, closed networking and temporary storage. Keep outbound actions disabled. Brett closed T050 for the isolated synthetic MVP on December 17, 2026. The [two owner decisions](traceability.md#t050-owner-decisions-for-d9c7902) record the historical evidence exception and defer all 23 live effects to their assigned services. Broader use requires evidence of renderer approval history, claim attachment cache controls and durable recovery custody.

The earlier mapping-free workflow failed at the first intended submission
in both chart tests. With a pinned synthetic mapping, both wire versions
refused an incorrect renderer before issuing a number or snapshot. The
corrected exports used the same drafts and contained one matching renderer.
The first failure records are retained. Only the external test fixtures changed.

| Private record | SHA-256 |
| --- | --- |
| `build.json` | `62ee91be1f4f2cd25c4444762d3ee98e6b8602c20491ea117f0246c3702957a2` |
| `published.json` | `b0ea4bb7a2d966e44189f43f91558887845f430223f5e9e4859bb94a1d426e50` |
| `security-decision.md` | `9194a88b335412cb221ca513db727a926ecbabb3a9bbf9bcbc5f75ab49c8be1b` |
| `security-dispositions.csv` | `02bfd004c9566bd5f3921c0ab0d7a68edbfa5be15fc7de71af9180a1ae52c276` |
| `data-decision.md` | `d4737954ca68873ed5803bfbefa486652b3a48797f6e540969a633d5d69a2025` |
| `data-dispositions.csv` | `b049675169c5fcd1b45993b9fa9d6ee217b6d1c4a19daa2a8c33d11fa1922a23` |
| `current-data.csv` | `8173b260389be79937af9348acf22db816595a29e32331571535edc2d8360cfa` |
| `clinician.json` | `4c08c07c5ca34b1517ddfd6c0b0bacdede935bf4c2649f6a178b90453ff22fea` |
| `pair.json` | `b58192d9b13da06b8fff5049da4e8c38f7fa0313283ba915e3ff7ff0138040b0` |
| `bench.json` | `2fbc426ed8067e8aa1dde79af37e68f62318c19654fb17b5d171e5c7205e32f1` |
