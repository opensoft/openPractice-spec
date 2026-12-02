# Design: Staff Scheduling and HR Integrations

Research conducted 2026-11-26 with the product owner. Sources: Microsoft Learn and support documentation, Microsoft Dynamics 365 Licensing Guide, frappe/hrms and frappe/books repositories, OrangeHRM and Horilla project documentation, QuickBooks/Intuit product updates, and healthcare staffing literature (ANA staffing principles, Kaufman Hall, demand-based staffing research).

## 1. The three-state roster model

Staff scheduling in a medical practice is three data states, not one schedule:

1. **As-designed (roster).** The published staff plan, built from forecast visit volume and frozen some window before the shift. Maps to Shifts' shared schedule and Frappe HRMS Shift Assignments/Roster.
2. **As-revised (coverage plan).** The roster after day-of edits: who picked up a callout, who floated in, who was sent home. Comparing it with as-designed shows the coverage changes made after publication.
3. **As-built (actual).** HR-approved worked intervals and unresolved attendance exceptions. Comparing approved worked intervals with as-revised shows attendance variance. The HR or payroll system owns payroll hours.

Variance metric: hours variance % = (actual - scheduled) / scheduled. Recurring shortfalls on the same weekdays mean schedule-to-demand failures; recurring overtime tails mean coverage gaps.

Implication for openPractice: the EHR/practice-management layer needs all three states to do gap detection (which pair to compare depends on the question), so the provider contract MUST expose the roster revision history or at minimum revisions since a timestamp.

## 2. Demand derivation from the visit calendar

Coverage requirements are computed, not templated. Method:

- Each appointment type carries: total duration; duration per staff role (physician, RN, MA, tech — these overlap and differ); skill-mix requirement (minimum nurse level, required certifications); equipment + usage sub-window; room type + turnover buffer; and upfront work (pre-visit labs, eligibility checks) consumed before the slot starts.
- The demand module computes simultaneous staffing requirements from exact start and end times by location, role and qualification (AP-10). Thirty-minute reporting buckets show both staff-minutes and peak simultaneous demand. Two procedures each needing an RN from 09:10 to 09:20 require two qualified RNs during those ten minutes, with twenty RN-minutes in the reporting bucket.
- Demand is left-skewed and bursty. Staffing exactly to mean demand fails on heavy days, so the model pairs a fixed baseline with a flexible reserve (float pool, per-diem). Research on rostering shows a baseline at average demand is only cost-effective when paired with flexible capacity.
- Skill mixing: a staff member splits time across visit types in one interval, and the scheduler accounts each piece against the right appointment.

## 3. Coverage gap resolution ladder

When a callout lands, gap detection compares confirmed staffing against the coverage requirement and emits a concrete deficit: role, skill, interval, minutes short. Suggested resolutions in cost order:

1. Float pool or cross-trained staff already on site.
2. Per-diem or open-shift offer cascade (postOpenShift on the provider contract).
3. Overtime.
4. Appointment triage: reschedule lowest-acuity visits last. This is the only ladder step that touches the patient calendar, and it MUST require tiered sign-off.

Backfill is skill-aware: a shortfall of a procedure-trained RN is not covered by any RN. The contract therefore requires skills-and-certifications with expirations so the engine can reject ineligible backfill and block scheduling credential-dependent work after a license lapses.

For the MVP, openPractice can post the open shift. The authorized manager confirms the replacement in openHR, which publishes a roster revision. The variance module applies the confirmed assignment from that revision and later compares it with HR-approved actual attendance (AP-11).

## 4. Boundary: openPractice never owns rostering

The worker master, skills, leave, roster and clock events are owned by external systems. All scheduling UX (open shifts, swaps, time-off approvals, clock-in) stays there too. openPractice exposes one vendor-neutral contract, `openpractice-staff-schedule-provider/1.0`:

- `getWorkers(location, dateRange)` - master with role, skill level, certifications + expirations.
- `getLeave(location, dateRange)` - approved PTO, subtracted from capacity before gap detection.
- `getStaffing(rosterSeries)` returns the published baseline, confirmed revisions with effective intervals, and the current revision's HR-approved worked intervals and unresolved exceptions.
- `getClockEvents(location, dateRange)` returns raw clock-in and clock-out events. HR approval is represented by `staffing.attendance`.
- `getOpenShifts(location, dateRange)` and `postOpenShift(shift)` support the resolution ladder. A posted request remains pending until the provider returns a confirmed assignment in the revised roster.

