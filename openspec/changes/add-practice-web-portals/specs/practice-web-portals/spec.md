# One login and scoped accounts

## ADDED Requirements

### Requirement: WP-01 One entry for every role
The provider website SHALL offer one **Login** link to a mobile and keyboard accessible app with practice branding and contact details. A new user SHALL be able to register, verify their email and sign in before choosing a role. Neither registration nor email ownership grants practice, patient or facility access. The link SHALL contain no protected identifiers or credentials. HealthLinc and a connected EMR SHALL be optional.

#### Scenario: First visit without an invitation
- **WHEN** a new visitor registers and signs in through Login
- **THEN** My Accounts offers Add Login without requiring an existing patient, employment or facility record
- **AND** no role or record is inferred from the email domain.

### Requirement: WP-02 One patient context per operation
For the current patient and practice, openPractice SHALL show only authorized past and upcoming visits, local times and zones, provider, location or modality, status, preparation, calendar action and practice contacts. Preserve PP-01 through PP-08 including staff invitations, book, reschedule, cancel, balance explanation, approved payment flow, statements, receipts, help, the HealthLinc link and the two independent guest links. Apply each operation's policy and representative permissions. The portals SHALL exclude private clinical descriptions and charts.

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


### Requirement: WP-05 My Accounts and Add Login
After authentication, My Accounts SHALL group all active authorized relationships under Patients, Facilities and Staff in any combination. **Add Login** links another verified relationship to the same identity. One identity MAY manage many patients and many facilities. The system SHALL enforce one-to-one binding between a staff identity and a login, including concurrent claims. Keep multiple practice assignments and staff roles on that one staff identity. Hide the staff choice after linking. Staff and facility roles require authorized matching and approval.

#### Scenario: A parent is also an employee and a coordinator
- **WHEN** the parent selects any of four patients, two facilities or their staff profile without signing in again
- **THEN** the active practice, site, role and subject are visible and every operation is authorized only in the selected context
- **AND** a second staff binding fails even by direct request, while authorized practice switching remains available.

#### Scenario: Switch away from staff
- **WHEN** a user switches from staff to a child's profile while a staff request is pending
- **THEN** private views and caches clear, the late response cannot populate the new context and staff privileges do not follow the user.

### Requirement: WP-06 Three ways to add patients
Add Login SHALL offer **Register a new patient**, **Link an existing patient** and **Accept an invitation**. A practice accepting self-registration SHALL support self, dependents or both in one reviewed submission without staff invitations. Permit confirmed reuse of address, contacts, emergency contact, subscriber, plan and guarantor with individual overrides. Keep identity, member ID, consent, confidential contact rules and one current guarantor per patient. Apply registry search-before-create and independent proof per person. A match SHALL NOT disclose, merge or bind a record automatically. Retrying SHALL preserve each person's outcome without duplicates. Practice settings govern new intake, family registration, verification or staff review and direct, request-only or staff scheduling.

#### Scenario: A parent registers four people
- **WHEN** a verified mother registers herself and three new children and retries after losing the response
- **THEN** there is one login, four distinct patient records, one reusable guarantor if confirmed and three independently verified or pending parent relationships
- **AND** the mother can instead register only the children without becoming a patient.

#### Scenario: An existing record needs review
- **WHEN** one child's identity may match an existing record while two others clear verification
- **THEN** only that child's request needs resolution, without revealing the existing record, and the other registrations can finish
- **AND** the practice can verify a link request or issue a scoped, expiring, revocable, single-use invitation under PP-01 and PP-02.

### Requirement: WP-07 Delegation follows the person and purpose
openPractice SHALL verify and audit the actor, subject, relationship, practice, evidence, effective period and granted operations for every delegated action. Allow multiple representatives per patient. Control viewing, scheduling, intake, documents, balances and payments separately. Review authority at expiry, guardianship change or transition to independent access. Recheck the binding on every use, including downloads. Shared contacts, kinship, guarantor status and household membership SHALL NOT grant access.

#### Scenario: Two representatives have different rights
- **WHEN** one parent can schedule and another can pay, or a caregiver manages an adult's appointments
- **THEN** each sees only their permitted operations for that patient and cannot infer other household records or balances
- **AND** revoking one person's authority stops existing sessions and links for that relationship without revoking the others.
