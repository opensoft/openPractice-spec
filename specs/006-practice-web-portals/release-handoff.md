# v0.3.0 installation and recovery decisions

[Candidate results](../../releases/v0.3.0-evidence.md) · [Integration tasks](tasks.md) · [OpenSpec decisions](../../openspec/changes/add-practice-web-portals/design.md)

The draft provides versioned behavior and a synthetic rehearsal. It does not install a website or provision users. Enablement starts disabled per practice, site, capability and connector. No acceptance carries forward from another version, tenant or service relationship. Keep v0.2.1 stabilization, its pins and its publication decision separate.

## Decision owners

Record the named reviewer, practice, applicable sites, version, effective interval, supporting policy reference and decision for each row. An absent, expired or withdrawn decision keeps the affected operation unavailable. Reviewers may approve only their own scope.

| Review | Decision required before use | Safe state while pending |
| --- | --- | --- |
| Practice registration and privacy | [Access](contracts/access-v1.md) for identity matching, representation by operation, renewal triggers, independent reviewers, retention and assisted recovery | Neutral intake response, no inferred relationship or record disclosure |
| Facility administration and practice operations | Authorized memberships, current service periods, roster scope, discharge cutoff, exceptional invoice access and shift handover | Withhold roster and member actions. Retain internal unresolved needs. |
| Session Desk and clinicians | [Calendar](contracts/calendar-v1.md) for local time, hold expiry, atomic confirmation, deadlines, provider eligibility, safety floors, changes, return visits and closeout | Read-only authorized preview or unreserved request. Preserve committed visits. |
| Workforce and scheduling lead | Endpoint consent, dated travel source, protected time, sample acceptance, allowed substitutions, forecast horizon, freeze and plan approver | Omit unapproved origins. Hold infeasible routes. Require explicit review of every proposed change. |
| Finance and privacy | [Planning](contracts/planning-v1.md) for cost sources, margin authority, service allocation, default-off disclosures, historical documents and evidence retention | No unsupported price, restricted amount, agreement activation or invoice |
| Relationship, EHR and exchange owners | Purpose-specific field list, source and destination, independent link approval, correction, freshness, retry, retention and withdrawal | Keep openCRM and hub dispatch off. Allow local requests. Leave the existing direct openChart route unchanged. |

## Source and installed checks

1. Record assembly, specification and code commits, runtime and configuration revisions. Validate both tree digests. Reject mixed pins, altered sources or a missing artifact. Rehearse in an isolated practice using fictional records. Preserve the original configuration and tested restoration point.
2. Provision two independent practices, a multi-site ALF, a hospital, separate provider calendars and two households sharing contact information. Verify role and service assignments explicitly. Existing visits, email, payer and openCRM data cannot seed permissions. Keep external dispatch disabled.
3. Exercise [all eleven cases](../../releases/v0.3.0.md). Repeat the same request from separate workers, restart after a committed write before its reply, withdraw authority before delivery, advance a service boundary and interrupt each optional dependency. Verify the durable result, no duplicate effects and the recorded reason for every hold. Check the patient, representative, site, staff and finance views separately.
4. For each case record exact inputs, expected and observed result, revision, environment, reviewer, date, decision and sanitized evidence reference. Log opaque identifiers and revisions only. Never paste personal or clinical records, private endpoints, credentials, payment details or proof documents into evidence. Record untested paths as pending. Keep the [isolated MVP closure](../003-patient-portal/t028-closure.md) distinct.
5. Require owner decisions, independent security and data review, successful recovery rehearsal and the release decision before enabling a practice. Any subsequent permission, adapter, pin or configuration change reopens affected checks. A source package alone cannot authorize activation.

## Stop and recover

For the local walkthrough stop the loopback process and start a fresh fictional exercise. No production migration or rollback is part of the source run.

For an installed rehearsal, interrupt after confirmation but before receipt and again after queuing a document but before delivery. Record the last durable revision, affected practice and outstanding keys. Stop new mutations, publishers, scheduled jobs and external dispatch for that scope. Invalidate affected sessions, stale forms, cached projections and download grants. Maintain approved independent services.

Restore the last compatible configuration with features off. Compare the calendar, hold ledger, visit history, audit events and payment or dispatch receipts by original key. Keep committed appointments and confirmed receipts. Release only proven abandoned holds. Quarantine unknown outcomes for reconciliation with the owning system. Never replay a payment, create a replacement booking or redeliver a withdrawn task just because its reply was lost. Preserve corrections and history.

Repeat the interrupted request, revoked download and stale Rebalance approval. Require one original authorized outcome, no restricted delivery and no calendar changes from the obsolete proposal. Verify unaffected practices independently. Record unresolved items, accountable owners and recovery results. Resume only the separately authorized capabilities after fresh review.
