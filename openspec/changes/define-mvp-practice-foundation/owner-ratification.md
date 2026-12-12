# Owner Ratification Record

Status: **RATIFIED**

## Required Owner Decision

- Owner identity: Brett Heap
- Ratification timestamp: 2026-12-12T23:37:19Z
- Handoff shape: A — ordered multi-feature handoff
- Decision: APPROVED UNCONDITIONALLY

Brett Heap adopted the required statement for the two exact artifacts below. His recorded selection was “A — ordered multi-feature handoff as previously chosen. I adopt the owner statement and ratify both exact revisions unconditionally.”

## Required Validation Evidence

- OpenSpec version: 1.3.1
- Validation command: `openspec validate define-mvp-practice-foundation --strict --no-interactive`
- Validation timestamp: 2026-12-12T23:35:26Z
- Exact ratified artifact revision: `8af7ede49fd2360e06f77b43fd52ec71b9b8b88e`
- Validation exit code: 0
- Validation output: Change 'define-mvp-practice-foundation' is valid

## Required Companion-Change Consistency Evidence

- Companion change: `opensoft/openChart-spec`, change `define-openpractice-boundary`
- Companion artifact revision compared: `cbe03137ebe23dbbe6073714fd392b0d09a6e2ab`
- Canonical schema digests match: yes, all three pairs recorded below
- Contract identifiers match: yes, patient-link 1.0 and clinical-facts 1.0 and 2.0
- Namespaces match: yes, `openpractice` in openChart and `openchart` in openPractice
- Issuer requirements match: yes, EB-02 and PL-03

## Required owner statement

> I reviewed the exact OpenSpec artifact revision identified above and ratify `define-mvp-practice-foundation` unconditionally, with the handoff shape recorded above. Under shape A, I authorize the ordered Speckit features listed in `tasks.md` section 2 as a stated exception to the workflow protocol's one-feature handoff, each created only when its own gate is met. Under shape B, I authorize no feature from this change and direct that it be split first. I understand that each feature's plan phase requires a meaningful Constitution Check against constitution v1.0.0 and a documented security review; that customer-detail accounting postings stay disabled for every destination until a verified BAA, or for a practice-operated destination a verified operator attestation (ruling 6), is recorded for it; that runtime work is confined to openPractice unless separately governed elsewhere; and that this change cannot be archived until the implementing work and the assembly pin bump are merged and accepted.

## Owner decision and companion verification

Brett Heap recorded unconditional ratification on 2026-12-12 at 23:37:19 UTC. The owner selected the ordered multi-feature handoff (A) and expressly adopted the complete openPractice owner statement. The technical record transcribes that decision. Each feature retains its own prerequisites. This decision authorizes no runtime activation, peer admission or data migration.

The approved inputs below identify the exact artifacts before the ratification stamps and evidence were added.

| Change | Repository revision | Change tree |
| --- | --- | --- |
| `define-mvp-practice-foundation` | `opensoft/openPractice-spec@8af7ede49fd2360e06f77b43fd52ec71b9b8b88e` | `2340003440f32c76fc68998cdc672ba68e92cfdf` |
| `define-openpractice-boundary` | `opensoft/openChart-spec@cbe03137ebe23dbbe6073714fd392b0d09a6e2ab` | `5d479e6ed613a7cd32aef115654e63b8569b7f17` |

OpenSpec 1.3.1 ran both strict checks from 2026-12-12T23:35:21Z through 2026-12-12T23:35:26Z.

| Command | Exit | Output |
| --- | --- | --- |
| `openspec validate define-openpractice-boundary --strict --no-interactive` | 0 | Change 'define-openpractice-boundary' is valid |
| `openspec validate define-mvp-practice-foundation --strict --no-interactive` | 0 | Change 'define-mvp-practice-foundation' is valid |

All four files in the openPractice `contracts/SHA256SUMS` manifest matched their recorded SHA-256 values. PL-04 and EB-10 agree on the following three EHR entries.

| Contract and version | openPractice SHA-256 | openChart PL-04 SHA-256 |
| --- | --- | --- |
| `openpractice-ehr-patient-link/1.0` | `82d87592de7101a5aa0ac4a4c926a4c5ebced906f48508ca4961685905f600a3` | `82d87592de7101a5aa0ac4a4c926a4c5ebced906f48508ca4961685905f600a3` |
| `openpractice-ehr-clinical-facts/1.0` | `9ae9648bd803f3bae6ee04fc0123409b741b8466a9a013f19d4dd91def07900d` | `9ae9648bd803f3bae6ee04fc0123409b741b8466a9a013f19d4dd91def07900d` |
| `openpractice-ehr-clinical-facts/2.0` | `716d24015cb1a25455241f54681435ee1b79bad0bc028c3438e1710b4317da73` | `716d24015cb1a25455241f54681435ee1b79bad0bc028c3438e1710b4317da73` |

Both contracts start at 1.0. Clinical-facts 2.0 needs separate bilateral admission and authenticated digest binding. Patient-link stays at 1.0. EB-02 and PL-03 require stable unique configured issuers independent of host paths. Both compare the full issuer, namespace and value triple. openPractice stores `openchart` and openChart stores `openpractice`. The ruling 93 EHR items from openPractice-spec PR #116 landed in `fb20b275914042b5485051f27b32acd5a8a27aff`, an ancestor of the approved openPractice revision.

### Five approved decisions

These decisions settle the proposed calls in the openChart design and the corresponding EB-08 and EB-09 rules. The proposal labels in the reviewed design describe their state before this ratification.

1. Distinguish a previously established link under review from one that has never been confirmed. The latter cannot change the patient record or receive that patient's corrections.
2. Use neither restrictions nor alternate contact details from a link that has never been confirmed.
3. At first confirmation apply only the snapshot actually compared and report its version. Under EB-08 (F-24), a valid current confirmation triggers republication of newer data when the applied version is missing or behind. Existing holds still apply.
4. Revocation and supersession are terminal. Cancel pending holds, discard stale resolutions and require a new link identifier to reconnect.
5. Under EB-09 (F-22), acknowledge receipt without deciding a correction while identity review is open. If the link ends, close the request unapplied without sending a resolution. Keep the correction visible and submit a new request only through a newly established link to the same issuer.

## Gate Semantics

- An agent, a delegate, an inferred preference, a conditional approval, a blank field, failed strict validation, a companion-change mismatch, a missing handoff-shape choice, or ratification of a different artifact revision does not satisfy this gate.
- Editing this template does not itself constitute ratification; the identified owner must provide the completed, durable record.
- Until every required field is complete and the decision is exactly `APPROVED UNCONDITIONALLY`, no Speckit feature may be created for this change.
- The proposal's controlled `Status` must remain `draft` until the owner completes this record. Only the owner may change it to `ratified`, in the same durable revision as this completed record.
