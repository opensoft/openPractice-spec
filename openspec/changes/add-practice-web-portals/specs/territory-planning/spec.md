# Territory and facility planning

## ADDED Requirements

### Requirement: TP-01 Recommend territories and coverage
openPractice SHALL recommend primary, secondary and backup service areas from authorized provider origins, practice offices, travel by day and time, recurring demand, qualifications, availability, continuity and expected growth. Provide a practice-only map and table of demand, usable capacity, travel, shortages and growth. Recompute after Rebalance, provider changes or new sites. Compare current and forecast windows, label assumptions and keep approved assignments intact until reviewed. Do not expose residential pins or individual patient identities in opportunity or recruitment views.

#### Scenario: Aggregate capacity hides a shortage
- **WHEN** North needs 32 hours and can provide 24, while three other territories each have four hours free
- **THEN** show the eight-hour local gap despite four hours of net spare time. Test boundary changes, nearby routes, available shifts and qualified substitutes before recommending recruitment
- **AND** show unmet hours by day, service area and qualification. Never count the same spare capacity twice.

#### Scenario: Simulate additional coverage
- **WHEN** a manager models two five-hour shifts in North with two hours of total driving and overhead
- **THEN** compare the eight usable hours with the actual uncovered intervals and show remaining gaps, visits, utilization and driving before and after
- **AND** propose the required service territory and schedule without screening applicants by residence, creating a live shift or sending a requisition. A later openHR handoff requires approval.

### Requirement: TP-02 Discover unserved sites
For available capacity openPractice SHALL map current sites and prospective assisted living facilities from permitted directories, state licensing sources, NPPES where applicable and verified manual entries. Preserve physical site, parent organization, contacts, licensed capacity, source, verification date and confidence. Distinguish current, former, unserved and uncertain relationships using practice records. Deduplicate aliases and flag uncertain matches, closures or stale listings for review. Honor openCRM pipeline and do-not-contact status.

#### Scenario: A chain has multiple locations
- **WHEN** two listings describe one active site and another describes an unserved location of the same operator
- **THEN** the active site is excluded from prospects and the other is evaluated once. A missing NPI alone cannot establish eligibility or exclude a facility
- **AND** no directory record creates a customer, patient, portal grant or automatic outreach.

#### Scenario: Two sites compete for the same spare hour
- **WHEN** an eligible provider can add a stop with a five-minute detour but a closer-to-office facility needs 25 extra minutes
- **THEN** rank serviceable options by incremental round-trip drive, time window, provider fit, remaining minutes, projected participation and demand. Show the inputs and proposed days
- **AND** jointly simulate selected prospects against the same route. Keep bed count separate from projected and booked visits. Never allocate the same hour twice or change live schedules.

### Requirement: TP-03 Compare facility profitability
For each prospect and serviced ALF, authorized practice management SHALL be able to vary volume, participation, service and payer mix, net reimbursement, provider, time, overhead, trip frequency and route. Use mature net collections for comparable services, including payer, patient and facility shares once, less refunds and recoveries. Distinguish charges, unsettled balances, projections and realized collections. Show time basis, source period, sample size, assumptions and uncertainty, including low, expected and high estimates. Unsupported inputs require an explicit estimate or an incomplete result.

#### Scenario: A practice compares two prospective ALFs
- **WHEN** a manager simulates an existing route versus dedicated trips
- **THEN** show incremental cost and allocated shared-route cost separately. Include loaded provider cost for contact, travel and overhead, mileage, supplies, administration and allocated practice overhead exactly once
- **AND** show contribution before allocated overhead, operating profit, margin, profit per visit and provider hour, break-even volume and weekly, monthly and annual results. Undefined ratios stay unavailable.

#### Scenario: Actual performance diverges
- **WHEN** the practice has 12 visits at $110 net each, 290 provider minutes at $120 per hour, $140 other direct costs and $180 allocated overhead
- **THEN** show $1,320 revenue, $600 contribution, $420 operating profit and 31.8% margin. Preserve the original projection and explain differences as timings and collections mature
- **AND** exclude costs and internal margins from facility, patient and CRM views. Economic ranking never determines clinical priority or patient access.
