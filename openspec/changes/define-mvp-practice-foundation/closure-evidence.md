# Closure Evidence Record

Status: **PENDING — ARCHIVAL IS NOT AUTHORIZED**

This record collects acceptance evidence for OpenSpec change `define-mvp-practice-foundation`. It does not replace the Speckit features' implementation tasks or validation artifacts.

## Governance Evidence

- Exact-revision owner approval: [Shape A ratification record](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md). Governing revision adoption is tracked at landing.
- Shape A governs the ordered feature handoff. Feature 1 is `002-patient-registry` and is planned for alpha.2.
- Feature 1 Constitution Check against v1.0.0: [implementation plan](../../../specs/002-patient-registry/plan.md#constitution-check). Other features: _pending_.
- Feature 1 planning-stage [security review](../../../specs/002-patient-registry/security-review.md) and [living risk-analysis entries](../../../security/risk-analysis.md). [Observed standalone controls](../../../specs/002-patient-registry/security-review.md#observed-implementation-evidence) are mapped for review. Hosted implementation review and merge sign-off: _pending_.
- Spec Kit feature identifier and path for Patient Registry: [002-patient-registry](../../../specs/002-patient-registry/spec.md). Other feature paths: _pending_.
- Evidence that the Thread contract (FD-7) and reason taxonomy were versioned before the accounting feature started: _pending_

## Product Acceptance Evidence

- Patient Registry [requirement and scenario traceability](../../../specs/002-patient-registry/traceability.md) links the observed registry evidence and remaining release cases. [Feature 1 evidence](#feature-1--administrative-patient-registry).
- Requirement and scenario traceability for `ehr-boundary`: _pending_
- Requirement and scenario traceability for `billing-accounting-boundary`: _pending_
- Requirement and scenario traceability for `accounting-integration`: _pending_
- Administrative sex, gender identity and pronoun independence, with no payer leakage: _pending_
- Deactivation semantics, and hard-delete refusal on linked activity and active holds: _pending_
- Every change and every PHI read audited, with no PHI in logs: _pending_
- Demographic outbox atomicity, idempotent and version-ordered acknowledgements, and identity review without merge: _pending_
- Contract tests for `openpractice-ehr-patient-link/1.0` and `openpractice-ehr-clinical-facts/1.0`: _pending_
- Contract tests for `openpractice-accounting-integration/1.0` (all operations, replay, indeterminate lookup, batch freeze, release refusals, reconciliation): _pending_
- openPractice installed and tested with no ERPNext present; ERPNext adapter verified over REST against the remote topology (ruling 8): _pending_
- Summary-journal no-PHI verification and customer-detail minimum-necessary and recipient-profile verification: _pending_
- BAA gate refusal (including operator attestation), tier-4 enablement and halt-on-lapse verification: _pending_
- Mode lock after first release; mapping versioned per destination and mode; `summary-journal` as the default with payer-class control-account reconciliation (ruling 28): _pending_
- Constrained-estimate revenue, evidence true-ups, close re-estimate dating and close snapshots (ruling 30): _pending_
- Accountant approval of the reporting basis, estimator, classification, materiality and reopening policy, recorded before any destination went live (ruling 30, D8): _pending_
- Customers keyed by guarantor account number and named only in customer-detail mode behind the BAA gate, with the recipient-profile version recorded (ruling 25); neutral labels; accounting dates, including event dates for payments, refunds and deposits; late-charge flag: _pending_
- Single deposit poster with `other_route_share` lines, refund-disbursement matching, and the offering-route check before charge finalization (BAB-14, BAB-16): _pending_
- Manual entry under identity review only with a recorded attestation, and refusal without it (EB-17): _pending_
- Sign-offs per FD-5 tiers: agent signing opt-in only, refused at tier 4, recorded with the openWallet ID (BAB-17, ruling 33): _pending_
- Summary-journal minimum group size and roll-up, and automatic close re-estimates (AI-15, AI-12): _pending_
- Bank register, deposit links, expected-account check, re-enrollment worklist, and encrypted, role-restricted, audited bank numbers: _pending_
- Date-of-birth hold suspension, correction requests and single-resolver identity review: _pending_
- Messages validated against canonical schemas at their recorded digests (`contracts/SHA256SUMS`): _pending_
- Hard-delete removal scope (live data and audit values, PHI-free tombstone, tamper-evident redaction evidence), and verification flagging any audit value missing without a redaction event: _pending_

### Feature 1 — Administrative Patient Registry

The Shape A owner record approves the exact foundation revision `748903b`.
The [registry implementation plan](../../../specs/002-patient-registry/plan.md)
and [traceability matrix](../../../specs/002-patient-registry/traceability.md)
identify the governing scenarios and their acceptance owners. The foundation
main branch still needs adoption of the ratified artifacts. Its proposed
adoption conflicts in the proposal and task files, which require reconciliation
while preserving the exact approved revision and later approved changes.
[Owner ratification](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md)

The candidate `4e9f5ca2fae9fb87fd81f24f953b7a2896f50724` passed the pinned
post-merge Frappe bench. The [registry quickstart](../../../specs/002-patient-registry/quickstart.md)
records standalone staff and registry journeys, including verified guarantor
reuse, restricted reads, redaction, and synthetic recovery. The
[implementation security evidence](../../../specs/002-patient-registry/security-review.md#observed-implementation-evidence)
covers the observed controls and their remaining review requirements.
[Pinned candidate CI](https://github.com/opensoft/openPractice-code/actions/runs/47987416505)

T045 passed the isolated upgrade from the published `606466c` source to
`3cf7652`. The shared candidate rehearsal in ACR task `cf4s` restored synthetic
sites onto `4e9f5ca`, preserved the PracticeLab setup, clinic and Company, and
verified named registrar access and both setup-only and cross-practice denials.
The same rehearsal recovered the frozen test 837P and checked synthetic
acknowledgments. Hosted upgrade T049, deployed diagnostics and named security
reviewer dispositions under T050, and approved landing, pins and promoted
smoke and recovery under T051 remain pending. Colorado filing still requires
the enrolled test transmission and payer acknowledgments.
[Published-source T045](../../../specs/002-patient-registry/quickstart.md#rehearsal-with-published-image-digests) ·
[Shared candidate rehearsal](../../../specs/002-patient-registry/security-review.md#shared-image-for-registry-candidate-4e9f5ca) ·
[Release checklist](../../../specs/002-patient-registry/tasks.md#phase-7--integration-security-and-release)

## Boundary and Merge Evidence

- Final openPractice changed-file and dependency inventory, confirming no core import of ERPNext or any vendor library: _pending_
- No-cross-repository-runtime confirmation: _pending_
- Cross-repository contract consistency with openChart's landed implementation, or a pending note: _pending_
- Merged leg PR identifiers, exact heads, and the assembly root pin-bump PR: _pending_
- Required checks, review disposition and validation summary: _pending_

## Final Validation and Archive Evidence

- Final strict OpenSpec validation command, version, timestamp, revision, exit code and output: _pending_
- Delta-spec sync disposition: _pending_
- Confirmation that the post-MVP QuickBooks Online and Business Central adapters were excluded from closure: _pending_
- Archive date and path: _pending_

Until every applicable field is complete, every delta requirement and scenario is reconciled against merged implementation, and final strict validation exits 0, this change must remain active.
