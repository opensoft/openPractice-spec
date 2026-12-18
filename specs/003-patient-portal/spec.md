# Feature Specification — MVP Patient Portal

**Feature branch** `003-patient-portal`
**Created** 2026-12-07
**Status** Approved scope, implementation dependencies under review.

The source of scope is Brett Heap's December 1 approval of `add-mvp-patient-portal`. This is the single Spec Kit handoff for PP-01 through PP-08. The beta visit-task and payment links retain their independent journeys. [Owner record](../../openspec/changes/add-mvp-patient-portal/owner-ratification.md) · [Beta sequence](../../ideation/brainstorm/openpractice-small-practice-beta-scope-and-sequencing.md)

**Proposed extension.** The [provider website and facility proposal](../../openspec/changes/add-practice-web-portals/proposal.md) adds nonclinical visit history, separate facility logins, service-level splits, practice-controlled disclosure and optional openHealthHub exchange. The [roadmap](../../releases/portal-roadmap.md) keeps facility acceptance separate from the approved patient journeys below.

## User Scenarios & Testing

### User Story 1 — Invite and verify a patient

An authorized staff member invites an existing patient from search or patient detail. A patient completes identity verification to activate access to their own record in that practice.

**Priority** P1. Patient authorization governs every protected self-service journey.

**Independent test** Use two synthetic practices, separate staff grants and a shared mailbox. Verify that staff can issue from either entry point, the invited patient can activate exactly once, and someone with the same mailbox cannot activate for them.

1. Given an eligible patient and a permitted current contact, when granted staff confirms the destination from either view, then a single scoped invitation is issued with masked status visible from both views. Protected audit records staff, patient, channel, time, and outcome.
2. Given an ungranted actor, an out-of-scope patient, or a restricted destination, when staff attempts issuance, then nothing is sent. Eligible patients without an allowed destination have a staff-assisted path.
3. Given a valid invite, when the invited person verifies identity under the practice process, then access binds to that patient and practice and consumes the invitation. A shared inbox, shared number, or guarantor relationship cannot establish identity.
4. Given expiry, reissue, consumption, or revocation, when the old invitation is used, then activation is denied. After revocation of active access, direct protected requests are denied. Assisted recovery restores access only under the approved process.

### User Story 2 — Manage visits and find help

A verified patient sees the earliest confirmed future appointment or an empty state. They can book, reschedule, or request cancellation according to practice policy and find arrival instructions, tasks, a calendar download, and practice contact details.

**Priority** P2. This gives patients useful scheduling and preparation while staff retain control of exceptions.

**Independent test** Use synthetic visits, two dates and time zones, an eligible slot, a concurrent booking, and a cancellation that requires staff action. Exercise mobile, keyboard and screen-reader paths.

1. Given eligible times, when the patient confirms a permitted action, then only one owning outcome is recorded and the next-appointment view shows the current provider, time with zone, location or modality, and status. An exact retry returns the same outcome or current request state.
2. Given a taken slot or staff exception, when the patient submits a reschedule, then the original remains active and the patient can choose another time or get help. A successful move preserves the same visit thread.
3. Given a cancellation requiring staff, when the patient submits it, then the appointment remains active and the request is shown as pending. An authorized cancellation eventually records a disposition, history and any owning financial handling.
4. Given a confirmed visit with practice instructions and tasks, when the patient opens it and chooses a calendar download, then the preparation details and task link are visible and the download uses a neutral title, time and time zone, and applicable location. It contains no private portal link. Scheduling and billing assistance remain findable when a dependency is unavailable.

### User Story 3 — Understand and pay an authorized balance

A verified patient sees their authorized responsibility, opens existing statements and receipts, and pays an eligible amount through the approved checkout.

**Priority** P2. Patients need an accurate amount, confirmation, and access to records within billing authorization.

**Independent test** Use fixtures for a zero balance, an unavailable projection, a multi-patient guarantor statement, and an eligible payment with delayed and duplicate processor confirmation.

1. Given a permitted balance, when the patient opens billing, then they see the current amount and explanation, including a genuine zero. If the amount is unavailable or unauthorized, they see an unavailable state with billing assistance and no restricted guarantor information.
2. Given an eligible amount owed, when checkout returns before confirmation, then payment stays pending. Only the verified owning payment outcome changes the amount and receipt, and duplicate confirmation posts no duplicate payment. Card and bank credentials stay with the approved processor.
3. Given an existing permitted statement or receipt, when a patient opens it from the list or requests it directly, then authorization is checked at delivery and the owning version is served without new issuance. A disallowed multi-patient statement is withheld and billing help is offered.

### User Story 4 — Use either guest link or open HealthLinc

A patient can complete a visit task or use Patient Money View without any account. A signed-in patient can open HealthLinc or its configured web fallback.

**Priority** P1 for beta link independence. HealthLinc navigation is independently testable.

**Independent test** Run each link in a signed-out browser with portal enrollment disabled and no HealthLinc account. Separately, exercise the app link on a device without the app.

