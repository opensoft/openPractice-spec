## ADDED Requirements

### Requirement: Provider confirmation and attendance govern staffing variance
The staff-schedule provider SHALL return the published roster, confirmed revisions and HR-approved attendance. The openHR adapter SHALL supply these records for the MVP. The variance module SHALL compare the baseline, revisions and approved attendance separately against exact AP-10 demand. An open shift SHALL stay pending until the provider confirms the replacement in a revised roster.

#### Scenario: openHR confirms an RN replacement and returns late attendance
- **GIVEN** two overlapping procedures need two procedure-qualified RNs from 09:10 to 09:20 and the published roster assigns two qualified RNs
- **WHEN** one RN calls out
- **THEN** openPractice shows the affected appointments and a shortage of one qualified RN for the exact ten-minute window, and excludes replacement candidates without the qualification
- **WHEN** openPractice posts the open shift
- **THEN** the request is pending and the planned gap is still visible
- **WHEN** the manager confirms an eligible float RN in openHR for 09:10 to 09:20
- **THEN** the revised roster returned by openHR supplies the confirmed assignment, the planned gap closes, and the as-designed plan shows the original assignments
- **WHEN** openHR returns approved attendance for the original RN from 09:10 to 09:20 and the replacement from 09:12 to 09:20
- **THEN** as-built shows the approved interval and the variance report shows one qualified RN short from 09:10 to 09:12, totaling two RN-minutes

#### Scenario: The provider is unavailable before a replacement is confirmed
- **GIVEN** the published roster is cached and an open-shift request awaits provider confirmation
- **WHEN** the provider becomes unreachable and staff record provisional attendance
- **THEN** openPractice shows the cached and provisional evidence with its status, keeps the request pending, and applies the confirmed revised assignment and approved attendance when openHR returns them

### Requirement: openHR owns workforce approval and preserves native roster evidence

openHR SHALL confirm assignments and approve attendance. openPractice SHALL own staff-to-visit assignments and the affected-visit list. Coverage requests SHALL contain only workforce requirements, location, window and an opaque correlation reference. Shift Type hour edits SHALL be rejected while submitted openPractice assignments use the type. A roster change SHALL preserve submitted attendance until its approval is withdrawn.

#### Scenario: A Shift Type serves a submitted native assignment
- **GIVEN** a submitted openPractice Shift Assignment uses a Shift Type
- **WHEN** a manager tries to change the Shift Type's hours
- **THEN** openHR rejects the edit and preserves the published roster and its confirmed intervals

#### Scenario: A roster revision removes an assignment with approved work
- **GIVEN** a submitted native Attendance record approves work under an openPractice assignment
- **WHEN** a new roster revision removes the assignment
- **THEN** the reconciliation continues to report the approved work until the Attendance approval is withdrawn

### Requirement: Staff-schedule adapters use the versioned provider contract

The adapter boundary SHALL use the workforce-only message schema in `contracts/staff-schedule-provider/1.0/schema.json`. The contract defines worker qualifications, approved leave, roster and reconciliation evidence, raw clock events, and open-shift requests and state. An adapter SHALL distinguish an unavailable feed from a successful read with no records. Provider-specific tests SHALL exercise the shared conformance checks with synthetic data for the feeds the adapter supplies.

#### Scenario: A provider's open-shift readback conforms to the shared schema

- **GIVEN** a provider has published a roster and accepts a synthetic open-shift request
- **WHEN** openPractice reads the roster and shift state before and after the provider confirms the replacement
- **THEN** both readbacks validate against the same versioned schema, the published snapshot stays frozen, and only the confirmed state refers to the revised roster

#### Scenario: The adapter receives only raw clock events

- **GIVEN** raw clock events exist for a worker and the provider has no approved reconciliation for the current roster
- **WHEN** the adapter reads the worker's clock and staffing evidence
- **THEN** the clock events remain separate and the staffing record has no approved attendance

### Requirement: QuickBooks Time publication and approval qualify staffing evidence

The QuickBooks Time adapter SHALL normalize Time v1 resources to the provider contract. It SHALL freeze the first captured published roster and append revisions for later observations. It SHALL post unassigned drafts and count only published assignments that meet the requested qualification, interval and headcount.

#### Scenario: QuickBooks Time publishes the replacement and later approves attendance

