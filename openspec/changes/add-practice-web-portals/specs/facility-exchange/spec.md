# Optional facility exchange

## ADDED Requirements

### Requirement: FX-01 Independent portals and approved routes
Both portals SHALL use the openPractice API without requiring a hub or EMR. A later facility EMR connection SHALL use a separately authorized, versioned openHealthHub route for a specific practice, facility, source, recipient, purpose and data set. Existing direct openChart connections SHALL remain unchanged unless separately approved. The hub SHALL NOT grant portal access, assign responsibility, book a visit, issue an invoice or submit a claim.

#### Scenario: The facility has no EMR connector
- **WHEN** practice staff verify a service relationship manually
- **THEN** authorized staff can use the roster, visits and billing views without any external exchange or access to a clinical chart.

#### Scenario: A facility requests a new route
- **WHEN** a route lacks approval or its schema version differs from the accepted contract
- **THEN** exchange stops for that route while unaffected portal functions and existing direct connections continue.

### Requirement: FX-02 Reconcile roster updates
The first connector SHALL handle admissions, transfers and discharges using a source-scoped patient reference, practice and site mapping, event identity, source revision and effective time. openPractice SHALL verify the match and authority before applying a change. The system SHALL deduplicate retries, hold uncertain or conflicting matches for review and record the disposition. Send only the permitted fields or references required for the approved exchange.

#### Scenario: An external patient identifier is reused
- **WHEN** two facilities send the same local identifier or a patient match is ambiguous
- **THEN** the second message cannot link to the first site's patient by identifier alone, and unresolved matches grant no new access.

#### Scenario: A discharge arrives twice followed by an older admission
- **WHEN** openPractice confirms the discharge and receives a retry and a stale admission
- **THEN** the roster link closes once, no stale message restores it, existing invoices remain intact and future bookings are flagged for review without automatic cancellation.

#### Scenario: The exchange becomes unavailable
- **WHEN** the connector stops and staff continue with manual updates
- **THEN** the portal identifies stale data, withholds any access it cannot confirm and reconciles later events against manual changes before applying them.
