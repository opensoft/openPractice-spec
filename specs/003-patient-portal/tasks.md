# MVP Patient Portal implementation tasks

The [feature specification](spec.md) carries the [owner-approved scope](../../openspec/changes/add-mvp-patient-portal/owner-ratification.md). The [plan](plan.md) and [dependency evidence](research.md) determine when each affected task can start. The independent checks are recorded in [synthetic acceptance](quickstart.md#synthetic-acceptance-evidence). The code paths below identify where to begin each change. Confirm the interface and security design before implementing work that depends on an owning system.

## Setup and decisions

- [x] T001 Record the source revision, interface owner and acceptance evidence for each admitted dependency in `specs/003-patient-portal/research.md`. Keep the hosted registry, draft scheduling, financial and guest-task gates visible. [Dependency admission and evidence](research.md#dependency-admission)
- [ ] T002 Record who grants and revokes invitations, the allowed PR-05 delivery channels, patient authentication, independent identity proof and assisted recovery in `specs/003-patient-portal/research.md`, with product and deploying-practice approval. Covers PP-01 and PP-02.
- [ ] T003 Confirm the patient-enabled scheduling actions, capacity and exception policies, visit-thread continuity and the owner of preparation content in `specs/003-patient-portal/research.md`. Covers PP-03 and integrated PP-06.
- [ ] T004 Confirm the authorized patient balance and document projections, processor confirmation contract and Patient Money View eligibility in `specs/003-patient-portal/research.md`. Covers PP-04, PP-05 and the PP-08 payment link.
- [ ] T005 Record the chosen visit-task service, identifier, completion authority, link issue and revocation authority, and assisted completion path in `specs/003-patient-portal/research.md`. Covers the PP-08 visit link.

## Foundation

- [x] T006 Record the independent synthetic appointment, practice-help and HealthLinc fallback contract and quickstart in `specs/003-patient-portal/contracts/visit-help.md` and `specs/003-patient-portal/quickstart.md`. Use an authorized synthetic appointment source, controlled contact details and a configured test destination.
- [ ] T007 After each affected decision is accepted, add the corresponding versioned interface, data model and failure behavior to `specs/003-patient-portal/contracts/` and `specs/003-patient-portal/data-model.md`. Keep the registry, appointment, billing, payment and visit-task owners explicit.
- [ ] T008 Record the security reviewer, approved design, test evidence requirements and living risks in `specs/003-patient-portal/security-review.md` and `security/risk-analysis.md`. Review the independent checks before their merge and the dependent designs before their implementation acceptance.

## User story 1 — Invite and verify a patient

Independent acceptance uses two practices, named staff and a shared mailbox. Run after T002 and the related T007 and T008 work. Hosted admission also depends on accepted registry integration.

- [ ] T009 [US1] Write failing invitation, expiry, reissue, consumption, revocation, shared-contact, wrong-scope, and assisted recovery tests in `code/tests/patient_portal/test_invitation.py`. Assert that ungranted staff and prohibited destinations produce no delivery.
- [ ] T010 [US1] Implement the single audited staff invitation operation and lifecycle in `code/src/open_practice/patient_portal/invitations.py`. Apply the same permission and destination checks at both staff entry points.
- [ ] T011 [US1] Implement independent proof, atomic one-time activation, single patient and practice binding, revocation and assisted recovery in `code/src/open_practice/patient_portal/access.py`.
- [ ] T012 [US1] Add the invite action and shared masked status to staff search and patient detail in `code/apps/registry_staff/lib/workspace.dart`. Exercise both entry points, separate sign-ins, and direct post-revocation denial in `code/tests/patient_portal/browser_acceptance.py`. Covers SC-001.

## User story 2 — Manage visits and find help

The synthetic calendar and help checks can proceed after T006 and their security design. Integrated appointment writes require T003, the accepted scheduling interface and the verified patient binding.

- [x] T013 [P] [US2] Write failing neutral calendar tests in `code/tests/patient_portal/test_calendar.py` for explicit download, time zone, applicable location, neutral title, and absence of identifiers, credentials and private portal links.
- [x] T014 [US2] Implement the neutral calendar download from an authorized appointment projection in `code/src/open_practice/patient_portal/calendar.py` and verify it with the synthetic fixture.
- [x] T015 [P] [US2] Verify findable practice help, mobile and keyboard operation, and accessible announcements in `code/tests/patient_portal/browser_visit_tools.py`; implement the configured help and unavailable-state presentation in `code/apps/patient_portal/lib/visit_help.dart`. Covers the independent PP-06 behavior.
- [ ] T016 [US2] Write failing tests for the next confirmed visit, slot race and preserved original booking, one result on retry, pending cancellation, final history and owning financial disposition in `code/tests/patient_portal/test_appointments.py`.
- [ ] T017 [US2] Connect the signed-in appointment and preparation views and allowed actions to the scoped appointment and task projections in `code/src/open_practice/patient_portal/appointments.py` and `code/apps/patient_portal/lib/appointments.dart`. Verify SC-002 and SC-004 with the owning scheduler and the supported assistance path.

## User story 3 — Understand and pay an authorized balance

Run after T004 and the accepted patient binding, document, billing and processor contracts.

- [ ] T018 [US3] Write failing tests for authorized zero versus unavailable balance, restricted multi-patient documents, direct download access checks, pending checkout and replayed confirmation in `code/tests/patient_portal/test_billing.py`.
- [ ] T019 [US3] Project authorized billing state and reauthorize access to the existing issued document version at delivery in `code/src/open_practice/patient_portal/billing.py`.
- [ ] T020 [US3] Connect eligible checkout and verified processor status in `code/src/open_practice/patient_portal/checkout.py` and the patient billing view in `code/apps/patient_portal/lib/billing.dart`. Verify one owning payment and receipt under repeated confirmation, with payment credentials at the processor. Covers SC-003.

## User story 4 — Use either guest link or open HealthLinc

The configured HealthLinc fallback can proceed after T006 and its security design. The guest visit link depends on T005 and its accepted owner contract. The guest payment link depends on T004 and the approved processor contract. Both guest paths must pass when signed-in portal access is disabled.

- [x] T021 [P] [US4] Write failing external-navigation tests for a configured app destination, web fallback, absence of patient identifiers and credentials, and independent return to the portal in `code/tests/patient_portal/browser_visit_tools.py`.
- [x] T022 [US4] Connect configured HealthLinc navigation and its fallback in `code/apps/patient_portal/lib/healthlinc.dart`. Verify the configured synthetic fallback on a browser without the app. Keep live app association and fallback under integrated acceptance, with account linking and escalation owned by the gateway.
- [ ] T023 [P] [US4] Write failing signed-out, expired, revoked and wrong-task cases for both links and account-free staff assistance in `code/tests/patient_portal/test_guest_links.py`.
- [ ] T024 [US4] Connect the visit-task owner’s scoped link and completion interface in `code/src/open_practice/patient_portal/guest_visits.py`. Verify staff can complete the same task through the assisted workflow.
- [ ] T025 [US4] Connect Patient Money View to the owning authorized amount and verified checkout in `code/src/open_practice/patient_portal/guest_payment.py`. Run both account-free browser journeys with the portal disabled and no HealthLinc account. Verify neither link grants portal access. Covers SC-005.

## Integrated acceptance and release

- [ ] T026 Run the integrated synthetic staff, patient and guest matrix against accepted owning revisions. Record browser, audit and transport evidence, pending and outage states, mobile, keyboard and screen-reader results, and direct denial tests in `specs/003-patient-portal/quickstart.md` and `specs/003-patient-portal/security-review.md`.
- [ ] T027 Verify disable and recovery behavior and document operator steps in `specs/003-patient-portal/quickstart.md`. Confirm existing records and audit survive disablement and authorized guest links still work.
- [ ] T028 Record the exact accepted spec and code revisions, runtime evidence and release owner disposition against the [OpenSpec checklist](../../openspec/changes/add-mvp-patient-portal/tasks.md). Verify the reviewed assembly pins in `contracts/code-pin.yaml` and `contracts/spec-pin.yaml` and repeat the integrated smoke before archival.

## Execution order

Gather evidence for T002 through T005 with the respective owners in parallel, then record it in the shared research file. Start T006 and the independent PP-06 and PP-07 RED checks while those decisions are open. Calendar serialization runs independently of the browser fixture for help and HealthLinc navigation. Start each protected or guest journey after its applicable authority, interface and security dependencies are accepted. Keep signed-in and guest acceptance in the same release checklist.
