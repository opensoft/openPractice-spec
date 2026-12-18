# Patient and facility portal roadmap

**Proposed sequence for review · December 18, 2026.** Dates and promotion decisions belong in [codeXfactory Releases](https://codexfactory.opensoft.dev/portfolio/#/releases/openpractice). These proposals leave the [v0.2.0 Practice MVP](v0.2.0.md), its three gates and the published source candidate unchanged.

A provider adds two links to its website. Patients can check their own visit dates and bills without installing an app. A facility can see the residents the provider serves there and the charges assigned to the facility. HealthLinc remains the patient app. The web portals use the openPractice API and work independently of the facility's EMR.

| Proposed version | What becomes usable | Evidence for a release decision |
| --- | --- | --- |
| v0.3.0 | Patient and Facility Login, nonclinical visit history and upcoming appointments, patient statements and receipts, facility rosters, calendar and account views. Basic per-service splits and practice-controlled visibility. Define the openHealthHub interface. | Demonstrate patient and facility journeys separately with synthetic data. Test transfer, staff revocation, a three-party bill, withheld totals and operation with no connector. |
| v0.3.1 | Dated facility rates, percentage rules, patient exceptions, monthly consolidated invoicing, payment allocation and corrections. | Reconcile every line to a single charge, including a mid-month rate change, a refund and a repeat payment confirmation. |
| v0.4.0 | One approved facility EMR pilot through openHealthHub for roster synchronization. | Verify identity matches, admissions, transfers, discharges, duplicate and out-of-order messages, outage recovery and route rollback. |
| v0.5.0 | Further facility EMR connectors and approved interoperability workflows. | Verify each connector's mapping, permissions, delivery and recovery independently before enabling it. |

## Scope and sequencing

- The first portal milestone depends on the [Feature 003 decisions](../specs/003-patient-portal/tasks.md) relevant to the exposed journeys. Keep Test 16 patient evidence and facility acceptance separate. The patient portal retains its existing scheduling, payment and guest-link requirements. Those actions require their own accepted interfaces and tests.
- An ALF or hospital can owe all, some or none of a charge. The treating practice controls additional financial disclosures to eligible facility users. Each additional category starts hidden. The [worked example](../openspec/changes/add-practice-web-portals/design.md#who-sees-the-money) illustrates a mixed service.
- The [proposal](../openspec/changes/add-practice-web-portals/proposal.md) and [delivery checklist](../openspec/changes/add-practice-web-portals/tasks.md) define planned work. Separate approvals govern any pilot, live financial activity, change to openChart routing or release promotion.
