# Practice website portals

## ADDED Requirements

### Requirement: WP-01 Provider website entries
A provider SHALL be able to link Patient Login and Facility Login to a mobile and keyboard accessible web app with the provider's name, logo and contact details. The openPractice API SHALL verify the signed-in identity, practice, role and requested record independently of the entry URL. Both journeys SHALL work without HealthLinc installation or an EMR connection.

#### Scenario: A provider adds two links to an existing site
- **WHEN** a visitor follows either link
- **THEN** the portal shows the correct practice and sign-in path without passing patient data or credentials through the website
- **AND** switching links alone grants no additional access.

### Requirement: WP-02 Patient visit and account view
After verification under PP-01 and PP-02, a patient SHALL see only their own practice-scoped past and upcoming visits, dates, local times and zones, provider, location or modality, status, permitted preparation details, calendar action and practice contacts. The portal SHALL offer authorized bills, balances, issued statements, payments and receipts under PP-04 and PP-05. It SHALL preserve the separate HealthLinc link. Both web views SHALL exclude clinical records and private clinical descriptions.

#### Scenario: Two patients share an email address
- **WHEN** one signs in and opens a previous visit and a statement
- **THEN** the patient sees only their own authorized information and cannot retrieve the other person's record or a restricted combined document by a direct URL.

#### Scenario: Billing is temporarily unavailable
- **WHEN** the patient can still retrieve appointments
- **THEN** dates and contact options remain available and the portal distinguishes unavailable billing from an actual zero balance.

### Requirement: WP-03 Facility roster and coordination
The practice SHALL authorize individual facility users by organization, site, role and effective dates. The roster SHALL include all and only patients with an active, verified relationship to that facility site whom the selected practice serves at that site. The facility view SHALL show authorized patient identifiers, room when permitted, relevant visit dates, provider and status, with a site calendar. Roles for user administration, coordination, scheduling, finance and audit SHALL be independently assignable within the practice's grants.

#### Scenario: One ALF works with two practices
- **WHEN** a coordinator opens the roster for practice A and site East
- **THEN** residents served only by practice B, residents at West and unrelated clinic visits are absent from search, counts, lists, exports and direct reads
- **AND** the administrator cannot grant a site or role the practice has withheld.

#### Scenario: A small hospital pays for some visits
- **WHEN** a scheduling-only employee opens a patient's calendar
- **THEN** the employee sees authorized visits without financial information, whether or not the hospital owes money.

### Requirement: WP-04 Transfers, discharge and revocation
The API SHALL enforce the current service period and named membership on every read and download. It SHALL restrict visit history to authorized service periods. Ending a link SHALL stop roster access at the effective time, including in previously opened sessions. Prior invoices SHALL require independent, current financial authority.

#### Scenario: A resident moves from East to West
- **WHEN** East's service period ends and West's starts
- **THEN** East loses roster and future-visit access, and West sees only its authorized period
- **AND** an East billing user can retrieve an authorized historical facility invoice without regaining roster access.

#### Scenario: A facility employee leaves
- **WHEN** the membership is revoked while the user has an open tab
- **THEN** the next refresh, export or previously obtained document link returns no protected data and the old view is cleared.
