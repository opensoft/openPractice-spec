# Patient and facility web portals

**Proposed for review · 2026-12-18.** [Release roadmap](../../../releases/portal-roadmap.md) · [Design](design.md) · [Acceptance and delivery tasks](tasks.md)

## Why

A practice serving an assisted living facility (ALF) or a small hospital needs to show each person their visits and bills, while the facility needs a roster and its own accounts. A service location, a patient's guarantor and a person's permission to see an amount answer different questions.

## What Changes

- Give the provider two links for its website, Patient Login and Facility Login. Use one mobile web app with the provider's branding and the openPractice API. Keep HealthLinc as the patient app.
- Let verified patients see their own past and upcoming visits, practice contacts, outstanding amounts, issued statements and receipts.
- Let named facility users see patients served there by this practice. Limit scheduling and finance views independently by role, site, service relationship and dates.
- Divide charges among the facility, patient or guarantor, and insurance. Keep each balance separate. Let the treating practice choose which additional amounts eligible facility billing staff may see.
- Define the openHealthHub exchange boundary now. Offer facility EMR connections later, starting with a roster pilot. Both portals work without an EMR connection.

## Capabilities

### New Capabilities

- [practice-web-portals](specs/practice-web-portals/spec.md) adds the two website entries, patient visit history and facility access.
- [facility-billing](specs/facility-billing/spec.md) defines service allocations, financial visibility and invoices.
- [facility-exchange](specs/facility-exchange/spec.md) covers the optional openHealthHub connection and responsibility for incoming changes.

### Modified Capabilities

None. This proposal extends the [Feature 003 patient journeys](../../../specs/003-patient-portal/spec.md) without changing the approved PP-01 through PP-08 requirements or granting proxy access. Keep one current guarantor per patient under [PR-06](../define-mvp-practice-foundation/specs/patient-registry/spec.md).

## Impact

The proposed work affects the web client, provider configuration, patient registry, scheduling, financial records and exchange contracts. Keep one implementation handoff for this extension, coordinated with Feature 003. Retain separate evidence for patient and facility acceptance. Existing release pins, routes, financial authority, [v0.2.0 scope](../../../releases/v0.2.0.md) and approval decisions stay unchanged. This proposal enables no live data, deployment, payments or external traffic.
