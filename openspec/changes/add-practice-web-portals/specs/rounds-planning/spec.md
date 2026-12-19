# Round capacity, routing and Rebalance

## ADDED Requirements

### Requirement: RP-01 Estimate demand at intake
Each distinct pending or booked visit SHALL contribute its required minutes once to a specified demand view. Keep confirmed, recurring, requested, provisional and prospective volumes distinguishable. Use provider instructions, practice visit rules, comparable history and only authorized scheduling facts from openChart or an approved openHealthHub route. The EHR owns clinical records. No component SHALL infer clinical priority, shorten required time or require an EHR to submit requests. Missing facts SHALL yield a flagged practice estimate or review.

#### Scenario: Four residents are selected together
- **WHEN** authorized estimates are 15, 30, 20 and 25 minutes
- **THEN** show 90 additional patient minutes with per-person source, confidence and override history to authorized practice staff
- **AND** moving a request into a confirmed appointment changes its status without adding another 90 minutes.

#### Scenario: A duration cannot be verified
- **WHEN** clinical linkage is absent, ambiguous, stale or unavailable and no reliable duration exists
- **THEN** retain an unresolved count and mark demand incomplete until a practice estimate is assigned. Never treat the unknown as zero, block other patients or retrieve an unrestricted chart.

### Requirement: RP-02 Match eligible providers to real time windows
For each visit and segment openPractice SHALL distinguish roster size, eligible clinicians, confirmed availability and required headcount. Verify site, service, patient, active credentials, leave, calendar, permitted substitutions, simultaneous staff, room and equipment needs. Compute each provider's usable time after both travel legs, inter-site drives, fixed overhead, transitions, breaks and protected buffer. Reserve the parent block once. Record exact resource intervals within it. Compare feasible parallel assignments and respect concurrency, geography and the provider cap.

#### Scenario: Two clinicians are necessary
- **WHEN** four clinicians are on the roster, three are eligible, two are available for 180 and 120 minutes respectively and each needs 60 minutes for travel and overhead
- **THEN** show 120 and 60 usable minutes. Six 15-minute visits and three 30-minute visits can fit if the first provider takes the six short visits and one long visit and the second takes two long visits
- **AND** reject the same assignment if a shared qualified assistant is unavailable for overlapping procedures, even when total minutes fit. Pending coverage cannot fill a gap.

#### Scenario: A provider calls out
- **WHEN** the published roster changes or credentials expire before the visit
- **THEN** flag the affected appointments and qualified alternatives. Preserve the published baseline, attributed revisions and actual attendance separately, including manual corrections. Keep payroll authority with HR.

### Requirement: RP-03 Route from the actual permitted endpoints
Each provider SHALL be able to specify independent start and end locations per block, including private home, named practice office, adjoining appointment, authorized alternate location or automatic selection among allowed choices. Respect provider consent, preferred territories, maximum travel limits and preceding and following commitments. Limit home addresses, coordinates and equivalent route details to authorized use, permit disabling home routing and support separately approved HR import. Ordinary planners MAY see durations and service areas. Facility users SHALL NOT see private endpoints or other stops.

#### Scenario: Go straight to the northern facilities
- **WHEN** the provider permits home departure and must reach the office afterward
- **THEN** a 180-minute window with drives of 10, 10 and 30 minutes, 10 minutes of site overhead and 15 minutes of buffer leaves 105 patient minutes
- **AND** reversing to an afternoon office-to-home itinerary recalculates directional travel. Disabling home use invalidates affected drafts without exposing the address in maps, exports or logs.

#### Scenario: Compare three nearby stops
- **WHEN** a shared block offers three ALFs and six possible stop orders
- **THEN** compare time-dependent travel, required, demand-based and optional stops, individual visit windows and eligible patient counts per stop. Report the selected itinerary, return time, unmet demand and alternatives
- **AND** for three ALFs requesting three, two and two 15-minute visits, a 180-minute block with five minutes of overhead per stop, 15 minutes of buffer and 45 minutes of driving fits all seven. A 65-minute route fits five. Show which two remain pending under the same priority rules. A required stop cannot be dropped to raise volume.

#### Scenario: Travel data is unavailable
- **WHEN** an address, routing service or estimate is missing
- **THEN** require a dated fallback or reviewed travel allowance before committing the route. Show uncertainty. Send only authorized routing inputs to a mapping service, never patient identities or clinical data
- **AND** offer navigation for the provider's next stop while keeping the service-location model usable for clinics, hospitals and permitted home visits.

### Requirement: RP-04 Learn visit, drive and facility time separately
openPractice SHALL preserve planned and actual departure, arrival, setup, contact start and end, transitions, exit and return times. Distinguish clinical wrap-up, interruptions and unallocated gaps. Use validated observations to update scheduling and Rebalance estimates. Retain version, sample size, confidence, exclusions, policy floors, corrections and overrides. Compare forecast with actual times, travel and overrun by practice, site, provider and visit type. No automated estimate SHALL change care requirements or approved pay.

#### Scenario: A visit ends before the chart is complete
- **WHEN** contact ends after 23 minutes and the provider finishes charting later
- **THEN** the visit contributes 23 contact minutes. Exclude charting from contact, drive and facility overhead. Count shared time once and hold overlaps or missing endpoints for review
- **AND** learn fixed stop time separately from the five transitions for six consecutive residents.

#### Scenario: History changes
- **WHEN** comparable patient visits, validated directional trips by weekday and time, and facility observations accumulate
- **THEN** refresh estimates for new bookings and the next Rebalance. Back off to practice-approved visit, route and site defaults for sparse history
- **AND** show the change, permit correction and exclude exceptional delays without silently moving existing bookings.

### Requirement: RP-05 Rebalance across the practice
The practice SHALL receive a weekly Rebalance proposal and be able to run it on demand. Evaluate a configurable rolling horizon across sites, providers and daily itineraries using updated demand and capacity. Protect clinical constraints, required spacing, fixed blocks, confirmed commitments and the configured near-term freeze. Group nearby sites by actual travel time. Compare continuity, time, mileage, elapsed duration and workload using practice preferences. Preserve manual, recommended and explicitly authorized bounded automation policies. Default to review before publication.

#### Scenario: Replace two cross-city drives
- **WHEN** two mixed east and west days cost 65 driving minutes each and two geographically grouped days cost 35 each
- **THEN** show 60 minutes saved, resulting feasible visits, changed assignments, unresolved requests and any staffing or deadline conflicts. A simulation never edits the calendar
- **AND** staff can reject, adjust or approve. Revalidate availability and grants on commit, reject stale plans, record the revision and use approved confirmation and notification rules.

#### Scenario: Additional demand or cancellation
- **WHEN** a cancellation opens Monday time and Friday has pending requests
- **THEN** recalculate fit before adding a trip, offer released capacity fairly within authorized priorities and show any request still awaiting action
- **AND** minimum-trip preferences and financial targets cannot suppress a request, displace a confirmed visit or silently defer care. Recurring schedule changes need separate review.
