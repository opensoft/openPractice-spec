## ADDED Requirements

### Requirement: PP-01 Staff invite a patient from the list or detail view

The system SHALL show **Invite to portal** to a staff member with invitation
authority on an eligible patient's row in the patient list or search results
and on the patient detail screen. Both entry points SHALL use the same
operation for the selected existing practice patient. Before sending, staff
SHALL confirm the patient and a current, authorized contact destination under
PR-05 and applicable communication permissions. When no permitted destination
exists, the system SHALL offer an assisted path and send nothing. Authorized
staff SHALL be able to see invitation status and reissue or revoke an
outstanding invitation. The workflow SHALL record the staff actor, scoped
patient, channel, time, and outcome in the protected audit trail.

#### Scenario: Staff issue an invitation from either entry point

- **WHEN** an authorized staff member selects **Invite to portal** from the
  patient's list row or detail screen and confirms a permitted destination
- **THEN** the system sends the same type of single-patient portal invitation
  and reports its status to authorized staff in both views

#### Scenario: Staff cannot invite across scope or restricted channels

- **WHEN** a staff member lacks invitation authority, the patient is outside
  the staff member's scope, or the selected channel is restricted
- **THEN** the system sends nothing and provides an appropriate safe outcome,
  with staff-assisted enrollment available for an eligible patient who has no
  permitted delivery destination

### Requirement: PP-02 Verified patients activate and access a single patient scope

The system SHALL issue an expiring, revocable, single-use invitation. Accepting
it SHALL require verified identity under the practice's approved process
before binding a patient sign-in to the invited patient and practice. The
system SHALL check the active binding and authorization for every protected
read, document download, or mutation. Reissued invitations SHALL invalidate
the prior outstanding invitation. Revoked, expired, consumed, or ineligible
invitations SHALL grant no new access. The system SHALL support assisted
recovery and auditable access revocation, and keep invitation credentials and
patient data out of general logs.

#### Scenario: Patient activates after verifying identity

- **WHEN** the invited patient accepts a valid invitation and completes
  identity verification
- **THEN** the system activates access scoped to that patient and practice
  and consumes the invitation once

#### Scenario: A shared inbox does not grant patient access

- **WHEN** someone opens an invitation sent to an inbox they share with the
  patient and cannot verify the invited identity
- **THEN** the system leaves the patient record and portal access protected

#### Scenario: An invitation is replaced or access revoked

- **WHEN** staff reissue or revoke a pending invitation, or revoke a patient's
  existing access
- **THEN** the former invitation cannot activate access, or the revoked binding
  can no longer access protected portal operations, as applicable

### Requirement: PP-03 Patients see the next appointment and can manage their appointments

The portal SHALL show the earliest confirmed upcoming appointment in the
patient's scope, with its date, time, time zone, practitioner, location or
modality, and current status. It SHALL show a clear empty state when there is
no confirmed upcoming visit. The portal SHALL let patients view their
appointments, book eligible slots, and reschedule or cancel appointments that
the owning scheduling rules allow them to manage. The system SHALL verify
availability, current authorization, and owning appointment policy when
committing changes. It SHALL retain the original booking until a reschedule
commits on the same visit thread. It SHALL record cancellation as a disposition
with audit history and apply the owning workflow's related financial handling.
The result SHALL distinguish confirmed changes, cancellations, and requests
pending staff action.

#### Scenario: A patient books or changes an eligible appointment

- **WHEN** a signed-in patient confirms an eligible new booking, reschedule,
  or cancellation
- **THEN** the owning schedule records one authorized outcome, the portal
  confirms it, and the next-appointment view reflects the current schedule

#### Scenario: The selected slot is taken during a reschedule

- **WHEN** the proposed slot becomes unavailable before confirmation or the
  owning workflow requires staff assistance
- **THEN** the original appointment remains booked, the system shows the
  actual outcome, and the patient can choose another eligible slot or contact
  the practice

#### Scenario: A cancellation requires staff approval

- **WHEN** a patient requests cancellation and the owning appointment
  workflow requires staff action
- **THEN** the portal shows the request as pending and preserves the active
  appointment until the owning workflow records a disposition

#### Scenario: An appointment change is retried

- **WHEN** a patient retries the same appointment action after an interrupted
  response
- **THEN** the system returns the original outcome or current request state
  without duplicating an appointment or its financial effects

### Requirement: PP-04 The portal shows the authorized balance and uses the approved payment flow

