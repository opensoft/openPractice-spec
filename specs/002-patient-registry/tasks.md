# Tasks: Administrative Patient Registry

**Feature**: `002-patient-registry` · Shape A Feature 1 · `v0.1.0-alpha.2`
**Inputs**: [Spec](spec.md), [plan](plan.md), [data model](data-model.md), [v1 contract](contracts/registry-api.md), [security review](security-review.md), [traceability](traceability.md) and [quickstart](quickstart.md).

Paths starting with `code/` belong to the paired code leg. Paths starting with `spec/` belong to this spec leg. Planned paths identify where the task delivers its work. For each test-first task, use each scenario's trace ID as a fixture/test case ID, approve the tests, and record an intended RED failure before writing the matching implementation. Keep data synthetic and live registry integrations disabled. Capture GREEN results in the release evidence.

## Phase 1 · Setup

- [x] T001 Reconcile the current approved code base and exact ratified spec with the paired worktrees. Select the reviewed shared app base or schedule minimal standard Frappe scaffold if the accepted base is still a seed. Record SHAs, shared app status and release path in `code/deploy/registry/README.md` and `spec/specs/002-patient-registry/quickstart.md` (SC-001, SC-004).
- [ ] T002 Lock the Frappe, Python, MariaDB, Redis and Flutter inputs described in research and write version/app-list verification in `code/deploy/registry/runtime-lock.yml` and `code/.github/workflows/registry-qa.yml` (FR-007, SC-004).
- [ ] T003 Establish the clean bench and runner. If the reviewed base is still a seed, approve a RED install smoke then create the standard minimal `open_practice` package. Configure disposable HTTPS, encryption, key management and idle sessions in `code/deploy/registry/compose.yml` and `code/deploy/registry/README.md` (FR-004, FR-007, FR-012).
- [ ] T004 [P] Author visibly synthetic two-practice roster, actor, time, audit and dependency fixtures plus fixture lint in `code/tests/registry/fixtures/` and `code/tests/registry/test_synthetic_fixtures.py` (FR-007, FR-011, FR-012, SC-001).
- [ ] T005 [P] Scaffold the pinned Flutter Web app and add RED tests for session expiry, HTTP failure and protected-data cache handling at `code/apps/registry_staff/pubspec.yaml` and `code/apps/registry_staff/test/session_test.dart` (FR-004, FR-007).

## Phase 2 · Shared foundations

- [ ] T006 [P] Write RED HTTP tests for named grants, revoked or expired sessions, CSRF, cross-practice and setup-only denial, unknown fields, safe error shapes, and Desk, resource, generic import and report bypasses in `code/tests/registry/test_api_security.py` (FR-004, FR-011, FR-013, SC-002).
- [ ] T007 [P] Write RED database integration tests for version fences, idempotent receipt replay/mismatch, rollback, practice locking and independent practice writes in `code/tests/registry/test_transactions.py` (FR-003, FR-004, FR-006, FR-010).
- [ ] T008 [P] Write RED tests for audit of prior/new values and protected reads, failed local audit commit, indeterminate result when the committed anchor is unverified, same-key replay, unsupported edits, revoked grants, altered/missing commitments and truncation in `code/tests/registry/test_audit.py` (FR-004, FR-006, FR-011, SC-002).
- [ ] T009 Create the practice, office, party, roster, grant, audit, review and outbox DocTypes, indexes, role defaults and migrations in `code/src/open_practice/open_practice/doctype/` and `code/src/open_practice/patches.txt` (FR-004, FR-011, FR-013).
- [ ] T010 Implement authenticated named roster binding, office and purpose grant resolution, idle expiry and strict API error/projection boundaries in `code/src/open_practice/registry/context.py` and `code/src/open_practice/registry/api/v1.py` (FR-004, FR-011, FR-013).
- [ ] T011 Implement guarded transactions, lock order, revision fences, command receipts, and unknown dependency outcomes in `code/src/open_practice/registry/transactions.py` and `code/src/open_practice/registry/dependencies.py` (FR-003, FR-004, FR-006, FR-010, FR-012).
- [ ] T012 Implement keyed audit commitments, scoped encrypted values/keys, independent anchoring and verification, and strict redaction and replay rules in `code/src/open_practice/registry/audit.py` and `code/src/open_practice/registry/outbox.py` (FR-004, FR-006, SC-002).
- [ ] T013 Apply Frappe permissions and guarded entry points across registry DocTypes, raw routes, administrative views and imports. Verify T006–T008 GREEN in `code/src/open_practice/hooks.py` and `code/tests/registry/test_api_security.py` (FR-004, SC-002).
- [x] T014 Implement shared Flutter API client, CSRF, timeout and cache guards and same-origin serving with no protected data persistence in `code/apps/registry_staff/lib/registry_api.dart`, `code/apps/registry_staff/web/` and `code/deploy/registry/README.md` (FR-004, FR-007).

