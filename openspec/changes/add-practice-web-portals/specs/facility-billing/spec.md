# Facility billing and visibility

The v0.3.0 scope covers FB-01, FB-03, FB-04 and internal pricing under FB-05. Use approved synthetic inputs to test basic splits. FB-02 and FB-06 through FB-08 govern v0.3.1 agreements and financial operations.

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

### Requirement: FB-05 Simulate guaranteed coverage at zero visits
The practice SHALL set a default operating margin and MAY override it per facility with recorded authority. Price the full reserved commitment, including provider time, travel, setup, vehicle expense and allocated overhead once. Exclude patient and insurance receipts from the zero-visit calculation. Show both per-round and flat monthly alternatives and their annual impact using the actual contract calendar. Preserve assumptions, version, source and rounding. A simulation SHALL NOT activate an agreement, issue an invoice or establish fair market value.

#### Scenario: A provider reserves every Tuesday
- **WHEN** coverage takes 120 minutes on site, 40 driving and 20 for setup at $120 per hour plus $15 vehicle cost and $30 overhead, with a 25% target
- **THEN** $405 cost divided by (1 − 0.25) gives $540 per round. For 52 rounds over 12 months the alternative retainer is $2,340 per month. At zero visits either yields $28,080 annual revenue and $7,020 operating profit
- **AND** four and five rounds cost the facility $2,160 and $2,700 respectively under per-round pricing. The flat alternative stays $2,340 in both months.

#### Scenario: Validate the target and calendar
- **WHEN** the same agreement covers 53 Tuesdays instead of 52
- **THEN** show $2,385 monthly. Use actual included dates, holidays, exclusions and approved partial-period rules. Calculate each option from unrounded costs, round fees up to cents and show any annual rounding difference
- **AND** zero margin returns cost. Missing costs, negative inputs, a margin of 100% or higher, no covered dates or an incomplete term must block the affected result.

### Requirement: FB-06 Activate one coverage agreement
For v0.3.1 openPractice SHALL require a reviewed, versioned and effective agreement per practice, facility and site before activation. Record the schedule, included hours, eligible substitutes, cancellation, makeup, credit, holiday, proration, extra time, additional rounds and renewal terms. Choose one fee basis per coverage obligation. Require applicable financial authority, documented duties, commercial purpose, fair market value and compliance review independent of the pricing model. Distinguish coverage from separately billable clinical services. Prohibit duplicate compensation or referral-linked fees. Conflicts or missing authorization SHALL hold activation or charging for review.

#### Scenario: The practice guarantees coverage without a minimum census
- **WHEN** the approved coverage is provided with no patients present
- **THEN** the agreement can produce its single permitted coverage charge against documented performance, without a patient, encounter or claim
- **AND** a paid retainer cannot create an additional per-round fee for included dates. Excess work needs distinct authorized terms and evidence.

#### Scenario: A contracted provider cannot attend
- **WHEN** a round is cancelled, missed, substituted or made up
- **THEN** reconcile the obligation against recorded delivery and the responsible party's cancellation terms. Apply the authorized replacement, makeup or credit once
- **AND** withhold disputed charges and block a second charge for a service already compensated through another channel.

### Requirement: FB-07 Reconcile statements and payments
openPractice SHALL consolidate permitted coverage lines, allocated service amounts, adjustments and credits into a monthly facility invoice. Link each entry to the applicable service or coverage period, agreement revision and unique obligation. Allocate confirmed payments to authorized open lines, track unapplied funds, produce permitted receipts and reconcile deposits with the existing billing workflow. Preserve original postings and use linked reversals and replacements. Keep statements, accounting exports and decision authority under BAB-01 through BAB-17 and applicable accounting destination rules.

#### Scenario: A partial payment is confirmed twice
- **WHEN** a facility pays $300 against a $540 open line and the confirmation is replayed
- **THEN** the ledger of receivables records a single $300 allocation and a $240 remainder. A subsequent authorized $50 refund against that payment restores the outstanding balance to $290
- **AND** retain the original statement, links and audit history, with no duplicate collection or disclosure of another site's balance.

### Requirement: FB-08 Monitor contracted margins
The practice SHALL compare original pricing assumptions, approved terms, delivered coverage and actual cost and collections by period. Separate coverage from clinical results. Show attribution for changing travel, utilization and overhead, alert on variance against the target and allow an internal renewal simulation. Rebalance and changing estimates SHALL NOT rewrite an active rate or past invoices.

#### Scenario: More travel and setup reduce the margin
- **WHEN** actual cost rises from $405 to $455 while the approved fee stays $540
- **THEN** show $85 operating profit and 15.7% margin. A 25% renewal target suggests $606.67, pending a new review and effective date.
