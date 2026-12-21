# Release evidence and handoff

This checklist tracks decisions and proof for [one proposed change](proposal.md). Track implementation in [Feature 006](../../../specs/006-practice-web-portals/tasks.md) and coordinate with [Feature 003](../../../specs/003-patient-portal/tasks.md). Record the candidate, reviewer, date and sanitized result separately for each case. No box is satisfied by a proposal or a simulator alone.

See the [source case record](../../../releases/v0.3.0-evidence.md) and [versioned interface plan](../../../specs/006-practice-web-portals/plan.md). These provide inputs to the checks below. Record separate installed evidence before checking them off.

## 1. Dependencies

- [ ] 1.1 Reconcile the [amended ruling 32](https://github.com/opensoft/openPractice-spec/pull/179) with the [relationship boundary](specs/practice-relationships/spec.md). Verify purpose, directions, identity matching, retries, revocation and offline operation before approving any connector.
- [ ] 1.2 Confirm the [design](design.md) with practice, facility, workforce, finance and privacy owners. Review representative proof, authority renewal, restricted routing, retention, permitted disclosures, audit and clinical boundaries.
- [ ] 1.3 Confirm Feature 003 invitation, scheduling, payment and guest-link policies separately. Record the affected versioned interfaces and unavailable states. Use synthetic practices, a multi-site ALF, a hospital, multiple providers and two households sharing a contact.

## 2. v0.3.0

- [ ] 2.1 [030-01–04](../../../releases/v0.3.0.md#who-can-do-what) Verify [Login and My Accounts](specs/practice-web-portals/spec.md), role isolation, the three enrollment paths, multiple delegates, site transfer, independent invoice access and openCRM ownership. Record Test 16 patient evidence separately from facility and representative acceptance.
- [ ] 2.2 [030-05–06](../../../releases/v0.3.0.md#can-the-practice-cover-the-requested-visits) Exercise [group scheduling](specs/group-scheduling/spec.md) with contention, partial review, recurrence, over-capacity requests, individual changes and provider closeout.
- [ ] 2.3 [030-07–08](../../../releases/v0.3.0.md#can-the-practice-cover-the-requested-visits) Check [round capacity and Rebalance](specs/rounds-planning/spec.md) with constrained staff, real interval overlaps, separate endpoints, stale travel, learned observations, protected visits and concurrent edits.
- [ ] 2.4 [030-09](../../../releases/v0.3.0.md#can-the-practice-cover-the-requested-visits) Compare [territories and financial simulations](specs/territory-planning/spec.md) for new coverage, competing sites and actual versus expected results. Verify no live changes or prospect messages.
- [ ] 2.5 [030-10–11](../../../releases/v0.3.0.md#financial-and-integration-boundaries) Test [splits, visibility and draft pricing](specs/facility-billing/spec.md) across screens, exports, files and APIs, with all switch combinations and missing grants. Verify [exchange isolation](specs/facility-exchange/spec.md) with synthetic routing and connectors disabled.

## 3. v0.3.1

- [ ] 3.1 [031-01–04](../../../releases/v0.3.1.md) Review dated service rules, agreement authority, overlapping compensation, calendar exceptions, zero visits, additional work and failures to cover.
- [ ] 3.2 [031-05–07](../../../releases/v0.3.1.md) Reconcile invoices, allocations, credits, refunds, retries, account boundaries, original terms and renewal estimates.

## 4. Later exchange

- [ ] 4.1 After separate pilot approval, exercise [FX-02](specs/facility-exchange/spec.md) for admission, transfer, discharge, stale and duplicate events, outage, manual recovery and rollback in v0.4.0.
- [ ] 4.2 Verify mapping, authorization, replay, monitoring, revocation and recovery independently per additional connection before enabling it in v0.5.0. Keep direct routes unchanged without separate approval.
