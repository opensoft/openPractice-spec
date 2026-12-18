# Facility billing and visibility

## ADDED Requirements

### Requirement: FB-01 Allocate each service independently
openPractice SHALL support facility-only, patient or guarantor only, insurance only and mixed responsibility on a service line. A dated facility agreement SHALL determine applicable terms. It SHALL keep the patient guarantor unchanged. Allocations SHALL reconcile to the adjusted charge in currency minor units, with unresolved portions held and no duplicate collections. Insurance billed, amounts paid and final patient responsibility SHALL be distinct.

#### Scenario: Three parties share a service
- **WHEN** a synthetic $300 charge has a confirmed $75 facility share, $180 insurance share and $45 patient share
- **THEN** the facility owes $75, the patient owes $45 and insurance is assigned $180
- **AND** no party receives a bill for another party's share.

#### Scenario: The facility coordinates a visit without paying
- **WHEN** the practice assigns the entire amount to the patient and insurance
- **THEN** no facility receivable is created, and authorized coordination remains available.

#### Scenario: A payer changes its determination
- **WHEN** an insurance estimate changes or a confirmed outcome arrives twice
- **THEN** the practice holds unresolved amounts for review, posts each confirmed effect once and retains the earlier versions and any linked adjustments.

### Requirement: FB-02 Contract terms and consolidated statements
The practice SHALL support dated fixed amounts, percentages, contracted rates by service and approved patient exceptions. A conflict, missing applicable rule or unmatched remainder SHALL hold the affected billing for review. An authorized billing user SHALL be able to view facility charges, adjustments, payments, credits, receipts and a consolidated monthly statement limited to its account and allowed sites.

#### Scenario: A facility contract changes mid-month
- **WHEN** services fall on both sides of the change
- **THEN** each line uses its service-date terms, records the agreement version and reconciles rounding deterministically
- **AND** the invoice totals only the facility shares and shows only permitted line details.

#### Scenario: An issued statement needs correction
- **WHEN** a posted share changes or a payment is refunded
- **THEN** the original remains auditable, a linked correction changes the affected balance once and repeated requests do not reissue the charge.

### Requirement: FB-03 Practice-controlled visibility
The treating practice SHALL control four independent, default-off permissions per facility agreement for patient billed, patient paid, insurance billed and insurance paid amounts. Each disclosure SHALL also require applicable authority for that patient and service and an eligible facility finance role. Facility employees SHALL NOT expand these grants. A visibility change SHALL NOT change liability, patient access or internal clinician permissions. Record who authorized each change, scope, effective time and each access decision.

#### Scenario: Only patient billed is enabled
- **WHEN** an authorized facility finance user views the $300 example with only patient billed enabled
- **THEN** the user can see $75 facility responsibility and $45 patient responsibility, with insurance amounts, patient payments and the overall charge withheld
- **AND** the facility invoice remains $75.

#### Scenario: Insurance disclosure without patient disclosure
- **WHEN** only insurance billed is authorized for the same example
- **THEN** the user can see the facility's $75 and the billed insurance amount of $180 but neither payments nor the patient's $45.

### Requirement: FB-04 Enforce the same limits on all outputs
The API SHALL apply the same field and row decisions to screens, search, totals, filters, exports, statements, downloads and connector output. It SHALL withhold any combined figure or document that could expose a restricted share directly or by subtraction. Recheck grants when delivering a document. A withheld amount SHALL never appear as zero.

#### Scenario: An export was requested before permission changed
- **WHEN** permission is withdrawn before collection of the file
- **THEN** the old link cannot return the extra fields and a newly generated file contains only currently authorized values
- **AND** no full total, hidden column or derived value discloses the withheld amount.
