# Tasks

## Contract

- [x] T-01 Author the `openpractice-staff-schedule-provider/1.0` contract and canonical schema in `contracts/` for workers and skills, leave, roster revisions, approved attendance, clock events and open shifts.
- [x] T-02 Define conformance test suite with synthetic fixtures every adapter must pass.
- [x] T-03 Specify revision tracking for the published baseline and confirmed revised assignments. Define the readback for HR-approved worked intervals and unresolved attendance. [MVP acceptance evidence](#mvp-contract-demand-variance-and-openhr-evidence)

The [provider contract and schema](../../../contracts/staff-schedule-provider/1.0/README.md) define the canonical workforce messages. The shared Python suite checks each feed's schema with synthetic examples. The T-26 loopback case uses the same conformance harness as the native openHR case.

## Coverage engine

- [ ] T-04 Model visit-type resource requirements (duration per role, skill mix, equipment usage windows, room turnover, upfront work).
- [x] T-05 Compute precise overlaps from the visit calendar's staff requirement windows (AP-10). Preserve peak simultaneous staffing and staff-minutes in the 30-minute views. [MVP acceptance evidence](#mvp-contract-demand-variance-and-openhr-evidence)
- [ ] T-06 Define baseline + flexible-reserve staffing model (float pool, per-diem tiers).

## Variance and gap resolution

- [x] T-07 Implement three-state roster comparison and deficit emission (role, skill, interval, minutes). [MVP acceptance evidence](#mvp-contract-demand-variance-and-openhr-evidence)
- [ ] T-08 Implement resolution ladder: float -> open-shift cascade via postOpenShift -> overtime -> appointment triage (tiered sign-off required for triage).
- [x] T-09 Skill-aware backfill validation against certifications with expiration blocking. [MVP acceptance evidence](#mvp-contract-demand-variance-and-openhr-evidence)
- [ ] T-10 Variance analytics: hours variance %, recurring-gap detection, forecast accuracy feedback.

## Adapters

- [x] T-11 openHR (Frappe HRMS REST) adapter - reference implementation for MVP. [MVP acceptance evidence](#mvp-contract-demand-variance-and-openhr-evidence)
- [x] T-12 QuickBooks Time API adapter (share auth/plumbing design with LedgerLinc).
- [x] T-13 Microsoft Graph Shifts adapter and live QA acceptance (Schedule.Read.All / Schedule.ReadWrite.All, draft and shared shift mapping, and copied shifts without a user ID). [Validation evidence](#t-13-microsoft-teams-shifts-validation-evidence)
- [x] T-14 Gusto approved-attendance adapter, local conformance, MedxMSO multi-EIN handling, and live demo validation. [Validation evidence](#t-14-gusto-validation-evidence)
- [x] T-15 OrangeHRM Starter REST clock evidence adapter, local conformance, and live QA validation. [Validation evidence](#t-15-orangehrm-starter-validation-evidence)
- [x] T-16 Horilla validated-attendance REST adapter, local conformance, and live QA validation. [Validation evidence](#t-16-horilla-validation-evidence)
- [x] T-17 ADP Workforce Now Team Time Cards adapter and local conformance. [Validation evidence](#t-17-adp-workforce-now-validation-evidence)
- [x] T-18 BambooHR scheduling and approved attendance adapter and local conformance. [Validation evidence](#t-18-bamboohr-validation-evidence)
- [x] T-19 Odoo Community HR attendance adapter, local conformance, and live QA validation. [Validation evidence](#t-19-odoo-community-hr-validation-evidence)
- [x] T-20 TimeTrex Community roster readback, approved attendance adapter, local conformance, and live QA validation. [Validation evidence](#t-20-timetrex-community-validation-evidence)

### MVP contract, demand, variance and openHR evidence

Sixteen portable tests passed against code `ac4536517637c4ebbee93ccaa931ca30371bb4f7` and the provider schema at spec `de65b804297fc5875ca016a2aceab789e47a0412`. These checks used synthetic bookings and a loopback Frappe REST fixture. The native openHR and hosted T-26 results are already recorded below at their own tested revisions. [Provider schema](../../../contracts/staff-schedule-provider/1.0/schema.json) · [PracticeLab regression CI on the same staffing source](https://github.com/opensoft/openPractice-code/actions/runs/47757846837/job/146425185657)

| Task | Acceptance evidence |
| --- | --- |
| T-03 | The canonical staffing contract defines one frozen published snapshot, ordered confirmed revisions, and reconciliation scoped to the current roster. Shared conformance verifies stable history and distinguishes approved worked intervals from unresolved attendance and raw clock events. [Provider contract](../../../contracts/staff-schedule-provider/1.0/README.md#rules-across-messages) · [Conformance code](https://github.com/opensoft/openPractice-code/blob/ac4536517637c4ebbee93ccaa931ca30371bb4f7/src/open_practice/tests/staff_provider_conformance.py#L67) |
| T-05 | The demand tests retain the exact 09:10–09:20 overlap, with two simultaneous qualified RNs and 20 RN-minutes in the 09:00–09:30 reporting bucket. They also verify previsit and adjacent windows, report clipping, and separation by site, role and skill. The saved-booking test runs demand from the actual synthetic booking pair. [Demand tests](https://github.com/opensoft/openPractice-code/blob/ac4536517637c4ebbee93ccaa931ca30371bb4f7/src/open_practice/tests/test_staffing_demand.py#L32) · [Saved-booking tests](https://github.com/opensoft/openPractice-code/blob/ac4536517637c4ebbee93ccaa931ca30371bb4f7/src/open_practice/tests/test_staffing_qa_bookings.py) |
| T-07 | The callout leaves the published roster intact and identifies both affected procedures and one qualified RN short from 09:10 to 09:20. A confirmed float clears the planned gap. Approved arrival at 09:12 gives two RN-minutes of actual shortfall. Reconciliation refuses a stale roster reference and retains unresolved exceptions. [Variance tests](https://github.com/opensoft/openPractice-code/blob/ac4536517637c4ebbee93ccaa931ca30371bb4f7/src/open_practice/tests/test_staffing_variance.py#L54) · [Native and hosted T-26](#t-26-validation-evidence) |
| T-09 | Backfill ranking rejects the wrong qualification, another site, insufficient availability, a conflicting roster assignment, and a matching certification that expires within the requested interval. The live T-26 record also shows the unqualified RN excluded. [Backfill tests](https://github.com/opensoft/openPractice-code/blob/ac4536517637c4ebbee93ccaa931ca30371bb4f7/src/open_practice/tests/test_staffing_variance.py#L90) · [T-26 run](evidence/t-26-denver-session-desk-openhr-live-2026-12-03.jsonl) |
| T-11 | The MVP REST adapter posts a pending request and reads native openHR roster confirmation and approved attendance. The loopback suite confirms the same conformance and reports interrupted reads as provider unavailable. Live T-26 verifies the submitted Shift Assignment, approved Attendance, and their effect on the frozen baseline, planned coverage and actual shortfall. [Adapter tests](https://github.com/opensoft/openPractice-code/blob/ac4536517637c4ebbee93ccaa931ca30371bb4f7/src/open_practice/tests/test_openhr_adapter.py#L201) · [Native and hosted T-26](#t-26-validation-evidence) |

The complete visit-type resource model, reserve model, resolution ladder, variance analytics and provider-outage workflows have their own open tasks. The [T-28 decision](owner-ratification.md) covers the isolated synthetic MVP only. Live QuickBooks Time v1, ADP and BambooHR acceptance still require their tenant evidence.

### T-05 demand during an openHR outage

The disposable PracticeLab run at code `013fe5ca65b780883db8baa13c703ef1468e291b` configured an openHR fixture, saved two procedures, and read confirmed coverage. When the configured roster endpoint returned HTTP 503, openPractice kept the same saved bookings and demand of two procedure-qualified RNs from 09:10 to 09:20 with 20 RN-minutes. The browser showed roster coverage as unavailable and saved another appointment. After the provider recovered, the browser and API read confirmed coverage again. [PracticeLab acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47791817977/job/146535662128) · [Outage test PR](https://github.com/opensoft/openPractice-code/pull/33)

The draft registry candidate repeated these checks after merge at `a30d70505f02efdc894299f84804e1f576b924be`. [Post-merge PracticeLab acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47792944357/job/146539492639)

The [degraded operation tasks](#seam-and-degraded-operation) track cache freshness, queued writes, provisional attendance and reconnect reconciliation.

### T-05 half-hour summary in Session Desk

The disposable Frappe and Chromium run for code `5ea1c1de1c68800d9bdb0a791d822257aea32ff9` showed exact demand of two procedure-qualified RNs from 09:10 to 09:20 alongside a 09:00–09:30 bucket with peak demand of two and 20 RN-minutes. The UI and API retained both projections for the same saved bookings across reload, a simulated openHR roster HTTP 503, and provider recovery. The portable HTTP regression also covered two overlapping bookings that crossed 09:30. It reported peak demand of two in each bucket and allocated six RN-minutes before 09:30 and 14 afterward. [Disposable browser run](https://github.com/opensoft/openPractice-code/actions/runs/47960857554/job/147122575879) · [Code and tests](https://github.com/opensoft/openPractice-code/pull/62)

### T-05 staffing windows captured at booking

The synthetic Session Desk HTTP regression reproduced existing bookings
changing from two procedure-qualified RNs and 20 RN-minutes at 09:10–09:20 to
40 RN-minutes at 09:05–09:25 after their visit-type definition changed. Code
`275bedcc98d90d7165d764efb74ac21579b3dc50` saves each booking's staffing
requirements when it is inserted and reuses them on retry and readback. A
booking from before the snapshot field retains the original shipped window.
The original pair still needs two qualified RNs and 20 RN-minutes. A new
10:10 booking uses the revised 10:05–10:25 window, including its pre-visit
work. All 32 focused Session Desk and staffing tests passed locally.

The isolated upgrade fixture checks an actual source booking from rebuilt
`606466c`, a booking made before the definition change on the target, and a
new booking after the change. It repeats the same checks after migration
replay. The existing Staffing QA scenarios still read the same booked
windows and preserve the terminal receipt format. At the time of that run, hosted T049 and T-28
were pending.
[Code PR #77](https://github.com/opensoft/openPractice-code/pull/77) ·
[Fresh bench](https://github.com/opensoft/openPractice-code/actions/runs/48124404593/job/147683396263) ·
[Isolated upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48124456323/job/147683593703)

### T-05 booked staffing across local midnight

The Session Desk regression booked a procedure at 00:03 with one qualified
RN required from 23:58 to 00:08. Code `df699091e7389582d6700e3893efee88c8d9570d`
finds the booking on both dates and preserves the full staffing window. The
day reports count two RN-minutes before midnight and eight afterward, including
when an older booking lacks the new report dates. The isolated Frappe upgrade
from rebuilt `606466c` logged that split after both its first migration and
migration replay. [Code PR #78](https://github.com/opensoft/openPractice-code/pull/78) ·
[Original isolated upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48128505634/job/147697987563)

The combined code head `93ffca6c8643bc4b8a31819cda554e155531a9da` retains the
same AP-10 patch on the Colorado acknowledgment fix. All 87 portable Session
Desk, staffing, billing and X12 checks passed with both exact clinical-facts
schemas.

The fresh Frappe bench, PracticeLab browser and native openHR T-26, and
isolated upgrade passed on the combined head. The upgrade repeated the 2/8
RN-minute split after migration and replay, and also kept the frozen 837P and
its correlated synthetic reports. Hosted T049 and T-28 were pending
at the time of that run.
[Fresh bench](https://github.com/opensoft/openPractice-code/actions/runs/48140256782/job/147739618868) ·
[PracticeLab](https://github.com/opensoft/openPractice-code/actions/runs/48140266694) ·
[Combined isolated upgrade](https://github.com/opensoft/openPractice-code/actions/runs/48140257198/job/147739629158)

### T-07 unresolved attendance in Session Desk

The disposable Frappe and Chromium run for code `5de929e09b9f069c870804a3c8bf6b3ac388b9bd` read approved attendance for two saved 09:10 procedures from a synthetic openHR reconciliation. An approved 09:12 arrival left a shortfall of two RN-minutes. Session Desk separately displayed one attendance exception needing review. The Desk API returned the count without the provider's exception reference. When the roster fixture returned HTTP 503, the Desk showed coverage as unavailable and hid the count. Both the shortfall and the count returned after recovery. The portable regression distinguishes an unavailable reconciliation, an approved reconciliation with zero exceptions, and one with an unresolved exception. [Disposable browser run](https://github.com/opensoft/openPractice-code/actions/runs/47962513376/job/147128205762) · [Code and tests](https://github.com/opensoft/openPractice-code/pull/63)

### T-12 QuickBooks Time validation evidence

The adapter passed nine synthetic cases against a loopback HTTP fixture built
from the documented QuickBooks Time v1 wire formats. The fixture ran the
shared contract checks for workers, timed approved leave, clock events,
roster revisions, attendance and open shifts. The fixture reproduced the
T-26 staffing scenario with demand for two qualified RNs and 20 RN-minutes
from 09:10 to 09:20. The callout left one qualified
RN short for ten minutes. The draft and unqualified assignment kept the
request pending. Publishing the eligible float preserved the frozen roster
and closed the planned gap. Approving the closed 09:12 timecard left two
RN-minutes short. The full 23-test regression passed, including both live
openHR cases.

**Live QuickBooks Time v1 T-12 remains pending until a client approves testing
in their QuickBooks Time account.** Run T-12 in the approved account with the
same three synthetic RNs. Verify that coverage stays pending
until the provider publishes the qualified float, the published baseline
retains the original assignments, and the approved 09:12 arrival leaves
two RN-minutes short.

### QuickBooks Online sandbox TimeActivity evidence

**Passed on 2026-11-27.** The QA runner used Azure Key Vault credentials to
refresh Intuit authorization, created one synthetic employee TimeActivity
through the QuickBooks Online Accounting sandbox API, and fetched it by ID.
The readback matched TimeActivity `1073741824`, dated 2026-11-27, with eight
nonbillable minutes. A second run fetched the same ID, kept the original
receipt intact, and made no second create request. The repository runner
also passed the readback against that receipt. This verifies the Accounting
API write and read of a time entry. Live staff scheduling and approved
attendance still require the QuickBooks Time v1 test above.
[Sandbox runner at code commit `a972395`](https://github.com/opensoft/openPractice-code/blob/a972395c031860313aa23c8e2ea5c8f1378f1ad7/scripts/qbo_sandbox/timeactivity_smoke.py)

### T-13 Microsoft Teams Shifts validation evidence

**Local conformance passed** against a loopback fixture using Microsoft Graph
v1.0 response shapes and the same synthetic three RNs as T-12. The two
procedures needed two qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes.
The callout left a ten-minute gap. Posting the open shift and approving a
claim with a draft assignment kept coverage pending. Sharing the float's
assignment closed the planned gap and preserved the original published roster.
The employee-confirmed float timecard was visible as raw clock evidence.
Manager confirmation made the approved 09:12–09:20 interval available and left
one RN short from 09:10 to 09:12, totaling two RN-minutes. The fixture also
covered missing copied-shift assignees, an ambiguous acknowledgment, competing
claims, and a recorded break.

The QA roster fixture defines two VAs, two LVNs, three RNs, two NPs, and two MDs.
Each run selects each participant's specialty and scheduled or float assignment.
A second loopback case rotated the RN assignments and verified that publishing
a float with the wrong specialty left coverage pending and the full ten-minute
gap open. [QA roster and loopback tests](https://github.com/opensoft/openPractice-code/tree/3e83272547ab21a81fe530766facd15c74ff34ad/src/open_practice/tests)

**Live T-13 passed on 2026-11-28.** The dedicated `openPracticeQA1` team had
Shifts and Time Clock enabled. The test used Microsoft Graph v1.0, three
synthetic accounts, and a 2026-11-26 fixture in the America/Denver time zone.

| Check | Live result |
| --- | --- |
| Publish the original roster | RN-01 and RN-02 met peak demand of two procedure-qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. |
| Publish the callout and post the open shift | The callout left a 10 RN-minute gap. Coverage stayed pending after the draft post and after RN-03 claimed the open shift with no published replacement assignment. |
| Approve and publish the float assignment | Microsoft Graph returned the approved claim and published RN-03 assignment. Coverage became confirmed and the revised roster showed zero planned shortfall. The frozen roster retained RN-01 and RN-02, and the revised roster showed RN-01 and RN-03. |
| Confirm attendance in Teams Shifts | Microsoft Graph returned `confirmedBy=manager` for the closed float timecard. The approved 09:12–09:20 interval left one qualified RN short from 09:10 to 09:12, totaling two RN-minutes. |

The live receipt recorded a pass at 15:27:17 UTC under run
`aa7db68b773042ca900ccff2499d4286`. Its SHA-256 digest is
`5282c171ee59a0f848c485cd6778265ff8de7132f4bd293940af8595ceb5a149`.

#### Hosted PracticeLab T-13 at `1cfa7fb`

**Passed on the first QA image on 2026-12-03 La Paz time.** The hosted Staffing QA screen used the two synthetic Demo clinic procedures saved in Session Desk for 2026-12-03 at 09:10 Denver time. Teams used a separate QA calendar date, 2026-11-24, and preserved the selected booking references and the 09:10–09:20 Denver-time window. The saved pair required two procedure-qualified RNs and 20 RN-minutes. The callout left 10 RN-minutes short. The float's claim stayed pending until Teams published the assignment, which closed the planned gap. The manager-approved 09:12 arrival left two RN-minutes short from 09:10 to 09:12. Run `6565fa2c496745b392be37377cc34d01` used image `sha256:9228c90bedd43b4e4219254440967ef18ec46a90603fa61f3fa79408b34919ad`, built from the same Git tree as assembly-pinned `1cfa7fb`. [First QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/575) · [Assembly code pin](https://github.com/opensoft/openPractice/pull/27)

- [x] Rerun hosted Teams Shifts T-13 from the saved booking pair on the corrected QA image.

**Passed on the corrected QA image on 2026-12-04 La Paz time.** The hosted Staffing QA screen used the same two synthetic Demo clinic bookings saved in Session Desk for 2026-12-03. The run preserved the selected booking references and used the 09:10–09:20 Denver-time window on the separate Teams QA calendar date of 2026-11-22. The pair required two procedure-qualified RNs and 20 RN-minutes. The callout left 10 RN-minutes short. Coverage stayed pending after the float claimed the open shift, and Teams publication closed the planned gap. The manager-approved 09:12 arrival left one qualified RN short from 09:10 to 09:12, totaling two RN-minutes.

On 2026-12-04 at 07:31 La Paz time, a smoke check after assembly PR #31 confirmed that PracticeLab QA still served code `1cfa7fb` on the corrected image `sha256:85aa3911a78b9d84b64efb57ad3679f53c7f67b8dc3329208281358fd768f0ef`. Flux had applied Tenant revision `666616b1a3673a31ad2196deec010fda545aa99f`. All ten application and init container image IDs across the five QA pods matched the expected digest. The hosted Staffing QA screen showed **Passed** for run `84832a71f3884febbe68bf060ab6b3e2` and the same two saved December 3 Session Desk bookings before and after a full browser reload. After reload, it still showed the pending float claim, publication closing the planned gap, and the approved 09:12 arrival leaving two RN-minutes short from 09:10 to 09:12 Denver time. [Assembly PR #31](https://github.com/opensoft/openPractice/pull/31) · [Corrected QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/577)

On 2026-12-04 at 07:53 La Paz time, a hosted smoke check after assembly PR #32 confirmed that QA still ran code `1cfa7fb` on the corrected image `sha256:85aa3911a78b9d84b64efb57ad3679f53c7f67b8dc3329208281358fd768f0ef`. All ten application and init container image IDs across five QA pods matched the digest, and Flux reported Tenant revision `666616b1a3673a31ad2196deec010fda545aa99f`. Staffing QA showed **Passed** for the same T-13 run `84832a71f3884febbe68bf060ab6b3e2` and the same two December 3 Session Desk bookings before and after a full browser reload. The result still showed the float claim pending until Teams publication, publication closing the planned gap, and the approved 09:12 arrival leaving two RN-minutes short from 09:10 to 09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) · [Assembly PR #32](https://github.com/opensoft/openPractice/pull/32) · [Corrected QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/577)

Live run `84832a71f3884febbe68bf060ab6b3e2` used code `1cfa7fb1e358a55145763bbcd94ce51f8141d9ae` at image digest `sha256:85aa3911a78b9d84b64efb57ad3679f53c7f67b8dc3329208281358fd768f0ef`. The run receipt has SHA-256 `096521a618cd6cf1b38961b1d18b0d2f8b947297ee05e7c58dd1512520eadcaa`. [Corrected QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/577) · [Assembly code pin](https://github.com/opensoft/openPractice/pull/27)

##### Hosted procedure selection reload on c6f1d49

**Passed on 2026-12-04 at 08:30 La Paz time.** PracticeLab QA ran code
`c6f1d49329e07abde5f2bdb792739aaea2b58ce4` on image
`sha256:dfdcdb6b3785d3ea61abbbbe0189b38382a5bbf3307d4dfaa4b23e3bf8fe2e52`.
All ten application and init container image IDs across the five QA pods
matched the digest. Flux reported Tenant revision
`c74079fa14894283b96ab7540b49a62cc3f6306c`. The JavaScript served to
the browser matched the pinned picker source after line-ending normalization.

The browser selected the two synthetic Demo clinic procedures saved in
Session Desk for 2026-12-03. A full reload restored the booking date and both
procedure selections automatically. The same saved Teams T-13 run
`84832a71f3884febbe68bf060ab6b3e2`, originally recorded on `1cfa7fb`,
still showed **Passed**. The saved result showed that the float claim stayed
pending until Teams published the replacement and closed the planned gap.
The approved 09:12 arrival left two RN-minutes short from 09:10 to 09:12
Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586) ·
[Assembly code pin](https://github.com/opensoft/openPractice/pull/34)

On 2026-12-04 at 08:53 La Paz time, a hosted smoke check after assembly PR #38
confirmed that all ten application and init container image IDs across five
PracticeLab QA pods still matched the `c6f1d49` image. Flux reported Tenant
revision `c74079fa14894283b96ab7540b49a62cc3f6306c`. After a full browser reload,
Staffing QA restored the December 3 booking date and both selected procedures.
The same saved Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2` still showed
**Passed**, with the approved 09:12 arrival leaving two RN-minutes short from
09:10 to 09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Assembly PR #38](https://github.com/opensoft/openPractice/pull/38) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586)

On 2026-12-04 at 10:22 La Paz time, a hosted smoke check after assembly PR #40
confirmed that all ten application and init container image IDs across five
PracticeLab QA pods still matched the `c6f1d49` image. Flux reported Tenant
revision `90cbee7022b07e234478683fa248f3f4e7504db2`. A full browser reload
restored the December 3 booking date and both selected procedures. The same
saved Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2` stayed visible as
**Passed**, with the approved 09:12 arrival leaving two RN-minutes short
from 09:10 to 09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Assembly PR #40](https://github.com/opensoft/openPractice/pull/40) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586)

On 2026-12-04 at 12:24 La Paz time, a hosted smoke check after assembly PR #41
confirmed that all ten application and init container image IDs across five
PracticeLab QA pods still matched the `c6f1d49` image. Flux reported Tenant
revision `f056edaf0bfe94df8f406ffbb490364c0f2e7d90`. A full browser reload
restored the December 3 booking date and both selected procedures. The same
saved Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2` stayed visible as
**Passed**, with the approved 09:12 arrival leaving two RN-minutes short
from 09:10 to 09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Assembly PR #41](https://github.com/opensoft/openPractice/pull/41) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586)

- [Runtime receipt](evidence/staffing-qa-pr41-runtime-2026-12-04.json) has committed SHA-256
  `4ee58eabc12704d1d803714ea75dce0227e6cb9db48e89b85e87b6d5cf820567`.
- [Browser reload receipt](evidence/staffing-qa-pr41-reload-2026-12-04.json) has committed SHA-256
  `26f34d58a72acfc44e6a293b9cceadba359af1c42169e6fe77898c526f06e56a`.

On 2026-12-04 at 12:47 La Paz time, a hosted smoke check after assembly PR #43
confirmed that all ten application and init container image IDs across five
PracticeLab QA pods still matched the `c6f1d49` image. Flux reported Tenant
revision `2a71bac47e1420b23cad0f5d38562babc97cdf58`. A full browser reload
restored the December 3 booking date and both selected procedures. The same
saved Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2` stayed visible as
**Passed**, with the approved 09:12 arrival leaving two RN-minutes short
from 09:10 to 09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Assembly PR #43](https://github.com/opensoft/openPractice/pull/43) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586)

- [Runtime receipt](evidence/staffing-qa-pr43-runtime-2026-12-04.json) has committed SHA-256
  `265b8cd602c3552fd05d68fac67cbd323542d4481b0c461e757dbb575007bba4`.
- [Browser reload receipt](evidence/staffing-qa-pr43-reload-2026-12-04.json) has committed SHA-256
  `1681764815afb8e7f9285bf83079285ac3aaab60b25f1df67a385f7fca61616e`.

On 2026-12-04 at 13:28 La Paz time, a hosted smoke check after assembly PR #45
confirmed that all ten application and init container image IDs across five
PracticeLab QA pods still matched the `c6f1d49` image. Flux reported Tenant
revision `f2ab6df0f2e03a0e39648c3e58c83b9d8a36cffb`. A full browser reload
restored the December 3 booking date and both selected procedures. The same
saved Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2` stayed visible as
**Passed**, with the approved 09:12 arrival leaving two RN-minutes short
from 09:10 to 09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Assembly PR #45](https://github.com/opensoft/openPractice/pull/45) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586)

- [Runtime receipt](evidence/staffing-qa-pr45-runtime-2026-12-04.json) has committed SHA-256
  `4a54d337d9995ff10fedb0cf00b43250346bb36d7240079cc20e17b7f622d4cc`. A follow-up readback at 13:39 La Paz time records
  each observed application and init-container image ID and confirms
  that all ten still matched the expected digest.
- [Browser reload receipt](evidence/staffing-qa-pr45-reload-2026-12-04.json) has committed SHA-256
  `eaa066fd37e573651fde13c8eaab7b0d98741781f6e4bda535f4f9aaa514eabe`.

On 2026-12-04 at 14:32 La Paz time, a hosted smoke check after assembly PR #46
confirmed that all ten application and init container image IDs across five
PracticeLab QA pods matched the `c6f1d49` image. The runtime receipt lists the
observed image IDs by pod and container. Flux reported Tenant revision
`41c5a6f8ee2ff71846dc9d31d1c8b5b6fce9b1f2`. A full browser reload restored
the December 3 booking date and both selected procedures. The same saved
Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2` stayed visible as **Passed**,
with the approved 09:12 arrival leaving two RN-minutes short from 09:10 to
09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Assembly PR #46](https://github.com/opensoft/openPractice/pull/46) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586)

- [Runtime receipt](evidence/staffing-qa-pr46-runtime-2026-12-04.json) has committed SHA-256
  `929ebc298ff269d3d596ea80e82986a48c74733a620053947a19571a951ca893`.
- [Browser reload receipt](evidence/staffing-qa-pr46-reload-2026-12-04.json) has committed SHA-256
  `97e4d5f9878a9cdc8955cbe93f4f3d959122556ddc92f63e77541694cf1685eb`.

On 2026-12-04 at 17:25 La Paz time, a hosted smoke check after assembly PR #47
confirmed that all ten application and init container image IDs across five
PracticeLab QA pods matched the `c6f1d49` image. The runtime receipt lists the
observed image IDs by pod and container. Flux reported Tenant revision
`ac484e04149465314ffdc8a91586fd2fc41d6639`. A full browser reload restored
the December 3 booking date and both selected procedures. The same saved
Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2` stayed visible as **Passed**,
with the approved 09:12 arrival leaving two RN-minutes short from 09:10 to
09:12 Denver time. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Assembly PR #47](https://github.com/opensoft/openPractice/pull/47) ·
[QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/586)

The original corrected-image run recorded the Teams QA fixture date as
`2026-11-22` for run `84832a71f3884febbe68bf060ab6b3e2`. The browser reload
receipt preserves that run ID and fixture date. The `2026-11-21` Teams QA
fixture date belongs to run `f7dd374cca8f4363a4486b1ca42a7721`.
[Corrected-image run record](#hosted-practicelab-t-13-at-1cfa7fb) ·
[November 21 run receipt](evidence/t-13-practicelab-hosted-2026-12-04.jsonl#L2)

- [Runtime receipt](evidence/staffing-qa-pr47-runtime-2026-12-04.json) has committed SHA-256
  `da698594f614d919e7409e56dc796ffc5152028d4f208d8212613851b9018d1f`.
- [Browser reload receipt](evidence/staffing-qa-pr47-reload-2026-12-04.json) has committed SHA-256
  `52b8ca0c09c7ccde0456fc6172ed4745f28e2c25dd815175a21c2a02024485ed`.

##### Hosted result persistence at `606466c`

**Passed on 2026-12-04 at 21:34 La Paz time.** After the corrected PracticeLab
QA rollout, Flux reported Tenant revision
`1312c61b8447834fc44601223bd539a311359f1f`. All ten application and init
container image IDs across five QA pods matched the `606466c` image built
with the PracticeLab Dockerfile.

The original Teams T-13 pass was restored to Frappe from its verified receipt
before the rollout. After the rollout, the Staffing QA API returned run
`84832a71f3884febbe68bf060ab6b3e2` as **Passed** from the site database
while Redis had no result key for that run. A full browser reload restored
the December 3 booking date and both selected procedures. The same run
remained **Passed** before and after reload, with the November 22 Teams
fixture and the approved 09:12 arrival leaving two RN-minutes short from
09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa) ·
[Persistence fix](https://github.com/opensoft/openPractice-code/pull/29) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

- [Runtime receipt](evidence/staffing-qa-606466c-runtime-2026-12-04.json) has committed SHA-256
  `f4e9146a71acf114f9cac398a7acb7664d6c60cf7f07545db149de2cc1e0292d`.
- [Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json) has committed SHA-256
  `4a1daa7280a56894585613fc93baaf4691baad263d45a2d96855a6b087f6fc63`.
- [Browser reload receipt](evidence/staffing-qa-606466c-reload-2026-12-04.json) has committed SHA-256
  `cf5434a8b2722bf7f995a6e3a3fa8b663c028a6a900d4d493ec1651a1796e0a3`.

##### Hosted reload after assembly PR #50 at `606466c`

**Passed on 2026-12-04 at 22:53 La Paz time.** After assembly PR #50, all ten
application and init container image IDs across five PracticeLab QA pods
still matched the corrected `606466c` image. Flux reported Tenant revision
`1312c61b8447834fc44601223bd539a311359f1f`. Assembly main was at `ee72633`
by the time of the runtime readback, following the spec pin update in PR #51.
[Assembly PR #50](https://github.com/opensoft/openPractice/pull/50) ·
[Assembly PR #51](https://github.com/opensoft/openPractice/pull/51) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The same Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. Its approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

The Staffing QA API read the same result from Frappe at both checks, with
the Redis result key for that run absent each time. The before- and
after-reload database responses matched byte for byte. Their contents
matched the previously committed receipt after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr50-runtime-2026-12-04.json) has committed SHA-256
  `b46bbff2531e04cf1acf52210977ef690a5f5d55622f8f71e440121febbac2f0`.
- [Browser reload receipt](evidence/staffing-qa-pr50-reload-2026-12-04.json) has committed SHA-256
  `289a76caac75fa04371e6446a53252749605e5111ceda91cde1bbda0a37e4657`.

##### Hosted reload after assembly PR #52 at `606466c`

**Passed on 2026-12-04 at 23:22 La Paz time.** All ten application and init
container image IDs across five PracticeLab QA pods still matched the corrected
`606466c` image after assembly PR #52. Flux reported Tenant revision
`c42dc2a80690d08a324d9add76e273e2b9f10a5a`, which includes the QA rollout.
Assembly main was at `d82ab7c` after the spec pin update in PR #53 when the
runtime readback ran.
[Assembly PR #52](https://github.com/opensoft/openPractice/pull/52) ·
[Assembly PR #53](https://github.com/opensoft/openPractice/pull/53) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The same Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

The Staffing QA API read the same result from Frappe before and after reload.
The run's Redis result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr52-runtime-2026-12-04.json) has committed SHA-256
  `d63a6e825a8798ec976f375523b2a04b824881d3e770fe3910b8abad9fbd6a90`.
- [Browser reload receipt](evidence/staffing-qa-pr52-reload-2026-12-04.json) has committed SHA-256
  `42c515356a1ddd234ccdaf8d074ca2b8db74d61316b65fa73b8f2499e07d9217`.

##### Hosted reload after assembly PR #55 at `606466c`

**Passed on 2026-12-05 at 09:25 La Paz time.** After assembly PR #55 merged
at `ceef973`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`6c9d13ccc44ee184de92270fc639271e28dfb292`, which includes the QA rollout.
[Assembly PR #55](https://github.com/opensoft/openPractice/pull/55) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same result before and after reload. The run's Redis
result key was absent at both checks. The two database responses matched
byte for byte and matched the committed database receipt after line-ending
normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr55-runtime-2026-12-05.json) has committed SHA-256
  `aec1bedca4fe634a5b85fcb0bd7d3c477924589e877b90519377412a95df9a08`.
- [Browser reload receipt](evidence/staffing-qa-pr55-reload-2026-12-05.json) has committed SHA-256
  `be5198087bafdfc5c4a8dbecfad42da355bfab053a5db2ae77d5a08be7f15ed3`.

##### Hosted reload after assembly PR #56 at `606466c`

**Passed on 2026-12-05 at 12:20 La Paz time.** After assembly PR #56 merged
at `9d5046b`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`a60a2bbb6706ddff036d50ff3d575512c041dfc9`, which includes the QA rollout.
[Assembly PR #56](https://github.com/opensoft/openPractice/pull/56) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr56-runtime-2026-12-05.json) has committed SHA-256
  `1fe09db9b78e0732d937c9fd1b23f02da90579f5c1eb703649d4c2a9c479a427`.
- [Browser reload receipt](evidence/staffing-qa-pr56-reload-2026-12-05.json) has committed SHA-256
  `30ebf883ea06e26d13b0027d908d6e2d92b083c3f4c3387db07ebfc92d7e8ab9`.

##### Hosted reload after assembly PR #57 at `606466c`

**Passed on 2026-12-05 at 13:36 La Paz time.** After assembly PR #57 merged
at `0e51f67`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`b246772f7d1cc8b32d3213a6c03ed289d78d1993`, which includes the QA rollout.
[Assembly PR #57](https://github.com/opensoft/openPractice/pull/57) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr57-runtime-2026-12-05.json) has committed SHA-256
  `d282b16e22f6d2924988c988b426852537a37e60d22d3537120c896f9f19e506`.
- [Browser reload receipt](evidence/staffing-qa-pr57-reload-2026-12-05.json) has committed SHA-256
  `8a5bad3bf2348a4bacaf9cf4419c41bdc78b745b7be7654a0126165d7217d12b`.

##### Hosted reload after assembly PR #58 at `606466c`

**Passed on 2026-12-05 at 13:58 La Paz time.** After assembly PR #58 merged
at `8697062`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`d28a8d7a8677a4f4b87d5f7fd06be8bbde23c1a3`, which includes the QA rollout.
[Assembly PR #58](https://github.com/opensoft/openPractice/pull/58) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr58-runtime-2026-12-05.json) has committed SHA-256
  `ff8643eff2f8a0614620516e6760a09ab1db4995fec9a1a24ab665eee9724d6a`.
- [Browser reload receipt](evidence/staffing-qa-pr58-reload-2026-12-05.json) has committed SHA-256
  `07be50ad86254b2ad19ac9ac34d00a6786a0c6cbee2f2b5ceb64dd9920d1d8c7`.

##### Hosted reload after assembly PR #59 at `606466c`

**Passed on 2026-12-05 at 15:11 La Paz time.** After assembly PR #59 merged
at `57291c0`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`81fc729e4c67f0b515b9be137a2f054ab2400599`, which includes the QA rollout.
[Assembly PR #59](https://github.com/opensoft/openPractice/pull/59) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr59-runtime-2026-12-05.json) has committed SHA-256
  `d908d641463439abdc75f971a01837237d19ac2738e489aaa7db2648012cb438`.
- [Browser reload receipt](evidence/staffing-qa-pr59-reload-2026-12-05.json) has committed SHA-256
  `fb3feb7e2997c163ba3107be4023309fa2bb700958b4e437ceffa0d9bd7b8cf3`.

##### Hosted reload after assembly PR #60 at `606466c`

**Passed on 2026-12-05 at 16:55 La Paz time.** After assembly PR #60 merged
at `e30d8ca`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`81fc729e4c67f0b515b9be137a2f054ab2400599`, which includes the QA rollout.
[Assembly PR #60](https://github.com/opensoft/openPractice/pull/60) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr60-runtime-2026-12-05.json) has committed SHA-256
  `6c86574ad63c84f0fa5d736de5ffa820de005e3228085a4c01a8643d7ad5cf69`.
- [Browser reload receipt](evidence/staffing-qa-pr60-reload-2026-12-05.json) has committed SHA-256
  `ec19c60a539d9c64cbc093fee0615ea96ac23b96a56da9c44a996d730558a7a9`.

##### Hosted reload after assembly PR #61 at `606466c`

**Passed on 2026-12-05 at 17:18 La Paz time.** After assembly PR #61 merged
at `e95a658`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`81fc729e4c67f0b515b9be137a2f054ab2400599`, which includes the QA rollout.
[Assembly PR #61](https://github.com/opensoft/openPractice/pull/61) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/610)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr61-runtime-2026-12-05.json) has committed SHA-256
  `77892778882286c339791f55af9ca31b81058cb6fd2ccf400e33921d0af94ec1`.
- [Browser reload receipt](evidence/staffing-qa-pr61-reload-2026-12-05.json) has committed SHA-256
  `3a5095b18f8a05ac3e1761385ae6574921ace203d2dffdcca2f8e64146c49739`.

##### Hosted reload after assembly PR #62 at `606466c`

**Passed on 2026-12-05 at 18:19 La Paz time.** After assembly PR #62 merged
at `1001343`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`aa83b18bb0d53c6b03a315c26324b9055df310ec`, which includes the QA rollout.
[Assembly PR #62](https://github.com/opensoft/openPractice/pull/62) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/620)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr62-runtime-2026-12-05.json) has committed SHA-256
  `bb88fd5a8b06eed0d4f5cf23ebdebb3053314d52631e5fcd0d4c6177e887fa93`.
- [Browser reload receipt](evidence/staffing-qa-pr62-reload-2026-12-05.json) has committed SHA-256
  `90031c04c03b6924d01725e4d0e14a54ebc8d0e84042285132a9411cd25116a5`.

##### Hosted reload after assembly PR #63 at `606466c`

**Passed on 2026-12-05 at 18:43 La Paz time.** After assembly PR #63 merged
at `b6c25fe`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`aa83b18bb0d53c6b03a315c26324b9055df310ec`, which includes the QA rollout.
[Assembly PR #63](https://github.com/opensoft/openPractice/pull/63) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/630)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr63-runtime-2026-12-05.json) has committed SHA-256
  `362172969cbe6d72f82e946b2c3dec8d4f0b3cd98847ef67bd42791fb369a8bf`.
- [Browser reload receipt](evidence/staffing-qa-pr63-reload-2026-12-05.json) has committed SHA-256
  `f41195b999a96397ed46503015384c44be25c6682c879827411f40bd4f79e130`.

##### Hosted reload after assembly PR #64 at `606466c`

**Passed on 2026-12-05 at 19:28 La Paz time.** After assembly PR #64 merged
at `69d1daa`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`aa83b18bb0d53c6b03a315c26324b9055df310ec`, which includes the QA rollout.
[Assembly PR #64](https://github.com/opensoft/openPractice/pull/64) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/640)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr64-runtime-2026-12-05.json) has committed SHA-256
  `e6738dfee74c29c031fa776cddc5b7e1a872b3974fcc09d0769a616f8616bd44`.
- [Browser reload receipt](evidence/staffing-qa-pr64-reload-2026-12-05.json) has committed SHA-256
  `dffedb7e90e4db03e4f687370abdc0b3355fb17dcaebe98f22e3f78e70176f44`.

##### Hosted reload after assembly PR #65 at `606466c`

**Passed on 2026-12-05 at 20:31 La Paz time.** After assembly PR #65 merged
at `4c1b299`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`aa83b18bb0d53c6b03a315c26324b9055df310ec`, which includes the QA rollout.
[Assembly PR #65](https://github.com/opensoft/openPractice/pull/65) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/650)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr65-runtime-2026-12-05.json) has committed SHA-256
  `452f182ee085e22e8103a8fd7fac803f825f71735dff48b4a43144d8d4d294ee`.
- [Browser reload receipt](evidence/staffing-qa-pr65-reload-2026-12-05.json) has committed SHA-256
  `551b1eb6d2980a037e669d2243e1771968dfb755ae0380b274e3be8d84bf6023`.

##### Hosted reload after assembly PR #66 at `606466c`

**Passed on 2026-12-05 at 21:24 La Paz time.** After assembly PR #66 merged
at `a288dc5`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`088df6f44f119c50d284f3d834129c419eaecb7f`, which includes the QA rollout.
[Assembly PR #66](https://github.com/opensoft/openPractice/pull/66) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/660)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr66-runtime-2026-12-05.json) has committed SHA-256
  `eae2e6af658aab3f89c9f846c27a48c6073ad16333cfe642c0c57cbfbe2d26a4`.
- [Browser reload receipt](evidence/staffing-qa-pr66-reload-2026-12-05.json) has committed SHA-256
  `bbf778a3b513a3981ccc063a106f8efe74e39578c9a3912419470b6c79586bef`.

##### Hosted reload after assembly PR #67 at `606466c`

**Passed on 2026-12-05 at 22:30 La Paz time.** After assembly PR #67 merged
at `f4125b7`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`088df6f44f119c50d284f3d834129c419eaecb7f`, which includes the QA rollout.
[Assembly PR #67](https://github.com/opensoft/openPractice/pull/67) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/670)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload. Redis reported
that the exact result key was absent at both checks. The two database
responses matched byte for byte and matched the committed database receipt
after line-ending normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr67-runtime-2026-12-05.json) has committed SHA-256
  `7a736ae70f3cb48d5d0f5ab1372e4e603ca4362dfe5bd7d2b24b842dd2dd2b4e`.
- [Browser reload receipt](evidence/staffing-qa-pr67-reload-2026-12-05.json) has committed SHA-256
  `b5279f6404a9989670607f47fc92318f2d57b194c5b8f71a6e03abdb64fc5e78`.

##### Hosted reload after assembly PR #68 at `606466c`

**Passed on 2026-12-05 at 23:10 La Paz time.** After assembly PR #68 merged
at `a70ce0c`, the private Kubernetes API confirmed that all ten application
and init container image IDs across five PracticeLab QA pods still matched
the corrected `606466c` image. Flux reported Tenant revision
`5a2552cf10213bf146e4b1f94afdbd2f9e9e5ffc`, which includes the QA rollout.
[Assembly PR #68](https://github.com/opensoft/openPractice/pull/68) ·
[QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/670)

A full browser reload restored the December 3 booking date and both selected
procedures. The original Teams T-13 run `84832a71f3884febbe68bf060ab6b3e2`
stayed visible as **Passed** before and after reload. The approved 09:12
arrival still left two RN-minutes short from 09:10 to 09:12 Denver time.
[Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

Frappe returned the same saved result before and after reload, and the exact
Redis result key was absent at both checks. The two database readbacks matched
byte for byte and matched the committed database receipt after line-ending
normalization.
[Database readback receipt](evidence/staffing-qa-606466c-database-readback-2026-12-04.json)

- [Runtime receipt](evidence/staffing-qa-pr68-runtime-2026-12-05.json) has committed SHA-256
  `1019bb131b1b906ce7a9e573e4b22d92437fb7b0605b9f411cadc57bbafd066c`.
- [Browser reload receipt](evidence/staffing-qa-pr68-reload-2026-12-05.json) has committed SHA-256
  `b1c70a3ebd095179294389959889c6a115639c3abada516117c5c750d2103404`.

##### Hosted rerun with the November 21 Teams QA window

**Passed on 2026-12-04.** Hosted Staffing QA run
`f7dd374cca8f4363a4486b1ca42a7721` used the two synthetic Demo clinic bookings
saved in Session Desk for 2026-12-03 at 09:10 Denver time. The Teams shifts
and timecards used an available QA window on 2026-11-21 from 09:10 to 09:20
in America/Denver. The run preserved both saved booking references.

| Check | Verified result with the three synthetic RNs |
| --- | --- |
| Publish the original roster | RN-01 and RN-02 met demand for two procedure-qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. |
| Post coverage after RN-02's callout | The callout left 10 RN-minutes short. Coverage stayed pending while the open shift was in draft and after RN-03 claimed it. |
| Publish RN-03's replacement assignment | Coverage became confirmed and the planned gap closed. The published baseline retained RN-01 and RN-02. |
| Confirm the Teams timecards as manager | RN-03's approved 09:12 arrival left one qualified RN short from 09:10 to 09:12, totaling two RN-minutes. |

The [hosted T-13 receipt](evidence/t-13-practicelab-hosted-2026-12-04.jsonl) includes the full booking
references and the worker readback. Its committed SHA-256 is
`942f0c66e96ec6f459c2dc03a51df731fb265eb3e1e3890051345b94bfea5407`.

### T-14 Gusto validation evidence

Five local cases passed against synthetic Gusto API responses. The
shared conformance test used RN-01 and RN-02 on the published roster and
RN-03 as the float. Peak demand was two procedure-qualified RNs and 20
RN-minutes from 09:10 to 09:20. A callout left the ten-minute planned
gap until the synthetic scheduler published the float. The original
roster stayed frozen. Gusto's approved 09:12 arrival left a two-RN-minute
shortfall. The other cases covered approval and interval checks, company
and site mapping, overlapping timesheets, and unavailable or inconsistent
responses.

**Live Gusto demo T-14 passed on 2026-12-03.** The dedicated
OpenPractice T-14 QA company issued a company-scoped OAuth grant. The adapter
read the synthetic employee timesheets using API version `2026-12-01`,
which the registered demo app accepts. Gusto returned the imported, closed
timesheets as `approved`. The openPractice test scheduler supplied roster
publication and float confirmation. The shared staffing conformance checks
passed, and the test left the entries unsynced to payroll.
[Tested API version fix](https://github.com/opensoft/openPractice-code/blob/954764d73989926f9261901aa638235bce72e12c/src/open_practice/gusto_time_client.py) ·
[Gusto timesheet API](https://docs.gusto.com/app-integrations/reference/get-companies-company_uuid-time_tracking-time_sheets)

| Step | Verified result (Denver time) |
| --- | --- |
| Published roster and RN-02 callout | RN-01 and RN-02 were on the published roster. Two overlapping procedures required two qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. The callout left one RN short for the full ten minutes and coverage stayed pending. |
| Gusto returned RN-03's approved timesheet | The float's approved attendance was available and coverage still showed pending. |
| The scheduler confirmed RN-03 | The revised roster covered the full window. The published roster retained RN-01 and RN-02. |
| The adapter reconciled approved attendance | Gusto returned RN-01's 09:10–09:20 and RN-03's 09:12–09:20 intervals as approved. Actual coverage was one RN short from 09:10 to 09:12, totaling two RN-minutes. |

[Live T-14 run evidence](evidence/t-14-gusto-live-2026-12-03.jsonl)
records the tested revisions, synthetic timesheet IDs and staffing results.

### T-15 OrangeHRM Starter validation evidence

Twelve local cases passed against loopback responses modeled on Starter
v5.9.1. RN-01 and RN-02 covered the published roster and RN-03 was the
float. The two procedures needed two qualified RNs from 09:10 to 09:20,
totaling 20 RN-minutes. RN-02's callout left a ten-minute gap. The
float's closed 09:12–09:20 punch pair appeared as raw clock events and
coverage stayed pending. The synthetic scheduler published RN-03 and
closed the planned gap while preserving the original roster. As-built
variance became available after separate synthetic manager approval
and showed one RN short from 09:10 to 09:12, totaling two RN-minutes.
The regressions cover complete single-response reads, truncation,
duplicate IDs, mixed and unknown punch sites, numeric offsets, response
size, and the deadline for slow streams and multi-employee reads.
The full local suite reported 62 passed and three live integration tests
skipped. [Starter attendance response fixtures](https://github.com/orangehrm/orangehrm/blob/v5.9.1/src/plugins/orangehrmAttendancePlugin/test/fixtures/testcases/EmployeeAttendanceRecordAPITestCases.yaml#L574)

**Live OrangeHRM Starter T-15 passed on 2026-12-03.** A dedicated
local Starter 5.9.1 QA site ran on MariaDB 10.11.20 with three synthetic
Denver RNs. The run verified the native OAuth authorization-code grant
and token refresh. An unauthenticated attendance read returned HTTP 401.
The adapter read closed native punch pairs through the per-employee
attendance REST API with the punches bound to the synthetic Denver site.
The openPractice test scheduler supplied coverage confirmation, and a
separate QA manager approval fixture supplied the approved worked
intervals. Rostero publication and Advanced Attendance Sheet approval
APIs require separate verification.
[Tested adapter revision](https://github.com/opensoft/openPractice-code/blob/ecb7a4c7f8b28654f5e83442f9a4106ceb0652b1/src/open_practice/orangehrm_adapter.py)

| Step | Verified result (Denver time) |
| --- | --- |
| Published roster and RN-02 callout | RN-01 and RN-02 covered two procedures requiring two qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. The callout left one RN short for ten minutes. |
| Starter returned RN-03's native punches | The 09:12 to 09:20 pair appeared as raw clock evidence. Coverage stayed pending and approved actuals were unavailable. |
| The scheduler confirmed RN-03 | The revised roster covered the full window and preserved the published RN-01 and RN-02 assignments. |
| Separate QA manager approval supplied the worked intervals | Approved actuals showed one RN short from 09:10 to 09:12, totaling two RN-minutes. |

[Live T-15 run evidence](evidence/t-15-orangehrm-live-2026-12-03.jsonl)
records the tested revisions, native clock events, and staffing outcomes.

### T-16 Horilla validation evidence

Ten loopback cases passed against Horilla HR 2.4.0-shaped responses.
The same three synthetic RNs covered two procedures requiring two
qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. RN-02's
callout left ten RN-minutes uncovered. A validated Horilla row for
RN-03 supplied no approved work until the approval and site were
verified. The synthetic scheduler's published revision confirmed
the float and preserved the original roster. Separate synthetic
approval of the 09:12 arrival left one RN short from 09:10 to 09:12,
totaling two RN-minutes.

The cases also covered changed intervals with stale approval, exact
approved segments around breaks, minute-precision totals, site isolation,
overnight work, complete date ranges, changes during reconciliation,
deadlines, and unresolved records alongside valid work. The full local
suite finished with 72 passed and three live integration tests skipped.

**Live Horilla T-16 passed on 2026-12-03.** A dedicated self-hosted
Horilla HR 2.4.0 QA site ran with a local SQLite database and the
`America/Denver` clock zone. The adapter read native attendance over
REST using a read-only JWT. An unauthenticated read returned HTTP 401,
the scoped JWT could not read the other synthetic company's attendance,
and an approval attempt with the read-only JWT returned HTTP 403.
The QA manager validated attendance through Horilla's native endpoint.
The separate `openpractice-horilla-approvals/1.0` export bound the
manager's approval to the attendance record, employee, exact closed
clock span, and worked site. The openPractice test scheduler supplied
the published roster and confirmed revision.
[Tested adapter revision](https://github.com/opensoft/openPractice-code/blob/47184f9f0a86c10808e27e744ff2d6087217c22a/src/open_practice/horilla_adapter.py)

| Step | Verified result (Denver time) |
| --- | --- |
| Published roster and RN-02 callout | RN-01 and RN-02 covered two procedures requiring two qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. The callout left one RN short for ten minutes and coverage stayed pending. |
| Horilla validated RN-03's attendance | The validated row left coverage pending. The adapter withheld worked time until it received the separate approval and Denver site evidence. |
| The scheduler confirmed RN-03 | The revised roster covered the full window. The original published roster still showed RN-01 and RN-02. |
| The adapter read the manager's approval | The approved Denver interval ran from 09:12 to 09:20. Approved actuals left one RN short from 09:10 to 09:12, totaling two RN-minutes. |

[Live T-16 run evidence](evidence/t-16-horilla-live-2026-12-03.jsonl)
records the tested revisions, API access checks, and results.

After the code and spec legs merge, promote their exact merge commits
with a separate assembly PR that moves both gitlinks, commit and digest
pins, and any workflow SHA references together.

### T-17 ADP Workforce Now validation evidence

Six local cases passed against Workforce Now Team Time Cards-shaped
responses. RN-01 and RN-02 covered the original roster, and RN-03 was
the float. Demand was two qualified RNs from 09:10 to 09:20, totaling
20 RN-minutes. The callout left ten RN-minutes uncovered until the
synthetic scheduler published the float, preserving the original roster.
The float's employee-approved timecard supplied no worked time.
The synthetic ADP manager-approved timecard for the 09:12 arrival
left one RN short from 09:10 to 09:12, totaling two RN-minutes.

Other cases covered partial approval, breaks and duration-only entries,
exceptions, ambiguous sites, cross-site overlaps, zero local coverage,
incomplete collections and authorization failures. The full local
suite finished with 78 passed and three live integration tests skipped.
[Team Time Cards API contract](https://api-library-marketplace.adp.com/hcm-offrg-wfn/time/team-time-cards/v2/team-time-cards-swagger_v2-merged.json)

**Live ADP Workforce Now validation remains pending.** Verify the
organization-scoped Team Time Cards entitlement, mutual TLS, manager
approval and site allocations with synthetic staff. RUN scheduling and
approved-attendance readback remain unverified.

### T-18 BambooHR validation evidence

Nine local cases exercised BambooHR Scheduling and Time Tracking response
schemas through the shared staffing conformance suite. RN-01 and RN-02
covered the frozen published roster, and RN-03 was the float. The two
procedures required two qualified RNs and 20 RN-minutes from 09:10 to 09:20.
Pending claims and unpublished float assignments left one RN short for
all ten minutes. An approved claim plus the qualified float's published
assignment closed the planned gap and preserved the original roster.
The float's unapproved timesheet supplied no worked time. After approval,
the 09:12 arrival left one RN short through 09:12, totaling two RN-minutes.

The suite also checked qualification, pagination, a lost create response,
a rejected create followed by a retry, an approval change during readback,
concurrent roster reads, and retention of approved work after roster
removal. It withheld open, unlinked and conflicting clock entries from
approved work. The full local suite finished with 127 passed and three
live integration cases skipped.
[BambooHR public OpenAPI](https://documentation.bamboohr.com/docs/postman-collection)

A synthetic regression at code head `3be8aee` exercises the distinction
between a virtual recurring occurrence in the published roster and an
approved clock entry linked to a persisted shift. The composite occurrence ID
remained visible in the roster. A clock row using that ID remained unresolved
and contributed no worked time. The same 09:12–09:20 interval counted once
its clock row referenced the persisted shift UUID for the assigned worker.
A separate virtual-linked row remained unresolved. The 34 focused local
adapter, demand and variance tests passed.
[Code PR #80](https://github.com/opensoft/openPractice-code/pull/80) ·
[Regression job](https://github.com/opensoft/openPractice-code/actions/runs/48147802744/job/147766423675) ·
[BambooHR public OpenAPI](https://documentation.bamboohr.com/docs/postman-collection)

**Live BambooHR validation remains pending.** Use a synthetic tenant with
Scheduling, Open Shifts and Time Tracking enabled. Verify that the approved
float claim appears with the published assignment and record the
persisted shift UUID. Use native shift-linked clock-in for the 09:12
arrival, have the manager approve the timesheet, and verify that the clock
entry readback carries the same UUID and assigned worker. The manual
clock-entry create request has no `schedulingShiftId` field. Record live
acceptance once the confirmed float closes the ten-minute planned gap
and the approved attendance leaves two RN-minutes short.
[Clock-entry create reference](https://documentation.bamboohr.com/reference/create-clock-entry)

### T-19 Odoo Community HR validation evidence

Nine local cases exercised Community 19.0 JSON-2 attendance response shapes
through the shared staffing conformance suite. RN-01 and RN-02 covered the
original published roster, and RN-03 was the float. The overlapping
procedures required two qualified RNs from 09:10 to 09:20, totaling
20 RN-minutes. The callout left one RN short for all ten minutes. Closed
punches and native overtime approval supplied no approved work. The
scheduler's confirmed float closed the planned gap and preserved the
original roster. A separate HR approval of the float's 09:12 arrival left
two RN-minutes short from 09:10 to 09:12.

The suite also checked company isolation, breaks, cross-site conflicts,
overnight clipping, technical and automatic check-outs, clock corrections,
approval withdrawal, read limits, and provider failures. The full local
suite finished with 137 passes and three live skips.
[Odoo 19 JSON-2 API](https://www.odoo.com/documentation/19.0/developer/misc/api/odoo.html) ·
[Community attendance model](https://github.com/odoo/odoo/blob/db70cb108c4f57f264867b6f90949df4470b6d6b/addons/hr_attendance/models/hr_attendance.py#L39-L85)

**Live Odoo Community HR T-19 passed on 2026-12-03.** The dedicated
self-hosted Community 19.0 QA site (build `19.0-20261123`) ran Attendances
with the same three synthetic Denver RNs. The adapter read employee and
native punch records through JSON-2 with a read-only API key. A separate
QA export translated authenticated HR manager notes into
`openpractice-odoo-approvals/1.0` decisions bound to the attendance ID,
employee, Odoo `write_date`, clock span, and worked segments. The
openPractice scheduler supplied the published roster and confirmed
coverage. The live readbacks passed the shared staffing conformance checks.
[Tested adapter revision](https://github.com/opensoft/openPractice-code/blob/47184f9f0a86c10808e27e744ff2d6087217c22a/src/open_practice/odoo_adapter.py)

| Step | Verified result (Denver time) |
| --- | --- |
| Published roster and callout | RN-01 and RN-02 covered two overlapping procedures from 09:10 to 09:20, totaling 20 RN-minutes of demand. RN-02's callout left one RN short for ten minutes. Coverage stayed pending after the float's Odoo punches were recorded. |
| Scheduler confirmed RN-03 | The revised roster covered the full window. The published roster still showed RN-01 and RN-02. Approved attendance contained RN-01 only until HR signed off on RN-03. |
| HR manager approved RN-03 | The 09:12 to 09:20 punch interval matched 480 worked seconds. Approved actuals showed a two-RN-minute shortage from 09:10 to 09:12. |
| HR manager withdrew and restored the approval | Withdrawal removed RN-03 from approved attendance. Restoring the signoff reproduced the two-RN-minute shortage. |
| Company isolation and API access | The read-only key could not edit a punch. Moving RN-02 to another synthetic company made reconciliation reject the company scope. Restoring RN-02 recovered the approved result. |

[Live T-19 run evidence](evidence/t-19-odoo-live-2026-12-03.jsonl)
records the tested revision, native attendance and HR note IDs, and verified outcomes.

### T-20 TimeTrex Community validation evidence

Six local cases passed against a loopback fixture based on the vendor's
Community v11.3.0 JSON API source. RN-01 and RN-02 covered the published
roster. Demand was two qualified RNs and 20 RN-minutes from 09:10 to 09:20.
The callout left one RN short for ten minutes. An unassigned shift and
the float's assignment before scheduler confirmation both left the request
pending. The scheduler then confirmed RN-03 and preserved the published
roster. Supervisor authorization of the 09:12 float arrival left two
RN-minutes short from 09:10 to 09:12.

Other cases covered self-verification, authorization withdrawal, stale or
inconsistent worked totals, breaks, cross-site overlap, company scope,
and unavailable or incomplete reads. The full local suite finished with
143 passes and three live skips.
[TimeTrex Community source release](https://github.com/timetrex/TimeTrex/releases/tag/v11.3.0)

**Live TimeTrex Community T-20 passed on 2026-12-03.** The dedicated
self-hosted Community v11.3.0 QA site returned native schedule, punch,
worked-total, timesheet verification, and supervisor authorization records
through the JSON API. The API returned UTC timestamps for one synthetic
company, its Denver branch, and the synthetic pay period. The adapter
readbacks passed the shared provider conformance checks.
[Tested adapter revision](https://github.com/opensoft/openPractice-code/blob/9142d801cd1a5b191e5f1fc157d5f2929dac3a42/src/open_practice/timetrex_adapter.py)

| Step | Verified result (Denver time) |
| --- | --- |
| Published roster | RN-01 and RN-02 covered two overlapping procedures from 09:10 to 09:20, totaling 20 RN-minutes of demand. |
| RN-02 callout | Coverage stayed pending with a 10 RN-minute shortage from 09:10 to 09:20. A native TimeTrex assignment to RN-03 also left it pending before scheduler confirmation. |
| Scheduler confirmed RN-03 | The revised shortage fell to zero. The frozen published roster still showed RN-01 and RN-02. |
| RN-03 recorded arrival and departure | TimeTrex calculated 480 worked seconds. The adapter returned approved attendance for RN-01 only until the manager approved RN-03. |
| Manager approved RN-03 | The adapter read the native authorization and the 09:12 to 09:20 worked interval. Approved actuals showed a two-RN-minute shortage from 09:10 to 09:12. |

[Live T-20 run evidence](evidence/t-20-timetrex-live-2026-12-03.jsonl)
contains the checks and matching native record IDs from the synthetic site.

## Companion forks

- [x] T-21 Fork frappe/hrms -> opensoft/openHR: preserve LICENSE/notices, add FORK.md, license GPL-3.0. [Fork evidence](#t-21-openhr-fork-evidence)
- [ ] T-22 Fork frappe/books -> opensoft/openBooks: preserve LICENSE/notices, add FORK.md, in-app source link (AGPL s13), license AGPL-3.0.
- [ ] T-23 Name-collision and trademark check for openHR and openBooks before public use. [Name screening evidence](#t-23-openhr-and-openbooks-name-screening)
- [ ] T-24 Scaffold companion apps openhr-ext and openbooks-ext (hooks/custom doctypes/fixtures) to keep forks thin.
- [x] T-25 Set up upstream-merge CI cadence tracking frappe/hrms monthly releases. [Upstream CI evidence](#t-25-openhr-upstream-release-check)

### T-21 openHR fork evidence

OpenHR PR #1 merged `FORK.md` into `develop` at `08daeb9e1abd8d7ff8c0491ae0278743b4bc9ec9`. The record identifies Frappe HR as upstream, credits its contributors, links the inherited GPL-3.0 license, and points to the separate `openhr_ext` app. The fork and upstream `v15.64.3` tags both resolve to the T-26 test commit `0a54d2c7b8b6043e2705b6f557b6ed65260670dd`. The license file at both tags and on the fork's merged branch has the same Git blob ID, `a238a97b060d8bf487880f88de6114e795f9fba4`. [Merged fork record](https://github.com/opensoft/openHR/blob/08daeb9e1abd8d7ff8c0491ae0278743b4bc9ec9/FORK.md) · [openHR PR #1](https://github.com/opensoft/openHR/pull/1) · [T-26 validation](#t-26-validation-evidence)

### T-23 openHR and openBooks name screening

The December 7, 2026 preliminary screen searched for `OpenHR`, `Open HR`, `OpenBooks`, and `Open Books` in HR, scheduling, bookkeeping, and accounting. It found exact names in both product categories.

| Proposed name | Existing public use |
| --- | --- |
| openHR | OpenHR markets HR software with work shifts, scheduling, and time and attendance. Those features overlap with the staffing companion. [Shift scheduling](https://www.openhr.cloud/en/time-management) · [Time and attendance](https://www.openhr.cloud/en/software-control-schedule) |
| openBooks | OpenBooks Software Ltd markets a double-entry bookkeeping package in the UK. The public OpenBooksAccounting/OpenBooks project also uses the same name for a small-business double-entry accounting platform. [Bookkeeping product](https://openbooks.uk/) · [Companies House record](https://find-and-update.company-information.service.gov.uk/company/SC853964) · [Open-source accounting project](https://github.com/OpenBooksAccounting/OpenBooks) |

The Frappe HR fork already has a public GitHub URL under `opensoft/openHR`. Include that existing use in the naming decision. [Public fork](https://github.com/opensoft/openHR)

T-23 stays open. Trademark registration status and clearance in the intended launch markets remain unverified. Record the owner's name selection and the clearance review before public product use. [USPTO clearance search guidance](https://www.uspto.gov/trademarks/search/comprehensive-clearance-search-similar-trademarks)

### T-25 openHR upstream release check

OpenHR PR #3 merged the monthly release check into `develop` at `6481214335ac042b0036579fc03151847ac95dcc`. It compares the newest published stable Frappe HR v15 release with the fork's `version-15` branch and records both commits for a reviewed maintenance PR. The exact reviewed tree passed the release comparison, three Frappe HR unit-test shards, patch tests, SonarCloud and Codex review. The inherited CI helper installs the locked Studio frontend dependencies with lifecycle scripts disabled before the Lending build. [Workflow](https://github.com/opensoft/openHR/blob/6481214335ac042b0036579fc03151847ac95dcc/.github/workflows/track-version-15-upstream.yml) · [OpenHR PR #3](https://github.com/opensoft/openHR/pull/3) · [Unit-test run](https://github.com/opensoft/openHR/actions/runs/47913156841) · [Patch run](https://github.com/opensoft/openHR/actions/runs/47913156810)

The on-demand run on the merged default branch passed on December 7, 2026. It checked fork commit `46b389047bb12fb9c86c1300c3d7bfd5f897f171` against upstream `v15.64.11` at `befd764cb6145432af47124164cce2ee0b71ff2a`. A future release goes through a maintenance PR and inherited CI, followed by companion-app and native T-26 qualification before adopting it for OpenPractice. [Merged-branch workflow run](https://github.com/opensoft/openHR/actions/runs/47916352856/job/146967199423) · [Fork maintenance process](https://github.com/opensoft/openHR/blob/6481214335ac042b0036579fc03151847ac95dcc/FORK.md#version-15-maintenance)

## Validation

- [x] T-26 Run the AP-10 and AP-11 callout test through the adapter against the openHR fork with synthetic staff and appointments.
  - Book two procedures at one site. Both require a procedure-qualified RN from 09:10 to 09:20. Verify a peak demand of two and twenty RN-minutes.
  - Record one RN callout. Verify the exact ten-minute shortage, the affected procedures, and exclusion of an available RN who lacks the qualification. Post an open shift and verify the posting alone leaves coverage pending.
  - Confirm an eligible float RN in openHR for 09:10 to 09:20. Read the revised roster through the adapter. Verify the planned gap closes and the as-designed roster shows the original two assignments.
  - Reconcile the original RN's full interval and the replacement's 09:12 arrival in openHR. Read back the approved attendance through the adapter. Verify as-built records the replacement's 09:12 to 09:20 interval and the variance report shows one qualified RN short from 09:10 to 09:12, or two RN-minutes.
- [x] T-27 Microsoft Partner package evaluation (Core $925/yr) as Shifts/Graph integration testbed tenant. [QA tenant evaluation](#t-27-teams-shifts-qa-tenant-evaluation)
- [x] T-28 [Owner ratification](owner-ratification.md) for the isolated synthetic MVP after strict validation. Live T-12, T-17 and T-18 remain separate.

### T-26 validation evidence

**Passed on upstream Frappe HRMS on 2026-11-26.** The dedicated test site ran Frappe 15.122.0, ERPNext 15.121.6 and HRMS 15.64.3. The live `test_t26_against_openhr_test_site` case passed through Frappe REST with synthetic staff and appointments. The fixture submitted roster and attendance records to the scheduling DocTypes using a separate HR Manager account. [Acceptance test at adapter commit `dff8136`](https://github.com/opensoft/openPractice-code/blob/dff8136967e3493be46e2376ca980da471049b67/src/open_practice/tests/test_openhr_adapter.py#L224)

**Passed on the openHR fork on 2026-11-26.** A separate test site built from `opensoft/openHR` at `v15.64.3` (`0a54d2c`) passed the same live test case with adapter revision `dff8136` and the same synthetic staff and appointments. The adapter read back the confirmed roster revision and approved attendance through the fork site's REST API. [Tested openHR revision](https://github.com/opensoft/openHR/commit/0a54d2c7b8b6043e2705b6f557b6ed65260670dd)

**Passed with native openHR Shift Assignments and Attendance on 2026-11-26.** The same synthetic fixture ran on the openHR fork at `0a54d2c` with the `openhr_ext` companion app at version 0.1.0. The companion app fed the adapter from submitted native records. Posting the shift and saving the draft float assignment left coverage pending. Submitting the float's Shift Assignment closed the planned gap and preserved the published roster. Submitted Attendance showed the float arriving at 09:12, leaving a two-RN-minute shortfall. Canceling that Attendance withdrew the approval. Submitting a replacement Attendance record with the same times restored the two-minute result. [Native acceptance test at code commit `9949377`](https://github.com/opensoft/openPractice-code/blob/99493772675812edfddaff46b9dddc753cf3bf3e/src/open_practice/tests/test_openhr_native.py#L36)

**Shared provider conformance passed on the openHR fork on 2026-11-26.** The suite ran against a dedicated site rebuilt from openHR `0a54d2c` with Frappe 15.122.0, ERPNext 15.121.6, HRMS 15.64.3, and `openhr_ext` 0.1.0. All 14 tests passed, including the live projection and native T-26 cases. The native readbacks conformed to `openpractice-staff-schedule-provider/1.0` before and after float confirmation, during partial attendance reconciliation, and after attendance cancellation and correction. The roster stayed frozen and the approved 09:12 arrival left a two-RN-minute shortfall. Worker, leave, and raw clock-event messages were verified with synthetic schema fixtures.

| Step | Verified on both sites |
| --- | --- |
| Two overlapping procedures from 09:10 to 09:20 | Peak demand was two procedure-qualified RNs and 20 RN-minutes. |
| Callout, open-shift post and draft replacement | Both procedures were affected. The available RN without the qualification was excluded. The request stayed pending with one qualified RN short for the full ten minutes. |
| HR Manager submitted the roster revision | The adapter read back the confirmed float and the planned gap closed. The published roster retained both original assignments. |
| HR Manager approved the float's 09:12 arrival | The adapter read back the approved 09:12 to 09:20 interval. One qualified RN was short from 09:10 to 09:12, totaling two RN-minutes. |

#### Native openHR company-isolation regression

Both native T-26 cases passed on December 7 in the disposable PracticeLab CI site with openHR `0a54d2c`, the companion app and code `e99d35a`. The two synthetic companies shared the native shift location, shift type and work date. Company B's two submitted procedure-qualified RN shifts and 20 approved RN-minutes from 09:10 to 09:20 left Company A's request pending with the same ten RN-minute planned gap. Company A's own float confirmation closed that gap while preserving the published roster. Approved arrival at 09:12 left two RN-minutes short from 09:10 to 09:12. The regular native case also passed its attendance withdrawal and correction checks. [Pinned openHR CI](https://github.com/opensoft/openPractice-code/actions/runs/47811257284/job/146601919807) · [Candidate code PR #39](https://github.com/opensoft/openPractice-code/pull/39)

#### Native openHR T-26 after shared QA image restore

On December 8, 2026, Azure Container Registry run `cf52` passed on a disposable
runner with synthetic staff. The source was the published shared QA image
`sha256:ebf3921b7c4dd133d1755dde4be20dbf47025f9aed3d960c7ce5ca4bc669a806` with
code `606466c36947509fe1b96d357788ad969f83a2f3`. The restore target was the
published candidate
`sha256:82c4df09679fade2ec985bcec436d7c19005830fd0d4e970526057e0e6886d37` with
code `4e9f5ca2fae9fb87fd81f24f953b7a2896f50724`. Both verified Frappe 15.128.0,
HRMS 15.64.3 from openHR commit `0a54d2c7b8b6043e2705b6f557b6ed65260670dd`,
and the installed openHR companion app. The provider messages were validated
against the pinned 1.0 schema from spec `ec2625b`, byte-identical to the schema
at `de65b80`. [Source code](https://github.com/opensoft/openPractice-code/tree/606466c36947509fe1b96d357788ad969f83a2f3) · [Candidate code](https://github.com/opensoft/openPractice-code/tree/4e9f5ca2fae9fb87fd81f24f953b7a2896f50724) · [Provider schema](https://github.com/opensoft/openPractice-spec/blob/ec2625b6657a856278f355e646b02d017df24c79/contracts/staff-schedule-provider/1.0/schema.json)

The runner passed native T-26 on the source, backed up its database, then
restored and migrated it on the candidate with a separate MariaDB service
and Redis database. The original service account authenticated to the disposable
site after restore. The provider readback preserved the published roster,
revisions, coverage-request link, and approved attendance byte for byte in
canonical JSON with SHA-256
`338714fd1ee606a61502e4d48b53c65d02b3d1d2b9b6dd503e555b798054aed1`.
That readback still matched after a fresh native T-26 run on the candidate.

The new run reported two qualified RNs needed from 09:10 to 09:20 and
20 RN-minutes of demand. The callout left one qualified RN short for ten
minutes. The unqualified RN was excluded. Company B's submitted shifts and
approved attendance did not change Company A's pending request. The float
remained pending through draft assignment. The manager's submission closed
the planned gap and preserved the published roster. Approved arrival at 09:12
left two RN-minutes short from 09:10 to 09:12. The scenario also passed its
attendance withdrawal and correction checks. Hosted upgrade T049 remains
pending. [Native test on the candidate](https://github.com/opensoft/openPractice-code/blob/4e9f5ca2fae9fb87fd81f24f953b7a2896f50724/src/open_practice/tests/test_openhr_native.py)

#### Native openHR T-26 on the published registry candidate

Azure Container Registry run `cf6k` passed on December 8, 2026, using the
same published `606466c` source image and native openHR fixture as `cf52`.
The Linux amd64 restore target was openPractice code `f4a4b82` at
`acropensoftxfactoryqa.azurecr.io/apps/practicelab-shared-qa@sha256:778e9adcd728c02b4e4ac0ac96fbff6f448d3b3e11e7f71b126191db9b01134f`.
Both phases verified Frappe 15.128.0 and the openHR fork at `0a54d2c`.
[Exact candidate test](https://github.com/opensoft/openPractice-code/blob/f4a4b82027cd70242167a1e79e19f2886e45a0ec/src/open_practice/tests/test_openhr_native.py)

After restoring and migrating the disposable site, the original service account
read back the published roster, revised coverage, and approved attendance.
The provider response matched the source byte for byte before and after a
new native T-26 run. The canonical JSON SHA-256 was
`b67427333763093dcc347669b24de59b2c756363570a8331ade85a7166e6765c`.

The new run required two qualified RNs from 09:10 to 09:20, totaling 20
RN-minutes. The callout left one RN short for that interval. The unqualified RN
was excluded, and the other company's submitted shifts and approved attendance
left the request pending. The read-only account received HTTP 403 when it
tried to submit the draft float assignment. The manager's submission closed
the planned gap and preserved the published assignments. Approved arrival at
09:12 left two RN-minutes short, and the attendance withdrawal and correction
checks passed.

Read the isolated run with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf6k`.
Hosted upgrade T049 remains pending.

#### Native openHR T-26 on the five-site Frappe candidate

Azure Container Registry run `cf73` restored the disposable openHR site from the
current QA base image
`apps/frappe-one-bench@sha256:6b88e820d3c2d111231fc4528397dfd8813e119228ce2cbd6abd0027fbf0ba57`
onto the published five-site candidate for code `d1cbd12` at
`apps/frappe-one-bench@sha256:61558628138f38fde2f247b3a0ea752bb8aa3f0758bc2d37797e26f30d59f5c9`.
Both phases verified Frappe 15.128.0, HRMS 15.64.3 and openHR fork commit
`0a54d2c7b8b6043e2705b6f557b6ed65260670dd`.
[Exact candidate test](https://github.com/opensoft/openPractice-code/blob/d1cbd125c452bfae4fa2c8acf8ca6b9650eb656e/src/open_practice/tests/test_openhr_native.py)

After restore and migration on a separate MariaDB service, the service account
read the original published roster, revised coverage and approved attendance.
The canonical provider response matched byte for byte before and after the new
run. Its SHA-256 was
`192a35380bae0b3b350d45c4b9bddab67982c19d5d28948f828e3f475097bbcb`.

The new callout required two qualified RNs from 09:10 to 09:20, totaling 20
RN-minutes. The unqualified RN was excluded, and the other company's
submitted coverage and approved attendance left the ten-minute gap open.
The read-only account was denied submission. The manager's submitted float
assignment cleared the planned gap while preserving the published roster.
Approved arrival at 09:12 left two RN-minutes short. Attendance withdrawal
and correction passed.

Read the isolated run with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf73`.
The shared QA rollout, hosted T049 and T-28 were pending at the time of that run.
[Tenant rollout draft](https://github.com/opensoft/Opensoft-Tenant/pull/690)

#### Native openHR T-26 on published candidate 982ea11

Azure Container Registry run `cf78` restored a disposable openHR site
from `apps/frappe-one-bench@sha256:6b88e820d3c2d111231fc4528397dfd8813e119228ce2cbd6abd0027fbf0ba57`
into the published candidate for code `982ea11` at
`apps/frappe-one-bench@sha256:71be77c864009301bc6037abe439ba479a53221c7a4be6bc40b938e6edcdf022`.
Both phases verified Frappe 15.128.0, HRMS 15.64.3 and openHR fork
commit `0a54d2c7b8b6043e2705b6f557b6ed65260670dd`.

On the restored image, the two procedures required two qualified RNs
and 20 RN-minutes from 09:10 to 09:20. The ten-minute callout gap stayed
open while the float was pending. The submitted native replacement
closed the planned gap. The approved 09:12 arrival left a two-minute
actual gap ending at 09:12, totaling two RN-minutes short. The original
published roster, revised coverage and approved attendance response
matched byte for byte after restore and after the new scenario. Its
canonical SHA-256 was
`ad672eb7bcbafeceae0ab8564929ce233e73fc226bc5568c41987ebed25dd426`.

Read the isolated run with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf78`.
The shared QA rollout and T-28 were pending at the time of that run.
[Native scenarios](https://github.com/opensoft/openPractice-code/blob/982ea1114ca33c4533ff00c5305bd883d92b78c1/src/open_practice/tests/test_openhr_native.py)

#### Denver Session Desk and native openHR callout

**Passed on 2026-12-03.** An isolated Session Desk site mapped one synthetic
Denver clinic and the 2026-11-26 work date to a native roster on a separate
openHR QA site. The run used openPractice code `0f3ef54`, spec `70d18e8`,
and openHR `0a54d2c` with `openhr_ext` 0.1.0. The scheduler booked both
procedures through the authenticated Session Desk API. Session Desk read the
roster and attendance through a dedicated read-only account. An HR Manager
submitted the native Shift Assignments and Attendance.

| Step | Verified result (Denver time) |
| --- | --- |
| Booked two overlapping procedures and published the roster | Session Desk showed demand for two procedure-qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. The published assignments for RN-01 and RN-02 covered the full window. |
| Recorded RN-02's callout and posted a coverage request | Coverage stayed pending after the request was posted and while RN-03's Shift Assignment was a draft. Session Desk showed one RN short from 09:10 to 09:20, totaling 10 RN-minutes. |
| HR Manager submitted RN-03's Shift Assignment | Coverage became confirmed, the revised roster covered the full window, and the published roster retained RN-01 and RN-02. |
| HR Manager submitted native Attendance | openHR returned RN-01's approved 09:10–09:20 interval and RN-03's approved 09:12–09:20 interval. Session Desk showed one RN short from 09:10 to 09:12, totaling two RN-minutes. |

[Live Denver Session Desk T-26 evidence](evidence/t-26-denver-session-desk-openhr-live-2026-12-03.jsonl)
contains the authenticated readbacks and matching synthetic record IDs. Its
SHA-256 is `a9eed59852a9321ec74bb4311932ac428f16cc5136c0305ac497553931a49aae`.

#### Hosted PracticeLab T-26

**Passed on hosted PracticeLab QA on 2026-12-04 (UTC).** The hosted Staffing
QA worker completed run `1a17339a128d4f4f8ab7b602f5f1279a` with its built-in
roster. A second hosted run used RN-01, RN-02 and RN-03 and verified their
native openHR Shift Assignments and Attendance. Both runs used the same two synthetic procedure
bookings saved for 2026-12-03 at 09:10 in Session Desk's Demo clinic
(America/Denver). The [PracticeLab QA image rollout](https://github.com/opensoft/Opensoft-Tenant/pull/577)
applied GitOps commit `747fd3f`. All five PracticeLab app deployments were
ready on the new image, and the backend and worker both loaded native openHR
at `0a54d2c` and its companion app.

| Step | Verified result with the three synthetic RNs (Denver time) |
| --- | --- |
| Read saved Session Desk demand and the published roster | The two procedures required two procedure-qualified RNs from 09:10 to 09:20, totaling 20 RN-minutes. RN-01 and RN-02 covered the published roster. |
| Record RN-02's callout and post the open shift | Coverage stayed pending with one qualified RN short from 09:10 to 09:20, totaling 10 RN-minutes. Drafting RN-03's replacement assignment kept that gap open. |
| Submit RN-03's native Shift Assignment as HR Manager | Coverage became confirmed and the revised plan covered the full window. The published roster retained RN-01 and RN-02. |
| Submit native Attendance as HR Manager | Approved attendance showed RN-03 arriving at 09:12. The two bookings were affected by a shortage of one qualified RN from 09:10 to 09:12, totaling two RN-minutes. |

The [hosted T-26 evidence](evidence/t-26-practicelab-hosted-2026-12-04.jsonl) records the saved booking
references, worker run ID, native roster and attendance IDs, and the QA image
digest. The committed JSONL has SHA-256 `6248a3311df4356b20d32d7d23aa369e104f0ffdf19c89d59ebd045aaeba05c1`.

The first QA image could not complete T-26 because the worker lacked the native openHR package. The saved-booking browser rerun passed on 2026-12-04 La Paz time for code `1cfa7fb1e358a55145763bbcd94ce51f8141d9ae`, using the same two clinic bookings. Run `fb37dd6205f346aebf67fd658f7de68a` recorded the 10 RN-minute callout gap, pending coverage until openHR confirmed the float, zero planned shortfall after confirmation, and two RN-minutes short after the approved 09:12 arrival. The corrected image was `sha256:85aa3911a78b9d84b64efb57ad3679f53c7f67b8dc3329208281358fd768f0ef`. The pass remained visible after reloading Staffing QA. [Assembly code pin](https://github.com/opensoft/openPractice/pull/27) · [Corrected QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/577)

### Hosted Staffing QA reload after assembly PR #33

**Passed on 2026-12-04.** After assembly PR #33 merged at `581455f`,
the signed-in Staffing QA page showed **Passed** for both openHR T-26 and
Teams Shifts T-13 before and after a browser reload. Both cards showed bookings
`8bb22788` and `7945a036`, saved in Session Desk's Demo clinic for
2026-12-03 at 09:10 Denver time. Both still showed the approved 09:12 arrival
and two RN-minutes short from 09:10 to 09:12. The Teams card retained the
2026-11-21 QA date. [Assembly PR #33](https://github.com/opensoft/openPractice/pull/33) · [Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

The smoke receipt captures the full booking references, the hosted result
readback, and the card values before and after reload. The readback matches
the saved T-26 and T-13 run evidence. The committed smoke receipt has SHA-256
`53004433e88c01b64dd35c62594a17e80caf3f801789d4338a9a95c5fceb12a2`.
[Smoke receipt](evidence/staffing-qa-pr33-reload-2026-12-04.jsonl) · [T-26 run evidence](evidence/t-26-practicelab-hosted-2026-12-04.jsonl) · [T-13 run evidence](evidence/t-13-practicelab-hosted-2026-12-04.jsonl)

### Hosted Staffing QA reload after assembly PR #36

**Passed on 2026-12-04.** The hosted Staffing QA script matched the source at
code pin `c6f1d49329e07abde5f2bdb792739aaea2b58ce4` after line-ending
normalization. Earlier reloads reset the booking pickers. A cache-bypassing
reload fetched the verified script before the successful smoke check.
[Assembly PR #36](https://github.com/opensoft/openPractice/pull/36) · [QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/586)

A subsequent normal reload in the same signed-in tab restored the booking
date, 2026-12-03, and kept both 09:10 Denver-time Demo clinic procedures
selected in order, `8bb22788` and `7945a036`. The saved openHR T-26 and Teams
Shifts T-13 cards both still showed **Passed** for those two bookings. Each
card showed the approved 09:12 arrival and a shortfall of two RN-minutes from
09:10 to 09:12. [Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

The smoke receipt records the hosted asset verification, picker values
before and after reload, and attendance shown on both result cards. Its
SHA-256 is `dfd783580178453810e807a8e7ea1871985fcc4bdec31a7c56fc1921eacf5f05`.
[Smoke receipt](evidence/staffing-qa-pr36-reload-2026-12-04.jsonl) · [T-26 run evidence](evidence/t-26-practicelab-hosted-2026-12-04.jsonl) · [T-13 run evidence](evidence/t-13-practicelab-hosted-2026-12-04.jsonl)

### Hosted Staffing QA reload after assembly PR #37

**Passed on 2026-12-04 with the verified `c6f1d49` script.** The first
reload in the already-open tab cleared the procedure pickers and reset the
date. Both saved results still showed **Passed**. A cache-bypassing refresh
in a fresh signed-in tab fetched the script that matched the pinned source
after normalizing line endings. [Assembly PR #37](https://github.com/opensoft/openPractice/pull/37) · [Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

After selecting the two 09:10 Denver-time Demo clinic procedures, a normal
reload in that same tab restored the 2026-12-03 booking date and both
selections in order, `8bb22788` and `7945a036`. The saved openHR T-26 and
Teams Shifts T-13 cards still showed **Passed** for those bookings. Each
card showed the approved 09:12 arrival and a shortfall of two RN-minutes
from 09:10 to 09:12.

The Teams card displayed a QA date of 2026-11-20 before and after reload.
The earlier smoke receipt records 2026-11-21 for the Teams QA date. Both
cards still showed the Denver booking date of 2026-12-03. The reason for
the Teams date discrepancy remains unverified. [Earlier smoke receipt](evidence/staffing-qa-pr33-reload-2026-12-04.jsonl#L4) · [November 21 Teams run evidence](evidence/t-13-practicelab-hosted-2026-12-04.jsonl#L2)

The smoke receipt records the browser observations and has SHA-256
`f5dd872869ea0a1c1e2cf5b10a1b6ce7a83db4e99db88820197070b326951915`. [Smoke receipt](evidence/staffing-qa-pr37-reload-2026-12-04.jsonl)

### Hosted Staffing QA reload after assembly PR #39

**Passed on 2026-12-04.** The hosted Staffing QA script matched the
`c6f1d49` source after normalizing line endings. The first normal reload
in the same signed-in tab restored the booking date, 2026-12-03, and both
09:10 Denver-time Demo clinic selections in order, `8bb22788` and
`7945a036`. [Assembly PR #39](https://github.com/opensoft/openPractice/pull/39) · [Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

The saved openHR T-26 and Teams Shifts T-13 cards still showed **Passed**
for those bookings after reload. Both cards showed the approved 09:12 arrival
leaving two RN-minutes short from 09:10 to 09:12. The T-13 card displayed
the Teams QA date of 2026-11-20 before and after reload, matching the
post-PR #37 observation. [Post-PR #37 receipt](evidence/staffing-qa-pr37-reload-2026-12-04.jsonl#L6)

The smoke receipt records both picker selections and both saved results
before and after reload. Its SHA-256 is
`909bc43439997503a8c2b2e27788266d1ed460fcbabf0d64847ea660c94d706f`. [Smoke receipt](evidence/staffing-qa-pr39-reload-2026-12-04.jsonl)

### Hosted Staffing QA reload after assembly PR #42

**Passed on 2026-12-04.** The hosted Staffing QA script matched code pin
`c6f1d49` after line-ending normalization. A normal reload in the same
signed-in tab restored the 2026-12-03 booking date and kept both 09:10
Denver-time Demo clinic procedures selected, `8bb22788` and `7945a036`.
[Assembly PR #42](https://github.com/opensoft/openPractice/pull/42) · [Staffing QA](https://openpractice.opensoft.dev/staffing-qa)

The saved openHR T-26 and Teams Shifts T-13 cards both showed **Passed**
for those bookings before and after reload. Each card showed an approved
09:12 arrival leaving two RN-minutes short from 09:10 to 09:12. The Teams
card displayed a QA date of 2026-11-20 before and after reload.

The smoke receipt contains the selected booking references and both results
before and after reload. Its SHA-256 is
`9b22221a6d73f78d76c99eea2428008704050d6d80296d25f7fed7a3ddc32345`. [Smoke receipt](evidence/staffing-qa-pr42-reload-2026-12-04.jsonl)

### T-27 Teams Shifts QA tenant evaluation

The existing Teams QA tenant supported the live T-13 run on the corrected image. The float's claim stayed pending before publication, the published assignment closed the planned gap, and the manager-approved 09:12 arrival left two RN-minutes short. Use this tenant for repeat acceptance while the licensed synthetic team and its consented app remain available. [Live T-13 evidence](#t-13-microsoft-teams-shifts-validation-evidence)

Microsoft offers these options for a separate synthetic test environment as of December 7, 2026.

| Option | Relevance to T-13 |
| --- | --- |
| Partner Launch Benefits | Microsoft's US list price is $350 per year. The offer lists five Teams Enterprise seats, which cover three synthetic RNs and a manager with one seat available. Confirm availability for the Partner Global account and the intended tenant. [Launch offer](https://learn.microsoft.com/en-us/partner-center/membership/partner-launch-benefits) |
| Partner Success Core Benefits | Microsoft's US list price is $925 per year. The offer lists 15 Teams Enterprise seats. That capacity is useful for a larger QA roster. The tested three-RN scenario and its manager fit within the Launch seat count. [Core offer](https://learn.microsoft.com/en-us/partner-center/membership/partner-success-core-benefits) |
| Microsoft 365 E5 developer sandbox | Eligible members can request a development tenant with 25 licenses for up to 90 days. Microsoft lists eligible Launch and Core recipients among the ways to qualify. Setup requires a valid billing account, and Microsoft lists the sandbox subscription at no charge. Confirm eligibility and expiry in the Developer Program dashboard and keep reusable synthetic fixtures outside the temporary tenant. [Developer Program eligibility](https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program-faq#who-qualifies-for-a-microsoft-365-e5-developer-subscription) · [Sandbox setup and billing](https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program-get-started) |

Our current T-13 evidence supports keeping the existing QA setup. For any replacement tenant, use licensed member accounts and a synthetic team with Shifts enabled. Verify tenant and team scope and consent for the Graph reads and writes actually used. Graph v1.0 lists `Schedule.Read.All` for reading shifts and `Schedule.ReadWrite.All` for creating shifts. Repeat T-13 in the replacement tenant before accepting it. [Shifts licensing and access](https://learn.microsoft.com/en-us/microsoftteams/expand-teams-across-your-org/shifts/manage-the-shifts-app-for-your-organization-in-teams#licensing) · [Graph list shifts](https://learn.microsoft.com/en-us/graph/api/schedule-list-shifts?view=graph-rest-1.0) · [Graph create shift](https://learn.microsoft.com/en-us/graph/api/schedule-post-shifts?view=graph-rest-1.0)

## Seam and degraded operation

- [ ] T-29 Define staff reference cache schema (worker id, role, skill level, certifications with expiry, home clinic) and snapshot policy: rolling 28 days roster, 90 days approved leave.
- [ ] T-30 Implement provider sync: 15-minute polling, webhooks where supported, nightly full reconcile; staleness timestamp on cached reads; TTL 4 hours before the uncertainty flag fires.
- [ ] T-31 Implement the offline write outbox: postOpenShift and other write-backs queue when the provider is unreachable and drain on reconnect, following the ehr-boundary demographic-outbox pattern.
- [ ] T-32 Implement provisional mode for outages over 24 hours: manual staff-present capture and walk-in coverage behind tiered sign-off; provisional records persist post-resync as audit entries marked superseded.
- [ ] T-33 Implement reconciliation on reconnect: HR wins on employment facts with silent cache overwrite; provisional attendance advisory for variance only, never payroll; human review for provisional records touching patient-care documentation or pay; credential validation gets STRICTER, never looser, when the cache is stale beyond TTL.
