# Closure Evidence Record

Status: **PENDING — ARCHIVAL IS NOT AUTHORIZED**

This record collects acceptance evidence for OpenSpec change `define-mvp-practice-foundation`. It does not replace the Speckit features' implementation tasks or validation artifacts.

## Governance Evidence

- The [signed Shape A decision](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md) approves exact artifact revision `748903b`. Adoption of this reconciled revision remains pending.
- Handoff shape ratified (A or B) and the resulting feature or change list: _pending_
- Constitution version and per-feature Constitution Check evidence: _pending_
- Per-feature security review records and risk-analysis updates: _pending_
- Speckit feature identifiers and paths (patient registry; EHR patient link; accounting contract and ERPNext adapter; clinical-fact consumption): _pending_
- Evidence that the Thread contract (FD-7) and reason taxonomy were versioned before the accounting feature started: _pending_

## Product Acceptance Evidence

- Paired exact EHR version and digest admission, rejected extra fields, and current-review and terminal-link dispatch tests: _pending_
- Queued and retried customer-detail confidentiality checks, delivery-status reconciliation and single-posting evidence: _pending_
- Owning core handoff or a separately ratified replacement, covering prerequisites and unchanged later acceptance obligations: _pending_

- Feature 1 evidence for tier-4 link, unlink and duplicate deactivation, alternate-path and split behavior, persistent own-record conflicts, independently authorized pair-specific release, and refusal of generic mutation paths: _pending_
- Patient-role hard-delete evidence for separately authorized shared facts, redacted patient audit and tombstone, identity history and indeterminate evidence refusal: _pending_
- Registry role and review-work evidence, plus linked synthetic tests and later owning-feature activation evidence for EHR, gateway, appointments, charge and claim effects: _pending_

