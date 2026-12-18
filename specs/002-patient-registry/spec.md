# Feature Specification: Administrative Patient Registry

**Feature Branch**: `002-patient-registry`
**Created**: 2026-11-29
**Status**: Handoff ready for test-first implementation
**Input**: Shape A Feature 1 of the ratified full MVP foundation, delivered in `v0.1.0-alpha.2` after the Practice Setup Preview.

The owner approved the full foundation at `748903bb7c7e9de4ca7edd5d827376daae8a0901`. Feature 1 owns PR-01 through PR-15, including the reversible same-person link and guarded duplicate-deactivation sequence. The OpenSpec source remains authoritative for the detailed conditions and scenario outcomes. The [coverage map](traceability.md) maps every upstream scenario to an implementation test. [Owner ratification](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md) · [Foundation handoff](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/tasks.md#L7-L20)

## Release and scope

Alpha.2 delivers the administrative Patient Registry to named staff on synthetic QA. The first integrated smoke starts in a practice created through the qualified alpha.1 signup and **New Practice** path. Registry consumes stable, opaque practice and primary office identifiers and grants access only through named, practice-scoped roster bindings. The setup administrator role alone grants no registry access. A staff account scoped to a different practice receives no patient information or case details.

The signup and onboarding session owns account signup, invitations, sign-in setup, office and legal-entity setup, and the openHR Company connection. Feature 1 owns its registry-side practice binding and staff grants. Standalone registry acceptance uses explicitly seeded synthetic practice and roster bindings and requires no openHR, EHR or ERPNext on the openPractice site. The release test also verifies migration of the qualified alpha.1 setup and its existing Company connection. [Release sequence](https://github.com/opensoft/openPractice-spec/blob/cef5964ed4028882b366010357fdfd8758e1b67c/ideation/review/openpractice-mvp-implementation-plan-2026-11-23.md#release-sequence)

## User Scenarios & Testing

### User Story 1 - Register and maintain the correct patient (Priority: P1)

An authorized registrar needs to find or register the right patient and keep the administrative, contact, guarantor, and coverage history usable for daily practice work.

**Why this priority**: Every later workflow needs a reliably identified patient and correct point-in-time facts.

**Independent test**: In synthetic QA, search for a patient with and without an exact candidate, register a verified party already known as a guarantor, and update contact and coverage effective dates.

**Acceptance scenarios**

1. **Given** a matching name and birth date or an authorized name-only candidate with no birth date, **when** the registrar searches, **then** the result exposes only permitted fields. Reuse needs verified evidence and recorded human authority. A different or unconfirmed person can be recorded with the required coded reason.
2. **Given** a patient with a single legal name, **when** the registrar records the patient, **then** the record accepts the name and keeps the distinct administrative, preferred, and patient-reported fields with their allowed uses.
3. **Given** historical contact, guarantor, or coverage data, **when** a dated change is accepted, **then** prior facts remain reproducible for the relevant date. Overlapping coverage of the same priority is refused.
4. **Given** a disabled external system, **when** a registrar uses the feature, **then** ordinary administrative actions still work and the registry refuses clinical content.

### User Story 2 - Protect access, communication, and attributable decisions (Priority: P1)

Staff need to work under their assigned role and honor communication restrictions when a person has several roles. Auditors need verifiable records of access and protected decisions.

**Why this priority**: Improper disclosure or an unauthorized protected action can harm a patient even when the underlying record is correct.

**Independent test**: Use named synthetic staff roles to exercise allowed and denied reads and writes, an applicable cross-role restriction, and an own-record conflict.

**Acceptance scenarios**

1. **Given** a person who is both patient and guarantor, **when** an authorized user reads through the guarantor role, **then** access remains scoped to that role and the patient read is audited.
2. **Given** an effective confidentiality instruction, **when** a contact would use a prohibited channel, **then** the system withholds it and creates the required work if no permitted channel exists.
3. **Given** a protected action involving the actor's own record or group, **when** the actor tries to approve it, **then** only a qualified independent decision or the expressly permitted and evidenced alternative can proceed. Tier 4 always requires a named human.
4. **Given** an owner relationship, **when** the person's access or authority is evaluated, **then** the owner link grants no permissions. The first-ever owner link is recorded once with its actor and used role without waiting for a second person or outside accountant. Later changes and endings use all applicable review, notice and escalation rules.
5. **Given** a setup-only administrator or staff scoped to a different practice, **when** they open a registry screen or submit a registry request, **then** access fails without identifying whether a matching patient, party or review exists.

### User Story 3 - Link, split, and retire proven duplicates (Priority: P1)

A qualified reviewer needs to link records proven to be the same person, retire an eligible duplicate, and undo a mistaken link safely while the practice keeps its original records and history.

**Why this priority**: The owner included the full safeguarded workflow in the first registry release.

**Independent test**: Traverse three linked synthetic parties, remove a redundant edge, then create a true split, exercise protected decisions, and resolve one affected pair. Attempt duplicate retirement when its predicates pass and when an activity or signer check fails.

**Acceptance scenarios**

1. **Given** verified matching evidence, **when** an eligible human authorizes a same-person link, **then** the group applies restricted visibility, confidentiality, own-record, duplicate-patient, and charge safeguards without moving records.
2. **Given** another active path, **when** an edge ends, **then** connected parties retain their protections. **Given** a true split, unresolved pair protections persist until a qualified disinterested reviewer records a scoped evidence-backed decision. The scope release has no one-person alternative.
3. **Given** an eligible duplicate and staying record, **when** a named human approves the protected retirement and all conditions remain true at commit, **then** only the duplicate patient role is deactivated. Linked activity and history stay with their original owners.
4. **Given** competing activity, an unresolved external identity conflict, or unknown authoritative state, **when** retirement is attempted, **then** the request is refused or held under the governed rule and attributable work records the issue.
5. **Given** a same-date charge on another party in an active group or a protected split pair, **when** a synthetic downstream fact arrives, **then** the fact is held pending reconciliation even when its reference, code or provider differs. The filing threshold escalates the hold. Protected contact decisions apply the most restrictive flags and use only the targeted party's authorized channels.

### User Story 4 - Deactivate, reactivate, or remove a patient role safely (Priority: P1)

An authorized registrar needs to deactivate and reactivate a patient role. A named qualified human needs to remove an erroneous unused patient role when eligibility is proven.

**Why this priority**: The practice must protect linked records, shared facts, and reliable evidence when a patient role ends.

**Independent test**: Deactivate and reactivate a synthetic role, then compare an eligible hard deletion with blocked attempts involving a historic link, unresolved review, hold, and competing activity.

**Acceptance scenarios**

1. **Given** a role with prior services or balances, **when** a qualified person deactivates it, **then** records remain available with governed access and the date guard preserves services already given. Death triggers owned review of other roles with no automatic changes to them.
2. **Given** an eligible erroneous patient role, **when** a qualified human completes the protected hard-delete action, **then** the role and patient-only values are removed, independently authorized shared facts remain, and the verifiable tombstone and explanation reflect the removal scope.
3. **Given** linked, historical, indeterminate, or newly competing state, **when** the system rechecks eligibility at commit, **then** removal is refused and relevant data and audit values remain intact.

### Edge Cases

- Simultaneous registration, role promotion, identity changes, duplicate retirement, and addition of linked activity or holds must preserve the governing invariants.
- A false link, transitive links, partial scope release, unavailable second reviewer, and an overdue review must retain the required protections and evidence.
- Claims in flight, an active external link, a pending link review, and conflicting external identities have distinct outcomes under PR-11 and PR-15. Synthetic inputs exercise these boundaries through the owning-work routes.
- Missing or stale authoritative evidence, a generic deactivation reason used to attempt duplicate retirement, and a direct-write path must each fail the applicable guard.
- Backup recovery must keep disclosed retention bounds and show how post-snapshot redaction, revoked access and held delivery are reconciled before ordinary access resumes.

## Clarifications

- Release scope follows the approved implementation plan. Patient Registry is governed Feature 1 and ships in alpha.2. Signup and setup remain with their existing owners.
- A verified same-person link changes safeguards and staff visibility while each record retains its party and history. Ending an edge cannot lift any protection that still applies through another active path or an unresolved pair review.
- Registry supports named human review within its scope. Future EHR, gateway, scheduling, revenue-cycle and accounting effects use controlled synthetic boundary inputs for this release. A configured source that cannot answer with authoritative state leaves the action on hold. [Scenario and downstream ownership](traceability.md)

## Requirements

### Functional Requirements

| ID | Required behavior | OpenSpec |
|---|---|---|
| FR-001 | Own the administrative patient record independently of an EHR. Refuse clinical fields. Keep legal and administrative identity, self-reported identity fields, and preferred communication facts distinct and restricted to their approved uses. | PR-01–PR-03 |
| FR-002 | Preserve typed and effective-dated contact, address, guarantor and coverage facts, the single current guarantor, priority uniqueness for overlapping coverage and confidentiality rules. | PR-04–PR-07 |
| FR-003 | Search before creating a patient role. Show exact authorized candidates, including eligible candidates with no date of birth, and limit disclosures. Require verified evidence and a named confirmation for role reuse. Record the required reason for a distinct record and preserve party identity under concurrent writes. | PR-08, PR-15 |
| FR-004 | Route supported staff and client lifecycle actions through the versioned boundary. Refuse bypasses. Enforce minimum necessary practice- and role-scoped access. Audit each protected read, including search, lists and reads via other roles. Record actor, used role, time, source and applicable reason, plus prior and new values for changes. Detect unauthorized changes, missing audit values and chain truncation. | PR-09, PR-10, PR-15 |
| FR-005 | Deactivate and reactivate the patient role with the governed reason and history. Preserve prior services and activity, and create required review work for death without changing other roles or ownership. | PR-11, PR-15 |
| FR-006 | Allow only named-human tier-4 removal of an eligible erroneous patient role. Verify eligibility and removal against competing activity, preserve separately authorized shared facts, complete patient-only audit redaction and tombstone evidence, and state the backup retention boundary. | PR-12, PR-13, PR-15 |
| FR-007 | Exercise the registry and contract boundaries using visibly synthetic fixtures and isolated release acceptance. | PR-14 |
| FR-008 | Create and end same-person links with verified evidence, named human approval, attributed review, preserved record ownership and link provenance. Commit under constraints shared with concurrent registration and role promotion. Recompute active groups and apply group privacy, charge, authority and role-creation guards immediately. Staff-only grouped results preserve per-party attribution and field visibility. Downstream boundary projections carry effective restriction flags and exclude other parties' alternate channels. | PR-15, F-6, F-26 |
| FR-009 | Retain affected protections during split review and release only the approved pair or party scope after verified distinct identity, disinterested tier-4 approval, and a disposition of affected restrictions, holds and dependent actions. Treat overdue reviews as escalation, preserving holds. | PR-15, F-26 |
| FR-010 | Retire duplicates through the protected operation only. Enforce staying-record eligibility, link and activity predicates, review work, signature and recorded alternative when eligible. The active EHR-linked record stays. Apply the pending or conflicting link rules, review coverage and other relationship effects, and distinguish an in-flight claim from future appointments, uncharged visits or unbilled charges. Recheck at commit and preserve record ownership. | PR-11, PR-15 |
| FR-011 | Use named staff grants, dated and audited practice-owner links, separate role attribution, and owned review work with due dates and escalation. Apply the own-record rule and documented eligible exception cumulatively with existing tier requirements. Honor all outside-accountant and counsel independence conditions. Where the ratified alternative requires an outside accountant, the act waits until an eligible outside accountant is on the roster. After an eligible act the notice stays open until that accountant acknowledges the review. The first-ever owner-link exception persists as used after an ending. | PR-10, PR-15, F-7, F-12, F-13, F-28 |
| FR-012 | Keep live registry integrations and autonomous patient- or money-impacting actions disabled for registry QA. Exercise authoritative clear, active, historical, conflicting, missing and indeterminate conditions with synthetic inputs. Record later owners for production effects. | PR-01, PR-14, PR-15, F-28 |
| FR-013 | Bind a completed alpha.1 setup to one stable registry practice and primary office and authorize only explicit named registry grants. Preserve the verified Company connection and practice binding on retries and upgrade. | Alpha.2 release acceptance, PR-09, PR-10, PR-15 |

### Key Entities

- **Party and role** — The governed identity and the patient, guarantor, subscriber, staff, or other role and relationship that determines purpose and scope.
- **Administrative patient role** — The registration facts, contact preferences, effective-dated guarantor and coverages, and lifecycle status with owned history.
- **Same-person link, group and split review** — Attributable link evidence, active connected parties, scoped post-split protections and reviewed outcomes.
- **Practice ownership link and authority** — Dated ownership evidence, staff grant capacity, named signers, and any governed one-person review record.
- **Audit evidence and review work** — Read and write records, governed redaction commitments, a verifiable tombstone, and attributable refusal and follow-up work.

## Success Criteria

- **SC-001**: All PR-01 through PR-15 requirements and upstream scenarios have identifiable acceptance evidence or a named later owner and an exercised synthetic boundary in Feature 1.
- **SC-002**: Every protected action and PHI read in the acceptance corpus has the required attributable evidence. Unapproved identities, bypass attempts, and verifier-detected unaudited tampering pass no protected action.
- **SC-003**: Every negative identity and lifecycle fixture preserves the staying record and any applicable protections. Every permitted link, split release, duplicate retirement and hard deletion has the required independent evidence and succeeds only in its eligible case.
- **SC-004**: An authorized staff operator completes search, registration, update, deactivation and reactivation on an isolated synthetic site with no connected EHR or installed ERPNext. The release record identifies the tested revisions and includes smoke, restore and failed-migration recovery evidence. Registry boundary tests use synthetic inputs instead of live integrations.
- **SC-005**: Upgrade the exact qualified alpha.1 practice from signup and New Practice to alpha.2. Preserve its existing office, entity and Company connection. Establish the registry practice and office binding and verify that it stays stable across migration replay. At the exact deployed alpha.2 revision, explicitly grant a named registrar and register a synthetic patient. Verify denial for both a setup-only account and an account scoped to a second practice.

## Assumptions and Dependencies

- Feature 1 includes the minimum human authority and owned work it uses. Broader actor, remote VA, agent, patient app, EHR exchange, scheduling, payer, posting, and payment capabilities remain with their owning features. A synthetic boundary result never confers live authority.
- Registry keeps a named Frappe session-to-roster binding and explicit capabilities within each practice. The rollout hands off opaque setup and office identifiers using the registry binding described in the [implementation plan](plan.md). The standalone suite exercises identical authorization without waiting for alpha.1.
- Planning must complete the Constitution Check, documented security review and risk-analysis update, and specify protected read/write audit, deactivation and post-restore redaction verification. Approved failing tests precede implementation. [Assembly constitution](https://github.com/opensoft/openPractice/blob/bf4926b8fc261a3de5df1ab64ac9a1f951d55787/.specify/memory/constitution.md)
- The initial worktrees were cut from the default-branch heads of the two legs. Reconcile their current upstream state at implementation and record the accepted source bases. The exact approved foundation and published decision are linked above. Integrate the ratified foundation into the canonical spec history before landing the dependent feature.
