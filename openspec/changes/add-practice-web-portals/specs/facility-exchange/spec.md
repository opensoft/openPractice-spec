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

### Requirement: FX-03 Limit clinical inputs for scheduling
For v0.3.0 openPractice SHALL define a versioned scheduling input from openChart or an explicitly authorized connected EHR via openHealthHub. Require a verified patient and practice link, permitted purpose, source, revision, observation time, freshness and units. Accept only approved facts needed for a duration or follow-up window. Keep clinical records with the EHR and appointments with openPractice. Exercise this interface with synthetic data only. Neither an EHR link nor local customer status authorizes export to openCRM or a mapping service.

#### Scenario: A stale duration arrives after an override
- **WHEN** the provider has specified 30 minutes and the hub returns an older 15-minute estimate
- **THEN** keep the override and record the conflict. A missing route or uncertain identity sends the estimate for fallback or review without disclosing records or changing the live itinerary.
