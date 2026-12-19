# Patient portal data model · isolated 1.0

The synthetic SQLite profile uses one transaction per service command.
All object IDs are opaque inside the owner boundary. Guest codes and invitation
credentials are random and only their digests are stored. The isolated delivery
adapter receives the short-lived plaintext once. The caller supplies a verified
identity and never supplies a claimed patient for a protected action.

| Owner | Records and invariants |
| --- | --- |
| Registry | Practice, patient, office, contact eligibility and revision. Grants belong to one office and named staff actor. |
| Identity | Invitation, pending proof and generation-bound active binding. No shared-mailbox inference. |
| Schedule | Offering, clinician, visit thread, changes, idempotent command and final cancellation disposition. Changes increment the thread version. |
| Preparation | Task completion is unique by thread and instruction versions. A guest grant authorizes one purpose and resource only. |
| Billing | A current responsibility revision scopes balances and immutable issued document versions. No household statements. |
| Processor | One checkout per bill revision. Matching owner confirmation produces one payment and receipt. |
| Audit | Retain the time, actor, action, scope and result separately from general HTTP logs. |

Use only disposable synthetic data. Real adapters need separately reviewed
authority, origin validation, protected storage, recovery and retention rules.
