# Test 14 · Native chart handoff

The December 18 decision and completed tasks in this folder cover the
[original synthetic trial](evidence.md) only. This restoration pairs the
status schema with openChart-spec `2ec5cfb5891cb1e15dbc6a2005e045e3eaa40604`
under `openspec/changes/define-openpractice-boundary/contracts/`. Both
applications must use the exact schema digest below. The restored contract
does not extend the original decision to new builds or live traffic.

The [December 22 installed rerun](evidence.md#pinned-assembly-rerun-on-december-22-2026-utc)
passed on openPractice `89d7a6a` and openChart `03acc82` with synthetic patients.
The [rerun after openPractice PR #95](evidence.md#test-14-after-openpractice-pr-95)
passed on openPractice `31376ec` and openChart `03acc82`. It verified first-time
matching, approval retries, unsigned holds and one draft per finalized chart.
Live Colorado Novitasphere acceptance remains pending.

## Test 14 amendment approved for isolated synthetic use on 2026-12-18

Brett is accountable for both applications. Use one practice issuer, dedicated
OC Patient Link Integration credentials, explicit office and subject authorization,
a named staff confirmation and no autonomous linking. Replay the same durable
decision by both IDs after a lost reply. A definitive stale revision must prove
no write and require fresh comparison. Ambiguous outcomes stay pending.
The contract for patient-link 1.0 remains unchanged. Multi-issuer projection,
live routes and broader clinical acts are outside the approval.

Use the separately admitted openpractice-ehr-documentation-status 1.0 response
bound to an authenticated request nonce, tenant, both issuers, link, patient and
encounter. The exact response schema SHA-256 is 173ae7bdb56fca3a15e9a6bf4f5807417e8071158ac8ec0ef00301d2ac1cbe6d.
No clinical content belongs in this response. Only explicit unsigned evidence
shows the waiting message and filing countdown. Missing or inaccessible evidence
holds billing neutrally. Withdrawal review prevails. No status authorizes a draft.
Keep clinical-facts 1.0 and 2.0 unchanged. Use the clinical source in
openChart-spec fbba5a3f2996841aab947026cd19876b26776534 and retain CF-06 outside that scope.