1. Given a valid visit-task link, when a guest opens it, then they can see and complete the scoped tasks. Staff can still complete the task through the assisted workflow.
2. Given a valid texted Patient Money View link, when a guest opens it, then they can view the permitted amount and explanation and pay through the same approved checkout.
3. Given expired, revoked, or wrong-task guest access, when the link is opened, then it grants no access. Valid links never create portal sessions or grant broader disclosure.
4. Given a configured HealthLinc destination and no app installed, when the patient chooses **Open HealthLinc**, then the web fallback opens and the patient can return to continue portal tasks. The destination receives no patient identifier or portal session credential and grants no entitlement.

### Edge Cases

- Deny access when an active patient binding, practice authorization, or document scope is lost mid-journey. An account or guarantor association does not expand that scope by itself.
- Recheck the eligible contact on activation and provide assistance when it or identity verification is unavailable. Avoid marking an invitation as usable after successful reissue or revocation.
- Preserve confirmed bookings on stale-capacity errors and leave requests pending when staff or verified processor confirmation is outstanding. Never write a second booking, payment, or receipt on replay.
- If a dependent workflow is unavailable, describe the actual state and point to practice assistance. Switching off signed-in access preserves existing records and both eligible guest journeys.

## Requirements

| ID | Required behavior | Test |
| --- | --- | --- |
| [PP-01](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-01-staff-invite-a-patient-from-the-list-or-detail-view) | Use one authorized, audited staff invitation operation from search or list and detail. Confirm a permitted PR-05 destination and offer assisted service when delivery is blocked. | Story 1.1–1.2 |
| [PP-02](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-02-verified-patients-activate-and-access-a-single-patient-scope) | Verify the invited patient's identity, consume the invite once, enforce practice and patient binding, and support reissue, revocation and assisted recovery. Protect invitation credentials and patient data from general logs. | Story 1.3–1.4 |
| [PP-03](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-03-patients-see-the-next-appointment-and-can-manage-their-appointments) | Show the next confirmed visit and use the owning scheduler for eligible booking, reschedule and cancellation, including capacity, policy, preserved booking, history and financial handling. | Story 2.1–2.3 |
| [PP-04](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-04-the-portal-shows-the-authorized-balance-and-uses-the-approved-payment-flow) | Show the existing authorized projection with distinct zero and unavailable states. Use approved checkout and update amounts and receipts only from verified confirmation. | Story 3.1–3.2 |
| [PP-05](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-05-patients-can-view-and-download-authorized-statements-and-receipts) | Reauthorize every request for an issued statement or recorded receipt and preserve owning version and issue history. | Story 3.3 |
| [PP-06](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-06-patients-can-prepare-for-a-visit-and-get-practice-assistance) | Show available visit preparation and tasks, an explicit neutral calendar download, and accessible mobile, keyboard and screen-reader assistance. | Story 2.4 |
| [PP-07](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-07-the-web-portal-links-to-healthlinc) | Open a configured HealthLinc destination with web fallback. Retain portal use independently and leave linking and escalation to the existing gateway. | Story 4.4 |
| [PP-08](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-08-both-beta-links-remain-usable-without-an-account) | Keep the two narrowly scoped guest workflows available while signed-in access is disabled, with expiration, revocation, allowed delivery and staff assistance. | Story 4.1–4.3 |

### Key Entities

- **Patient access binding** connects one verified sign-in to a specific registry patient and practice, subject to revocation.
- **Invitation** records the patient, scope, authorized destination, lifecycle and issuer. Identity verification is a separate evidence decision.
- **Appointment and visit thread** identify the schedule state, allowed patient actions, preparation and disposition history.
- **Authorized billing projection and issued document** are scoped views of balances, statements and receipts owned by billing. The owning workflow records verified payment outcomes.
- **Guest action link** carries authority for one visit task or payment workflow for its eligible duration.

## Success Criteria

- **SC-001** Both staff entry points issue the same kind of invitation. Tests disclose zero cross-practice records and grant zero access through invalid, stale, unverified or revoked invitations or bindings.
- **SC-002** Each valid scheduling action records one owning outcome. A failed move preserves the original and a pending cancellation preserves the booking until disposition is recorded.
- **SC-003** Fixtures distinguish genuine zero from unavailable, withhold unauthorized documents even by direct request, and post one confirmed payment for repeated confirmation.
- **SC-004** Core journeys can be completed with mobile and keyboard navigation and announce outcomes accessibly. Instructions, the neutral calendar entry, context-appropriate help, and HealthLinc web fallback are verified.
- **SC-005** Both guest paths pass with portal access disabled and no HealthLinc account. Neither creates a portal session, exposes unrelated information or mutates the other workflow.

## Dependencies and scope

The [planning record](plan.md) and [owning-interface evidence](research.md) identify approval and release gates. The approved scope excludes clinical records and messaging, HealthLinc account federation, open patient registration, proxy enrollment and bulk invitations. Existing owners retain scheduling exception, guarantor, representative, payment allocation and refund authority.
