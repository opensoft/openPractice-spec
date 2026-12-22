# Closure Evidence Record

Status: **PENDING — ARCHIVAL IS NOT AUTHORIZED**

This record collects acceptance evidence for OpenSpec change `define-mvp-practice-foundation`. It does not replace the Speckit features' implementation tasks or validation artifacts.

## Feature 1 — Administrative Patient Registry

Brett Heap approved the ordered Shape A handoff for
[foundation revision `8af7ede`](https://github.com/opensoft/openPractice-spec/tree/8af7ede49fd2360e06f77b43fd52ec71b9b8b88e/openspec/changes/define-mvp-practice-foundation)
on December 12, 2026. The [owner record](owner-ratification.md) identifies
the exact input tree and companion revision. The
[November decision](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md)
covered `748903b`, before the addition of office onboarding.
The [registry implementation plan](../../../specs/002-patient-registry/plan.md)
and [traceability matrix](../../../specs/002-patient-registry/traceability.md)
identify the governing scenarios and their acceptance owners.

The candidate `4e9f5ca2fae9fb87fd81f24f953b7a2896f50724` passed the pinned
post-merge Frappe bench. The [registry quickstart](../../../specs/002-patient-registry/quickstart.md)
records standalone staff and registry journeys, including verified guarantor
reuse, restricted reads, redaction, and synthetic recovery. The
[implementation security evidence](../../../specs/002-patient-registry/security-review.md#observed-implementation-evidence)
covers the observed controls and their remaining review requirements.
[Pinned candidate CI](https://github.com/opensoft/openPractice-code/actions/runs/47987416505)

T045 passed the isolated upgrade from the published `606466c` source to
`3cf7652`. The shared candidate rehearsal in ACR task `cf4s` restored synthetic
sites onto `4e9f5ca`, preserved the PracticeLab setup, clinic and Company, and
verified named registrar access and both setup-only and cross-practice denials.
The same rehearsal recovered the frozen test 837P and checked synthetic
acknowledgments. That rehearsal left T049, T050 and T051 open. The later
[v0.2.0 record](#stable-v020-source-and-isolated-acceptance) identifies the
exact release and isolated environment where all three passed.
Live Colorado acceptance still requires an enrolled test transmission
and correlated payer acknowledgments.
[Published-source T045](../../../specs/002-patient-registry/quickstart.md#rehearsal-with-published-image-digests) ·
[Shared candidate rehearsal](../../../specs/002-patient-registry/security-review.md#shared-image-for-registry-candidate-4e9f5ca) ·
[Release checklist](../../../specs/002-patient-registry/tasks.md#phase-7--integration-security-and-release)

### Isolated signup and registry evidence on 535c0bf

On December 14, 2026 Pacific, the [synthetic upgrade](../../../specs/002-patient-registry/quickstart.md#isolated-qa-on-535c0bf)
passed on the isolated target. Both new owners completed the three-step
workflow and the original practice retained its Company across migration
and replay. Registration and verified guarantor reuse passed. All four
sessions reached `ready_for_billing` once at wrap-up. Repeated wrap-ups
were refused. The run created no new billing cases.

SL-11 exercised synthetic hits and misses on the running image without
live CMS requests. The numeric and search controls used a mock registry.
The internal site was `practicelab.localhost`. The packaged tests also
covered the `practicelab.opensoft.dev` fixture name. Task 2.2 remained open after that isolated run.
The shared QA service and production were outside this run.

**December 21, 2026 · [Hosted SL-11 passed on the approved replacement](../add-onboarding-npi-lookup/tasks.md#hosted-sl-11-on-the-selected-shared-qa-images).** The shared QA frontend `85b53a8` and backend `62d9982` matched the running digests before and after the test. Live CMS lookup, manual entry, a synthetic miss and synthetic save and reload all passed. The evidence includes the deployment checks, full image digests and separate zero-call assertions for both synthetic paths. This closes task 2.2 for the approved pair only. Live Novitasphere acceptance remains pending.

## Governance Evidence

- The [December 12 ratification](https://github.com/opensoft/openPractice-spec/blob/9a1df62030986f19dfc06dc13c1a57e35d160ec9/openspec/changes/define-mvp-practice-foundation/owner-ratification.md) covers the ordered feature handoff. Each feature retains its own prerequisites. Runtime activation, peer admission and data migration require separate authorization.
- Feature 1 is [002-patient-registry](../../../specs/002-patient-registry/spec.md). The [registry tasks](../../../specs/002-patient-registry/tasks.md#phase-7--integration-security-and-release) distinguish isolated acceptance from later release requirements.
- Feature 1 Constitution Check against v1.0.0: [implementation plan](../../../specs/002-patient-registry/plan.md#constitution-check). Other features: _pending_.
- Feature 1 planning-stage [security review](../../../specs/002-patient-registry/security-review.md) and [living risk-analysis entries](../../../security/risk-analysis.md). [Observed standalone controls](../../../specs/002-patient-registry/security-review.md#observed-implementation-evidence) are mapped for review. Hosted implementation review and merge sign-off: _pending_.
- Spec Kit feature identifier and path for Patient Registry: [002-patient-registry](../../../specs/002-patient-registry/spec.md). Other feature paths: _pending_.
- Evidence that the Thread contract (FD-7) and reason taxonomy were versioned before the accounting feature started: _pending_

## Product Acceptance Evidence

- Patient Registry [requirement and scenario traceability](../../../specs/002-patient-registry/traceability.md) links the observed registry evidence and remaining release cases. [Feature 1 evidence](#feature-1--administrative-patient-registry).
- Requirement and scenario traceability for `ehr-boundary`: _pending_
- Requirement and scenario traceability for `billing-accounting-boundary`: _pending_
- Requirement and scenario traceability for `accounting-integration`: _pending_
- Requirement and scenario traceability for `practice-onboarding`: [Feature 5 evidence](#feature-5--practice-onboarding).
- Administrative sex, gender identity and pronoun independence, with no payer leakage: _pending_
- Deactivation semantics, and hard-delete refusal on linked activity and active holds: _pending_
- Every change and every PHI read audited, with no PHI in logs: _pending_
- Demographic outbox atomicity, idempotent and version-ordered acknowledgements, and identity review without merge: _pending_
- Runtime contract tests for `openpractice-ehr-patient-link/1.0`, the admitted versions of `openpractice-ehr-clinical-facts`, and clinical-facts version cutover: _pending_
- Contract tests for `openpractice-accounting-integration/1.0` (all operations, replay, indeterminate lookup, batch freeze, release refusals, reconciliation): _pending_
- openPractice installed and tested with no ERPNext present; ERPNext adapter verified over REST against the remote topology (ruling 8): _pending_
- Summary-journal no-PHI verification and customer-detail minimum-necessary and recipient-profile verification: _pending_
- BAA gate refusal (including operator attestation), tier-4 enablement and halt-on-lapse verification: _pending_
- Mode lock after first release; mapping versioned per destination and mode; `summary-journal` as the default with payer-class control-account reconciliation (ruling 28): _pending_
- Constrained-estimate revenue, evidence true-ups, close re-estimate dating and close snapshots (ruling 30): _pending_
- Accountant approval of the reporting basis, estimator, classification, materiality and reopening policy, recorded before any destination went live (ruling 30, D8): _pending_
- Customers keyed by guarantor account number and named only in customer-detail mode behind the BAA gate, with the recipient-profile version recorded (ruling 25); neutral labels; accounting dates, including event dates for payments, refunds and deposits; late-charge flag: _pending_
- Single deposit poster with `other_route_share` lines, refund-disbursement matching, and the offering-route check before charge finalization (BAB-14, BAB-16): _pending_
- Manual entry under identity review only with a recorded attestation, and refusal without it (EB-17): _pending_
- Sign-offs per FD-5 tiers: agent signing opt-in only, refused at tier 4, recorded with the openWallet ID (BAB-17, ruling 33): _pending_
- Summary-journal minimum group size and roll-up, and automatic close re-estimates (AI-15, AI-12): _pending_
- Bank register, deposit links, expected-account check, re-enrollment worklist, and encrypted, role-restricted, audited bank numbers: _pending_
- Date-of-birth hold suspension, correction requests and single-resolver identity review: _pending_
- Messages validated against canonical schemas at their recorded digests (`contracts/SHA256SUMS`): _pending_
- Hard-delete removal scope (live data and audit values, PHI-free tombstone, tamper-evident redaction evidence), and verification flagging any audit value missing without a redaction event: _pending_

### Feature 5 — Practice Onboarding

**Hosted synthetic onboarding passed on 2026-11-27.** AKS browser job `practicelab-onboarding-browser-cc435355` passed on the public New Practice page using synthetic practices. The browser used normal TLS verification, and the page redirected signed-out users to sign-in. The hosted run used openPractice source `a114558fb97567079b56dc0f2f9452775d04638b`. [Public HTTPS rollout](https://github.com/opensoft/Opensoft-Tenant/pull/474) · [Onboarding rollout](https://github.com/opensoft/Opensoft-Tenant/pull/476)

| Scenario | Requirement | Observed result |
| --- | --- | --- |
| Solo create | PO-01, PO-02 | Saved one office and one legal entity as Single practitioner, created its openHR Company, and showed the saved Company identifier after reload. |
| Existing group link | PO-01, PO-02 | Saved one office and one legal entity as Group, linked the existing openHR Company, and showed the same identifier after reload. The native Company record remained unchanged. |
| Lost-response retry | PO-03 | The test dropped the response after openHR committed the create. New Practice showed the unresolved connection. Retry recovered the original Company identifier and showed it as connected after reload. Independent native openHR readback found **exactly one Company** by legal entity name and exactly one by stable request ID. Both matched the recovered identifier. |

**Overlapping create submissions passed (2026-11-27, PO-03).** Two authenticated requests for the same synthetic setup overlapped for 1.43 seconds over PracticeLab public HTTPS. Both original responses returned HTTP 200 and `Company connected` with Company ID `Synthetic Overlap 187bf62594c1 LLC`. The saved setup showed the same identifier. Independent native openHR readback found **exactly one Company** by legal entity name and exactly one by stable request ID. Both matched the identifier in the responses. The run used source `8cfd852c3a287557db18d6439f488e8d2e71b8a1` after Flux applied `27f305194781983c58acf77ec8ea5340fe8234c5` to the QA workloads. AKS command `fa76dd165fad422fbaf6f6fe3fca0b1a` captured the readback. [QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/479) · [Source commit](https://github.com/opensoft/openPractice-code/commit/8cfd852c3a287557db18d6439f488e8d2e71b8a1)

The connector unit test `test_an_unresolved_retry_does_not_issue_another_create` passed at both deployed revisions. It verifies that a retry makes no second create when reconciliation finds no Company.

#### Phase 1 handoff and current release evidence

The owner-approved setup is one primary office and one legal entity for either practice type. PO-01 through PO-03 come from the [approved setup draft](https://github.com/opensoft/openPractice-spec/blob/6408bd64c6c9251d6aafa19374b6674d777f67f6/openspec/changes/define-mvp-practice-foundation/specs/practice-onboarding/spec.md). The [hosted signup checks](../add-account-signup/tasks.md#hosted-qa-acceptance-at-assembly-pinned-1cfa7fb) cover work-email verification, Keycloak, and saving a single practice without an operator invite. Company creation, linking, and retry were also exercised on the tree merged as `d0e1032`. [Disposable browser and openHR acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47801572980/job/146568697007)

The [SL-11 hosted checks](../add-onboarding-npi-lookup/specs/service-location-register/spec.md#requirement-sl-11-distinguish-cms-organization-npis-from-synthetic-practice-identifiers) on `606466c` verified CMS lookup and the synthetic fixture's saved prefix. The [d0e1032 QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/645) was superseded for SL-11 by the [approved QA pair](../add-onboarding-npi-lookup/tasks.md#hosted-sl-11-on-the-selected-shared-qa-images).

The staff Session Desk uses the saved primary office as a clinic. The disposable registry upgrade at `5e19073` preserved that clinic across migration replay. A named scheduler could register a remote assisted living facility, record the practice's agreement, and book in-person or telemedicine sessions. The browser reloaded the same agreement and booking. The setup and scheduling grants are separate. That run did not establish T049. See the [later isolated upgrade and recovery](#stable-v020-source-and-isolated-acceptance) for the accepted release. [Registry acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47828044374/job/146659349791) · [Registry location contract](https://github.com/opensoft/openPractice-spec/blob/c0e459f1424329315c6f1fbda291e6036ffd5b63/specs/002-patient-registry/contracts/registry-api.md#register-an-assisted-living-facility)

The [broader onboarding draft](https://github.com/opensoft/openPractice-spec/tree/9f07b1987e9f3b8387dc903d162db4eb193bbebf/openspec/changes/add-practice-onboarding) retains the business verification, credentialing, payer enrollment, and activation decisions for owner review. The December 12 [foundation decision](owner-ratification.md) covers [PO-01 through PO-03](specs/practice-onboarding/spec.md). The broader onboarding decisions remain separate.

## Boundary and Merge Evidence

- Final openPractice changed-file and dependency inventory, confirming no core import of ERPNext or any vendor library: _pending_
- No-cross-repository-runtime confirmation: _pending_
- Cross-repository contract consistency with openChart's landed implementation: pending. The [paired specification comparison](#ehr-contract-comparison-for-task-13) records pre-ratification evidence.
- Merged leg PR identifiers, exact heads, and the assembly root pin-bump PR: _pending_
- Required checks, review disposition and validation summary: _pending_

### EHR contract comparison for task 1.3

OpenSpec 1.3.1 strict validation exited 0 for `define-mvp-practice-foundation` and `define-openpractice-boundary` at all four revisions below. All three openPractice files in `contracts/SHA256SUMS` matched their manifests at each openPractice revision. In each pair, the two EHR digests matched the corresponding openChart PL-04 citations. The comparison used the committed schema bytes.

| openPractice source | openChart PL-04 source | Patient-link SHA-256 | Clinical-facts SHA-256 |
| --- | --- | --- | --- |
| [Spec main at comparison](https://github.com/opensoft/openPractice-spec/tree/4f0b10b42e2d71cbdd15ac9f3f0dd876b940542f/openspec/changes/define-mvp-practice-foundation) | [Current PR #2 head](https://github.com/opensoft/openChart-spec/blob/afcca3be7f466b5e90ceaa491df991dc72752694/openspec/changes/define-openpractice-boundary/specs/openpractice-patient-linkage/spec.md) | `76f465e144893000de4bd2240adb9f547899e2e8100315f698c3cc6cb885b802` | `6b2071fe61693d144aa91f4fc68e51d0cd7563d66b5cd2086f281a959f7e69ec` |
| [Owner-ratified foundation](https://github.com/opensoft/openPractice-spec/tree/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation) | [Companion candidate named in the owner record](https://github.com/opensoft/openChart-spec/blob/32ef1ede6854784bb4b29d414236a6fedf0f5b99/openspec/changes/define-openpractice-boundary/specs/openpractice-patient-linkage/spec.md) | `82d87592de7101a5aa0ac4a4c926a4c5ebced906f48508ca4961685905f600a3` | `9ae9648bd803f3bae6ee04fc0123409b741b8466a9a013f19d4dd91def07900d` |

Both pairs use `openpractice-ehr-patient-link/1.0` and `openpractice-ehr-clinical-facts/1.0`. openChart stores the reciprocal administrative identifier in namespace `openpractice`, and openPractice stores the chart identifier in namespace `openchart`. EB-02 and PL-03 require a configured issuer that is stable, unique to its deployment, and independent of its host path. Both sides compare issuer, namespace, and value together.

The November foundation pair requires per-peer admission of the exact version and digest, and its clinical-facts schema supports coded retraction reasons. The draft pair uses the earlier same-MAJOR rule and schema digests. The `1.0` label alone cannot identify which schema a peer has admitted. [Owner ratification](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md) · [openChart boundary PR #2](https://github.com/opensoft/openChart-spec/pull/2)

The synthetic openChart response check on code `6c88fbc` validated the generic billing, Meds Rx flu, Session Desk, and registry-linked flu fixtures against both clinical-facts schemas. The owner-ratified schema and the billing reader refused the test response with unadmitted version `1.1`. [Acceptance code PR #59](https://github.com/opensoft/openPractice-code/pull/59)

This comparison predates the December 12 decision. The later [owner record and companion comparison](owner-ratification.md#owner-decision-and-companion-verification) document the exact inputs for task 1.3. Feature 2 requires [task 1.2 and a merged Feature 1](tasks.md#2-speckit-feature-handoff-shape-a). Its tests use an EHR contract double. A pending openChart implementation can be recorded at landing under task 4.2. Live interoperation waits for openChart ratification and implementation.

### Exact paired openChart review

[openChart spec PR #10](https://github.com/opensoft/openChart-spec/pull/10) presents the two existing commits from boundary draft `afcca3be7f466b5e90ceaa491df991dc72752694` to `32ef1ede6854784bb4b29d414236a6fedf0f5b99`. Its base is the existing openChart boundary proposal. The companion head is the revision named in the owner record for openPractice `748903bb7c7e9de4ca7edd5d827376daae8a0901`. OpenSpec 1.3.1 strict validation passed on that exact companion head. The two committed schema files matched both the foundation digest manifest and the PL-04 citations.

Ten synthetic schema checks verified the compatibility differences. Both patient-link schemas accepted a valid `1.0` acknowledgment. The ratified openPractice schema refused unadmitted `1.1` and an undeclared envelope field. The ratified clinical-facts schema accepted a coded single-condition retraction, refused `1.1` and an encounter using `entered_in_error`, allowed a generic encounter withdrawal, and refused a reason on a correction. The otherwise valid undefined code passed the wire schema for EB-15 fallback. The earlier schema refused the coded retraction. These checks used contract fixtures.

At ruling-93 PR #7 head `e746f5838b946d25efe7fc1359816fabd8037137`, the clinical-facts digest is the intermediate `3aac773e9e8a8a370e1a78c845e5837d059b60146e411d973e0c54464aad12db`, and the patient-link digest is still `76f465e1…`. At that predecessor revision, openChart task 1.4 still pointed to PR #7 for the ruling 93 follow-up. OpenChart task 1.2 awaits its exact-revision ratification. The pinned openChart `7c762a0` public API serves the guarded intake workflow. CF-06 keeps billable publication gated on the separately governed clinician-authored encounter capability. [Ruling-93 follow-up](https://github.com/opensoft/openPractice-spec/pull/7) · [OpenChart checklist](https://github.com/opensoft/openChart-spec/blob/32ef1ede6854784bb4b29d414236a6fedf0f5b99/openspec/changes/define-openpractice-boundary/tasks.md#1-ratification-and-contract-alignment) · [Pinned OpenChart API](https://github.com/opensoft/openChart-code/blob/7c762a0230135a68756e735ab648b74434e4af5f/open_chart/api/v1.py)

### December 8 predecessor evidence for the reviewed EHR pair

The two EHR schemas and the requirements for wire admission, reviewed links, and
clinical retractions come from the owner-reviewed revision
[748903b](https://github.com/opensoft/openPractice-spec/commit/748903bb7c7e9de4ca7edd5d827376daae8a0901).
The landing candidate retains the later EB-16 amendment on main, including the
frozen billing and restricted PHI records and audited reconstruction. It keeps
the existing accounting schema and digest and the current EB-06 demographic
publication requirements. The proposed extension of EB-06 for same-person
restriction inheritance depends on PR-15 and its end-of-link review.

On 2026-12-08, strict OpenSpec 1.3.1 validation and 11 synthetic wire fixtures
passed. The gateway snapshot and all six referenced definitions matched the
earlier schema. The 21 billing regression tests passed using the code tree
published at [4e9f5ca](https://github.com/opensoft/openPractice-code/commit/4e9f5ca2fae9fb87fd81f24f953b7a2896f50724)
and both the earlier and reviewed clinical-facts schemas.

The exact predecessor pair matches [openChart spec PR #10](https://github.com/opensoft/openChart-spec/pull/10).
The owner-approved openPractice EHR disposition for ruling 93 items 6–8 later
landed in [openPractice-spec PR #116](https://github.com/opensoft/openPractice-spec/pull/116)
at `fb20b27`. OpenChart adoption still requires the exact owning schema
digests and the separate openChart owner gate. The gateway draft's
earlier snapshot checksum remains tracked in its owning change. This candidate
provides contract evidence for review. Hosted activation and clinician-authored
billable publication remain pending.

### Clinical-facts 2.0 review correction

The clinical-facts `2.0` schema has SHA-256
`716d24015cb1a25455241f54681435ee1b79bad0bc028c3438e1710b4317da73`.
The [contract tests](../../../validation/contracts.test.mjs) pin the published
clinical-facts and patient-link `1.0` bytes and the new `2.0` artifact.
They distinguish retractions from corrections and exercise both wire versions
with synthetic messages. The December 8 results apply to predecessor revisions.

The companion PL-04 changes remain a draft. These schema tests do not establish
peer ratification, runtime admission, replay safety, read ordering, or hosted
acceptance. Record paired evidence against exact revisions before activation.

## Final Validation and Archive Evidence

- Final strict OpenSpec validation command, version, timestamp, revision, exit code and output: _pending_
- Delta-spec sync disposition: _pending_
- Confirmation that the post-MVP QuickBooks Online and Business Central adapters were excluded from closure: _pending_
- Archive date and path: _pending_

Until every applicable field is complete, every delta requirement and scenario is reconciled against merged implementation, and final strict validation exits 0, this change must remain active.

## December 17 isolated registry review

See the [risk register](../../../security/risk-analysis.md#december-17-registry-review-record),
[implementation and data reviews](../../../specs/002-patient-registry/security-review.md#t050-evidence-for-cd36321)
and [upgrade rehearsal](../../../specs/002-patient-registry/quickstart.md#isolated-t049-recovery-for-cd36321).
The evidence is scoped to the recorded digest and does not authorize promotion.

## December 17 d9c7902 registry evidence

The release owner accepted the [T049 recovery point and temporary material disposition](../../../specs/002-patient-registry/quickstart.md#isolated-recovery-on-d9c7902).
The [implementation and data reviews](../../../specs/002-patient-registry/security-review.md#isolated-security-and-data-review-of-d9c7902)
and [risk update](../../../security/risk-analysis.md#december-17-isolated-follow-up-on-d9c7902)
cover configured synthetic QA only. Brett [closed T050 for that isolated MVP](../../../specs/002-patient-registry/traceability.md#t050-owner-decisions-for-d9c7902)
on December 17, 2026, accepting the historical evidence exception and
deferring all 23 live effects. T051 remains on hold. No release, deployment,
publication or foundation archive is authorized by this decision.

### T051 · Isolated acceptance and published source for 707396f

On December 18, 2026, the [assembled candidate](https://github.com/opensoft/openPractice/commit/707396f10669bc260c1756d058c790dbd3000c53) passed all eight
[practice MVP scenarios](https://github.com/opensoft/openPractice-spec/blob/6ec2ed171d51e2d59a2f3d7f6bc8bdc957c7e9b9/releases/v0.2.0.md)
on a disposable host with synthetic data. The approved run used the merged
[code #98](https://github.com/opensoft/openPractice-code/pull/98), [spec #175](https://github.com/opensoft/openPractice-spec/pull/175)
and [assembly #84](https://github.com/opensoft/openPractice/pull/84).
[Protected Frappe 16 CI](https://github.com/opensoft/openPractice-code/actions/runs/50176695645) and
[assembly validation](https://github.com/opensoft/openPractice/actions/runs/50199148806)
passed. The merged trees matched the reviewed trees.

Signup and returning-user checks, practice setup, role boundaries and patient
identity checks passed. Eight bookings preserved clinician assignments across
48 stage readbacks. Four lost replies reconciled without duplicate visits.
The suite passed 69 core checks and 26 additional billing checks. Seven
recovery comparisons matched. The isolated environment was removed after
reconciliation. No shared QA or production deployment occurred.

The independent deployment reviewer approved the exact run. The release owner
accepted the recovery result and disposal of the temporary material, then
authorized publication of the [source prerelease](https://github.com/opensoft/openPractice-code/releases/tag/v0.2.0-rc.1).
The package reports `0.2.0rc1`. The release tag points to the [merged code](https://github.com/opensoft/openPractice-code/commit/2ef764a2df2630f9d8aae1999b0845ab04a51fbc).
The complete archive includes the assembly, code and spec. We downloaded the
four public assets and verified all 971 files against their individual hashes.

| Release asset | SHA-256 |
| --- | --- |
| [openPractice-707396f-source.tar.gz](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0-rc.1/openPractice-707396f-source.tar.gz) | `f987554ca66c64a953931fdceb94a32778ba35db1bbddb4ab48a2b95263dd86b` |
| [openPractice-707396f-source-manifest.json](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0-rc.1/openPractice-707396f-source-manifest.json) | `5519ad24e65d83a44a44cf33151cd9435e02c49757f60b7f3db34d1bb01045a1` |
| [openPractice-707396f-source-files.sha256](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0-rc.1/openPractice-707396f-source-files.sha256) | `5095507faaba3cbec4aad8977da3ce7b469ef00c6d9ab171a5bc747e13d314c4` |
| [SHA256SUMS](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0-rc.1/SHA256SUMS) | `cf7430193df8d88144a18042b642aeafc6d1864b95efa877cfe60afaf820060c` |

This evidence covers the isolated synthetic MVP only. Public signup, live
mail, claims, payments and a production rollout remain outside this scope.

## Stable v0.2.0 source and isolated acceptance

On December 19, 2026, openPractice published [v0.2.0](https://github.com/opensoft/openPractice-code/releases/tag/v0.2.0).
The release uses [assembly 4c2aa19](https://github.com/opensoft/openPractice/tree/4c2aa1902f7f32ca44c095eb0912ea1688019b37),
[code 494867a](https://github.com/opensoft/openPractice-code/tree/494867a8c14ae6d57ec63cb18507cd9025103bc6)
and [specification 8e1060c](https://github.com/opensoft/openPractice-spec/tree/8e1060cdf03a470fc1214c2f2abb2f00b0febd93).
The complete source archive includes all three repositories. The automatic
GitHub source archives contain the code repository alone.

[Protected Frappe 16 CI](https://github.com/opensoft/openPractice-code/actions/runs/50424298042)
passed. The disposable host verified all 456 installed files against the
reviewed candidate. The application image was built from `169ae58`.
The subsequent PracticeLab fixture and regression tests were outside the
installed application. A corrected offline comparison image allowed a fresh
run to complete all six cases for [P01 through P08](https://github.com/opensoft/openPractice-spec/blob/8e1060cdf03a470fc1214c2f2abb2f00b0febd93/releases/v0.2.0.md).
Only that successful run counts toward stable acceptance. The SHA-256
of its complete hosted receipt is
`a951611f1b8c27670324cb066ee48bdcbaba1ec5155a59f349a4106733e677c8`.

- **T049** passed seven recovery comparisons and seven checks of the
  900-second idle limit. The release decision accepted the isolated restore
  and disposal of temporary recovery material.
- **T050** passed separate control and data reviews. All 590 checks
  reconciled, including four signup visits, eight additional visits and
  48 booking readbacks. The test captured messages locally.
- **T051** passed independent deployment approval, hosted verification,
  reconciliation and removal of the disposable environment. Anonymous
  downloads matched all four assets below. Extraction verified all 974
  files, their modes, SHA-256 values and Git blob identities.

### Decision records for the successful run

The release operator retains the restricted records under
`T051-20261219T1500Z-4c2aa19-03`. The isolated run started at 15:00 UTC
on December 19 and finished testing at 16:25 UTC. The independent reviewer approved
the deployment at 14:08 UTC. For rollback, the operator isolated
the run, reconciled its records, removed the disposable environment and
verified its absence. The v0.1.1 baseline remained available separately.

| Record | Decision or result | SHA-256 of the retained record |
| --- | --- | --- |
| P01–P08 · `cases020.json` | All six cases passed | `f1f6e2d81f6bce8510f1cde17268dc757b7dceea73fc1e39d04d686f0b8104b9` |
| T049 · `proof020.json` | Restored point `653ec0ff7a95ccd0ee72adb2524a15b7642e8a16c8aa6b2d73c0ae55581ab14e` and verified the restored records | `9a851ddec8992f7db16f1edd30f93acd40c9aae6a55e58da9733f75656042742` |
| T050 · `reviews.json` | Independent Codex reviewers `patient_review` (controls) and `colorado` (data) recommended acceptance | `4e116389a4e25168c3d0ecefd10632c07b5a78a507e8b25b634dca40f7eededa` |
| T051 · `activation-approval.json` | One independently approved isolated run | `5b17a54325ff005f48ec3e63c7098e6ace98374f81a20875cf317498ed8be76c` |
| T049–T051 · `owner-decision.json` | Codex exercised delegated authority to accept recovery, disposal and both reviews and authorize source publication subject to final checks | `c513e730cd94bcd8d6bbc5ddeadc59faf06f3a0ba2fd25ab53b682b9c59796a0` |

The v0.1.1 restore source used `sha256:e28e0ace54c8b75cc7ef4dadb2ea7cb89b862f978ed5ca5890726637dd0b5a69`.
The tested image used `sha256:68ac007abbde8768c5213fd66a539ab272c51f08b90b3643be3dd011cb9e6e8e`.
The corrected offline comparison parent was `sha256:85b53a8949d8e83e0239078cc4663e2f8d474784e8f1bf7281a2bb4dc0938e42`.

The six test runs in `cases020.json` covered all eight scenarios.

| Scenario | Passing runs |
| --- | --- |
| P01, P02 and P03 | signup |
| P04 | signup, direct |
| P05 | patient |
| P06 | session, direct, chart |
| P07 | session, direct |
| P08 | session, chart, screen |

### Published files

| Stable release asset | SHA-256 |
| --- | --- |
| [openPractice-4c2aa19-source-files.sha256](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0/openPractice-4c2aa19-source-files.sha256) | `3e965d9845a17f691c82efe8231ecf17489a7e76256885db256faee12ab052d9` |
| [openPractice-4c2aa19-source-manifest.json](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0/openPractice-4c2aa19-source-manifest.json) | `84907f00a7548965cb796395d09dccb60db41a3272d1e1eb7b3443aebafe5abb` |
| [openPractice-4c2aa19-source.tar.gz](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0/openPractice-4c2aa19-source.tar.gz) | `9c16e59e7d2f9cf906f5639a787b35289469fc2bea567f0956d707d1a6ea4201` |
| [SHA256SUMS](https://github.com/opensoft/openPractice-code/releases/download/v0.2.0/SHA256SUMS) | `bc0601061f5ffb33fc9439e399d65467dcd84e85f003bbb426e393efed1bb4d8` |

These decisions cover the isolated synthetic MVP and public source release
only. Shared QA and production stayed unchanged. Live payer submission,
real patient data and patient or facility portal acceptance remain separate.
