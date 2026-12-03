## ADDED Requirements

### Requirement: AS-01 Request signup with a work email

The dedicated synthetic QA site SHALL provide a shared sign-in and signup page for practice administrators with a work email field and a Next button. When Keycloak is disabled, Next SHALL show the same instructions explaining how returning users can continue to native Frappe sign-in and how eligible applicants can verify their work email. The guest response SHALL be the same for valid addresses.

#### Scenario: Start signup from the shared QA front door
- **WHEN** a guest submits an eligible work email
- **THEN** openPractice records a pending request and queues a verification message to that address

#### Scenario: Repeat a recent request or enter an existing User's address
- **WHEN** a guest resubmits an address before the resend interval or supplies an existing User's address
- **THEN** the response matches the normal accepted response
- **AND** no additional message is queued and existing access is unchanged

#### Scenario: Sign in as a returning practice administrator
- **WHEN** an existing practice administrator enters their work email, selects Next, and chooses password sign-in
- **THEN** the native Frappe sign-in form uses the email entered in the same browser tab
- **AND** successful sign-in opens New Practice

### Requirement: AS-02 Confirm control of the mailbox

Verification SHALL require an explicit confirmation using a single-use, expiring token. Reissue SHALL invalidate the previous token. Signup SHALL enforce guest rate limits and per-address email quotas. The request register SHALL store only the current token digest and SHALL clear it on successful verification.

#### Scenario: Open and confirm a valid link
- **WHEN** a recipient opens a valid link
- **THEN** the request stays pending until the recipient confirms
- **AND** confirmation marks the request verified exactly once

#### Scenario: Use an expired, replaced, or already used link
- **WHEN** the recipient confirms with an expired, replaced, or consumed token
- **THEN** the request's verification and invitation state stays unchanged

### Requirement: AS-03 Issue the native invitation when Keycloak is disabled

Only a QA operator SHALL issue an invitation from a verified request. The invitation SHALL use the site's native Frappe welcome and password setup flow. A successful issue SHALL record the operator and SHALL create one Website User with only the practice setup role assigned by signup. A successful first sign-in through the invitation SHALL open New Practice.

#### Scenario: Invite and sign in as a newly verified administrator
- **WHEN** an operator invites a verified address with no existing account and the invitee completes Frappe password setup
- **THEN** the invitee arrives signed in at New Practice and can begin authorized practice setup

#### Scenario: Repeat, issue early, or encounter an existing account
- **WHEN** an invite request is repeated, targets an unverified request, or finds a User already present
- **THEN** no duplicate account or additional grant is created
- **AND** a guest and an ordinary practice administrator cannot issue invites

### Requirement: AS-04 Keep the first release isolated to synthetic QA

The public signup and invitation endpoints SHALL be disabled by default. A site enabling them SHALL be dedicated to synthetic QA. A signup SHALL confer neither production membership nor patient, scheduler, or billing privileges. Practice onboarding SHALL remain independently authorized.

#### Scenario: Attempt to use signup on an unconfigured site
- **WHEN** a guest loads the shared entry page or calls a signup endpoint on a site without the required QA configuration
- **THEN** signup is unavailable and no email or user is created

#### Scenario: Try to use operations as an invited signup user
- **WHEN** a newly invited administrator opens New Practice and then tries to access the signup register or operational patient or billing APIs
- **THEN** New Practice is available and protected register and operational APIs deny access

### Requirement: AS-05 Connect the shared QA entry to Keycloak

When the synthetic QA Keycloak integration is enabled and domain-first signup is disabled, Next SHALL send the browser to the configured QA issuer. The work email SHALL be a login hint. The callback SHALL validate the issuer, audience, signature, expiry, nonce, and single-use browser state and use PKCE. The local account SHALL be linked by issuer and subject through an explicit migration or invitation. A verified email alone SHALL grant no existing account access.

#### Scenario: A linked administrator signs in

- **WHEN** a linked administrator selects Next and signs in through Keycloak
- **THEN** openPractice opens Home with that administrator's existing practice and permissions, or New Practice if setup is still needed

#### Scenario: An invited administrator accepts

- **WHEN** a Keycloak user whose verified work email matches an approved, unexpired invitation accepts it
- **THEN** openPractice consumes the invitation, creates one setup-only account, binds the identity and opens New Practice

#### Scenario: A signed-in identity lacks an access grant

- **WHEN** a Keycloak identity has no account link or valid invitation
- **THEN** the identity can request approval with its verified work email
- **AND** openPractice grants no local session, setup access, or operational access

#### Scenario: The operator pauses new access requests

- **WHEN** the QA operator disables signup and leaves Keycloak enabled
- **THEN** linked administrators can still sign in through Keycloak
- **AND** openPractice denies native password sign-in for linked users and pauses new requests and invitation acceptance

### Requirement: AS-06 Route new QA signup by practice domain

With domain-first signup enabled on synthetic QA, openPractice SHALL check the normalized work email domain for a practice association before initiating Keycloak. An existing account or associated domain SHALL use the existing Keycloak path, with an exception for a setup-only account explicitly enrolled in email-link sign-in. Domain association SHALL confer no practice membership.

#### Scenario: Enter an email at an associated practice domain
- **WHEN** a guest enters a work email whose domain is associated with an existing practice
- **THEN** openPractice starts Keycloak for that email
- **AND** access to the practice still requires membership or an invitation

#### Scenario: Register a verified domain for an existing practice
- **WHEN** a QA operator confirms the existing practice’s right to use the domain and registers it
- **THEN** openPractice records the domain for the practice if it matches the administrator’s work email and has no other association
- **AND** a new address at that domain follows Keycloak sign-in

#### Scenario: Verify a work email from an unassociated domain
- **WHEN** a new prospect enters a work email at an unassociated domain
- **THEN** openPractice queues an expiring verification link before any Keycloak redirect
- **AND** confirmation consumes the link, creates one setup-only account, and signs the prospect in at New Practice without an operator invitation

#### Scenario: Replay a link or encounter a new domain association
- **WHEN** someone confirms an expired, replaced or consumed link, or tries to create an account after the domain was associated
- **THEN** no account or session is created through that link

#### Scenario: Return to a practice created through the email link
- **WHEN** the same still-eligible setup account returns
- **THEN** the mailbox holder can request and confirm another link to reopen their setup
- **AND** a Keycloak-linked, disabled or elevated existing account cannot sign in through the signup email link

### Requirement: AS-07 Show Practice Home and complete first setup

The QA home route SHALL show My Practice for a signed-in owner or member, using only their authorized practices. A signed-in setup administrator without an accessible practice SHALL see Start setup. A signed-out visitor SHALL be offered Start now. Other roles SHALL retain their existing access checks.

#### Scenario: Returning owner or member opens Home
- **WHEN** an existing user signs in and visits Home
- **THEN** Home shows the selected authorized practice in the practice dashboard and links to the tools they can access
- **AND** users with multiple authorized practices can switch between them
- **AND** practice Home does not show session records or totals from outside the selected practice

#### Scenario: New prospect creates the first practice
- **WHEN** the prospect confirms the work-email link from an unassociated domain
- **THEN** New Practice shows step one complete and opens step two for the office and legal entity details
- **AND** step three lets the prospect review and edit those details before explicitly creating the practice
- **AND** a successful save opens My Practice without an operator invitation or a required openHR connection
