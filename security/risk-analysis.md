# openPractice security risk analysis

This register tracks security risks introduced by the openPractice features it lists. Each entry identifies the affected initial scope, control owner, mitigation and evidence required to close it. Record review dates, tested revisions, evidence links and residual-risk decisions when implementation evidence is available.

## Feature 1 · Patient Registry

- **Assessment** · Planning stage, 2026-11-29
- **Context** · Feature 1 handles administrative and protected patient data. Alpha.2 targets synthetic QA with live registry integrations disabled. The hosted acceptance run uses a practice created through the alpha.1 setup workflow. See the [registry specification](../specs/002-patient-registry/spec.md) and [security review](../specs/002-patient-registry/security-review.md). The [combined candidate review index](../specs/002-patient-registry/security-review.md#t050-review-index-for-the-combined-registry-candidate) traces the isolated results for R-PR-01 through R-PR-08 to code tree `9db1ca9` and lists the outstanding hosted evidence.

The [2026-12-12 isolated observations](../specs/002-patient-registry/security-review.md#t050-local-registry-and-claim-evidence) and [T050 test map](../specs/002-patient-registry/t050-acceptance.md) cover application tree `faf4040` with test tree `3671703`. All eight decisions remain open.

| ID | Exposure and impact | Priority | Control owner | Planned mitigation and closure evidence | Status |
|---|---|---|---|---|---|
| R-PR-01 | An unauthorized or stale Frappe session, forged subject selection or cross-site request can reveal or change another practice's records. | High | Registry API and QA | FR-004, FR-011. Derive named identity and practice scope on the server, check explicit grants and object scope on each request, enforce same-origin and CSRF controls, and expire idle sessions. Record negative API and browser cases including setup-only users, revoked grants, changed identifiers and another practice. | Open · [standalone implementation evidence](../specs/002-patient-registry/security-review.md#observed-implementation-evidence). Hosted evidence and reviewer disposition pending. |
| R-PR-02 | Alternate Frappe surfaces and audit failure can permit unaudited PHI access or mutations. | High | Registry backend and QA | FR-004, FR-006. Gate the supported surfaces through versioned policy-bearing commands, refuse direct DocType and audit edits, and fail closed when the required evidence cannot commit. Test Desk, generic reads and writes, imports, exports, protected projections and forced audit failure. | Open · [standalone implementation evidence](../specs/002-patient-registry/security-review.md#observed-implementation-evidence). Hosted evidence and reviewer disposition pending. |
| R-PR-03 | Minimum-necessary projections can leak protected relationships, contact channels or patient values through searches, cross-role responses, browser state, logs or downstream messages. | High | Registry backend and Flutter | FR-001–FR-004, FR-008–FR-009, FR-012. Use explicit projected fields, enforce confidentiality across boundaries and carry unresolved split safeguards. Validate no patient values in diagnostic output and no foreign alternate channel in any data returned or held for delivery. | Open · [standalone diagnostics and disclosure evidence](../specs/002-patient-registry/security-review.md#synthetic-diagnostics). Hosted evidence and reviewer disposition pending. |
| R-PR-04 | Stale authority or concurrent registration, link, retirement, activity or hold changes can defeat a protected decision. | High | Registry backend and security review | FR-003, FR-005–FR-006, FR-008–FR-011. Use per-practice serialization and in-transaction rechecks. Require attributable tier-4 and disinterested decisions and scoped exceptions. Prove the competing request cannot pass a guard or release a split hold. | Open · [standalone implementation evidence](../specs/002-patient-registry/security-review.md#observed-implementation-evidence). Hosted evidence and reviewer disposition pending. |
| R-PR-05 | Audit editing, payload deletion without evidence or retention of patient-only values after a completed hard delete undermines integrity and privacy. | High | Registry audit and security review | FR-004, FR-006. Separate redactable encrypted values and keys from chained commitments, anchor and verify the chain independently, and commit accepted deletions with attributable redaction and tombstone events. Run integrity, key/record absence, redaction and retained shared-role tests. | Open · [standalone implementation evidence](../specs/002-patient-registry/security-review.md#observed-implementation-evidence). Hosted evidence and reviewer disposition pending. |
| R-PR-06 | A restored copy can re-expose deleted data or revoked access and resume held operations. | High | QA and release operator | FR-004, FR-006–FR-007, FR-011–FR-012. Restore in isolation, reconcile with the independent durable feed and checkpoints, verify redaction, revocation and held work, and enable normal service after verification. Demonstrate both a safe restoration and a blocked restore with incomplete evidence. | Open · [isolated release verified on 2026-12-07 UTC](../specs/002-patient-registry/quickstart.md#authorized-release-of-the-isolated-restore). Hosted evidence and security review pending. |
| R-PR-07 | Weak encryption, exposed keys or mixed QA and production data can disclose protected values in transit, storage or release artifacts. | High | Runtime operator and security review | FR-004, FR-007, FR-012. Set TLS and at-rest encryption, restrict secret access and caches, separate deployment settings, and review visibly synthetic fixtures and artifacts for data leakage. Verify the deployed settings before accepting the candidate. | Open · [standalone implementation evidence](../specs/002-patient-registry/security-review.md#observed-implementation-evidence). Hosted evidence and reviewer disposition pending. |
| R-PR-08 | Missing dependency information, premature retry or automated release could let a duplicate charge or an unsafe irreversible action proceed. | High | Registry backend and acceptance lead | FR-005–FR-006, FR-008–FR-010, FR-012. Use modeled authoritative outcomes and block on stale or unknown state. Retain work through deadline escalation. Verify scheduler, claim, EHR and other later boundaries with doubles and confirm that release configuration disables live registry calls. | Open · [standalone implementation evidence](../specs/002-patient-registry/security-review.md#observed-implementation-evidence). Hosted evidence and reviewer disposition pending. |

Residual-risk decisions require the implementation review and its supporting evidence. The synthetic preview gate and any later live-data activation have separate acceptance evidence.

## Feature 003 · Patient Portal

**December 20, 2026 UTC · T028 preparation.** The [T026 decision](../specs/003-patient-portal/t026-acceptance.md)
covers synthetic staff, patient and guest journeys on `aa32e0f`.
The [reconciliation](../specs/003-patient-portal/security-review.md#t028-evidence-reconciliation)
identifies the installed controls and separate idle result. The
[proposed corrections](../specs/003-patient-portal/t028-review.md)
on `f395e37` require fresh integrated evidence. All seven high risks below
remain open for operational use. The earlier entries record their original scope.

[Independent T008 review](../specs/003-patient-portal/security-review.md#isolated-patient-workflows) · December 18, 2026.
The reviewer accepted the seven controls on code `68897ca` with the local
contract `77826a2`. Each risk remains open for the corresponding installed
integration. The priority and accountable control owner are unchanged.

- **Assessment** · Integrated design review pending, 2026-12-07
- **Scope** · Staff invitations, patient identity and recovery, scheduling, billing and issued documents, visit tools, and both guest links. The portal binds each access decision to the patient, the practice, and the owning workflow's resource scope. [Approved portal acceptance criteria](https://github.com/opensoft/openPractice-spec/blob/5d1f00dbb3022433bfcead85ea3fbb7419c8c3b9/specs/003-patient-portal/spec.md) · [Independent security evidence](https://github.com/opensoft/openPractice-spec/blob/5d1f00dbb3022433bfcead85ea3fbb7419c8c3b9/specs/003-patient-portal/security-review.md)

| ID | Exposure and impact | Priority | Control owner | Planned mitigation and closure evidence | Status |
| --- | --- | --- | --- | --- | --- |
| R-PP-01 | A shared mailbox, stale invitation or unapproved delivery destination enables patient impersonation. | High | Registry and identity owners | PP-01, PP-02. Verify who can issue and revoke from both staff views, enforce PR-05 delivery and independent identity proof, and check expiry, reissue, consumption and assisted recovery. Record the issuer and scoped outcome in protected audit. Prove that a prohibited destination receives no message and a shared inbox alone cannot activate access. | Synthetic scope accepted. Masked preview, permission revision at confirmation and dispatch, one-use proof, 24-hour expiry, revocation and recovery passed. On `28bce16`, a missing patient role stopped the attempt even after restoration. Verify real identity, cross-store coordination and delivery adapters. |
| R-PP-02 | A direct request or revoked binding discloses another patient's appointment, balance, document or history. | High | Portal, registry and billing owners | PP-02–PP-05. Recheck practice, patient and resource authorization on reads, mutations and attachment delivery. Use two practices, named staff and synthetic patients to test cross-patient, cross-practice, revoked and stale sessions. Test direct attachment denial, including an issued guarantor statement containing another person's care. | Synthetic scope accepted. Practice and patient checks, revoked access, reassigned responsibility and current issued versions passed. Verify installed owner projections and storage policy. |
| R-PP-03 | Browser storage, a calendar, an external navigation or an application diagnostic discloses identifiers or credentials. | High | Portal and deploying practice | PP-06, PP-07. Inspect responses, caches, logs, browser console and outgoing requests during authorized, denied and unavailable journeys. Verify the non-cacheable download, neutral calendar and static HealthLinc fallback. Check that the actual deployment sends no credentials or referrer to the fallback. | Synthetic scope accepted. Guarded loopback, private downloads and limited audit fields passed. Verify hosted TLS, diagnostics, browser storage, live app association and external handoff. |
| R-PP-04 | An unavailable slot or repeated appointment request loses an original booking or creates duplicate scheduling or financial effects. | High | Scheduling and revenue-cycle owners | PP-03. Race for a slot and retry an interrupted request. Verify the existing booking through a failed move, the same visit thread after a successful move, and an active booking pending cancellation disposition. Verify one owning outcome and any associated financial effect. | Synthetic scope accepted. On [48f1394](../specs/003-patient-portal/security-review.md#appointment-follow-up--december-18-2026-pacific), slot contention, retry, original booking retention and declined cancellation display passed. Verify scheduling and financial dispositions on the owning services. |
| R-PP-05 | A checkout return, wrong-account confirmation or event retry posts an unverified or duplicate payment or receipt. | High | Billing and payment owners | PP-04, PP-05, PP-08. Check authorized zero and unavailable separately. Require owning processor verification before posting. Test a mismatched confirmation and repeated confirmation, and verify a single recorded payment and frozen receipt. Keep card and bank credentials at the processor. | Synthetic scope accepted. Processor event matching and repeated confirmation produced one posting and receipt. Verify actual processor admission and accounting reconciliation. |
| R-PP-06 | A guest link grants broader access, replays improperly, or fails when the signed-in portal is disabled. | High | Visit-task and payment owners | PP-08. Test both links in a signed-out browser with portal access disabled and no HealthLinc account. Prove denial after expiry and revocation, denial of wrong-task access, and one completion across retries. Verify the staff-assisted task and absence of a portal session. | Synthetic scope accepted. Task, grant revision and stale-tab checks passed for both disabled-portal guest journeys. Verify real link delivery and deployed task authorization. |
| R-PP-07 | Disablement or recovery loses records or audit, re-enables revoked access, or interrupts valid guest work. | High | Release operator and portal owner | T027. Disable new invitations and signed-in access, exercise direct requests, verify retained records and audit, and repeat both valid guest paths. Record the runtime revision and recovery steps. | Synthetic scope accepted. Disablement and restoration retained records, guest actions and audit rows. Verify installed recovery, operator roles and release evidence. |

On December 20, 2026 UTC, the [isolated portal journal checks](../specs/003-patient-portal/security-review.md#registry-journal-results-by-journey)
covered R-PP-02, R-PP-06 and R-PP-07 on local code `e46bc04cf1efd8d615d1d20c5eeb56ee34121555`.
The registry records the prepared subjects and viewer within the
caller's transaction. The application must resolve current authority
and supply only opaque references. A guest grant cannot identify the
person holding it. Confirm that mapping and checkpoint custody on the
accepted integration. The earlier review and risk ratings are unchanged.

## December 17 registry review record

The [eight T050 dispositions for cd36321](../specs/002-patient-registry/security-review.md#t050-evidence-for-cd36321)
apply to the isolated synthetic candidate. Deployment must verify the native
idle policy, independent recovery and audit custody, external integration
limits and approval for the selected digest. The prior risk ratings and
release status remain in force.

## December 17 isolated follow-up on d9c7902

See the [candidate-specific independent reviews](../specs/002-patient-registry/security-review.md#isolated-security-and-data-review-of-d9c7902)
for the eight registry risks, data locations and operating limits.
On December 17, 2026 Brett [closed T050 for the isolated synthetic MVP](../specs/002-patient-registry/traceability.md#t050-owner-decisions-for-d9c7902).
The eight implementation decisions and 332 data dispositions retain
their conditions. Keep all 23 deferred live effects disabled. Prior
risk ratings, earlier candidate holds and T051 remain unchanged. The isolated
tests grant no authority over real records, external payers or deployments.

| Private record | SHA-256 |
| --- | --- |
| `security-dispositions.csv` | `02bfd004c9566bd5f3921c0ab0d7a68edbfa5be15fc7de71af9180a1ae52c276` |
| `data-dispositions.csv` | `b049675169c5fcd1b45993b9fa9d6ee217b6d1c4a19daa2a8c33d11fa1922a23` |