- Requirement and scenario traceability for `patient-registry`: _pending_
- One party per person (PR-15): roles and links, never a second person record; agents and integrations not parties; no automatic merge, and no merge at all, only a reversible same-person link; matching evidence before an existing party gains the patient role; confidential-communication instructions for every role; review work after a death; own-record money, coverage and sign-off actions decided by another human roster entry or an agent the actor does not sponsor, or under the recorded one-person alternative with its notice to the outside accountant, which waits while the roster holds no outside accountant (rulings 141 and 144); same-person groups that move nothing and can be ended, with restrictions crossing them and reaching the EHR snapshot and gateway notices as flags only, alternate channels never crossing, own-record treatment of link acts, the double-billing safeguard from the moment of linking, and a second signer for a duplicate deactivation, duplicate deactivation only under its preconditions, nothing retired while the EHR has its own duplicate, one encounter never charged on both records, crossing restrictions kept until the end-of-link review, the safeguard's hold escalating at the filing threshold, and the practice's owners recorded as dated links: _pending_
- Requirement and scenario traceability for `ehr-boundary`: _pending_
- Requirement and scenario traceability for `billing-accounting-boundary`: _pending_
- Requirement and scenario traceability for `accounting-integration`: _pending_
- Requirement and scenario traceability for `practice-onboarding`: [Feature 5 evidence](#feature-5--practice-onboarding).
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
- Retractions with `entered_in_error` or `withdrawn` handled alike, no cause inferred or shown, undefined codes applied and recorded as `withdrawn`, their values kept nowhere and reported only as a per-period count to the integration operator, retractions applied only to facts from the same link and subject, and retractions accepted after a link ends (EB-15; rulings 87 to 89): _pending_
- Sign-offs per FD-5 tiers: agent signing opt-in only, refused at tier 4, recorded with the openWallet ID (BAB-17, ruling 33): _pending_
- Money per BAB-18 (ruling 103): decimal text with a currency code on the wire, never a JSON number, whole cents in storage, USD only in 1.0, enforced by the accounting schema, one currency per batch and per bank-lines result, and BAB-18's one rounding rule, including splits by cumulative rounding in exact arithmetic, in ascending order of identifier where none is stated (parts equal the whole, each within a cent of its share, none negative for non-negative shares): _pending_
- Summary-journal minimum group size and roll-up, and automatic close re-estimates (AI-15, AI-12): _pending_
- Bank register, deposit links, expected-account check, re-enrollment worklist, and encrypted, role-restricted, audited bank numbers: _pending_
- Date-of-birth hold suspension, correction requests and single-resolver identity review: _pending_
- Messages validated against canonical schemas at their recorded digests (`contracts/SHA256SUMS`): _pending_
- Hard-delete removal scope (live data and audit values, PHI-free tombstone, tamper-evident redaction evidence), and verification flagging any audit value missing without a redaction event: _pending_

### Feature 5 — Practice Onboarding

**Hosted synthetic onboarding passed on 2026-11-27.** AKS browser job `practicelab-onboarding-browser-cc435355` passed on the public New Practice page using synthetic practices. The browser used normal TLS verification, and the page redirected signed-out users to sign-in. The hosted run used openPractice source `a114558fb97567079b56dc0f2f9452775d04638b`. [Public HTTPS rollout](https://github.com/opensoft/Opensoft-Tenant/pull/474) · [Onboarding rollout](https://github.com/opensoft/Opensoft-Tenant/pull/476)

| Scenario | Requirement | Observed result |
| --- | --- | --- |
| Solo create | PO-01, PO-02 | Saved one office and one legal entity as Single practitioner, created its openHR Company, and showed the saved Company identifier after reload. |
| Existing group link | PO-01, PO-02 | Saved one office and one legal entity as Group, linked the existing openHR Company, and showed the same identifier after reload. The native Company record remained unchanged. |
| Lost-response retry | PO-03 | The test dropped the response after openHR committed the create. New Practice showed the unresolved connection. Retry recovered the original Company identifier and showed it as connected after reload. Independent native openHR readback found **exactly one Company** by legal entity name and exactly one by stable request ID. Both matched the recovered identifier. |

**Overlapping create submissions passed (2026-11-27, PO-03).** Two authenticated requests for the same synthetic setup overlapped for 1.43 seconds over PracticeLab public HTTPS. Both original responses returned HTTP 200 and `Company connected` with Company ID `Synthetic Overlap 187bf62594c1 LLC`. The saved setup showed the same identifier. Independent native openHR readback found **exactly one Company** by legal entity name and exactly one by stable request ID. Both matched the identifier in the responses. The run used source `8cfd852c3a287557db18d6439f488e8d2e71b8a1` after Flux applied `27f305194781983c58acf77ec8ea5340fe8234c5` to the QA workloads. AKS command `fa76dd165fad422fbaf6f6fe3fca0b1a` captured the readback. [QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/479) · [Source commit](https://github.com/opensoft/openPractice-code/commit/8cfd852c3a287557db18d6439f488e8d2e71b8a1)

The connector unit test `test_an_unresolved_retry_does_not_issue_another_create` passed at both deployed revisions. It verifies that a retry makes no second create when reconciliation finds no Company.

#### Phase 1 handoff and current release evidence

The owner-approved setup is one primary office and one legal entity for either practice type. PO-01 through PO-03 come from the [approved setup draft](https://github.com/opensoft/openPractice-spec/blob/6408bd64c6c9251d6aafa19374b6674d777f67f6/openspec/changes/define-mvp-practice-foundation/specs/practice-onboarding/spec.md). The [hosted signup checks](../add-account-signup/tasks.md#hosted-qa-acceptance-at-assembly-pinned-1cfa7fb) cover work-email verification, Keycloak, and saving a single practice without an operator invite. Company creation, linking, and retry were also exercised on the tree merged as `d0e1032`. [Disposable browser and openHR acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47801572980/job/146568697007)

The [SL-11 hosted checks](../add-onboarding-npi-lookup/specs/service-location-register/spec.md#requirement-sl-11-distinguish-cms-organization-npis-from-synthetic-practice-identifiers) on `606466c` verified CMS lookup and the synthetic fixture's saved prefix. The [d0e1032 QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/645) still needs its required check and hosted rerun on the target digest.

The staff Session Desk uses the saved primary office as a clinic. The disposable registry upgrade at `5e19073` preserved that clinic across migration replay. A named scheduler could register a remote assisted living facility, record the practice's agreement, and book in-person or telemedicine sessions. The browser reloaded the same agreement and booking. The setup and scheduling grants are separate. T049 still requires the hosted registry upgrade with explicitly approved staff access. [Registry acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47828044374/job/146659349791) · [Registry location contract](https://github.com/opensoft/openPractice-spec/blob/c0e459f1424329315c6f1fbda291e6036ffd5b63/specs/002-patient-registry/contracts/registry-api.md#register-an-assisted-living-facility)

The [broader onboarding draft](https://github.com/opensoft/openPractice-spec/tree/9f07b1987e9f3b8387dc903d162db4eb193bbebf/openspec/changes/add-practice-onboarding) retains the business verification, credentialing, payer enrollment, and activation decisions for owner review. The foundation's exact-revision ratification remains pending.

## Boundary and Merge Evidence

- Final openPractice changed-file and dependency inventory, confirming no core import of ERPNext or any vendor library: _pending_
- No-cross-repository-runtime confirmation: _pending_
- Cross-repository contract consistency with openChart's landed implementation: pending. The [paired specification comparison](#ehr-contract-comparison-for-task-13) records pre-ratification evidence.
- Merged leg PR identifiers, exact heads, and the assembly root pin-bump PR: _pending_
- Required checks, review disposition and validation summary: _pending_

### EHR contract comparison for task 1.3

OpenSpec 1.3.1 strict validation exited 0 for `define-mvp-practice-foundation` and `define-openpractice-boundary` at all four revisions below. All three openPractice files in `contracts/SHA256SUMS` matched their manifests at each openPractice revision. In each pair, the two EHR digests matched the corresponding openChart PL-04 citations. The comparison used the committed schema bytes.

| openPractice source | openChart PL-04 source | Patient-link SHA-256 | Clinical-facts SHA-256 |
| --- | --- | --- | --- |
| [Spec main at comparison](https://github.com/opensoft/openPractice-spec/tree/4f0b10b42e2d71cbdd15ac9f3f0dd876b940542f/openspec/changes/define-mvp-practice-foundation) | [Current PR #2 head](https://github.com/opensoft/openChart-spec/blob/afcca3be7f466b5e90ceaa491df991dc72752694/openspec/changes/define-openpractice-boundary/specs/openpractice-patient-linkage/spec.md) | `76f465e144893000de4bd2240adb9f547899e2e8100315f698c3cc6cb885b802` | `6b2071fe61693d144aa91f4fc68e51d0cd7563d66b5cd2086f281a959f7e69ec` |
| [Owner-ratified foundation](https://github.com/opensoft/openPractice-spec/tree/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation) | [Companion candidate named in the owner record](https://github.com/opensoft/openChart-spec/blob/32ef1ede6854784bb4b29d414236a6fedf0f5b99/openspec/changes/define-openpractice-boundary/specs/openpractice-patient-linkage/spec.md) | `82d87592de7101a5aa0ac4a4c926a4c5ebced906f48508ca4961685905f600a3` | `9ae9648bd803f3bae6ee04fc0123409b741b8466a9a013f19d4dd91def07900d` |

Both pairs use `openpractice-ehr-patient-link/1.0` and `openpractice-ehr-clinical-facts/1.0`. openChart stores the reciprocal administrative identifier in namespace `openpractice`, and openPractice stores the chart identifier in namespace `openchart`. EB-02 and PL-03 require a configured issuer that is stable, unique to its deployment, and independent of its host path. Both sides compare issuer, namespace, and value together.

The owner-ratified foundation pair requires per-peer admission of the exact version and digest, and its clinical-facts schema supports coded retraction reasons. The draft pair uses the earlier same-MAJOR rule and schema digests. The `1.0` label alone cannot identify which schema a peer has admitted. [Owner ratification](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md) · [openChart boundary PR #2](https://github.com/opensoft/openChart-spec/pull/2)

The synthetic openChart response check on code `6c88fbc` validated the generic billing, Meds Rx flu, Session Desk, and registry-linked flu fixtures against both clinical-facts schemas. The owner-ratified schema and the billing reader refused the test response with unadmitted version `1.1`. [Acceptance code PR #59](https://github.com/opensoft/openPractice-code/pull/59)

The foundation owner record for this draft, the separately approved openChart boundary, and the landed peer implementation remain release gates. Feature 2 also requires the merged registry foundation. This comparison supports the technical portion of task 1.3.

### Exact paired openChart review

[openChart spec PR #10](https://github.com/opensoft/openChart-spec/pull/10) presents the two existing commits from boundary draft `afcca3be7f466b5e90ceaa491df991dc72752694` to `32ef1ede6854784bb4b29d414236a6fedf0f5b99`. Its base is the existing openChart boundary proposal. The companion head is the revision named in the owner record for openPractice `748903bb7c7e9de4ca7edd5d827376daae8a0901`. OpenSpec 1.3.1 strict validation passed on that exact companion head. The two committed schema files matched both the foundation digest manifest and the PL-04 citations.

Ten synthetic schema checks verified the compatibility differences. Both patient-link schemas accepted a valid `1.0` acknowledgment. The ratified openPractice schema refused unadmitted `1.1` and an undeclared envelope field. The ratified clinical-facts schema accepted a coded single-condition retraction, refused `1.1` and an encounter using `entered_in_error`, allowed a generic encounter withdrawal, and refused a reason on a correction. The otherwise valid undefined code passed the wire schema for EB-15 fallback. The earlier schema refused the coded retraction. These checks used contract fixtures.

At ruling-93 PR #7 head `e746f5838b946d25efe7fc1359816fabd8037137`, the clinical-facts digest is the intermediate `3aac773e9e8a8a370e1a78c845e5837d059b60146e411d973e0c54464aad12db`, and the patient-link digest is still `76f465e1…`. OpenChart task 1.4 requires the ruling-93 follow-up and both exact paired schema bytes on openPractice main before adoption. OpenChart task 1.2 awaits its exact-revision ratification. The pinned openChart `7c762a0` public API serves the guarded intake workflow. CF-06 keeps billable publication gated on the separately governed clinician-authored encounter capability. [Ruling-93 follow-up](https://github.com/opensoft/openPractice-spec/pull/7) · [OpenChart checklist](https://github.com/opensoft/openChart-spec/blob/32ef1ede6854784bb4b29d414236a6fedf0f5b99/openspec/changes/define-openpractice-boundary/tasks.md#1-ratification-and-contract-alignment) · [Pinned OpenChart API](https://github.com/opensoft/openChart-code/blob/7c762a0230135a68756e735ab648b74434e4af5f/open_chart/api/v1.py)

## Final Validation and Archive Evidence

- Final strict OpenSpec validation command, version, timestamp, revision, exit code and output: _pending_
- Delta-spec sync disposition: _pending_
- Confirmation that the post-MVP QuickBooks Online and Business Central adapters were excluded from closure: _pending_
- Archive date and path: _pending_

Until every applicable field is complete, every delta requirement and scenario is reconciled against merged implementation, and final strict validation exits 0, this change must remain active.
