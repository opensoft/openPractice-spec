# Portal delivery and acceptance

This is proposed work. Track the [patient baseline](../../../specs/003-patient-portal/tasks.md) and the facility scenarios separately. Follow the [milestone dependencies](../../../releases/portal-roadmap.md).

## 1. Decisions and interfaces

- [ ] 1.1 Review the [design and visibility matrix](design.md) with the practice, facility, billing and privacy owners. Record allowed roles, fields, service periods, retention and approval authority.
- [ ] 1.2 Map the existing identity, visit, money and guest-link decisions to this extension. Record the versioned API views and unavailable states without overriding pending decisions.
- [ ] 1.3 Define synthetic fixtures for two practices, an ALF with two sites, a hospital, a transfer, a shared email address, separate staff roles and a mixed charge.

## 2. Patient portal

- [ ] 2.1 Test and implement WP-01 practice branding, website entry, separate sign-in contexts and accessible mobile navigation.
- [ ] 2.2 Test and implement WP-02 scoped past and upcoming visits, preparation, calendar, practice help and the independent HealthLinc link.
- [ ] 2.3 Test and implement authorized balances, statements and receipts. Verify unavailable and zero amounts, restricted documents and revoked access against [the patient scenarios](specs/practice-web-portals/spec.md).
- [ ] 2.4 Record patient acceptance alongside Test 16. Include the existing Feature 003 dependencies and independent browser checks.

## 3. Facility portal and basic billing

- [ ] 3.1 Test and implement WP-03 named memberships, service relationships, authorized sites, roster and calendar views.
- [ ] 3.2 Test WP-04 discharge, transfer and revoked employee access on open sessions, downloads and historical invoices.
- [ ] 3.3 Implement FB-01 fixed service allocations for each party and all combinations. Reconcile holds, adjustments and repeated confirmations.
- [ ] 3.4 Implement FB-03 and FB-04 server-side visibility and audit decisions. Check all 16 switch combinations with and without qualifying user and patient grants.
- [ ] 3.5 Run [facility billing scenarios](specs/facility-billing/spec.md) across screens, APIs, exports and documents. Verify hidden totals, unchanged guarantor and unchanged payables. Record separate facility acceptance.

## 4. Contracts and consolidation

- [ ] 4.1 Implement FB-02 dated contract rules, exceptions and deterministic rounding. Test conflicting rules and rates changing mid-month.
- [ ] 4.2 Reconcile monthly statements, corrections, credits and payment allocations to each authorized facility account. Verify a site's invoice cannot reveal another site's amounts.

## 5. Optional exchange

- [ ] 5.1 Define FX-01 source mappings, purpose, permissions, supported versions and rollback. Verify both web experiences with all connectors disabled.
- [ ] 5.2 After separate pilot approval, exercise [FX-02](specs/facility-exchange/spec.md) with synthetic admission, transfer, discharge, duplicate, stale, outage and manual-reconciliation cases.
- [ ] 5.3 Verify connector-specific isolation, replay, access withdrawal, monitoring and rollback before admitting any additional EMR. Confirm no direct route changed.