- **GIVEN** the adapter has captured the published roster for two overlapping procedures and one qualified RN calls out
- **WHEN** the adapter posts the coverage request as a draft or QuickBooks Time returns a draft replacement
- **THEN** coverage stays pending with one qualified RN short from 09:10 to 09:20
- **WHEN** QuickBooks Time publishes the eligible float's assignment
- **THEN** the revised roster covers the gap and the original published roster stays frozen
- **WHEN** QuickBooks Time approves the closed timecard with a 09:12 float arrival
- **THEN** the shared attendance readback shows a two-RN-minute shortfall

### Requirement: QuickBooks Time approved attendance is separate from clock evidence

Approved attendance SHALL use closed, timed entries within the worker approval date reported by QuickBooks Time. Raw clock evidence SHALL remain available independently of approval.

#### Scenario: QuickBooks Time returns a closed timecard before approval
- **GIVEN** a closed, timed entry exists beyond the worker's current approval date
- **WHEN** openPractice reads staffing evidence and clock events
- **THEN** the raw clock events are available and the entry is excluded from approved worked intervals

### Requirement: Microsoft Teams Shifts publication and manager confirmation qualify staffing evidence

The Teams Shifts adapter SHALL scope roster readback by team, scheduling group and workforce mapping. It SHALL freeze the first shared roster and record later revisions. It SHALL post coverage as drafts and confirm a request only when its approved claim maps unambiguously to newly published or changed shared assignments that meet the interval, qualification and headcount. Shifts without a mapped assignee SHALL supply no coverage.

#### Scenario: Teams Shifts publishes the float and confirms late attendance

- **GIVEN** two overlapping procedures require two qualified RNs from 09:10 to 09:20 and the frozen shared roster contains the original two assignments
- **WHEN** one RN calls out and the manager prepares the float's draft assignment
- **THEN** the request stays pending with one qualified RN short from 09:10 to 09:20
- **WHEN** the approved claim is reflected in a shared shift for the qualified float
- **THEN** the revised roster closes the planned gap and the frozen roster retains the original two assignments
- **WHEN** the manager confirms the original RN's 09:10 arrival and the float's 09:12 arrival on closed timecards ending at 09:20
- **THEN** approved attendance shows one RN short from 09:10 to 09:12, totaling two RN-minutes

### Requirement: Teams approved attendance is assigned to its site

Only closed, manager-confirmed timecards SHALL supply approved attendance. The adapter SHALL exclude breaks and credit worked minutes only to scheduling-group windows that identify a single site for the worker. Overlapping site assignments SHALL leave ambiguous worked minutes unresolved. Raw clock events SHALL stay separate from approved attendance.

#### Scenario: A confirmed Teams timecard spans two sites
- **GIVEN** a worker has adjacent shared assignments at two sites and a manager-confirmed timecard spanning both
- **WHEN** openPractice reads approved attendance for each site
- **THEN** each site reports only the worked portion attributable to its own assignment window

### Requirement: Gusto contributes company-scoped approved attendance

The Gusto adapter SHALL read approved, closed employee timesheets scoped to one authorized company and mapped site jobs. It SHALL reconcile determinable worked intervals against the current roster revision from a scheduling provider and report ambiguous intervals as unresolved. The scheduling provider SHALL own published rosters, revisions and coverage confirmation.

#### Scenario: Gusto approval follows a scheduler's float confirmation

- **GIVEN** the scheduler's frozen roster assigns two qualified RNs from 09:10 to 09:20 and one calls out
- **WHEN** Gusto reports the replacement's timesheet before the scheduler confirms coverage
- **THEN** the open shift remains pending and the published roster is preserved
- **WHEN** the scheduler confirms the float and Gusto returns an approved, closed 09:12 to 09:20 timesheet
- **THEN** the revised plan covers the demand and approved attendance leaves two RN-minutes short

#### Scenario: Another employer has an overlapping timesheet

- **GIVEN** two clinic entities have separate Gusto company grants
- **WHEN** the adapter reconciles a roster for the first entity
- **THEN** only time from its company and configured site jobs can contribute to the roster's worked intervals

### Requirement: OrangeHRM Starter contributes site-scoped raw clock evidence

The Starter adapter SHALL return raw clock events in UTC only for punches
with trusted evidence of the requested site. The adapter SHALL treat a
truncated or over-limit employee collection as unavailable and SHALL
read each employee's collection in one bounded request. Roster
publication, coverage confirmation, and approved worked intervals SHALL
come from providers that own those records.

