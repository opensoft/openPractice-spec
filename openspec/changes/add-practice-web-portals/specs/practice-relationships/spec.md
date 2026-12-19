# Patient and facility relationships

[Owner ruling 32, amended December 19, 2026](https://github.com/opensoft/openPractice-spec/pull/179) supersedes the older membership and retail restriction for this proposal. The existing ratification record is historical.

## ADDED Requirements

### Requirement: CR-01 One Party with independent roles
Within a practice, every patient SHALL also be a customer on the same Party, even when someone else pays. Customers MAY be nonpatient people or organizations. Preserve separate patient, customer, representative, guarantor, payer, subscriber, staff and facility roles with source, authority and dates. Neither customer status nor a CRM link SHALL confer login rights, chart access, payment authority, marketing consent or export permission. For medical billing, derive the accounting customer from the guarantor or payer only under approved customer-detail rules. Summary journals SHALL carry no named customer.

#### Scenario: A child is a customer and the parent pays
- **WHEN** a practice confirms a child's registration and identifies a nonpatient parent as guarantor
- **THEN** the child's single Party holds both roles, the parent remains a distinct guarantor and no separate accounting Party is created
- **AND** a permitted customer-detail posting uses the guarantor or payer, never the patient role alone.

### Requirement: CR-02 Relationship ownership and controlled exchange
Use openCRM for both patient and facility contacts, follow-ups and the facility opportunity pipeline. openPractice SHALL own registration, Party linkage, service relationships, onboarding, schedule, agreements, pricing and billing. The EHR owns clinical records. Require a versioned, authorized, practice-specific mapping of permitted fields, recipient, purpose, direction, effective dates and conflict handling. Apply communication restrictions and record access and corrections. Unverified or ambiguous matches SHALL require review. A retry or outage SHALL neither duplicate identities nor block local registration and care coordination.

#### Scenario: Authorized follow-up
- **WHEN** staff authorize one follow-up for a verified patient link
- **THEN** only approved fields for that purpose can cross to openCRM, with no chart, unrestricted roster or provider home address
- **AND** an outage preserves pending work, a retry rechecks authority and withdrawal prevents delivery.

#### Scenario: Prospect becomes a serviced ALF
- **WHEN** a lead moves through contact, meeting and negotiation in openCRM
- **THEN** only confirmed onboarding in openPractice establishes the serviced organization's customer role and dated site relationships
- **AND** a repeated event links the same organization once, grants no resident access and creates no patient.

#### Scenario: One organization works with two practices
- **WHEN** a named facility user opens its consolidated calendar or roster
- **THEN** only separately granted combinations of practice, site, period and patient appear, with the servicing practice identified on every visit
- **AND** requests and billing stay scoped to one receiving practice, with no cross-practice patient discovery or automatic identity merge.