## Phase 3 · US1 · Register and maintain the correct patient

Independent test. A named registrar finds existing or inactive patients and eligible other-role parties, registers one authorized match or a reasoned distinct patient, then changes dated facts and verifies historical values.

- [x] T015 [P] [US1] Write RED administrative-model tests for standalone operation, clinical-field refusals, single legal names, optional identity, administrative-sex-only synthetic payer projection and BCP 47 in `code/tests/registry/test_patient.py` (FR-001, FR-012).
- [x] T016 [P] [US1] Write RED tests for contact preference/history, self and nonpatient guarantor, self-pay, coverage overlaps, immutable used versions and dated event creation in `code/tests/registry/test_facts.py` (FR-002).
- [x] T017 [P] [US1] Write RED search and promotion cases for inactive exact match, no scored near match, no DOB, limited candidate views, concurrent create and verified party reuse in `code/tests/registry/test_registration.py` and `code/apps/registry_staff/test/registration_test.dart` (FR-003, FR-004, SC-001).
- [x] T018 [US1] Add patient-role and append-only facts, guarantor and coverage DocTypes, indexes, required fields and date invariants in `code/src/open_practice/open_practice/doctype/` (FR-001, FR-002).
- [x] T019 [US1] Implement exact search, bounded audited pagination, revision-bound candidate evidence, registration and protected role promotion under lock in `code/src/open_practice/registry/registration.py` (FR-003, FR-004).
- [x] T020 [US1] Implement patient read/update and typed fact commands, histories, repeat-safe coverage intents and closed projections in `code/src/open_practice/registry/facts.py` and `code/src/open_practice/registry/api/v1.py` (FR-001, FR-002, FR-004).
- [x] T021 [US1] Deliver staff search, create, editing and history views and pass US1 browser and widget tests in `code/apps/registry_staff/lib/patients/` and `code/apps/registry_staff/test/registration_test.dart` (FR-001, FR-002, FR-003, SC-004).

## Phase 4 · US2 · Protect access, communication and attributable decisions

Independent test. Compare staff, protected patient, guarantor and owner projections. Exercise restricted contact, independent own-record decisions, denied alternatives, and one-time factual ownership recording.

- [ ] T022 [P] [US2] Write RED tests for scope-limited cross-role reads, audited candidate fields, confidentiality flags, dated role exceptions, conflicting restrictions, allowed channels and held-contact work in `code/tests/registry/test_privacy.py` (FR-002, FR-004, FR-011, FR-012).
- [ ] T023 [P] [US2] Write RED tests for named independent own-record decisions, independence and outside-accountant conditions, one-person roster eligibility, absent accountant refusal, an eligible action with open notice through acknowledgement, and future proposal/refund boundaries, representative conflicts, and nonsigning agent fixtures in `code/tests/registry/test_authority.py` (FR-004, FR-011, FR-012).
- [ ] T024 [P] [US2] Write RED cases for first-ever owner-link recording, concurrent first-link attempts, nonauthority, ending reasons, separate approval, notices and undelivered work in `code/tests/registry/test_owner_links.py` (FR-011, SC-002).
- [ ] T025 [US2] Implement minimum-necessary projections and privacy/contact policy, audit each visible protected row including other-role access, and hold impossible delivery in `code/src/open_practice/registry/projections.py` and `code/src/open_practice/registry/privacy.py` (FR-002, FR-004, FR-012).
- [ ] T026 [US2] Implement capability and own-record policy, independent-review evidence, approved exception and independent open-notice and accountant acknowledgement rules, and attributable review ownership in `code/src/open_practice/registry/authority.py` and `code/src/open_practice/registry/reviews.py` (FR-004, FR-011).
- [ ] T027 [US2] Implement tier-2 dated ownership records and notice dispositions, verified end reasons and first-ever latch in `code/src/open_practice/registry/owner_links.py` and `code/src/open_practice/registry/api/v1.py` (FR-011).
- [x] T028 [US2] Exercise distinct approved/denied review and owner workflows, masked evidence and scoped escalation in `code/apps/registry_staff/lib/reviews/` and `code/apps/registry_staff/test/reviews_test.dart`. Write and confirm the widget RED cases before the corresponding views (FR-004, FR-011, SC-002).

## Phase 5 · US3 · Link, split and retire proven duplicates

Independent test. Link three parties, end a redundant edge, split, and release one pair after independent review. Retire an eligible duplicate and refuse one with conflicting evidence, dependency or activity.

