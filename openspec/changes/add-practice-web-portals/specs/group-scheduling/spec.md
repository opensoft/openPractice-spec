# Group scheduling

## ADDED Requirements

### Requirement: GS-01 One group, independent appointments
openPractice SHALL provide core group scheduling for family appointments and facility rounds. Each patient retains an independently authorized appointment, durable visit history, clinician, readiness, encounter reference, documentation, coverage and billing outcome. Link these by group for coordination. Group membership SHALL NOT expand record access. Record planned and actual times separately. A retry SHALL return the recorded outcome without repeating bookings, communications or financial effects.

#### Scenario: A family books consecutive appointments
- **WHEN** a parent selects any authorized subset of family members, chooses a visit type for each and searches by day or range, time preference, location and preferred or any eligible provider
- **THEN** return complete same-day, same-site, back-to-back blocks with one provider eligible for every visit and all supporting resources available
- **AND** a 30-minute visit plus three 20-minute visits occupy 90 minutes. Permit a different order after revalidation. Offer other dates, providers or gaps only as explicit alternatives.

#### Scenario: A slot disappears during confirmation
- **WHEN** another user takes a slot or one grant expires after preview
- **THEN** commit none of the selected family block and offer a new search. Recheck all permissions, resources and practice policies atomically at confirmation
- **AND** a staff-review request is clearly pending until confirmed.

#### Scenario: One child cannot attend
- **WHEN** the parent cancels one appointment or requests to move a subset together
- **THEN** apply each practice policy, preserve the other visits and retain originals until replacements commit
- **AND** grouped check-in still checks each person's readiness and intake. Send a combined reminder only when each disclosure and destination is permitted.

### Requirement: GS-02 Add to Rounds creates demand
For a selected practice and site, authorized facility users SHALL be able to search a persistent shared roster, see allowed room, last visit, upcoming bookings and request status, select residents and choose **Add to Rounds** or **Schedule Recurring**. Support drafts across shifts, optional reasons and timing restrictions, and submitting a set with no provider, duration or date. The practice SHALL also accept provider follow-ups, staff bookings and authorized patient or representative requests into the same queue. Preserve source, actor, request, due window and current owner per occurrence.

#### Scenario: Two shifts build one request
- **WHEN** two coordinators add residents, including the same outstanding need, and one submits without a provider or date
- **THEN** the practice receives a single traceable demand set with one entry per distinct need. Flag potential duplicates against existing visits without deleting distinct requests
- **AND** an uncertain match, duration or authorization is visible for individual resolution without blocking the rest.

#### Scenario: The practice splits the list
- **WHEN** the practice reviews a request across its facilities by age, count, estimated minutes and status
- **THEN** it can assign selected entries to standing rounds, propose a new session, split across providers or days, or request clarification on one entry
- **AND** each entry retains its history through draft, request, review, proposed time, confirmation, readiness, in progress, seen, reschedule or cancellation. Apply practice-configured facility confirmation before publishing.

### Requirement: GS-03 Standing and on-demand rounds
Providers and authorized practice schedulers SHALL be able to set up one-off or recurring rounds with independent frequency, fixed or flexible hours, dedicated or shared sites, one or more permitted providers, provider limit and substitution rules. Facilities SHALL be able to book directly into published fixed capacity, schedule recurring residents within flexible limits and submit extra requests in either mode. Keep pending requests separate from promised capacity. A full or fixed block SHALL always allow an authorized request beyond capacity without automatically extending time.

#### Scenario: A week has three different segments
- **WHEN** a practice reserves three hours Monday and two hours Wednesday with on-demand Friday
- **THEN** assign eligible visits across Monday and Wednesday first when deadlines permit. Keep Friday unallocated until actual coverage is confirmed
- **AND** a fixed window cannot expand without approval. A flexible window can vary within authorized departure, return and duration limits. Offer another provider, extension, waitlist or later round for overflow.

#### Scenario: Repeat independently of the facility schedule
- **WHEN** a resident has an authorized twice-weekly or every-four-weeks plan with spacing, end date or count and provider preference
- **THEN** preview and evaluate each occurrence independently. Enforce required continuity and permitted spacing, show any exception and retain the remaining feasible occurrences
- **AND** recheck active service, transfer, calendar and authority before each confirmation, preventing duplicate recurrence generation.

### Requirement: GS-04 Provider rounds and reconciliation
The mobile provider view SHALL support starting and ending rounds, sorting by room, schedule or readiness, manual reordering within constraints, approved same-day additions, skipping and returning. A facility coordinator MAY update permitted availability and readiness and see their site's estimated arrival window and operational progress. Only the authorized clinician workflow starts and ends patient contact. Preserve separate wrap-up and billing decisions per visit.

#### Scenario: A resident is unavailable
- **WHEN** a nurse marks a resident unavailable, the provider sees someone else and the resident becomes ready
- **THEN** the provider can return to the same appointment and open its authorized chart without creating a duplicate
- **AND** the facility sees neither unrelated stops, clinical content nor financial information from a scheduling grant.

#### Scenario: Seven of eight residents were seen
- **WHEN** five visits are wrapped, two await documentation and one resident remains unavailable
- **THEN** the closeout accounts for all eight. Assign outstanding chart work and return the missed visit to the queue, explicitly reschedule or record a cancellation with a reason
- **AND** preserve every billing hold. Closing a round never signs a chart or transmits a claim. A provider may request a dated follow-up at the next eligible round.