Conformance tests use synthetic fixtures only. Adapters reach vendors through public APIs (REST/OData/Graph); no direct database access, matching the accounting-integration boundary in `define-mvp-practice-foundation`.

## 5. Adapter portfolio (top 10)

Five open source and five commercial, selected for US medical-practice relevance and coverage of the boundary feeds.

### Open source

| # | System | License | Coverage | Rationale |
|---|---|---|---|---|
| 1 | Frappe HRMS (openHR fork) | GPL-3.0 (verified `license.txt`) | Master, skills, PTO, roster, clock | Primary reference implementation. Shift Type/Assignment/Schedule/Location/Request doctypes, Roster grid with drag-and-drop and swap, mobile geolocation check-in -> auto-attendance, Employee Skill Map, staffing plans. v16.60.0 released 2026-11-17. |
| 2 | OrangeHRM Starter | GPL-3.0 | Master, PTO, time tracking, attendance | Most-established open-source HR; REST API; largest installed base. No rostering in Starter (Rostero is a separate commercial product). |
| 3 | Horilla | LGPL-2.1 | Master, PTO, payroll, training, validated attendance | T-16 reads validated attendance with separate approval and site evidence. Published rosters are available in the web UI. |
| 4 | Odoo Community HR | LGPL-3.0 | Master, time off, attendance, recruitment | T-19 reads Community attendance and reconciles it with separate HR approval and published roster evidence. |
| 5 | TimeTrex Community | Open source CE | Roster, clock, payroll (US/Canada) | T-20 reads scheduled assignments and supervisor-authorized attendance. |

### Commercial

| # | System | Coverage | Rationale |
|---|---|---|---|
| 6 | Microsoft D365 HR + Shifts | Master, skills/certs, PTO, roster, clock | Enterprise anchor. Shifts: Graph API `/teams/{id}/schedule`, Schedule.Read.All / Schedule.ReadWrite.All, draft vs shared shift states (maps to as-designed vs as-revised), open shifts with cross-team sharing, time clock. D365 HR: multi-legal-entity worker master with skills and certifications; one deployment holds all MedxMSO clinics. |
| 7 | QuickBooks Workforce/Time | Roster, clock, PTO, profiles (Elite) | Largest US small-business payroll footprint; scheduling rebuilt inside QBO (2026-08); GPS time clock; shares auth and plumbing with LedgerLinc. |
| 8 | BambooHR | Published shifts, open-shift claims, and approved timesheets | T-18 reads native Scheduling and Time Tracking for one site. |
| 9 | Gusto | Master (payroll-centric), PTO, time | Most-used HR platform for 1-50-employee US businesses; multi-EIN support matches the multi-clinic MSO legal structure. |
| 10 | ADP Workforce Now and RUN | Workforce Now team timecards and assigned schedules. RUN payroll import. | T-17 targets the documented Workforce Now attendance contract. RUN staffing API verification remains pending. |

Bench (swap candidates): Deputy, Homebase, Connecteam (scheduling-first, disproportionately healthcare); HR for Health / CEDR (healthcare credential tracking); Rippling; UKG Ready; Paychex.

### Build order

1. Frappe HRMS (openHR) - ships with openPractice; demo environment.
2. QuickBooks Time - highest overlap with real US clinic operations; LedgerLinc reuse.
3. Microsoft Graph (Shifts/D365 HR) - enterprise story; adapter patterns already researched.
4. Gusto - approved attendance from the partner API; company-scoped connections for multi-EIN clinics.
5. OrangeHRM / Horilla - open-source goodwill; low effort.
6-10. ADP, BambooHR, Odoo, TimeTrex - built on adoption demand.

### QuickBooks Time v1 adapter

