# Feature 006 · One login, group scheduling and rounds planning

- **Feature branch** `006-practice-web-portals`
- **Created** 2026-12-19
- **Status** v0.3.0 source candidate for review

This is the single implementation handoff from [add-practice-web-portals](../../openspec/changes/add-practice-web-portals/proposal.md). The three efforts share [installation and recovery criteria](release-handoff.md) and remain independent of v0.2.1 stabilization. Preserve the [release acceptance plan](../../releases/v0.3.0.md), including independent patient and facility evidence.

## User scenarios and testing

### US1 · Manage a family and switch roles (P1)

One login can represent a parent, several patients, facility staff and one practice staff member. Each operation needs a clear subject and current authority.

1. Register a parent and three new children without invitations. Repeat with children only. A retry creates no duplicates and a pending request grants no access.
2. Confirm each relationship independently. Switch to one facility, then another, then a staff assignment. Each selection replaces the previous authority. Attempt to attach a second staff identity.
3. Withdraw one grant. The next operation fails for that subject and other authorized patients remain accessible.

**Independent test** Use one synthetic identity with distinct assignments, a second practice and two representatives with different permissions. Apply [WP-01 through WP-07 and CR-01 through CR-02](contracts/access-v1.md) to self-service, delegation, changes of site and openCRM follow-ups. Live proof and enrollment remain separate from the exercise.

### US2 · Schedule a family and request rounds (P1)

A household wants one trip. A facility wants to express demand without choosing a clinician. These groups require different confirmation policies.

1. Choose any authorized subset. Find a single provider, site and day for consecutive appointments. Fill one slot before confirmation. The family must be able to retry without losing or duplicating any booking.
2. Select residents from the site's roster. Submit twice without a provider or date. Count each need once, including an unresolved duration. A full segment still accepts requests.
3. Plan against Monday and Wednesday capacity. Keep on-demand Friday uncommitted until confirmed.

**Independent test** Use synthetic availability, a per-person permission check and duration estimates. Apply [GS-01 through GS-04 and RP-01](contracts/calendar-v1.md) through mobile closeout and follow-up. A family block is indivisible on confirmation. Unassigned round visits remain visible.

### US3 · Compare a provider's routes (P1)

The practice needs to see which residents fit once travel and site time are accounted for. A planner can compare a proposed order with the existing order without moving a visit.

1. Vary the authorized departure and return points, available minutes and site eligibility. Recompute stops, travel, overhead, remaining time and outstanding work.
2. Compare an observed duration with a default, an area shortage with usable capacity, and net collections with the cost of protected time.
3. Set a margin and price coverage when no patients attend. Keep proposals separate from signed agreements.

**Independent test** Supply synthetic directed travel times, visits and approved costs. Apply [RP-02 through RP-05](contracts/calendar-v1.md) and [TP-01 through TP-03, FB-01, FB-03 through FB-05, FX-01 and FX-03](contracts/planning-v1.md). A preview cannot change appointments, send offers or issue charges.

### Edge cases

Reject expired or conflicting grants and stale group confirmation. Distinguish missing estimates from zero. Preserve requests with no feasible provider or route. Do not expose another site's residents, provider home addresses or internal pricing in a facility view.

## Requirements

### Functional requirements

- **FR-01** One authenticated person can manage many separately authorized patient and facility relationships. A staff binding is unique in both directions. Customer, payer and staff status alone confer no patient authority.
- **FR-02** Only verified relationships may authorize scheduling. Show view-only family members separately from those eligible for scheduling. Recheck the complete group at confirmation and on retry. A changed grant requires a fresh search.
- **FR-03** Preserve separate appointments and one result per request. Adjacent windows can support consecutive visits when each visit fits an eligible window with the same clinician, site and day. Protect patient, provider and resource capacity.
- **FR-04** Collect outstanding needs per practice and site. Keep different requests for a resident distinct. Never assign that resident to two providers at the same time. Preserve unmet demand and distinguish requests from scheduled visits.
- **FR-05** Show the effect of driving, protected buffer and site time on visits that fit. Keep an existing stop visible when its visit duration is unknown. Respect site eligibility and preserve existing visits before fitting additional demand during Rebalance.
- **FR-06** Scheduling permission alone must not expose labor costs or pricing controls. Require coverage management authority to compare margins and charges. Calculate each quote from the unrounded cost of protected time. Keep recommendations separate from agreements or invoices.

- **FR-07** Preserve independent grants across withdrawal, recovery, transfer and discharge. Use one Party per practice for patient and facility relationships. Customer status cannot grant authority, consent or accounting identity.
- **FR-08** Match distinct occurrences to actual resource intervals. Maintain demand and separate contact, follow-up, documentation and billing outcomes through recurrence, skip, return and closeout.
- **FR-09** Compare eligible territories, hiring gaps and competing unserved facilities with versioned inputs. Require fresh review before accepting a changed schedule.
- **FR-10** Reconcile service shares independently of the four disclosure decisions. Use authorized duration facts only for scheduling. Keep unrelated operations available without connectors.

### Key entities

A login selects a dated grant for a practice, role, subject and optional site. A family block links patient appointments. A round request identifies a distinct resident need. A provider window determines capacity. A route and a coverage estimate are proposals.

## Success criteria

- **SC-01** A family of four can start with zero invitations. Each person has a distinct reviewed outcome. No operation succeeds with the wrong grant.
- **SC-02** Four visits of 30, 20, 20 and 20 minutes occupy 90 consecutive minutes. A contested block leaves zero new appointments and an exact retry returns the same four references.
- **SC-03** Two submissions of the same requests leave one entry per need. Unavailable Friday capacity contributes zero booked minutes.
- **SC-04** A 180-minute window with 15 minutes each of buffer and site overhead fits seven 15-minute visits with 45 minutes of travel and five with 65 minutes.
- **SC-05** At $405 protected cost and 25% margin, compare $540 per round with $2,340 monthly for 52 covered dates over twelve months at zero visits.

- **SC-06** Access changes stop subsequent delivery, including saved links and retries. Interrupted relationship operations cannot duplicate a task.
- **SC-07** Distinct follow-ups survive closeout. An obsolete proposal moves zero appointments. A combined 78-minute demand cannot consume a 60-minute opening.
- **SC-08** All 16 disclosure combinations protect restricted amounts and derived totals. A stale input cannot displace a valid manual duration.

## Assumptions

First delivery uses synthetic people, schedules, times and costs. No contact or clinical data is required. Follow [Feature 003](../003-patient-portal/tasks.md) for invitation, recovery, scheduling, payment and guest decisions. Follow [ruling 32](../../openspec/changes/define-customer-financial-data-boundaries/specs/customer-role-boundaries/spec.md) for openCRM contacts and the difference between a customer and a patient. Keep the [v0.3.1 agreement work](../../releases/v0.3.1.md) separate.