#### Scenario: A closed Starter punch arrives while the float is pending

- **GIVEN** two procedures require two qualified RNs from 09:10 to 09:20 and a callout leaves the replacement pending
- **WHEN** OrangeHRM Starter returns a pair of raw punches for the float from 09:12 to 09:20
- **THEN** the raw clock feed shows the punches and the roster gap stays open, with approved attendance unavailable
- **WHEN** the scheduler confirms the qualified float and the approval provider reports the approved worked intervals
- **THEN** the original published roster stays frozen, the revised roster meets demand, and the approved attendance leaves two RN-minutes short

#### Scenario: A mapped employee has punches at multiple sites

- **GIVEN** a mapped employee has a punch confirmed for the requested site, a punch confirmed for another site, and a punch of unknown site
- **WHEN** the adapter reads clock evidence for the requested site
- **THEN** only the punch confirmed for that site appears in the clock feed

#### Scenario: Starter reports more records than it returns

- **GIVEN** an employee attendance response reports a total greater than its returned record count
- **WHEN** the adapter reads the collection
- **THEN** it reports the feed as unavailable without returning partial evidence or reading a subsequent offset page

### Requirement: Horilla attendance requires verified approval and site evidence

The Horilla adapter SHALL read the current HR-controlled
`openpractice-horilla-approvals/1.0` export. An approval SHALL match the
installation, employee, attendance row, and exact closed span and name
an approver. Credit only explicit worked segments for the requested site
whose combined duration across sites agrees with Horilla's minute total.
Reconciliation SHALL preserve scheduler snapshots and coverage links.

#### Scenario: Horilla validates the float's attendance before approval is verified

- **GIVEN** a callout leaves one qualified RN short from 09:10 to 09:20 and Horilla validates the float's 09:12 to 09:20 attendance
- **WHEN** the scheduler has yet to publish the float and approval evidence is absent
- **THEN** the shift stays pending and the validated row supplies no approved worked minutes for the float
- **WHEN** the scheduler publishes the float and trusted evidence confirms approval of the interval at the requested site
- **THEN** the original roster stays frozen, the revised plan covers demand, and approved attendance leaves two RN-minutes short

#### Scenario: An approved interval spans a break

- **GIVEN** a validated span has approved segments on either side of a break
- **WHEN** openPractice reconciles the roster against the Horilla feed
- **THEN** only the approved segments at the requested site contribute worked time, and any discrepancy between their combined total across sites and Horilla's minutes stays unresolved

### Requirement: Horilla reconciliation detects feed changes and reports unresolved work

The adapter SHALL query from at least the prior local date and earlier
if older rows can overlap the reporting window. It SHALL compare two
complete reads of the attendance evidence and approval export within one
deadline. The adapter SHALL report an unavailable feed if evidence changes
or a read fails. It SHALL preserve disjoint approved work and report
unresolved references even when nothing qualifies for worked credit.

#### Scenario: An attendance correction arrives during reconciliation

- **GIVEN** a validated attendance row changes while the adapter is reading attendance
- **WHEN** the second read observes the changed row at the same collection size
- **THEN** the adapter reports an unavailable feed

### Requirement: ADP Workforce Now credits manager-approved time pairs

The ADP adapter SHALL reconcile complete Workforce Now Team Time Cards
for one organization and pay period. It SHALL credit processed,
manager-approved closed work time pairs within any approval cutoff and
attribute them to an unambiguous entry allocation. Uncertain duration,
breaks, exceptions and conflicting pairs SHALL remain unresolved.
Reconciliation SHALL preserve the scheduler's snapshots and coverage links.

#### Scenario: The manager approves the float's timecard after publication

- **GIVEN** a callout leaves one qualified RN short from 09:10 to 09:20 and the float's ADP timecard has employee approval
- **WHEN** openPractice reconciles without a published replacement
- **THEN** coverage stays pending and the float's timecard supplies no approved worked time
- **WHEN** the scheduler publishes the float and ADP reports manager approval of the 09:12 to 09:20 work pair
- **THEN** the original roster stays frozen, the revised roster covers demand, and approved attendance leaves two RN-minutes short

### Requirement: BambooHR publication and approval govern staffing evidence

