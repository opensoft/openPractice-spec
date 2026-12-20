# Patient journeys 1.0 · Isolated synthetic acceptance

Brett approved T002–T005 and the stopped-attempt amendment for synthetic
Test 16. This record applies only to the isolated rehearsal.

Brett selected Keycloak for patient, staff and facility user sign-in.
This supersedes the earlier synthetic HealthLinc identity choice.
HealthLinc remains the PP-07 companion destination. A guest visit or
payment link requires neither a Keycloak session nor portal enrollment.
No hosted login, routing, payment, live contact or facility access is admitted.
The dependent interfaces below are local owner substitutes. No existing site
is configured and no default route is installed.

## Single-practice authorization

Each globally unique registry patient key belongs to one practice and office.
The host validates the Keycloak response against its configured issuer and
client. After checking the browser flow and signed response it identifies
a person by issuer and subject. Browser fields, email addresses and email
domains cannot determine the identity or confer a practice role. Changing
the signed-in person invalidates access through the prior patient view.

The practice must verify a patient match independently. Staff need a current
practice assignment. A person acting for a facility needs current membership
for that practice and site. Each operation requires its own authorization.
The facility record itself never signs in. A shared identity provider implies
no shared record rights and does not choose a deployment realm or client.
An office grant is checked on every staff operation. Identity verification is an
explicit in-person staff decision bound to a short-lived pending sign-in.
List and detail share one invitation operation. Preview, confirm and dispatch
must agree on the email destination, permission revision, active patient and
issuer. A hold, mismatch, lost authority or timeout stops that attempt.
Reissue, access revocation and independent assisted recovery invalidate
earlier credentials. Invitations expire after 24 hours and are consumed once.
All protected actions recheck current binding, practice setting and patient
activity. The registry owns current delivery permission and its revision.
Only opaque references and decisions belong in protected audit. No identity
proof, link credential, address or payment input belongs in diagnostics.

## Schedule and visit tasks

The practice publishes the offering, clinician, site, time, duration and
change window. One clinician pool spans sites and remote visits in the practice.
Serialize overlapping commitments. The first eligible commit takes the place.
Keep the old appointment until the new slot commits on the same visit thread.
A staff capacity exception requires explicit authority and a reason. A pending
cancellation keeps capacity until staff resolution. A final cancellation records
one financial disposition. Serve existing neutral calendar bytes only after a
fresh patient and appointment check. The practice owns preparation instructions.

The administrative task is one acknowledgment scoped to a booked visit and
instruction version. Require the visit to remain eligible. Expire access by the
visit start and revoke upon a changed appointment, instruction or contact
permission. Staff may assist independently while the task remains eligible.
Guest and staff retries preserve the original completion and actor, without
checking in, beginning a session or creating a bill.

## Money and documents

The billing owner supplies patient-authorized responsibility in integer USD
cents with explanation and a revision. Distinguish unavailable from zero.
Only current single-patient issued versions are downloadable. Recheck the
version, patient scope and entitlement on each request. Responsibility changes
invalidate earlier guest payment grants. The separate text grant can show
only the authorized Patient Money View and begin its existing checkout.

The isolated processor adapter supplies the verified account, checkout,
currency, amount and event reference outside the browser. A return never
settles a payment. Only matching evidence posts one payment and issues one
receipt. Delayed or duplicate delivery must not duplicate either. No bank
or card inputs are accepted. A stale charge is held for owner handling.

## Acceptance limits

Disablement blocks protected access and preserves records and audit. Valid
guest tasks and payments still work independently without either account.
Keep links scoped, expiring and revocable. Failure responses withhold records
and show practice assistance. The independent [visit tools](visit-help.md)
and the [security review](../security-review.md) still apply. Independent
review, real service admission, app association, physical accessibility and
final acceptance remain separate. See [data model](../data-model.md).