The portal SHALL display the current authorized patient-responsibility balance
and a plain-language explanation from the owning billing projection. It SHALL
show zero when the authorized balance is zero, and a distinct unavailable
state when the system cannot establish the balance or disclose it to the
patient. For an eligible amount owed, **Pay now** SHALL start the existing
Patient Money View checkout with the approved payment processor. The system
SHALL derive completion and posted amounts from the validated processor
outcome through the owning payment workflow. The portal SHALL keep card and
bank credentials out of openPractice.

#### Scenario: Payment confirmation arrives after checkout returns

- **WHEN** a patient returns from checkout before the owning payment workflow
  has validated the processor outcome
- **THEN** the portal shows a pending state and updates the displayed balance
  and receipt only after the confirmed event is recorded, once

#### Scenario: Patient has no access to a guarantor balance

- **WHEN** the balance belongs to another guarantor and the billing rules
  provide no patient-authorized projection
- **THEN** the portal offers billing help and discloses none of the restricted
  balance or guarantor data

### Requirement: PP-05 Patients can view and download authorized statements and receipts

The portal SHALL show and allow download of issued statements and recorded
receipts permitted by the patient's billing scope. Each access SHALL be checked
at the point of delivery, including direct document requests. The portal SHALL
serve the existing version and follow the owning workflow for replaced or
corrected documents. Viewing or downloading SHALL create no new statement or
receipt and SHALL preserve the original issue and audit history.

#### Scenario: A patient retrieves an existing document

- **WHEN** a signed-in patient requests an issued statement or a recorded
  receipt that their billing scope permits
- **THEN** the portal serves the existing authorized document and preserves
  its original version and issue state

#### Scenario: A statement includes another person's visit

- **WHEN** the portal's billing authorization does not permit the full
  guarantor statement requested by a patient
- **THEN** the portal withholds that statement and offers billing help

### Requirement: PP-06 Patients can prepare for a visit and get practice assistance

The portal SHALL show available practice-provided arrival instructions,
location, and what to bring, and link to the available previsit task list. A
patient SHALL be able to add a confirmed appointment to a calendar by
explicitly requesting a download with the appointment time and time zone, a
neutral title, and the applicable location. The portal SHALL keep the
practice's scheduling and billing contact and phone assistance easy to find,
including when self-service is unavailable. Core flows SHALL work on a mobile
browser, with keyboard navigation, and with accessible labels and status
announcements.

#### Scenario: A patient prepares for a confirmed visit

- **WHEN** an authorized patient opens a visit with instructions and tasks
  and requests the calendar entry
- **THEN** the portal shows the instructions and the task link and provides
  the calendar entry with the scheduled time and no private portal URLs

#### Scenario: A patient needs help completing an action

- **WHEN** the patient cannot self-serve a scheduling or billing action
- **THEN** the portal provides the corresponding practice contact and a
  phone-assisted path

### Requirement: PP-07 The web portal links to HealthLinc

The portal SHALL provide **Open HealthLinc** using a configured app destination
with a web fallback. Navigation SHALL disclose no patient identifiers or
portal session credentials and SHALL grant no HealthLinc entitlement.
The openPractice portal SHALL remain usable without the app or gateway.
HealthLinc account linking and escalation routing SHALL use their existing
gateway contract.

#### Scenario: A patient uses a device without HealthLinc installed

- **WHEN** the patient chooses **Open HealthLinc** from a device without the
  app
- **THEN** the link reaches the configured web destination and the patient
  can return to the web portal to continue practice tasks

### Requirement: PP-08 Both beta links remain usable without an account

The visit task list link SHALL allow a patient without an account to see and
complete its available visit tasks. The texted Patient Money View link SHALL
allow a patient without an account to see the permitted balance and
explanation and pay through the approved checkout. Both flows SHALL work in a
signed-out browser without HealthLinc and with signed-in portal access
disabled. Each link SHALL be scoped to its task, with the owning workflow's
access, delivery, expiration, and revocation controls. Staff SHALL retain
their assisted visit-task workflow. Neither link SHALL create a portal
session or grant broader patient access.

#### Scenario: An unregistered patient completes a visit task and pays

- **WHEN** a patient without a portal or HealthLinc account follows each valid
  beta link in a signed-out browser
- **THEN** the patient can use the visit task list and independently view and
  pay the permitted balance without signing in or enrolling

#### Scenario: Signed-in portal access is disabled

- **WHEN** a practice disables the portal and a patient follows a valid
  guest link
- **THEN** the corresponding guest workflow remains available within its
  existing scope and grants no broader access