The BambooHR adapter SHALL freeze the first published roster for the
configured site and schedule and append revisions for published changes.
Coverage SHALL stay pending until the published shift includes a qualified
assignee with an approved claim who covers the request's full window.
Approved work SHALL come from closed entries on approved timesheets and
be attributed using the employee's assignment on the referenced shift.

#### Scenario: BambooHR confirms the float and approves the late arrival

- **GIVEN** two procedures require two qualified RNs from 09:10 to 09:20 and one of the two scheduled RNs calls out
- **WHEN** an open shift is posted and the float's claim is pending or the float is absent from the published assignment
- **THEN** coverage stays pending and the revised roster shows one qualified RN short for ten minutes
- **WHEN** BambooHR returns the approved claim and the qualified float on the published assignment
- **THEN** the revised roster covers demand and the frozen roster preserves the two original assignments
- **WHEN** BambooHR returns approved attendance for the first RN and the float's closed 09:12 to 09:20 clock entry
- **THEN** approved attendance shows one qualified RN short from 09:10 to 09:12, totaling two RN-minutes

#### Scenario: An open-shift create response is lost

- **GIVEN** a coverage request has reserved its correlation reference and BambooHR may already have created the shift
- **WHEN** the caller retries the same request
- **THEN** the adapter searches the scoped schedule for the matching shift and never creates a second shift for the uncertain request

#### Scenario: Previously approved work outlasts an assignment

- **GIVEN** a captured published shift is the source of a closed clock entry on an approved BambooHR timesheet
- **WHEN** a published roster revision removes the employee from that shift
- **THEN** approved attendance still credits the interval at its original site while the timesheet remains approved

### Requirement: Odoo Community work requires current attendance approval

The Odoo Community adapter SHALL preserve externally published rosters
and confirmed coverage links. It SHALL credit closed attendance only
when approval matches the company, employee, attendance row, current
version and clock span. Use explicit worked intervals for site and break
attribution. Extra-hours approval alone SHALL supply no approved work.

#### Scenario: The scheduler confirms the float and HR approves the late arrival

- **GIVEN** one RN calls out from a frozen roster for two overlapping procedures from 09:10 to 09:20
- **WHEN** Odoo returns the float's closed punch and overtime approval while the scheduler has yet to confirm a replacement
- **THEN** coverage stays pending and the Odoo punch supplies no approved worked interval
- **WHEN** the scheduler publishes the qualified float and an authorized HR approver signs off on the 09:12 to 09:20 work interval
- **THEN** the revised roster meets planned demand, the frozen roster stays intact, and approved attendance leaves two RN-minutes short

#### Scenario: A clock correction or approval withdrawal changes the evidence

- **GIVEN** an Odoo attendance row has a current approval with its exact clock timestamps and record version
- **WHEN** the source row changes or the approval is withdrawn
- **THEN** the adapter withholds the affected worked interval
- **WHEN** the change occurs during reconciliation and is observed in only one of its two reads
- **THEN** the adapter reports the reconciliation as unavailable

### Requirement: TimeTrex staffing requires confirmed scheduling and supervisor authorization

The TimeTrex adapter SHALL read scoped Working assignments and preserve
the scheduler's published and revised evidence. It SHALL credit closed
punch pairs that match the employee, branch and exact interval on a
Worked row with current supervisor authorization.

#### Scenario: The scheduler confirms the float and a supervisor authorizes attendance

- **GIVEN** two procedures require two qualified RNs from 09:10 to 09:20 and an RN calls out
- **WHEN** TimeTrex returns an open slot or a float assignment before scheduler confirmation
- **THEN** coverage stays pending and the revised roster shows one qualified RN short for ten minutes
- **WHEN** the scheduler confirms the qualified float from the TimeTrex assignment
- **THEN** the revised roster covers demand and the published roster still has both original assignments
- **WHEN** a supervisor authorizes the float's timesheet and the exact worked interval starts at 09:12
- **THEN** approved attendance shows a two-RN-minute shortfall

#### Scenario: The punch evidence is corrected or loses authorization

- **GIVEN** a verified timesheet and supervisor decision support a closed punch pair
- **WHEN** its authorization is withdrawn or the source punch or worked total changes after approval
- **THEN** the adapter withholds the affected interval
- **WHEN** two reads during reconciliation disagree or a provider collection is incomplete
- **THEN** the adapter reports the feed as unavailable
