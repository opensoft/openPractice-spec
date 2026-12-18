# Portal access, financial responsibility and exchange

## Context

A patient can use HealthLinc and still need a quick way to find a visit or receipt from the practice website. An ALF may coordinate visits for many residents while paying for some services. Staff at the ALF act for their organization. They do not sign in as residents.

The [existing portal scope](../add-mvp-patient-portal/specs/patient-portal/spec.md) covers patient activation, appointments, billing, help and guest tasks. This [extension](proposal.md) adds an organization view and shared financial responsibility. Patient registration, appointments and posted amounts stay with their existing owners.

## Goals / Non-Goals

Provide a small web experience for both audiences. Support a facility with no connected medical record system from day one. A patient can check dates and bills without installing an app. A facility can coordinate care without seeing private financial details.

Exclude clinical notes, diagnoses, test results, chart editing, shared staff accounts and automatic claim submission. Existing approval requirements for patient activation, booking, payment and guest links continue. This change does not add HealthLinc account federation.

## Decisions

### One web application, two entries

A practice adds ordinary links to its site, for example `https://portal.example.org/patient` and `https://portal.example.org/facility`. The practice configures its name, logo, contact details and approved host. Keep sign-in and protected pages on the portal origin. A link carries no patient identity, record IDs or access token. A hosted page avoids giving website plugins access to private page contents.

```mermaid
flowchart LR
  Site[Provider website] --> Patient[Patient Login]
  Site --> Facility[Facility Login]
  Patient --> API[openPractice API]
  Facility --> API
  Patient -. Open HealthLinc .-> App[HealthLinc patient app]
  API --> Practice[Registry, schedules and billing]
  API <-->|Authorized exchange| Hub[openHealthHub]
  EMR[Facility EMR, later] -. Roster updates .-> Hub
  Chart[openChart, optional route] -. Authorized references .-> Hub
```

The diagram shows proposed interfaces. Preserve existing direct connections. An exchange route requires its own site decision. The browser only requests openPractice views. It never queries an EMR through the hub.

### Four independent records

| Record | What it decides | What it cannot grant |
| --- | --- | --- |
| Service location | Where a visit took place | Access to everyone seen there |
| Dated practice, facility, site and patient relationship | Which patients this practice serves there and when | A login, proxy access or billing rights |
| Named membership and grants | Which sites, roles and operations a user may access | Responsibility to pay |
| Agreement and service allocation | Which party owes each share under which terms | Access to the other parties' balances |

Start with staff-confirmed patient links. A coordinator sees the intersection of active service relationships and authorized sites. A facility finance user can access issued facility invoices under a separate billing grant. A multi-site manager must have explicit grants for each site. Use a dedicated facility organization account, independent of the patient's single current guarantor.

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

External identifiers are namespaced by source, practice and facility site. A versioned openHealthHub adapter can propose admissions, transfers and discharges, carrying a stable event identity, effective time and source revision. Reconcile patient identity and permissions in openPractice. Ambiguous, duplicate, stale or conflicting inputs cannot create access or financial effects. Use one approved route per event. A connector outage leaves manual reconciliation available. If continued roster access cannot be confirmed, withhold the affected rows.

## Risks / Trade-offs

- A move between facilities can leave an old tab open. Recheck scope on each request and invalidate cached views and downloads when access changes.
- Insurance amounts can change after a statement. Reconcile the difference without rewriting an issued document or turning an estimate into a debt.
- A facility may need old invoices after discharge. Preserve only separately authorized invoice access, with no navigation back into the inactive patient roster.

## Migration Plan

Start with disabled portal access and synthetic practices. Register sites and explicitly verify memberships and service links. Never infer grants from existing visits. Exercise the [acceptance checklist](tasks.md) before a pilot. Enable each practice and optional connector separately. To roll back, disable the affected entry or connector, revoke its sessions, reconcile in-flight operations and preserve the underlying records and audit history.

## Open Questions

- Which roles and disclosures does each practice authorize under each facility agreement? Until reviewed, the extra amounts stay hidden.
- Which facility and EMR will pilot the exchange, and who confirms identity matches, corrections and outage recovery?
