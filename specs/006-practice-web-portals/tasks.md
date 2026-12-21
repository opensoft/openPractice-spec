# Implementation tasks · Feature 006

[Scope](spec.md) · [Interfaces](plan.md) · [Local results](quickstart.md) · [Release cases](../../releases/v0.3.0.md)

## Foundation

- [x] T001 Record the three independent stories, shared boundaries and synthetic examples in spec.md and plan.md.

## Three parallel slices

- [x] T002 [P] [US1] Exercise independent grants, enrollment replay, expiry, withdrawal, staff uniqueness and context switching in tests/patient_portal/test_accounts.py.
- [x] T003 [P] [US2] Test consecutive family search, contested capacity, retry and per-site requests in tests/test_group_scheduling.py.
- [x] T004 [P] [US3] Test directed travel, route comparison, outstanding work and coverage prices in test_rounds_simulator.py.
- [x] T005 [US1] Implement the verified-identity boundary, intake and My Accounts in patient_portal/accounts.py.
- [x] T006 [US2] Implement atomic in-memory family booking, roster requests and capacity proposals in group_scheduling.py.
- [x] T007 [US3] Implement the offline rounds simulator, duration and territory estimates and financial examples in rounds_simulator.py.
- [x] T008 [US1] [US2] [US3] Connect synthetic identities, scheduling and route comparison in a local-only walkthrough. Exercise the combined flows and record limitations.

## Source candidate deliverables

- [x] S01 [US1] Define [access, proof, relationship and guest boundaries](contracts/access-v1.md) for 030-01 through 030-04.
- [x] S02 [US2] Define [booking, occurrence, closeout and Rebalance behavior](contracts/calendar-v1.md) for 030-05 through 030-08.
- [x] S03 [US3] Define [territories, disclosure, pricing and scheduling inputs](contracts/planning-v1.md) for 030-09 through 030-11.
- [x] S04 Record the [local source results](../../releases/v0.3.0-evidence.md) and [installation and recovery criteria](release-handoff.md) separately from installed acceptance.

## Next integrations

- [ ] T009 [US1] Reconcile Feature 003 decisions and v0.2.1 identity work. Verify invitation, recovery, matching, authorized representation, account administration and audit against persistent practice records (030-01–04).
- [ ] T010 [US2] Integrate Session Desk holds, per-resource transactions, changes to existing groups, recurring plans, deadlines, transfers, reminders, mobile rounds and closeout (030-05–06).
- [ ] T011 [US3] Connect authorized travel and observed timing, parallel clinicians, dated skills, shared equipment and rolling weekly Rebalance with revision checks (030-07–08).
- [ ] T012 [US3] Compare territories, hiring and competing prospects with accepted collections and service agreements (030-09–10).
- [ ] T013 Verify openCRM and openHealthHub permission boundaries, all billing visibility combinations, optional connector outages, security review and a rollback rehearsal with synthetic practices (030-03–04, 030-10–11).
- [ ] T014 Run the eleven release cases on the selected integrated candidate and record each result with reviewer and revision. Keep Test 16 evidence independent.
