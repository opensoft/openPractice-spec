# MVP stabilization, staff SSO, chart handoff and portals

**Proposed for review, December 19, 2026.** [codeXfactory Releases](https://codexfactory.opensoft.dev/portfolio/#/releases/openpractice) owns scheduling and promotion decisions. These milestones leave the [v0.2.0 Practice MVP](v0.2.0.md), its three gates and its published source unchanged.

[v0.2.1](v0.2.1.md) stabilizes the MVP and adds the optional native openChart handoff from Test 14. [Test 17](v0.2.1.md#test-17) covers Keycloak account linking and single sign-on for staff and clinicians. The first portal milestone remains [v0.3.0](v0.3.0.md).

In v0.3.0 a practice adds one **Login** to its website. People choose their authorized accounts after signing in. Facilities identify residents who need a visit. The practice finds eligible providers and routes and compares the cost of guaranteeing coverage. The next milestone applies approved agreements to actual services.

| Proposed version | What becomes usable | Evidence for a release decision |
| --- | --- | --- |
| [v0.2.1](v0.2.1.md) | Stabilize onboarding, staffing, booking and billing. Add optional native openChart handoff and Keycloak account linking and single sign-on (SSO) for staff and clinicians. | Rerun P01–P08, upgrade and restore from v0.2.0. Repeat Test 14 on the selected pair. Run Test 17 with two isolated Keycloak realms and synthetic users. Verify account reuse, scoped launches, revocation and recovery. |
| [v0.3.0](v0.3.0.md) | One login for patients, representatives, facilities and staff. Register families, book groups and plan ALF rounds from rosters. Use openCRM for patient and facility relationships. Route with learned times and weekly Rebalance. Model territories, recruitment, unserved ALFs, profitability and coverage fees. | Verify delegation, transfers, split billing and disclosure limits without an EMR. Fit multiple providers, test the openHealthHub interface and simulate fees at zero visits. |
| [v0.3.1](v0.3.1.md) | Activate approved dated rates, percentages and exceptions. Bill guaranteed coverage per round or by monthly retainer. Consolidate facility invoices, allocate payments, correct charges and monitor actual margins against contract terms. | Reconcile zero visits, missed rounds, a mid-month change, payment retries, credits and refunds. Prevent duplicate coverage and clinical charges. Keep renewals subject to approval. |
| v0.4.0 | One approved facility EMR pilot through openHealthHub for roster synchronization. | Verify identity matches, admissions, transfers, discharges, duplicate and out-of-order messages, outage recovery and route rollback. |
| v0.5.0 | Further facility EMR connectors and approved interoperability workflows. | Verify each connector's mapping, permissions, delivery and recovery independently before enabling it. |

## Scope and sequencing

- Test 14 established the native handoff on one isolated synthetic pair. Requalify the actual v0.2.1 pair before release. The direct connection works without openHealthHub. Facility EMR pilots remain a later milestone.
- Test 17 verifies an existing user’s sign-in methods. Each application still checks its own permissions. Patient, representative and facility account selection remains in v0.3.0.
- [Ruling 32](https://github.com/opensoft/openPractice-spec/pull/179) assigns patient and facility relationship management to openCRM. A prospect can remain a lead. Every patient and every serviced facility is a customer of the practice. Registration, grants, onboarding, operational scheduling and billing remain in openPractice.
- v0.3.0 includes core group scheduling, standing and on-demand rounds, itinerary and capacity planning, territory and recruitment recommendations, ALF discovery and internal pricing simulations. v0.3.1 requires accepted agreement terms and actual delivery evidence before invoicing. Neither milestone activates a live exchange.
- The first portal milestone depends on the [Feature 003 decisions](../specs/003-patient-portal/tasks.md) relevant to the exposed journeys. Keep Test 16 patient evidence and facility acceptance separate. The patient portal retains its existing scheduling, payment and guest-link requirements. Those actions require their own accepted interfaces and tests.
- An ALF or hospital can owe all, some or none of a charge. The treating practice controls additional financial disclosures to eligible facility users. Each additional category starts hidden. The [worked example](../openspec/changes/add-practice-web-portals/design.md#who-sees-the-money) illustrates a mixed service.
- The [proposal](../openspec/changes/add-practice-web-portals/proposal.md) and [delivery checklist](../openspec/changes/add-practice-web-portals/tasks.md) define planned work. Separate approvals govern any pilot, live financial activity, change to openChart routing or release promotion.