- [x] T029 [P] [US3] Write RED tests for side-by-side evidenced link approval, graph traversal, labeled staff-only views, group role invariant and concurrent promotion or linking in `code/tests/registry/test_same_person.py` and the pinned registry bench (FR-003, FR-008, FR-011). [Acceptance](quickstart.md#staff-only-grouped-search-and-record-display)
- [ ] T030 [P] [US3] Write RED tests for alternate path, true split, per-pair confidentiality, same-day holds and own-record persistence, independent scoped release/refusals and overdue escalation in `code/tests/registry/test_split_reviews.py` (FR-008, FR-009, FR-011, SC-003).
- [x] T031 [P] [US3] Write RED duplicate tests for same-group and staying-role predicates, EHR link precedence and pending-link conflicts, required review, allowed open claim, blocked activity, second signer and competing writes or grant revocation in `code/tests/registry/test_duplicate_retirement.py` (FR-005, FR-010, FR-011, FR-012). [Acceptance](quickstart.md#protected-duplicate-retirement)
- [ ] T032 [P] [US3] Write RED synthetic boundary tests for contact flags only, link/split refresh intents, no foreign alternate channel or delivery clock, link conflicts, same-date reconciliation, duplicate gateway handoff and filing escalation in `code/tests/registry/test_dependency_boundaries.py` (FR-008, FR-009, FR-010, FR-012).
- [x] T033 [US3] Implement active-edge components, link and unlink commands, group-projection limits and transactional role guard in `code/src/open_practice/registry/same_person.py`, its DocTypes and the versioned registry API (FR-003, FR-008). [Acceptance](quickstart.md#staff-only-grouped-search-and-record-display)
- [ ] T034 [US3] Implement persisted pair protections, review state and escalations, per-pair disposition and independently signed scope release in `code/src/open_practice/registry/split_reviews.py`, its DocTypes and `code/src/open_practice/registry/reviews.py` (FR-009, SC-003).
- [x] T035 [US3] Implement separate protected duplicate retirement, survivor and activity rechecks, safe refusal and unchanged historical ownership in `code/src/open_practice/registry/duplicate_retirement.py` and `code/src/open_practice/registry/api/v1.py` (FR-005, FR-010, FR-011). [Acceptance](quickstart.md#protected-duplicate-retirement)
- [ ] T036 [US3] Implement local effect policies and controlled intent/work outputs for EHR and gateway flags, reconciliation and filing escalation with no live peer call in `code/src/open_practice/registry/effects.py` and `code/src/open_practice/registry/dependencies.py` (FR-008, FR-009, FR-012).
  - [x] T032/T036 synthetic EHR conflict work and flags-only refresh intents for signed links and independent split releases. [Acceptance](quickstart.md#identity-link-ehr-conflict-work-and-snapshot-refresh)
  - [x] T032/T036 synthetic same-date charge work, filing escalation, retired encounter reconciliation and signed pair disposition. [Acceptance](quickstart.md#same-date-charge-holds-and-retired-encounter-reconciliation)
- [ ] T037 [US3] Add side-by-side review, scoped dispositions and duplicate approval Flutter views in `code/apps/registry_staff/lib/reviews/`. Confirm first-failing widget test cases before new views and finish GREEN on T029–T032 and `code/apps/registry_staff/test/identity_reviews_test.dart` (FR-008, FR-009, FR-010, SC-003).
  - [x] Link and ending comparisons and independent split dispositions in the staff workspace. [Acceptance](quickstart.md#staff-link-and-split-decisions)
  - [x] Staff duplicate-retirement proposal, comparison and approval after T031 and T035. [Acceptance](quickstart.md#staff-duplicate-retirement)
  - [ ] Remaining dependency acceptance after T032 and T036.

## Phase 6 · US4 · Deactivate, reactivate or remove safely

Independent test. Deactivation preserves owned history and service-date rules. Reactivation permits new work. Only eligible, named tier-4 deletion removes the patient role, its values and keys with exact verifiable evidence.

- [ ] T038 [P] [US4] Write RED deactivation and reactivation tests for service cutoff, dated reasons, continuing balance and claims, death of a party with other roles, and generic duplicate bypass in `code/tests/registry/test_lifecycle.py` (FR-005, FR-011, FR-012).
- [ ] T039 [P] [US4] Write RED tests for all PR-12 lifetime activity sources, historical edge/link, unresolved review, unknown or stale state, racing writes and eligible tier-4 deletion in `code/tests/registry/test_hard_delete.py` (FR-006, FR-011, SC-003).
- [ ] T040 [P] [US4] Write RED T-14 tests for atomic redaction/tombstone and role removal, missing keys, wrong redaction commitment, independently held shared values and scoped backup-aging confirmation in `code/tests/registry/test_redaction.py` (FR-004, FR-006, SC-002).
- [ ] T041 [US4] Implement dated lifecycle and work for each other role or link after death without changing those roles. Expose ordinary deactivation and reactivation in `code/src/open_practice/registry/lifecycle.py` and `code/src/open_practice/registry/api/v1.py` (FR-005).
- [ ] T042 [US4] Implement guarded scoped patient-role removal, value/key removal, tombstone, independent restore record, scoped receipt and authoritative recheck in `code/src/open_practice/registry/hard_delete.py` and `code/src/open_practice/registry/audit.py` (FR-006, SC-003).
- [ ] T043 [US4] Deliver lifecycle and hard-delete prompts, exact removal scope, protected refusal and confirmation views. Approve first-failing widget tests before new views, then pass US4 end-to-end in `code/apps/registry_staff/lib/patients/` and `code/apps/registry_staff/test/lifecycle_test.dart` (FR-005, FR-006, SC-003, SC-004).

## Phase 7 · Integration, security and release

- [x] T044 Write RED tests of the approved alpha.1 setup mapping with synthetic sources, idempotent binding and separately authorized grants in `code/tests/registry/test_practice_binding.py` (FR-013, SC-005).
- [ ] T045 Implement registry-owned adapter, scope verification, explicit grant provisioning and migration in `code/src/open_practice/registry/practice_binding.py` and `code/src/open_practice/patches/`. Reconcile with exact qualified alpha.1 at integration (FR-013, SC-005).
- [ ] T046 Run and retain the standalone install, app-list, API, migration, no-live-integration and complete Flutter smoke in `code/.github/workflows/registry-qa.yml` and `spec/specs/002-patient-registry/quickstart.md` (FR-007, FR-012, SC-001, SC-004).
- [ ] T047 Write RED recovery and restore tests covering failed migration, pre-delete/pre-revoke backups, anchor truncation, journal gap, resealing and prohibited outbound effects in `code/tests/registry/test_recovery.py` (FR-004, FR-006, SC-002, SC-004).
- [ ] T048 Implement portable encrypted backup and isolated recovery, reconcile post-snapshot redactions and revocations with all applicable held effects, and verify before enabling access and workers in `code/deploy/registry/recovery.md` and `code/src/open_practice/registry/recovery.py` (FR-004, FR-006, SC-004).
- [ ] T049 Rehearse signup and setup owned by the alpha.1 session, followed by the exact alpha.2 upgrade, stable bound identifiers, explicit registrar smoke, setup-only and cross-practice denial. Attach hosted evidence and running digest in `spec/specs/002-patient-registry/quickstart.md` (FR-013, SC-005).
- [ ] T050 Complete the implementation security review, risk dispositions, all RED/GREEN and audit evidence, data gate and implementation-to-test trace before merge in `spec/specs/002-patient-registry/security-review.md`, `spec/security/risk-analysis.md` and `spec/specs/002-patient-registry/traceability.md` (FR-004, FR-006, SC-001–SC-005).
- [ ] T051 Land the accepted spec and code and update assembly gitlinks, pins and applicable workflow refs together. Run assembly validation and verify hosted smoke and recovery against that precise alpha.2 candidate. Record reviewer and release owner approval, then record source bundle manifest and checksums after approved publication in `spec/openspec/changes/define-mvp-practice-foundation/closure-evidence.md` (SC-001, SC-004, SC-005).

## Dependencies and parallel execution

- Setup T001–T003 establishes the bench. T004 and T005 can proceed separately once the scope and toolchain are known. Shared RED tests T006–T008 can be authored in parallel. Their GREEN checks gate UI and domain acceptance.
- US1 uses the shared foundation. US2 implements the common authority and scope rules for sensitive decisions. US3 needs the US1 records and US2 decision controls. US4's RED tests can be prepared before US3 finishes. Its hard-delete GREEN acceptance needs the active and historical identity guards from US3.
- Within each story, parallel-marked tests write separate files. Use separate team worktrees if parallel edits need the common API, role permissions or DocTypes. Finish review and commit-boundary tests before enabling any protected UI action.
- T044 can start with fixtures once shared scope is stable. T049 needs the accepted alpha.1 candidate and all relevant registry tests. Recovery work can proceed separately once the registry audit model is ready. Final security and release checks wait for the standalone and integrated runs.

Deliver the independently testable staff registration increment first. Alpha.2 acceptance requires all four user stories, the protected integration and recovery cases, and the release gates. Signup and onboarding remain with their existing session.
