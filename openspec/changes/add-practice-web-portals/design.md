# Access, rounds and facility economics

## Context

A family needs one trip and separate records. A facility needs a changing list of residents, with capacity supplied by a practice. The same group scheduler can enforce either consecutive slots or a flexible order within a block. The [release plan](../../../releases/portal-roadmap.md) separates planning in v0.3.0 from contract operations in v0.3.1.

## Goals and exclusions

Use one verified identity, minimize repeated data entry and make scheduling work without a connected EHR. Keep the approved [patient workflows](../add-mvp-patient-portal/specs/patient-portal/spec.md), including independent guest tasks and HealthLinc as the full patient app. Exclude shared staff logins, embedded charts, automatic claim submission, outreach, hiring and live connector activation.

## Decisions

### One entry, explicit authority

A practice configures its approved host, name, logo and contact details. A plain **Login** link opens the hosted app. Keep sign-in and protected views off the referring site's plugins. Require accessible keyboard and mobile operation. Show the current subject, site and role on every protected screen.

```mermaid
flowchart TD
  Web[Practice website] --> Login
  Login --> Register[Register and verify if new]
  Register --> Login
  Login --> Accounts[My Accounts]
  Accounts --> Add[Add Login]
  Add --> Verify[Verify a new relationship]
  Verify --> Accounts
  Accounts --> Patients[Patients including dependents]
  Accounts --> Sites[Facilities and sites]
  Accounts --> Staff[One staff identity]
  Patients --> API[openPractice API]
  Sites --> API
  Staff --> API
  Patients -. Open HealthLinc .-> App[HealthLinc]
  API <-->|Approved relationship fields| CRM[openCRM]
  API <-->|Scheduled workforce facts| HR[openHR or staff adapter]
  API <-->|Authorized references| EHR[openChart]
  API <-->|Optional approved exchange| Hub[openHealthHub]
  EMR[Facility EMR after pilot approval] -. Roster events .-> Hub
```

**Add Login** adds a verified context. It never asks an employee to use a resident's credentials. Enforce uniqueness in both directions for staff identity bindings and retain independent practice assignments. Validate actor, practice, subject, operation, grant version and date at request and commit. Isolate caches and discard late responses on switch. A group action checks the intersection of permissions for the selected patients.

For new registrations, copy only explicitly selected shared answers into a review screen. Confirm each patient's legal identity, consent, plan, member details, guarantor and confidential destinations. Resolve exact matches privately with authorized staff under [PR-08](../define-mvp-practice-foundation/specs/patient-registry/spec.md). Keep one idempotent result per submitted person. Registration alone never establishes delegated access. Link invitations or existing records only after relevant proof. An invitation remains single-use for its intended subject.

### Party, customer and facility relationships

