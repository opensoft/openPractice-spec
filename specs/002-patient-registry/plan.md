# Implementation Plan: Administrative Patient Registry

**Branch**: `002-patient-registry` | **Release**: `v0.1.0-alpha.2` | **Date**: 2026-11-29
**Input**: [Feature specification](spec.md), [ratified Shape A foundation](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md), and [release plan](https://github.com/opensoft/openPractice-spec/blob/cef5964ed4028882b366010357fdfd8758e1b67c/ideation/review/openpractice-mvp-implementation-plan-2026-11-23.md#release-sequence)

## Summary

Deliver the administrative registry in the shared `open_practice` Frappe app through a versioned API and a same-origin Flutter Web staff workflow. Preserve role ownership and history across patient registration, deactivation, same-person review, duplicate retirement and scoped hard deletion. Start with the clean standalone registry and named synthetic practice grants. For alpha.2 acceptance, upgrade a qualified alpha.1 practice and prove the named registrar flow against its existing setup. The existing onboarding session owns signup, invitations, setup, openHR provisioning and alpha.1 qualification.

## Technical context

| Area | Decision |
|---|---|
| Runtime | Frappe 15.128.0 and Python 3.11.18 on standard Linux bench. Use the verified PracticeLab image and service digests in [research](research.md) for the first compatibility target. Lock and verify those artifacts in the harness before the first RED run. At alpha.1 integration, verify or reconcile the qualified release's exact runtime and rerun that matrix. |
| Storage and concurrency | Owner-local MariaDB via Frappe DocTypes and standard migrations. A small per-practice row locked first serializes protected membership, role, relationship, effect, hold and lifecycle changes. Its transaction includes intent/revision checks, new/changed records, review work, audit and an outbox for gated evidence. |
| Staff client | Flutter 3.50.1 Web on the registry's HTTPS origin, authenticated by the existing Frappe session and CSRF. Keep protected data out of URLs, persistent client storage, service-worker caches, and telemetry. |
| Interfaces | [Registry API v1](contracts/registry-api.md) for all staff search/read/commands; closed validation and redaction-safe errors. Internal practice binding and synthetic downstream policy ports. The FHIR preference applies to later inter-system exchange. |
| Testing | Bench and Frappe integration tests at the database boundary, HTTP contract tests, deterministic time and two-transaction concurrency tests, Flutter widget and hosted browser tests. Synthetic fixtures and contract doubles only. |
| QA target | Fresh isolated Frappe site for standalone acceptance; dedicated synthetic PracticeLab release rehearsal for alpha.1 upgrade and hosted smoke. Check actual deployed digests and site app list. No registry dependency on ERPNext, openHR or an EHR for standalone operation. |
| Scope and performance | One alpha.1 office per practice and multiple isolated synthetic practice contexts for permission tests. Exact matching uses a bounded indexed lookup with complete paginated, audited results, including inactive and eligible name-only parties. Keep mutations short; measure contention and document the result in QA. |

## Constitution Check

The discovery and design checks use the assembly constitution v1.0.0. The design maps each principle to a build requirement. Test-run, security sign-off and release evidence have their own gates.

| Principle | Design result and evidence to retain |
|---|---|
| I. PHI safeguards | TLS 1.2+, encryption at rest for database, audit and backups, session idle logoff, minimum-necessary session-to-roster grants, audit of every protected read and mutation, and no protected values in diagnostics. Enforce these in setup, API, projections, app shell and restore. |
| II. Security review | Record the [planning security review](security-review.md) and [living risk analysis](../../security/risk-analysis.md). Implement and verify each control, then record a reviewer and dispositions before merge. Include authority, confidentiality, destructive change, reversibility and restoration. |
| III. Test first | Write and review the tests, record the intended RED failure for each implementation increment, then implement and run GREEN. Trace each of the 76 upstream cases. Use synthetic contract doubles instead of live external services for registry tests. |
| IV. Clinical boundary | The registry owns administrative facts. Payloads with signed clinical content, orders, results, charts or encounters are rejected. Implement original Frappe logic; third-party products do not supply implementation code. |
| V. Versioned contracts | Flutter and other clients use v1; Desk, REST DocType routes and generic imports cannot bypass it. Any later peer exchange follows that owner's versioned contract. No remote database access. |
| VI. Portability | Bench install and migrate on a clean site, with portable TLS, key, storage and workload configuration. QA deployment-specific settings stay outside registry logic. Test backup and recovery independently of the QA hosting platform. |

**Quality gates**. The [specification](spec.md) and [traceability](traceability.md) capture clarified scope and PHI acceptance. The design review maps Principles I–VI with no exceptions. [Tasks](tasks.md) capture RED/GREEN evidence, reviewer sign-off, risk dispositions, fixture scanning, source and deployed verification, and closeout. No real patient data or live connector credentials enter development, docs or QA fixtures.

## Project structure

| Location | Responsibility |
|---|---|
| `spec/specs/002-patient-registry/` | Specification, research, plan, task list, API contract, model, quickstart, security review and scenario-to-test trace |
| `spec/security/risk-analysis.md` | Living feature security risks, mitigations, acceptance evidence and accountable reviewers |
| `code/src/open_practice/registry/` | Scoped context, identity and policy services, reviews, audit, integration seam and `api/v1.py` |
| `code/src/open_practice/open_practice/doctype/` | Registry-owned DocTypes using the app's standard module layout |
| `code/src/open_practice/patches/` and `patches.txt` within the Python package | Versioned data migration and upgrade checks |
| `code/tests/registry/` | Synthetic fixture manifest and contract, policy, integration, concurrency and acceptance suites |
| `code/apps/registry_staff/` | Flutter entry point, API client, staff pages and widget tests |
| `code/deploy/registry/` and `code/.github/workflows/registry-qa.yml` | Portable harness, pins, installation, migration, restore and acceptance procedures |

Feature code belongs in the code leg. T001 selects the current reviewed shared app baseline and verifies its compatibility with registry paths. If the admitted base is still a seed, establish the minimal standard Frappe app with a RED install check, then port the registry modules onto the qualified shared app at integration. The existing paired worktrees carry no alpha.1 runtime promotion. The final candidate must inherit the qualified alpha.1 app with the approved entry points.

## Phase 0. Decisions and dependencies

[Research](research.md) records sourced runtime choices, the integration seam and the alternatives. Start test-first registry work on standalone fixtures. The [onboarding setup code](https://github.com/opensoft/openPractice-code/pull/5) currently supplies a stable internal setup row and a separate Company request ID; the latter cannot serve as a practice or office identifier. Confirm the exact qualified alpha.1 record and authorization seam at integration. Prefer published authoritative setup/office IDs if the onboarding session supplies them. Otherwise use a registry-side adapter that reads a completed, authorized setup row from the same app and creates the permanent opaque practice and primary-office bindings once. Require verified setup state and a separately approved grant. If the candidate cannot identify its setup row authoritatively, integrated QA waits for the approved record mapping from the owning session.

The ratified change's appointment question is ruled for the appointment owner, and EHR facts, claims, posting, payment and gateway activation keep their respective governance gates. Future ERPNext integration, legacy collections, mode continuity, automatic batch release, shared customer destinations and retraction handling do not gate standalone Registry. Full party merge is out of scope under ruling 150. Registry owns its local held-work and disposition tests; the [traceability map](traceability.md) names each downstream acceptance owner. Foundation and feature adoption are verified before landing; read durable approval at the exact ratified revision while preparing the work.

## Phase 1. Data, authorization and API

1. **Context and access.** Bind session User to one named human roster entry and party per practice. Resolve all capabilities from the current server-side grant and role purpose immediately before projection or commit. Reject an unscoped practice selector, stale grants, guest access, or setup/admin/owner-link status alone. Keep authority to manage grants outside self-service. Use short-lived practice-, actor-, revision- and purpose-bound references for reviewed results.
2. **Model and commands.** Implement the [data model](data-model.md) and [registry API v1](contracts/registry-api.md). Use stable opaque IDs, explicit dated fact versions and append-only decisions. Default a new patient to self-guarantor, allow zero coverage, and prevent overlapping same-priority coverage. Pack actual writes and audited prior/new values into the same transaction. Apply receipt/idempotency rules to retries. Validate all client inputs, build projections explicitly, and audit access before disclosure.
3. **Identity and commit guards.** Search exact names and DOB with scoped candidate projection and no similarity scoring. Compare the final candidate set under the practice lock on registration. Distinguish active edges and historical edges, derive components, and retain pair-level privacy, charge, own-record and role-creation protections after a true split. Atomically recheck named authority, valid evidence, same-group survivor, dependencies and holds before duplicate retirement or hard deletion. Expose no independent infrastructure path that can write affected rows or duplicate reasons.
4. **Audit and recovery.** Use append-only per-practice signed chain events with keyed commitments for each value. Store role-scoped encrypted audit values and per-value key records separately. Deletion removes only scoped values and keys while adding the attributable redaction and PHI-free tombstone in the same SQL transaction. Independently anchor chain heads and retain a durable restore feed outside app snapshots. Deliver outbox entries in sequence. Suppress protected output and report an indeterminate command result if required anchoring cannot be verified; a retry reconciles the original command. Restore into quarantine, replay approved redactions and revocations through the recorded watermark, verify integrity and the authorization suite, then reopen access and permitted workers.
5. **Downstream effects.** Evaluate communication restrictions and duplicate-charge safeguards through local ports that accept authoritative known, conflicting and unknown results. Use controlled inputs and output intents to exercise later EHR/gateway snapshots, appointment/claim activity, and reconciliation. The registry publishes no live peer traffic. Held contacts and charges create human-owned work, and due or filing thresholds only escalate. Later owners prove each live effect against its own capabilities and contracts before enabling it.

## Phase 2. Test-first delivery and release acceptance

Follow [tasks](tasks.md) and [quickstart](quickstart.md). Staff search, registration and dated changes are the first testable increment. Alpha.2 acceptance requires all four user stories, the security review and risk entries, and all ratified safeguards. Run standalone acceptance before rehearsing an upgrade from the exact qualified alpha.1 artifact. Record named operator and reviewer, source and tested runtime revisions, migration results, synthetic fixtures, browser and audit-verifier results, recovery evidence, approval and running digest. Land owning leg PRs, sync gitlinks/pin files/applicable workflow references in one assembly commit and repeat smoke on the exact promoted candidate before tag approval. Source publication and hosted acceptance each have their own evidence.

## Complexity tracking

No Constitution Check exceptions. Use ordinary Frappe transactions and a practice-scoped lock for the supported alpha workload. The separately protected audit anchor and restore feed are required integrity and recovery controls.
