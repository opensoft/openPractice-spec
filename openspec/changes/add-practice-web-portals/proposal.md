# One login, family care and facility rounds

**Proposed for review, revised December 19, 2026.** [Release plan](../../../releases/portal-roadmap.md) · [Design](design.md) · [Acceptance checklist](tasks.md)

## Why

A mother should be able to register herself and three children and book one trip to the practice. A facility coordinator should be able to select residents who need visits without knowing a provider's schedule. The practice needs to know which visits fit, how much travel they require and what it costs to guarantee coverage even if nobody books.

## What changes

- **v0.3.0** introduces one practice-branded **Login**, verified registration and **My Accounts** for patients, representatives, facilities and staff. Group scheduling supports consecutive family appointments and flexible rounds. The practice plans routes, reviews weekly Rebalance proposals and evaluates staffing, facility opportunities, profitability and coverage prices.
- **v0.3.1** turns reviewed terms into dated facility agreements. It covers service allocations, per-round fees or retainers, monthly statements, payment reconciliation and margin monitoring.
- Ruling 32, [amended December 19](https://github.com/opensoft/openPractice-spec/pull/179), governs both milestones. Use openCRM for patient and facility relationships. Keep access, scheduling, billing and facility onboarding in openPractice.
- Both portals can operate without a connected EMR. Define the optional exchange now. The first facility roster pilot stays in v0.4.0, with additional approved routes in v0.5.0.

## Capabilities

### New capabilities

- [practice-web-portals](specs/practice-web-portals/spec.md) covers the shared entry, account switching, family registration and site access.
- [practice-relationships](specs/practice-relationships/spec.md) applies the Party model and sets openCRM responsibilities.
- [group-scheduling](specs/group-scheduling/spec.md) covers family appointments, facility demand and individual visit outcomes.
- [rounds-planning](specs/rounds-planning/spec.md) covers provider capacity, routes, learned estimates and Rebalance.
- [territory-planning](specs/territory-planning/spec.md) covers recruitment, facility discovery, economics and simulation.
- [facility-billing](specs/facility-billing/spec.md) covers splits, disclosure, coverage pricing, agreements and invoicing.
- [facility-exchange](specs/facility-exchange/spec.md) defines the optional openHealthHub interface.

### Modified capabilities

This extension supersedes the earlier two-link design in this proposal. It preserves the [approved Feature 003 journeys](../../../specs/003-patient-portal/spec.md) for a patient acting for themselves. Self-registration and acting for another person are new paths with separate acceptance. Preserve the original signed-off requirements and guest links.

## Impact

[Feature 006](../../../specs/006-practice-web-portals/spec.md) coordinates implementation with Feature 003. Test 16 evidence covers only the patient journeys exercised. Verify delegation, facility, scheduling, financial and integration behavior independently. The [v0.2.0 acceptance plan](../../../releases/v0.2.0.md), published contracts and assembly pins stay unchanged. No live connector, outreach, billing, clinical action or release is authorized by this proposal.
