# Implementation Plan — MVP Patient Portal

**Branch** `003-patient-portal`
**Date** 2026-12-07
**Feature** [PP-01 through PP-08](spec.md)

## Summary

Deliver the approved staff invitation, signed-in patient and independent guest journeys through the owning registry, scheduling, and billing workflows. The specification is ready for review. The planning assessment identifies the interfaces that must be confirmed before design and implementation tasks can be issued for the affected journeys. [Dependency evidence](research.md)

## Technical context

- Use the existing Frappe app and Flutter clients through versioned interfaces. The reference for staff registry behavior is the pinned synthetic API and Chromium suite at `2738eb9a893f7f391a9ae8147fe77d28bd4df65f`. It verifies registry and staff scheduling prerequisites. [Reference run](https://github.com/opensoft/openPractice-code/actions/runs/47755262231/job/146417045435)
- Route scheduling actions, financial state and issued files through their owning transaction or projection. The current sources identify authority, but approved patient-facing operations and provider contracts remain open. [Owning interfaces](research.md)
- Test with synthetic patients across two practices, separate staff and patient roles, shared and restricted contact channels, a non-self guarantor, and controlled schedule and processor responses. Include mobile and accessible browser coverage and a synthetic rollback with signed-in access disabled.
- Deliver the independent link and help behavior behind deployment configuration. The approved design leaves patient authentication, verification, recovery and invitation delivery choices to planning. Hosted and self-managed deployments use the same scope rules. [Approved design](../../openspec/changes/add-mvp-patient-portal/design.md)

## Constitution Check

Against openPractice Constitution v1.0.0, ratified 2026-08-24.

The table records the original planning review. For the later isolated
decision see [T026](t026-acceptance.md#t028-and-release-limits). For the
current candidate see [T028](t028-review.md) and the
[evidence reconciliation](security-review.md#t028-evidence-reconciliation).
On December 21, 2026 UTC the [separate Complexity Tracking addendum](t028-evidence-addendum.md#complexity-tracking)
resolved item 2.2 under constitution 2.0.0 for the isolated synthetic
review pair. The original approval chronology remains incomplete.

| Principle | Design and verification requirement | Status |
| --- | --- | --- |
| I. Data safeguards | TLS 1.2+, encrypted protected data at rest, least-privilege practice/record authorization on every read, mutation and download, tamper-evident auditable disclosures with actor, subject, time and origin, and idle session expiry. Inspect app and proxy diagnostics for sensitive identifiers and link credentials. | Plan includes safeguards. Exact authentication, delivery, session and audit controls require accepted designs and tests. |
| II. Security review | Review issued and disabled credentials, practice and role scoping, guest access, downloads, confirmed payment and external navigation. Update the living security risk analysis before merge of behavior changes. | Initial threats and acceptance mapped below. Reviewer and implementation evidence pending. |
| III. Test first | Write and approve failing tests before implementation, preserve the failing and passing runs, and use versioned contract doubles for synthetic boundary, failure and replay cases. | Test criteria defined. No test execution claimed by this planning handoff. |
| IV. Clinical boundary | Restrict to administrative operations and billing, with a HealthLinc link. Leave chart data and clinical actions with their owners. | In scope. |
| V. Versioned contracts | Use owning contracts for patient/practice binding, schedule, balances, file delivery and verified checkout. Confirm revision compatibility before building each dependent integration. | Source documents mapped. Accepted patient-facing contracts pending. |
| VI. Portability | Keep identity, invitation and processor providers configurable and support standard Frappe deployments. Gate release on an operator-usable runbook and a safe disable path. | Design requirement documented. Provider profiles and runbook pending. |

## Security review preparation

| Failure to test | Synthetic proof required |
| --- | --- |
| A shared inbox or restricted destination enables activation | A separate identity check is required. No outbound delivery for forbidden channels. A revoked, expired, replaced or consumed link fails at use. Audit names the authorized issuer and retains the scoped outcome. |
| A patient reads another record or a former member retains access | Direct read, mutation and download requests deny cross-practice or cross-patient access and access after revocation. A direct URL cannot bypass the owning document scope. The independent audit verifies protected disclosures. |
| App, proxy, calendar or HealthLinc navigation leaks data | Inspect diagnostic and outgoing artifacts for identifiers and credentials. Verify idle expiration and that download, fallback and search errors reveal only authorized information. |
| A retry creates a second booking, payment or document | Out-of-date booking leaves the original booked. Interrupted commit can be replayed. Checkout redirects stay pending until verified confirmation, duplicate receipts are refused, and download does not issue a new document. |
| Guest links gain wider authority or fail with the portal disabled | Check both tasks signed out and with signed-in access disabled. Expiry, revocation, and wrong-task cases disclose nothing outside the eligible task. Neither link can mint patient access. |
| Portal is rolled back | Disable new invitations and signed-in access, verify records and audit survive, and repeat each valid guest task. |

## Project structure

The authoritative OpenSpec change and this feature live in the spec leg. Use the existing registry staff views for both invitation entry points. The code leg owns implementation and tests after the relevant interfaces and security design are confirmed.

- [spec.md](spec.md) defines scenarios, requirements and success criteria.
- [research.md](research.md) records exact source revisions, decisions still needed, and evidence required to close them.
- [tasks.md](tasks.md) orders the executable checks and records which accepted decisions each integration requires.
- [checklists/requirements.md](checklists/requirements.md) records specification quality and preserves the planning and acceptance gates.

## Phase 0. Owning decisions

Confirm the PP-01 and PP-02 patient authentication, proof and recovery process, invitation grants and delivery routes with the product and deploying practice owners. Confirm registry release evidence and the scope of the staff result-list and detail entry points. Keep the schedule, document and balance projections, approved processor, and two guest-task contracts in dependency order. [Dependency readback](research.md)

## Phase 1. Contracts and design

After the affected owning decisions are recorded, document the data model, versioned interfaces and synthetic quickstart. Verify that patient-facing appointment rules preserve the original visit thread, that the authorized billing projection is independent of guarantor identity, and that both guest tasks retain their own authority. PP-06 neutral calendar and assistance and PP-07 configured navigation can be designed against synthetic fixtures independently of the clinical gateway and live processor. The integrated release still requires the full approved portal scope.

## Phase 2. Test-first delivery and release

Use one feature task list after the planning gates support it. Verify all criteria in the [OpenSpec acceptance record](../../openspec/changes/add-mvp-patient-portal/tasks.md), including dependency outages, support and rollback. Record accepted source revisions, security reviewer and exact runtime evidence, then align merged spec and code revisions with the assembly pins.