The adapter accepts an account-scoped OAuth bearer-token supplier. This keeps
credential storage and refresh in application authorization plumbing and lets
the Time API use its own authorization. LedgerLinc's authorization boundary
is the design reference. QuickBooks Time v1 uses the documented TSheets
origin. Intuit is rolling classic Time functionality into QuickBooks Online,
so access to the documented endpoints needs confirmation on the target
tenant. [QuickBooks Time API reference](https://tsheetsteam.github.io/api_docs/) ·
[Intuit migration notice](https://quickbooks.intuit.com/learn-support/en-us/help-article/time-tracking/classic-quickbooks-time-moving-quickbooks-online/L5tnv0Sms_US_en_US)

Use an explicit account, site calendar, workforce-to-job-code mapping and
approval time zone for the roster series. Persist the published observation
and later revisions locally. A posted shift starts as an unassigned draft
and stays pending until the provider supplies published, eligible coverage.
Use the worker's approval date and closed timecard times for attendance.
The vendor approval date and timecard data come from separate documented
fields. [Schedule events reference](https://tsheetsteam.github.io/api_docs/#schedule-events) ·
[Timesheet object](https://tsheetsteam.github.io/api_docs/#the-timesheet-object)

### Gusto approved attendance adapter

Gusto's product UI supports scheduling, publishing shifts and approving
timesheets. The public partner API reference exposes the company timesheet
feed with approval status and shift timestamps. The reviewed reference has
no workforce roster publication, open-shift or raw punch endpoints. Pay
schedules are payroll-period settings. [Gusto Scheduling](https://support.gusto.com/article/240820142138347/Set-up-and-manage-Gusto-Time-Scheduling-for-admins) ·
[Partner API index](https://docs.gusto.com/app-integrations/llms.txt) ·
[Timesheet reference](https://docs.gusto.com/app-integrations/reference/get-companies-company_uuid-time_tracking-time_sheets)

Use a read-only adapter with the `time_sheet:read` scope. The scheduling
provider owns roster snapshots and coverage links. Combine its readback
with approved, closed Gusto employee timesheets for which the site and
worked interval can be resolved. Gusto's classified hours are totals.
When those totals do not cover the closed shift span within reporting
precision, record an exception because the totals cannot locate a break.

For MedxMSO, bind each legal employer to its Gusto company UUID and a
separate strict-access OAuth grant. Configure each clinic with that company
and its employee and site-specific job UUID mapping. Within one employer,
give each employee/job pair a single site mapping for a reporting window.
The integration rejects provider rows from another company. Testing uses
the Gusto demo environment once a company grant is available. Verify the
app can see the selected source and that the source represents reviewed
work before using it for as-built staffing. Gusto can generate timesheets
from schedules, so source configuration matters.
[Strict access](https://docs.gusto.com/app-integrations/docs/strict-access) ·
[Gusto authentication](https://docs.gusto.com/app-integrations/docs/authentication) ·
[Gusto Time tracking](https://support.gusto.com/article/112700542100000/set-up-and-manage-gusto-time-tracking-for-admins)

### OrangeHRM Starter clock evidence adapter

Starter v5.9.1 exposes employee punches at
`GET /api/v2/attendance/employees/{empNumber}/records`. The list returns
local punch dates, minute-precision times, and numeric UTC offsets.
Starter work shifts define fixed daily hours and employee assignments.
The Time module supports submitting and approving project timesheets
whose entries record durations by project, activity, and date. No
Starter REST route publishes a dated roster or approves exact punch
intervals. Advanced Attendance Sheets documents manager approval in the
commercial product UI. API access to those approvals and Rostero
publication is unverified.
[Attendance API](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/plugins/orangehrmAttendancePlugin/Api/EmployeeAttendanceRecordAPI.php#L73-L206) ·
[Work shift model](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/plugins/orangehrmAdminPlugin/Api/Model/WorkShiftModel.php#L25-L35) ·
[Project timesheet API](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/plugins/orangehrmTimePlugin/Api/EmployeeTimesheetItemAPI.php) ·
[Rostero publication](https://help.orangehrm.com/hc/en-us/articles/63025785685913-How-to-Create-and-Publish-a-Roster-Shift-Group-Rostero) ·
[Advanced attendance sheets](https://help.orangehrm.com/hc/en-us/articles/4402283610649-Approve-Attendance-Sheets)

Connect one Starter instance and map its employee numbers to staff IDs.
The Starter response has no per-punch site. Require trusted attribution
for each punch, such as an independently verified site-restricted clock
source. Exclude punches whose site is unknown or outside the requested
site. An employee's home site or planned assignment alone cannot establish
where a punch occurred.

Read the employee's full date range in one bounded request and verify
that the returned row count matches `meta.total`. Starter has no snapshot
cursor for offset paging. A collection that exceeds the row or byte
limit, is truncated, or exceeds the feed deadline is unavailable. There
is no transaction snapshot across different employees. Because the
upstream date filter selects by local punch-in date, read from the
configured attendance history start to capture punch-outs from older
records. Emit site-confirmed clock facts within the exact UTC window.
The scheduling provider owns publication and coverage confirmation. A
provider with approval authority supplies as-built staffing.
[Attendance list model](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/plugins/orangehrmAttendancePlugin/Api/Model/AttendanceRecordListModel.php#L69-L99) ·
[Attendance query](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/plugins/orangehrmAttendancePlugin/Dao/AttendanceDao.php#L528-L547)

### Horilla approved attendance adapter

Horilla HR 2.4.0 has REST endpoints for shift schedules, rotating assignments,
and shift requests. Its dated roster and publication are web views. The
REST surface reviewed for T-16 provides no published roster readback or
confirmation of an open-shift replacement. Use a separate scheduler for
both records.
[Scheduling REST routes](https://github.com/horilla/horilla-hr/blob/2.4.0/horilla_api/api_urls/base/urls.py#L86-L178) ·
[Web roster routes](https://github.com/horilla/horilla-hr/blob/2.4.0/base/urls.py#L1994-L2038)

Read `GET /api/v1/attendance/attendance/list/validated` with a scoped
JWT. The response has dated local clock-in and clock-out times, worked
hours, and the validation flag. Horilla can set that flag on clock-out
and its REST validation handler can set the flag without recording an
approver there. The adapter accepts a current
`openpractice-horilla-approvals/1.0` JSON export through
`approval_export_provider`. Authorized attendance approvers control the
export and omit revoked approvals. Scope it to the Horilla installation
URL. Each approval identifies the employee, attendance row, approver,
and exact clock-in and clock-out timestamps. Its ordered worked segments
give the site and exact timestamp boundaries of each period of work.
Breaks stay outside those segments. On reconciliation, require the
approval to match the current closed attendance row. Validate the
aggregate segment duration against Horilla's whole-minute worked total.
Reject ambiguous local clock times and clip eligible segments at the
requested site to the reporting window.
[Attendance list and validation](https://github.com/horilla/horilla-hr/blob/2.4.0/horilla_api/api_views/attendance/views.py#L260-L324) ·
[Manual REST validation](https://github.com/horilla/horilla-hr/blob/2.4.0/horilla_api/api_views/attendance/views.py#L407-L427) ·
[Clock-out validation](https://github.com/horilla/horilla-hr/blob/2.4.0/attendance/views/clock_in_out.py#L381-L393)

Start the history query at least one local calendar day before the
reporting window to include overnight work. Use an earlier date if
older rows can still overlap the window. Query a worker's attendance in
disjoint chunks of at most 100 dates, matching the page limit and
the one-row-per-worker-per-date constraint. Reject truncated responses
and rows outside the requested employee or dates. Compare two complete
reads of the attendance fields and approval export under one deadline.
Detected changes make the reconciliation unavailable. This check can
detect differing observations across requests. Horilla lacks a
transaction snapshot for this REST feed. Retain disjoint approved
segments when other segments overlap, and publish unresolved
references even if no worked segments qualify.
[Attendance filters](https://github.com/horilla/horilla-hr/blob/2.4.0/attendance/filters.py#L657-L675) ·
[Pagination limits](https://github.com/horilla/horilla-hr/blob/2.4.0/horilla_api/api_methods/base/pagination.py) ·
[Attendance uniqueness](https://github.com/horilla/horilla-hr/blob/2.4.0/attendance/models.py#L437-L446)

### ADP Workforce Now attendance adapter

Workforce Now's Work Schedule Day API exposes assigned shifts and their
date and time boundaries at `/time/v1/work-schedules` and
`/time/v1/workers/{associateOID}/work-schedules`. The reviewed response
does not establish a frozen publication history or an approved open-shift
claim. T-17 accepts published and revised evidence from the scheduler.
The RUN Pay Data Input API describes payroll import. A RUN API for reading
assigned shifts and approved exact attendance remains unverified.
[Workforce Now schedule guide](https://marketplace-cdn.adp.com/dev-portal/pdf/protected/Time_and_Labor_Management_%28TLM%29_Work_Schedule_Day_API_Guide_for_ADP_Workforce_Now_chapter_6#page=4) ·
[RUN payroll data input guide](https://marketplace-cdn.adp.com/dev-portal/pdf/protected/Payroll_Data_Input_API_Guide_for_RUN_Powered_by_ADP#page=6)

Read the manager's Workforce Now Team Time Cards with `$expand=dayEntries`
and the configured pay-period start. Use the tenant team filter and a
connection scoped to one organization, with the `timeSheet.read`
entitlement, a bearer token and mutual TLS. Require a complete response
for the selected period. The adapter treats truncated responses as
unavailable. Map only known associate and position IDs.
[Team Time Cards guide](https://marketplace-cdn.adp.com/dev-portal/pdf/protected/Team_Time_Cards_API_Guide_for_ADP_Workforce_Now#page=5) ·
[ADP Team Time Cards API contract](https://api-library-marketplace.adp.com/hcm-offrg-wfn/time/team-time-cards/v2/team-time-cards-swagger_v2-merged.json)

A processed card's `reviewStatusCode.codeValue` distinguishes
`ManagerApproved` from `EmployeeApproved`. Credit a closed work
time pair only within any stated partial-approval cutoff and when its
reported duration equals its offset-aware span. Map the entry's labor
allocation to a single site. Withhold entries with break data or
exceptions, duration-only work and unknown allocations. Detect overlaps
across mapped sites before selecting the requested site's work. Retain
verified zero local work when the approved time belongs to another site.

### BambooHR scheduling and attendance adapter

Scope one BambooHR company, schedule, site, bounded period and configured
employee mapping. Freeze the first observed published roster and record
later published assignments as revisions. Open-shift posts create a
claimable published shift with manager approval required. The shift name
carries an opaque correlation ID. An uncertain create response is recovered
by reading the same schedule for that ID before linking the provider shift.
Coverage requires the approved claim and the eligible employee on that
shift's current published assignment.
[List Shifts](https://documentation.bamboohr.com/reference/scheduling-list-shifts) ·
[Create Shift](https://documentation.bamboohr.com/reference/scheduling-create-shift) ·
[Approve a Shift Claim](https://documentation.bamboohr.com/reference/scheduling-approve-shift-claim)

Read closed clock entries for approved timesheets and verify the approval
again after reading the clock rows. Attribute work only when the clock
entry names a captured shift assigned to the same employee. Use only the
overlap with that assignment and the reporting window. Keep unknown or
conflicting clock intervals unresolved and retain approved work when a
later roster revision removes the assignment. Worker qualifications are
configured for the integration. BambooHR remains responsible for decisions
on claims and timesheet approval.
[List Timesheets](https://documentation.bamboohr.com/reference/list-timesheets) ·
[Approve Timesheet](https://documentation.bamboohr.com/reference/approve-timesheet) ·
[List Clock Entries](https://documentation.bamboohr.com/reference/list-clock-entries)

### Odoo Community HR attendance adapter

Community 19.0 exposes recurring working hours, including weekday, time
and week pattern, through its resource calendar. These describe expected
availability. T-19 uses published rosters and confirmed replacements from
a separate scheduler. Odoo's Planning app is outside the Community
integration.
[Community working-calendar model](https://github.com/odoo/odoo/blob/db70cb108c4f57f264867b6f90949df4470b6d6b/addons/resource/models/resource_calendar_attendance.py) ·
[Odoo editions](https://www.odoo.com/page/editions)

Use JSON-2 `search_read` with a read-authorized API key, a database, one
company, and mapped employee IDs. Read the attendance ID, employee ID,
UTC punch timestamps, computed worked hours, write timestamp, and punch
modes. Odoo's native approval fields concern extra hours. Require a
current `openpractice-odoo-approvals/1.0` export from an authorized HR
approver for whole-attendance reconciliation. Scope it to the exact
origin, database, and company. Match the employee, attendance ID, clock
span and `write_date` to the source row. Each segment identifies its site
and exact worked interval. Check that combined segment duration matches
Odoo's `worked_hours`, which can account for calendar lunch breaks.
Withhold open, technical, and automatic clock-outs from approved work.
[JSON-2 API](https://www.odoo.com/documentation/19.0/developer/misc/api/odoo.html) ·
[Community overtime fields](https://github.com/odoo/odoo/blob/db70cb108c4f57f264867b6f90949df4470b6d6b/addons/hr_attendance/models/hr_attendance.py#L50-L85) ·
[Worked-hours calculation](https://github.com/odoo/odoo/blob/db70cb108c4f57f264867b6f90949df4470b6d6b/addons/hr_attendance/models/hr_attendance.py#L160-L198)

Query by clock interval overlap so an earlier check-in stays visible.
Use a bounded `search_read` collection and verify all mapped employees'
company membership. Compare two reads of the attendance fields and HR
approval export under one deadline. An observed change or incomplete
result makes the feed unavailable. Check conflicts across approved sites
before crediting the requested site's intervals. Keep scheduler snapshots
and confirmed coverage links intact.

### TimeTrex Community schedule and attendance adapter

TimeTrex Community v11.3.0 exposes scheduled assignments through
`APISchedule.getSchedule`. Read Working assignments for mapped employees
at the configured branch. The scheduler supplies the frozen published
snapshot, subsequent confirmed revisions, and the coverage request links.
An open slot or an assignment observed before confirmation supplies no
confirmed coverage. T-20 uses read-only calls against TimeTrex.
[TimeTrex JSON API guide](https://coreapi.timetrex.com/workforce-management-api) ·
[TimeTrex Community source release](https://github.com/timetrex/TimeTrex/releases/tag/v11.3.0)

Read punches and Worked rows from `APIPunch.getPunch` and
`APIUserDateTotal.getUserDateTotal` for one configured company and pay
period. Require a verified timesheet and a matching supervisor decision
from `APIPayPeriodTimeSheetVerify` and `APIAuthorization`. A punch pair
must agree with the exact boundaries and total seconds of a worked row
for the same employee, punch control and branch. Respect explicit punch
gaps for breaks. Withhold transfers, overridden or inconsistent totals,
and rows edited at or after the approval timestamp. Leave overlaps,
unknown site attribution, and missing pairs unresolved.

Use a scoped API session cookie and read only the fields needed for
staffing. Configure the API user's timestamps for UTC to the second.
Validate the company of every mapped employee and refuse incomplete
collections. Compare two reads of punch, total, and verification data
under one deadline to detect changes observed during reconciliation.

## 6. Companion forks: openHR and openBooks

License findings (verified from upstream repositories 2026-11-26):

| Product | Upstream | Upstream license | Fork license | Extra obligation |
|---|---|---|---|---|
| openHR | frappe/hrms | GPL-3.0 | GPL-3.0 | Source on distribution; network use does not trigger. |
| openBooks | frappe/books | AGPL-3.0 | AGPL-3.0 | Section 13: modified network service must prominently offer source (in-app source link). |

Note: the frappe.io marketing site calls Frappe HR "AGPL-3.0" but the repository `license.txt` is GPL-3.0; the repository file governs. The Frappe Framework itself is MIT.

Fork compliance checklist (both forks):

1. Keep the original LICENSE intact and verbatim; keep upstream copyright notices.
2. Add opensoft copyright notices on modified files, with modification dates (GPL-3 section 5a).
3. Add a NOTICE/FORK.md stating fork relationship and upstream attribution.
4. License the whole fork under the upstream license; no proprietary files mixed in.
5. Public repository satisfies source availability; openBooks adds an in-app source link for AGPL section 13.
6. Do not use "Frappe" in product names (trademark; GPL-3 section 7e permits enforcement). Verify openHR and openBooks names for collisions before committing.

Governance: keep forks thin. MedxMSO and openPractice-specific additions (clinic credential fields, coverage-related doctypes, US payroll stubs) live in companion Frappe apps (openhr-ext, openbooks-ext) installed on the same bench via hooks, custom DocTypes and fixtures, also GPL/AGPL. Direct fork edits are reserved for changes that cannot be expressed as hooks. Contribute generic improvements upstream to shrink the delta; treat each upstream release (hrms ships roughly monthly, with breaking changes) as a dependabot-style PR with CI.

## 7. Microsoft licensing findings (MedxMSO cost model)

D365 Human Resources commercial pricing (2026): full license $135/user/month, minimum purchase 5 full licenses (purchase floor on the base SKU only); Self Service $4/user/month covers employees AND managers approving leave for direct reports. A 10-clinic, 150-staff MSO: 5 x $135 + 150 x $4 = $1,275/month (~$15.3k/year). Multi-company is native via legal entities with shared worker master, cross-entity employment records, and per-entity data access restriction. Licenses are assigned through the Microsoft 365 admin center (required for F&O family since 2025-11).

Microsoft AI Cloud Partner Program benefit packages (Launch $350, Core $925, Advanced $3,000, Expanded $4,125/year) contain NO D365 HR licenses. Relevant contents: Teams Enterprise seats (Launch 5 / Core 15) include Shifts; Business Central Premium seats (Launch 4 / Core 15) include BC's light built-in HR (employee records, qualifications, absence registration). Partner licenses are internal-use only and lapse with membership. Conclusion: partner packages are a cheap integration testbed for the Shifts/Graph adapter, not a production HR path.

Comparison anchor: Frappe HRMS self-hosted is infrastructure-only (~$40/month VPS or Frappe Cloud from $5/site/month) with no per-user fees - the openHR path is ~30x cheaper than D365 HR at 150 staff, which is why it is the primary reference implementation.

## 8. Seam and degraded operation

The seam rule: openPractice owns everything operational and patient-facing; the connected HR system owns everything employment-facing; openPractice caches the minimum employment data needed to run a clinic day. The HR system can be down for days and the visit book, room assignments and gap detection keep working, flagged as stale. openPractice MUST keep operating when the staff-schedule provider is unreachable.

### 8.1 Internal to openPractice

| Data / function | Rationale |
|---|---|
| Visit book and visit-type resource model (staff-minutes per role/skill, equipment windows, room turnover) | Patient-facing scheduling never depends on HR availability; this is openPractice-owned mathematics. |
| Coverage requirements (computed) | Derived from the visit book; no HR read needed to compute demand. |
| Staff reference cache: worker id, name, role, skill level, certifications with expiry, home clinic | Needed to render the schedule, validate assignments and block credential-expired work even offline. It is a cache, never a master. |
| Roster and leave snapshot: rolling 28 days roster, 90 days approved leave | A clinic must open Monday morning on Friday's sync. |
| Staff-to-visit/room assignments | Mirrors ruling 31 of `define-mvp-practice-foundation` (openPractice owns the administrative appointment): assignment to operational work is openPractice data, not HR data. |
| Gap detection, resolution ladder and triage records | Operational decisions with patient-care consequences; the audit trail lives with the visit book. |
| Provisional records: manual staff additions, staff-present fallback attendance | Offline survival data, marked provisional and reconciled later. |

### 8.2 Owned by the HR system

| Data / function | Rationale |
|---|---|
| Worker master, employment records, departments | Employment is an HR fact. |
| Skills and certifications master (source of the cached copy) | Expiration and verification authority sits in HR. |
| Leave/PTO request and approval workflow | An HR policy decision, not an operational one. |
| Roster publishing (as-designed), revisions, open-shift fills, swaps | The whole point of the boundary. |
| Clock events and payroll hours | openPractice consumes as-built for variance; HR/payroll owns pay truth. |

### 8.3 Degradation tiers

- **Tier 0 - connected.** Live reads; `postOpenShift` write-backs land immediately. Sync cadence: polls every 15 minutes, webhooks where the vendor supports them, full reconcile nightly.
- **Tier 1 - stale cache.** Provider unreachable: run from the snapshot with a staleness badge and timestamp. Gap detection still fires but results carry an uncertainty flag once cache age exceeds TTL (4 hours). Writes queue in an outbox, following the `ehr-boundary` demographic-outbox pattern, and drain on reconnect.
- **Tier 2 - extended outage (> 24 hours).** Provisional mode: front desk records staff present and walk-in coverage manually, behind a tiered sign-off. Visits never block. Nothing provisional auto-becomes permanent.

### 8.4 Reconciliation on reconnect

1. **HR wins on employment facts.** Authoritative worker master, skills, leave, current roster and attendance replace the corresponding cache entries. Preserve the published roster and source revision references for variance. Count an open-shift replacement toward planned coverage once the authoritative roster shows the confirmed assignment.
2. **Provisional records never vanish.** They persist as audit entries marked superseded; any provisional record touching patient-care documentation or pay goes to human review, never auto-merge.
3. **Pay truth is never openPractice's.** Provisional as-built attendance is advisory for variance analytics during the outage; payroll-relevant hours reconcile in the HR/payroll system.

Inverted credential rule: a credential check that silently passes on stale data is worse than one that fails loudly. When the cache is stale beyond TTL, credential validation becomes STRICTER (warns on anything near expiry), never looser.
