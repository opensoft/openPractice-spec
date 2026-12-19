## ADDED Requirements

### Requirement: Link a verified partner identity to an existing staff account

The home realm SHALL require fresh proof of the existing home identity, authentication at an approved external provider and explicit confirmation by the same user. It SHALL bind an external issuer and subject to at most one home user. Linking SHALL preserve the existing application user, roles and history.

#### Scenario: A clinician uses different email addresses
- **WHEN** a clinician with an existing practice login confirms both identities through Connected Logins
- **THEN** signing in by either approved route resolves the same local user, with the same eligible practices, appointments and audit history

#### Scenario: Ambiguous ownership or an interrupted link
- **WHEN** an email matches without proof, the identity changes during confirmation, the attempt expires or another account already holds the link
- **THEN** no access, new user or reassignment results, and a conflict reveals no other user's details

#### Scenario: A confirmation reply is lost
- **WHEN** the same user retries the original confirmation after the reply is lost
- **THEN** the original decision is recovered without creating a duplicate binding

### Requirement: Authorize each application launch independently

An eligible user with a current brokered sign-in SHALL be able to enter openPractice from the approved partner app. Only a clinician with active provider membership SHALL be able to continue into the connected openChart site for the selected practice. Each application SHALL verify identity, required assurance and current access independently.

#### Scenario: A clinician switches offices
- **WHEN** a clinician with two authorized practices launches each practice's chart in turn with sufficient authentication assurance
- **THEN** each launch opens the assigned site without another password prompt and reuses the correct local clinician identity
- **AND** returning to openPractice restores only an authorized context

#### Scenario: A staff member lacks clinical authority
- **WHEN** a staff member without provider membership signs in through a linked external account
- **THEN** the allowed staff workspace opens and access to the clinician workspace is denied
- **AND** linking confers no billing, administration, signing, delegation or patient access rights

#### Scenario: A practice removes membership
- **WHEN** a grant is withdrawn while a workspace is open
- **THEN** the next protected request and any pending launch for that practice are refused, while independent current grants remain usable

### Requirement: End a connection safely

The system SHALL require reauthentication and a verified remaining recovery method before unlinking. It SHALL invalidate affected sessions and pending launches, preserve business records and audit link, unlink, denied access and recovery decisions without credentials, tokens or patient data.

#### Scenario: Disconnect the partner account
- **WHEN** the user disconnects the partner account and signs in again
- **THEN** the external route no longer admits that user and the verified home route resolves the original user without changing existing records

#### Scenario: A provider is unavailable or the user signs out
- **WHEN** the provider is unavailable, the asserted identity is no longer active or a participating session has ended
- **THEN** the affected path grants no unverified access and displays a recovery option without a redirect loop
