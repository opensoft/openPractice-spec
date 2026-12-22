## Purpose

Route software defects and practice questions to separate openHelpDesk recipients while preserving requester privacy and practice responsibility.

## ADDED Requirements

### Requirement: Software engineering owns defects

Both editions SHALL show the intended recipient before submission and route approved technical reports to the codeXfactory software engineering Formen through Feature 059. Only sanitized technical information MAY cross into engineering.

#### Scenario: Reproducible bug in either edition
- **WHEN** an authorized user submits a safe reproduction of a scheduling screen crash
- **THEN** Feature 059 receives one software ticket for the correct project, the engineering Formen coordinate investigation and resolution under existing approvals, and the requester can follow its status
- **AND** engineering receives no patient identifiers, clinical or billing records, practice correspondence, raw logs or private attachments

#### Scenario: A reporter has practice access only
- **WHEN** someone without engineering project membership reports a suspected bug
- **THEN** practice staff retain the report and an authorized project member may submit a separate sanitized reproduction
- **AND** the reporter receives no engineering access and their identity stays with the practice

#### Scenario: Delivery is uncertain
- **WHEN** the provider accepts a report but the acknowledgement is lost
- **THEN** the original receipt is reconciled before any resend, and an unresolved result stays pending without creating a duplicate or switching destinations

### Requirement: The practice owns medical and billing questions

The system SHALL route medical and billing inquiries to the requesting practice's openHelpDesk. Access and replies SHALL remain scoped to the practice, authorized requester and assigned role.

#### Scenario: Public openPractice without either factory
- **WHEN** a patient asks a medical question or requests an explanation of a charge
- **THEN** an authorized human clinician handles the medical question and authorized human billing staff handle the charge question, including billing contact during a payment hold
- **AND** neither factory receives the practice ticket

#### Scenario: Private MedxPractice with delegated authority
- **WHEN** a practice has enabled the private medXfactory integration and assigned a medical or billing question
- **THEN** its authorized medXfactory Formen process and answer the question within the applicable clinical or billing permissions, with any required human approval before delivery
- **AND** the practice retains the history of assignment, review, response and closure

#### Scenario: Grant lost or private integration unavailable
- **WHEN** the private integration is unavailable or a grant is absent, expires or is revoked before a response
- **THEN** automated processing stops and the same ticket returns to an authorized practice human without a duplicate reply or engineering referral

#### Scenario: Urgent clinical concern
- **WHEN** a request raises an urgent clinical concern in either edition
- **THEN** the practice invokes its urgent clinical escalation immediately, without waiting for ticket processing, a payment decision or either factory
- **AND** only the authorized handoff reference and status remain in the routing record

### Requirement: Interchangeable practice responders

openPractice SHALL provide a versioned practice responder interface with a human default. The server SHALL select the responder using the practice's authorized configuration. MedxPractice MAY supply a compatible medXfactory adapter without changing the requester interface, the underlying practice ticket or the engineering route.

#### Scenario: Missing or incompatible adapter
- **WHEN** no private responder is configured or its interface version is unsupported
- **THEN** an authorized human receives the work, regardless of any responder suggested by the client
- **AND** no practice content is sent to the unavailable adapter or Feature 059

#### Scenario: Change responder with work in flight
- **WHEN** a human hands a ticket to medXfactory and later takes it back
- **THEN** each change advances the assignment revision and invalidates earlier queued actions and approvals, including those from the same human
- **AND** the practice keeps one ticket and its history, reconciles any uncertain delivery against the original receipt and holds further delivery until the outcome is known
- **AND** neither switch invokes engineering, even when Feature 059 is connected

### Requirement: Practice delivery authority

Only the practice service SHALL deliver a practice reply or close a ticket. It SHALL check the current assignment, authority and approvals, then commit the operation against that revision atomically with respect to reassignment. Responders can propose actions only.

#### Scenario: Reassignment races a reply
- **WHEN** a practice handoff and an approved reply compete for the same revision
- **THEN** a winning handoff prevents the old reply, while a committed delivery requires reconciliation of its original receipt before another attempt
- **AND** neither an adapter nor an advisory tool can bypass the practice service to send or close

### Requirement: Domain and practice isolation

The system SHALL keep uncertain or mixed reports with authorized practice staff. It SHALL prevent cross-practice and cross-domain access through ticket views, searches, files, notifications and audit records.

#### Scenario: A billing dispute exposes a software defect
- **WHEN** a reviewer confirms that a disputed charge also reveals a software defect
- **THEN** the original question remains with the practice and only an authorized engineering project member can submit a separate sanitized reproduction to Feature 059
- **AND** resolving the engineering ticket neither closes the practice ticket nor changes a charge

#### Scenario: Incorrect category or unauthorized reader
- **WHEN** a bug report contains sensitive practice material, or a reader tries to open another practice's ticket or file
- **THEN** the unsafe report is held for practice review before engineering delivery and the unauthorized reader receives no ticket content or metadata
