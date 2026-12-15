## ADDED Requirements

### Requirement: Open the selected practice
My Practice SHALL offer Open openChart only to a signed-in user with an accepted provider membership and linked Keycloak identity at the selected connected practice.

#### Scenario: A clinician works at two practices
- **GIVEN** the provider has signed in once and both practices have their own connected chart site
- **WHEN** the provider opens the first practice, returns, switches practices and opens the second
- **THEN** each click opens the authenticated workspace on the corresponding chart site
- **AND** neither launch displays a login form or asks for credentials again
- **AND** Return to My Practice restores the selected practice while access is current

#### Scenario: Ownership alone
- **WHEN** a practice owner without provider membership views the dashboard
- **THEN** the owner cannot launch a clinician session for that practice

### Requirement: Confirm identity and current practice membership
Each chart site SHALL verify the provider through Keycloak and its assigned practice before granting a local clinician role. The launch SHALL confer no billing, administrative or signing privileges.

#### Scenario: Returning clinician
- **WHEN** a provider launches the same site again
- **THEN** the same local clinician identity is reused

#### Scenario: Access withdrawn
- **WHEN** accepted membership is removed
- **THEN** the provider cannot launch that practice or continue to view its protected workspace
- **AND** access to a second practice with current membership remains available

#### Scenario: Inactive or changed identity
- **WHEN** Keycloak lacks an active sign-in or returns a different subject from the linked practice identity
- **THEN** the application stops without opening the protected workspace or repeating a login prompt
