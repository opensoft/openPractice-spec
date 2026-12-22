# Research — Owning interfaces and acceptance evidence

The [owner record](../../openspec/changes/add-mvp-patient-portal/owner-ratification.md) authorizes this feature. The [approved design](../../openspec/changes/add-mvp-patient-portal/design.md) requires each owning interface and its acceptance evidence before the dependent journey.

## Dependency admission

As of December 19, 2026, the [registry release](#registry-release-baseline)
and the [isolated portal contract](contracts/patient-journeys-v1.md) have
different acceptance scopes. Brett approved T002–T005 for synthetic
Test 16. The practice and service decisions below apply to deployment.
[Local scenario results](quickstart.md#t026-scenario-evidence) cover all
eight requirements. Integrated acceptance remains open.

| Portal use | Evidence available | What the owner still needs to confirm |
| --- | --- | --- |
| Staff invitations and verified access (PP-01, PP-02) | The registry supplies search, detail and contact decisions. [Staff checks](quickstart.md#staff-invitations-and-assisted-recovery-on-the-isolated-site) exercised both invitation entry points with test identities and [email received over local SMTP](security-review.md#invitation-email-results). The [installed Keycloak run](security-review.md#installed-keycloak-results) verified the HTTPS callback and patient activation on one disposable site. | The deploying practice must authorize staff grants, delivery, identity proof and recovery. Verify Keycloak sign-in with the approved realm and clients, and delivery through the accepted adapter. |
| Appointments and preparation (PP-03, PP-06) | The [installed Session Desk](quickstart.md#installed-session-desk-and-patient-portal) exercised the shared schedule and visit thread with the local adapter. | The scheduling and practice owners must accept the action, capacity, exception, preparation and disposition contracts against the [revenue-cycle draft](https://github.com/opensoft/openPractice-spec/pull/11). |
| Balances, issued documents and guest payment (PP-04, PP-05, PP-08) | A synthetic owner supplied the patient share and documents. The local processor confirmed a payment once. [Household and billing replays](quickstart.md#t026-database-setup-and-replay) | The billing and payments owners must accept the versioned projection, document scope, checkout and processor confirmation contract, including the separate CR-24 amendment. |
| Visit link without an account (PP-08) | The isolated practice owns instructions. The test records an acknowledgment for one visit and instruction version, including assisted completion. [Guest recovery](quickstart.md#installed-guest-transaction-recovery) | Identify the deployed service, its task identifier, completion owner, link authority and assistance rules. |
| Calendar, help and HealthLinc navigation (PP-06, PP-07) | The [visit tools](contracts/visit-help.md) and [configured web destination](quickstart.md#site-configuration-for-healthlinc-navigation) were exercised independently. | Verify the authorized appointment projection, practice contacts, native launch on a supported device and deployed web fallback. A navigation test grants no patient access. |

## Registry release baseline

[Stable v0.2.0](https://github.com/opensoft/openPractice-code/releases/tag/v0.2.0)
uses [assembly `4c2aa19`](https://github.com/opensoft/openPractice/tree/4c2aa1902f7f32ca44c095eb0912ea1688019b37),
[code `494867a`](https://github.com/opensoft/openPractice-code/tree/494867a8c14ae6d57ec63cb18507cd9025103bc6)
and [spec `8e1060c`](https://github.com/opensoft/openPractice-spec/tree/8e1060cdf03a470fc1214c2f2abb2f00b0febd93).
The [registry contract](https://github.com/opensoft/openPractice-spec/blob/8e1060cdf03a470fc1214c2f2abb2f00b0febd93/specs/002-patient-registry/contracts/registry-api.md)
covers staff search, detail, contact resolution and Session Desk calls.

T049 passed for the isolated restore in `T051-20261219T1500Z-4c2aa19-03`.
Seven record comparisons agreed through restore, migration, replay,
handoff and rollback. The delegated release decision accepted that recovery
point and disposal of temporary material. T050 covered the synthetic MVP.
T051 covered source publication. The [release evidence](https://github.com/opensoft/openPractice-spec/blob/1627f8f73fc843092fb119fd53e68d5926290abf/openspec/changes/define-mvp-practice-foundation/closure-evidence.md#stable-v020-source-and-isolated-acceptance)
merged in [PR #180](https://github.com/opensoft/openPractice-spec/pull/180).
These decisions leave the patient and facility portals outside release acceptance.

The local portal at `53f393e929e9d419fbabc1e676941679e6589be9` was tested
in combined tree `9f101f6404ac3d164c74f3abccea194c0e18bedb`.
The registry contract files match the release. The search, patient detail,
contact and staff booking entry points retain the same function bodies.
The local adapters also call `resolve_invitation_email`,
`guest_contact_binding`, `shared_schedule` and `capacity_available`.
Those functions are absent from the released code. The synthetic Flutter
build routes invitations to `tests/patient_portal/_t026.py`, which the
harness installs only on a disposable site. Its earlier HealthLinc identity was a
test fixture. Do not infer that installing v0.2.0 enables portal invitations
or that its recovery result qualifies the combined tree.

## 1. Registry, invitations and identity

**Observed.** The patient registry owns scoped staff search, detail and PR-05 contact resolution. The existing `resolve_contact_delivery` operation takes a patient, role, channel and opaque contact reference. It returns one permitted destination or holds the work. T045 upgraded the published `606466c` artifact to registry candidate `3cf7652` on an isolated runner. The separately granted registrar registered and read a synthetic patient on the migrated practice. Both the setup owner and a registrar from another practice were denied. Staff identity, patient proof and invitation delivery remain separate acceptance checks. The [v0.2.0 recovery decision](#registry-release-baseline) supersedes the earlier pending T049 status for that release. [T045 acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47884420579/job/146857530606) · [Registry checklist](https://github.com/opensoft/openPractice-spec/blob/bc16961503d781086826ed75f78912519993208d/specs/002-patient-registry/tasks.md#phase-7--integration-security-and-release) · [Registry contract](https://github.com/opensoft/openPractice-spec/blob/bc16961503d781086826ed75f78912519993208d/specs/002-patient-registry/contracts/registry-api.md) · [Exact-image acceptance](https://github.com/opensoft/openPractice-spec/blob/6395909c9e5309b20014f7b944e04bce70cd4a64/specs/002-patient-registry/quickstart.md#rehearsal-with-published-image-digests)

**Before deployment of PP-01 and PP-02.** The product and deploying practice owners must confirm who grants invitation and revocation authority, how it scopes to staff and practice, which delivery routes PR-05 permits, and the approved patient authentication, independent identity proof and recovery process. Record the deploying practice's policy owner, accepted registry revision and entry points, evidence for shared or restricted destinations, issuer and recipient scoping, and enrollment or recovery with no permitted destination. Publish the same scoped invitation operation for both staff views when the interface is confirmed.

**Unavailable behavior.** Send nothing when the allowed channel or authority cannot be established. Leave access inactive until identity verification succeeds and offer staff assistance when appropriate.

## 2. Scheduling, visit preparation and help

**Observed.** Revenue-cycle draft `1f9afb0fa6bdbf007f0c229294515012be8c52b5` maps AP-01–04 and AP-06–08 to booking, exceptions, location and capacity. TH-01–04, TH-07 and TH-11 govern the related visit thread and dispositions. The staff Session Desk resolves active patient and location records in the office and returns the same appointment on an identical booking retry. The pinned registry suite exercised clinic booking, assisted living facility booking, wrap-up, and the synthetic frozen claim handoff. The scheduling and practice owners still need to accept the deployed rescheduling and cancellation contract. The revenue-cycle owner record still lists spec PRs #7, #8 and #10 as dependencies. [Staff scheduling contract](https://github.com/opensoft/openPractice-spec/blob/bc16961503d781086826ed75f78912519993208d/specs/002-patient-registry/contracts/registry-api.md#practicelab-session-desk-calls) · [Synthetic staff acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47874115276/job/146821112634) · [Revenue-cycle owner record](https://github.com/opensoft/openPractice-spec/blob/1f9afb0fa6bdbf007f0c229294515012be8c52b5/openspec/changes/define-revenue-cycle-core/owner-ratification.md#required-dependency-evidence)

**Before deployment of PP-03 and PP-06.** The scheduling and practice owners must confirm patient-enabled visit types and actions, applicable capacity rules at commit, who resolves exceptions, how pending requests are exposed, and what owns preparation information. Only authorized staff can use the draft's staff override path. Test cancellation disposition and the same-thread move against the owning implementation, with concurrent capacity refusal and one financial effect on retry. Patient-facing help and the neutral calendar behavior can be checked independently with authorized synthetic appointment fixtures.

**Unavailable behavior.** Preserve the booking when no approved replacement can commit. Distinguish unconfirmed, unavailable, pending, and confirmed states. Keep phone assistance available.

## 3. Billing projections, documents and processor confirmation

**Observed.** The same revenue-cycle draft assigns guarantor balances and statements to PS-01–08. PY-01, PY-02 and PY-10 own payment state, receipts and guest checkout. Printed issuance and later electronic delivery have distinct dependencies. A synthetic frozen claim or acknowledgment does not establish financial balance, issued-document delivery or a payment result. The draft gate requires a separate payment-processor contract amendment for CR-24. [Revenue-cycle owner record](https://github.com/opensoft/openPractice-spec/blob/1f9afb0fa6bdbf007f0c229294515012be8c52b5/openspec/changes/define-revenue-cycle-core/owner-ratification.md) · [Statements draft](https://github.com/opensoft/openPractice-spec/blob/1f9afb0fa6bdbf007f0c229294515012be8c52b5/openspec/changes/define-revenue-cycle-core/specs/patient-balance-and-statements/spec.md#L3) · [Payment draft](https://github.com/opensoft/openPractice-spec/blob/1f9afb0fa6bdbf007f0c229294515012be8c52b5/openspec/changes/define-revenue-cycle-core/specs/patient-payments-and-refunds/spec.md#L131)

**Before deployment of PP-04, PP-05 and the PP-08 payment link.** The billing and payment owners must confirm the patient-authorized projection, the existing versioned statement and receipt retrieval authority, the processor contract and confirmation source, and the eligible texted Patient Money View workflow. Prove that an authorized zero differs from an absent projection, that a multi-patient guarantor document is withheld for an unauthorized patient, and that a replayed processor event has one recorded result. The payment guest link depends on PY-10 and the processor contract.

**Unavailable behavior.** Offer billing help when entitlement or the authorized balance cannot be established. Show pending until the owning workflow records confirmation. Keep payment credentials at the processor and deny direct file requests outside scope.

### T004 proposed boundaries for balance, documents and checkout

Use synthetic billing accounts to verify one patient-authorized amount due, one authorized zero, and one guarantor account whose balance and documents include another person's care. The billing and payment owners need to supply the governing interfaces and approve the cases below. The portal consumes the owning workflow's balance, issued document and payment records.

| Owner | Decision and required evidence |
| --- | --- |
| Billing | Approve the patient-responsibility projection, including which account and amounts the patient may see and the explanation that can be disclosed. Show zero only when the projection authorizes and reports zero. An unavailable projection leads to billing help. Test an unavailable result for the restricted guarantor account without exposing its balance or other patients' details. |
| Billing and document owner | Identify which issued statements and recorded receipt versions can be delivered electronically. Specify how replacements and corrections are presented. Recheck delivery authorization on every download, including a previously obtained direct link. Verify that a permitted download serves an existing version and that an unauthorized multi-patient statement is withheld. |
| Payment and processor owners | Approve the exact processor and confirmation interface under CR-24, including how the owning workflow verifies the practice account, checkout, amount and currency, and how it identifies one recorded payment. A return from processor-hosted checkout displays pending until the owning workflow records verified confirmation. Test refusal of a confirmation with a mismatched account or amount. Repeated confirmation of the same payment yields one posted payment and one frozen receipt. |
| Payment and deploying-practice owners | Define the balances eligible for Patient Money View, permitted text delivery under PR-05, expiry and revocation. The signed-in **Pay now** action and the permitted account-free link use the same owning checkout path. Verify the guest flow with portal access disabled and without HealthLinc. Scope guest access to the eligible amount, its authorized explanation, and payment status. |

Record the approved billing, issued-document, and processor contract revisions before T018–T020 and T025. The [revenue-cycle owner record](https://github.com/opensoft/openPractice-spec/blob/1f9afb0fa6bdbf007f0c229294515012be8c52b5/openspec/changes/define-revenue-cycle-core/owner-ratification.md) places the processor contract in a separate governed amendment. T004 remains open while the owning interfaces and eligibility policy await approval. [Approved PP-04, PP-05 and PP-08](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md) · [Portal acceptance tasks](tasks.md)

## 4. Account-free visit tasks and HealthLinc

**Observed.** The beta assigns the visit task list to Slice 1 and Patient Money View to Slice 2. Feature normalization leaves the deployed visit-task service owner open. PP-07 can use a configured HealthLinc destination and web fallback independently. Live account linking and escalation remain in the gateway change, whose exact owner ratification and companion compatibility are pending. [Beta sequence](../../ideation/brainstorm/openpractice-small-practice-beta-scope-and-sequencing.md) · [Open visit-task ownership](https://github.com/opensoft/openPractice-spec/blob/de65b804297fc5875ca016a2aceab789e47a0412/ideation/brainstorm/openpractice-small-practice-beta-feature-normalization.md#L682) · [Gateway owner record](../../openspec/changes/define-patient-gateway-and-escalation/owner-ratification.md)

**Before deployment of the PP-08 visit link.** The approved portal feature needs a single versioned contract for the guest visit task. The owner should select openPractice, a neutral service, or a coordinated openPractice/openChart contract, as listed in the beta design. Record who owns the visit-task identifier and completion, who authorizes issue and revocation, and how staff assist without crossing into clinical intake. Compare options using the smallest administrative beta visit-task scope. The owning workflow must prove access with the portal disabled and no HealthLinc account, including expiry and revocation.

**Independent PP-07 evidence.** The original visit tools fixture passed on code `cb27357c01b5bbe5dc0aa53c124b9b9645d7ff71`. [Fixture contract](contracts/visit-help.md) · [Exact candidate acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47891729818/job/146883487651)

Test the configured launch and web fallback without patient identifiers or session credentials. Verify that openPractice remains usable when the app or gateway is absent. This check grants no entitlement and provides no account-linking or escalation acceptance.

## Next decision and handoff

Use the [existing feature handoff](checklists/requirements.md) and the
[isolated owner decision](contracts/patient-journeys-v1.md). For the next
integrated test, record each accepted service revision and its owner.
Start with the practice's invitation and identity configuration. Prove
the same invitation decision from staff search and detail, separate
activation for two people sharing a destination, and assisted recovery
when delivery is unavailable. Record actual delivery and identity
evidence separately from the local adapter results. Use the
[implementation tasks](tasks.md) for T026 and T028. The [OpenSpec
checklist](../../openspec/changes/add-mvp-patient-portal/tasks.md)
retains the decisions for interfaces, review and release.

## Owner decision · isolated synthetic Test 16

Brett confirmed the product, billing and practice decisions for this isolated
profile. The [synthetic contract](contracts/patient-journeys-v1.md) records
T002–T005 including the stopped-attempt amendment. Confirm the destination and
recheck it at dispatch. A later restoration cannot revive the attempt.

Brett subsequently selected Keycloak for patients, staff and facility users.
This replaces the earlier patient sign-in fixture. The practice still verifies
patient identity and grants each staff assignment or site membership separately.
HealthLinc retains its companion role. For integrated T026, record the accepted
issuer, client audiences, service revisions, practice policy and delivery path.
Live and shared-site policy choices stay separate from this approval.