The [December 19 amendment to ruling 32](https://github.com/opensoft/openPractice-spec/pull/179) governs this proposal. Every patient is a customer, but not every customer is a patient. Resolve the [customer-role change](https://github.com/opensoft/openPractice-spec/blob/c929aab62ea699554663d48002d95547bfd3d81f/openspec/changes/define-customer-financial-data-boundaries/specs/customer-role-boundaries/spec.md) before implementation. Leave historical approvals intact.

| Owner | Responsibility |
| --- | --- |
| openPractice | One Party per person or organization within the practice, operational links, intake, facility onboarding and service periods, visits, agreements, pricing, receivables and billing decisions |
| openCRM | Patient and facility contacts, permitted relationship follow-ups, leads, opportunities and pipeline history |
| EHR | Clinical record, clinical assessment, follow-up directions and encounter documentation |
| openHealthHub | Transport for separately approved exchange routes |
| HR and payroll | Workforce facts, eligibility evidence and approved pay data. Only management may see authorized labor costs |
| Accounting | Books of record. Derive any permitted medical customer detail from the guarantor or payer under existing destination rules |

Use a verified, practice-specific Party mapping, field allowlist and recorded purpose. Preserve the original actor, idempotency key, revision and disposition for retries. No blanket replication of patient lists. A failed sync leaves operational facts intact. Resolve conflicts with the owning system. Until an approved connector exists, test this boundary using synthetic fixtures.

### Four independent records

| Record | What it decides | What it cannot grant |
| --- | --- | --- |
| Service location | Where a visit took place | Access to everyone seen there |
| Dated practice, facility, site and patient relationship | Which patients this practice serves there and when | A login, proxy access or billing rights |
| Named membership and grants | Which sites, roles and operations a user may access | Responsibility to pay |
| Agreement and service allocation | Which party owes each share under which terms | Access to the other parties' balances |

Start with staff-confirmed patient links. A coordinator sees the intersection of active service relationships and authorized sites. A facility finance user can access issued facility invoices under a separate billing grant. A multi-site manager must have explicit grants for each site. Use a dedicated facility organization account, independent of the patient's single current guarantor.

### Group scheduling and provider rounds

Keep one intent per distinct request and occurrence. A family group holds a proposed order and a complete consecutive block. Commit all or none after rechecking capacity. Each patient owns an independent visit thread thereafter. A round permits partial assignment across days and providers with a visible outcome for every request. A session block reserves its clinician calendar once. Its visits consume interior capacity, avoiding a second reservation for the same interval.

Facility staff use **Residents → Add to Rounds** or **Schedule Recurring**. Preserve a draft across shifts. Show practice, resident, last visit and status only within authority. Allow grouping the calendar across practices while switching scope for each request. The practice sees outstanding counts, unknowns, estimated minutes, due windows and the oldest unserved request per site. The clinician can order the mobile list by room or readiness, skip and return, start and end visits, request follow-ups and reconcile exceptions before leaving.

### Capacity and the route

For each provider and date, start with confirmed availability. Subtract existing commitments, departure and return legs, inter-site travel, fixed overhead per stop, transitions between residents, breaks and buffer once. Match visit-type requirements against exact site, role, qualification and equipment intervals, including peaks within reporting buckets. Preserve the [staffing demand and variance distinction](../add-staff-scheduling-and-hr-integrations/design.md). Report coverage candidates separately from confirmed workforce assignments.

Treat start and end independently. An approved home-to-office route in the morning may become office-to-home in the afternoon. A patient home visit is a single-patient stop. Minimize residential location data, restrict routing privileges and separate route planning from payroll. A mapping adapter takes approved endpoints and departure time, returns dated travel estimates and supports a reviewed fallback. Provide navigation one stop at a time.

Evaluate whole days and weeks across facilities. Compare required, demand-based and optional stops, fixed and flexible windows and alternative provider assignments. Place the most constrained visits first. Protect due windows, committed visits and clinical rules before comparing travel, continuity, workload and elapsed time. Show the alternatives when two providers shorten elapsed time at the cost of another trip. Never let an economic preference decide patient priority.

### How practices configure coverage

| Setting | Practice choice |
| --- | --- |
| Schedule | One-off or recurring, effective dates, blackout dates, permitted sites, preferred and required provider, substitute pool and maximum concurrent providers |
| Time | Fixed departure and return or flexible bounds with minimum and maximum commitment, departure point, return point, buffers and maximum travel per leg |
| Requests | Direct capacity, request-only, extra time, same-day additions for approval and facility confirmation. An optional minimum visit or time threshold for an extra trip must flag exceptions for timely review. |
| Assignment | Manual selection, proposed assignments for approval by default, or separately enabled automatic placement inside authorized published capacity |
| Optimization | Required visits and resources first. Then compare continuity, driving, elapsed time, total paid time and workload. Show conflicting preferences and reasons for unmet requests. |
| Publication | Review window, freeze interval and who may approve a revised plan, substitutions, extensions, patient changes and notices |

For example, a 180-minute Monday and a 120-minute Wednesday with 60 minutes of travel and overhead each leave 120 and 60 patient minutes. Ten 15-minute visits and four 30-minute visits require 270 minutes. Allocate four short and two long visits Monday, two short and one long Wednesday. The remaining four short and one long visit need 90 patient minutes. Compare another eligible provider with a 150-minute Friday trip. Keep Friday pending until coverage is confirmed.

### Learning and weekly Rebalance

Capture departure, arrival, setup, individual starts and ends, transitions, site exit and final arrival. Exclude late charting and separately attributed interruptions. Allow review and correction of observations. Estimate comparable patient and visit-type durations with provider context where supported, falling back to provider, practice and configured defaults. Estimate drive by direction, departure period and weekday. Combine historical error with the routing forecast without adding the same delay twice. Estimate fixed facility time separately from per-resident transitions. Apply provider overrides, minimums and configurable sample, lookback, weighting and rounding rules.

Use estimates at intake, on changes and for weekly and manual **Rebalance**. Compare scheduled versus performed durations and publish the data window, estimate version and reason for changes. Start a proposal from a specific schedule revision. Show current and proposed visits, driving, missed windows, overtime, changed assignments and unresolved work. Recheck the revision on approval. A stale plan returns for recomputation. Retain the published schedule, revisions and actual times. Adjusting a standing template has its own decision.

### Growth and profitability

Use provider origins and historical traffic only where authorized. A provider who leaves from home for morning rounds can end at the office and reverse those endpoints on a different day. Allow providers to maintain, correct or remove their private departure point and choose a different location. Never publish it as a service location. Keep identifying route history out of recruitment and facility relationship data.

After Rebalance, show the time still uncovered or available by service area, skill and interval. Review territories periodically and simulate extra capacity or adding sites without committing either. Forecast current, 30-, 60-, 90- and 180-day needs, labeling recurring, outstanding, seasonal and prospective inputs without double counting. Permit recalculation after major changes. Use the [territory scenarios](specs/territory-planning/spec.md) to compare staffing and outreach options.

Show a map and accessible list with verified and potential sites, expected visits, incremental route minutes, eligible windows, estimated weekly profit and profit per provider hour. The practice can adjust assumptions and compare combinations. Keep the facility pipeline in openCRM from lead through contact, meeting, negotiation and disposition, including declined, former and do-not-contact states. Only onboarding in openPractice confirms an active service relationship. No automated outreach.

Compare historical net collections with direct costs and then allocated overhead. Profit per provider hour includes reserved travel and overhead in the denominator. A route simulation compares the new trip with the original itinerary. Use only incremental cost for the addition decision and reconcile allocated costs across sites for operating results. Keep forecasts separate from financial postings.

For each period, count independently collectible payer, patient and facility shares once. Subtract payment reversals and recoveries. Deduct loaded labor for reserved time, travel, vehicle expense, supplies, billing and other direct costs to obtain contribution. Deduct allocated practice expenses for operating profit. Use a practice-approved hourly cost for salaried, hourly, contracted and owner time. Exclude any cost already counted in that rate. Divide profit by net revenue for margin, completed visits for profit per visit or committed hours for profit per provider hour. Mark zero denominators unavailable. For fixed trip costs and a positive unit contribution, round the break-even visit count up to the next integer. Recompute when another trip becomes necessary.

### Coverage pricing and contract activation

The [pricing cases](specs/facility-billing/spec.md) target a margin on revenue. For cost C and margin m, use C / (1 − m) per commitment. Divide total required revenue for covered dates by contract months for a flat retainer. Test zero patients and zero clinical receipts. Count protected provider time including setup and travel once. Test coverage staffing, substitutions, cancellations and additional capacity against the same calendar.

At activation require authorized review of scope, service evidence, fair market value, financial terms, disclosure and potential overlap with clinical charges. Snapshot the agreement revision and applicable dates. Match each charge to a single obligation. Keep price changes prospective. [Billing authority and audit rules](../define-mvp-practice-foundation/specs/billing-accounting-boundary/spec.md) apply to corrections and refunds.

### Who sees the money

The proposed control belongs to the treating practice and applies to eligible facility finance users. Keep the practice's own clinician and billing permissions independent. Evaluate the current grant, purpose, applicable authority and agreement together on every request. Use four independent switches for patient billed, patient paid, insurance billed and insurance paid. Each starts off. Expose only permitted fields, with no patient payment instrument, policy identifier or unrestricted family statement. Record the actor, agreement version, decision, scope and time for changes and access.

| Synthetic $300 service | Facility finance, default | Same user with patient billed enabled | Patient with self-pay access |
| --- | --- | --- | --- |
| Facility owes $75 | $75 | $75 | Hidden |
| Patient owes $45 | Hidden | $45 | $45 |
| Insurance billed $180 | Hidden | Hidden | As permitted by the patient's billing view |
| Whole service total | Hidden | Hidden | Only if authorized for every component |

A facility invoice totals its own shares only. A permitted zero, a pending determination and unavailable information have distinct presentations. Suppress any subtotal, filter, count or document that could reveal a withheld amount by subtraction. A staff member who coordinates visits sees no billing details by virtue of that role.

### One source of truth per charge

Store a versioned allocation against a service line, with the original charge, agreement, effective date, currency, adjustments, party references and posting status. For each version, accountable shares plus any undistributed remainder equal the adjusted amount. Hold the remainder for review. Track paid amounts separately. Reconcile a payer estimate against its confirmed outcome before issuing a resulting patient balance. Support corrections by linked reversals and replacement allocations, retaining earlier issued versions. Never collect the same portion twice.

### Optional exchange

External identifiers are namespaced by source, practice and facility site. A versioned openHealthHub adapter can propose admissions, transfers and discharges, carrying a stable event identity, effective time and source revision. Reconcile patient identity and permissions in openPractice. Ambiguous, duplicate, stale or conflicting inputs cannot create access or financial effects. Use one approved route per event. The browser never queries an EMR through the hub. Preserve existing direct routes and require separate site approval for a new connection. A connector outage leaves manual reconciliation available. If continued roster access cannot be confirmed, withhold the affected rows.

## Risks / Trade-offs

- A move between facilities can leave an old tab open. Recheck scope on each request and invalidate cached views and downloads when access changes.
- Insurance amounts can change after a statement. Reconcile the difference without rewriting an issued document or turning an estimate into a debt.
- A facility may need old invoices after discharge. Preserve only separately authorized invoice access, with no navigation back into the inactive patient roster.

## Migration Plan

Start with disabled portal access and synthetic practices. Register sites and explicitly verify memberships and service links. Never infer grants from existing visits. Exercise the [acceptance checklist](tasks.md) before a pilot. Enable each practice and optional connector separately. To roll back, disable the affected capability or connector, revoke its sessions, reconcile in-flight operations and preserve the underlying records and audit history.

## Installed decisions

Use the [decision and recovery record](../../../specs/006-practice-web-portals/release-handoff.md) and the [versioned contracts](../../../specs/006-practice-web-portals/plan.md). Default to a held operation for missing proof or route authority, hidden discretionary disclosures and explicit schedule review. Keep unapproved connectors and contract activation disabled. The remaining choices belong to each deployment.

## Questions for deployment owners

- Which evidence proves representation for each operation and triggers renewal? Which CRM fields, purposes and authorities may synchronize for this deployment?
- Which territories, travel sources, buffers, freeze periods and approved cost rates apply? Which people may approve plans and activate agreements?
- Which roles and disclosures does each practice authorize under each facility agreement? Until reviewed, the extra amounts stay hidden.
- Which facility and EMR will pilot the exchange, and who confirms identity matches, corrections and outage recovery?
