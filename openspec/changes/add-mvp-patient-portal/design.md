# MVP Patient Portal Design

## Context

The MVP portal is a browser-based practice operations surface for patients.
The [patient registry foundation](../define-mvp-practice-foundation/specs/patient-registry/spec.md)
owns the patient record and confidential contact instructions. The
`002-patient-registry` feature specifies scoped staff search, registration,
editing, and history views. Its planned staff views are the entry points for
portal invitations. The [account signup change](../add-account-signup/proposal.md)
governs practice administrator access and does not grant patient access.

The revenue-cycle core draft owns administrative appointment and visit-thread
transitions (AP-01 through AP-04), scheduling rules and escalation exceptions
(AP-06 through AP-08), guarantor balances and issued statements (PS-01 through
PS-08), and the processor-backed payment and receipt flows (PY-01, PY-02, PY-10).
The clinical escalation boundary remains the
[HealthLinc gateway](../define-patient-gateway-and-escalation/specs/patient-app-gateway/spec.md).
The [beta sequence](../../../ideation/brainstorm/openpractice-small-practice-beta-scope-and-sequencing.md)
defines the visit task list and Patient Money View.

## Goals / Non-Goals

The MVP gives verified patients a way to manage eligible appointments, see and
pay an authorized balance, get statements and receipts, find visit instructions
and practice help, and open HealthLinc. Staff can issue and manage invitations
while working in the registry. Patients following either beta link can complete
that task without a portal account.

The clinical record, clinical messaging, richer app features, and HealthLinc
account federation stay with their existing owners. Proxy enrollment, bulk
invitations, and open registration are outside this portal proposal. Existing
rules continue to govern guarantor and representative authority, issued
statements, payment allocation, refunds, and staff overrides.

## Decisions

1. **One registry-backed invitation flow.** The staff list row or search
   result and detail screen call the same operation against the selected
   patient record. An authorized staff member confirms a permitted destination
   before sending. Display masked delivery information and invitation status in
   the staff workflow. Reissue replaces an outstanding invitation. The
   invitation expires, is single-use, and starts an enrollment process.
   Activation requires verified identity under the practice's approved process.
   A linked patient account carries a patient-only role scoped to that
   practice and record. Shared inboxes, telephone numbers, and guarantor
   associations are insufficient to bind or expand that identity. Keep
   invitation history and access revocation in the owning audit trail.

2. **Reuse the owning appointment transaction.** Render the next confirmed
   future appointment from the live schedule. Expose only slots and actions
   the practice allows patients to self-serve. Recheck policy and capacity
   at commit, including any approved hold rules and their exceptions.
   Route exceptions to the existing staff workflow. A reschedule moves the
   existing visit thread only after the replacement is secured. Cancellation
   records the owning workflow's disposition and any resulting accounting
   treatment. The portal displays confirmed and pending outcomes distinctly
   and preserves the original record. Direct cancellation is available when
   the appointment workflow authorizes it. Where staff action is required,
   display a pending request and retain the booking until staff completes it.

3. **Use billing's authorized view and processor checkout.** Read the current
   balance and explanation through the existing billing scope. Provide access
   to statements already issued and receipts already recorded for the
   authorized scope. Guarantor statements can contain multiple patients, so the
   portal relies on billing authorization for the balance and each document.
   When that authorization does not cover the item, provide billing help
   without exposing the item. Use the existing Patient Money View checkout
   workflow and its approved processor. The owning payment workflow verifies
   processor confirmation and records it once. Show a pending payment as
   pending until confirmation. The portal does not issue statements, store
   payment credentials, or direct funds movement.

4. **Keep app navigation and guest tasks independent.** Use a configured
   HealthLinc destination suitable for browsers and phones, with an app or
   app landing page as appropriate. Send neither practice patient identifiers
   nor portal credentials in the destination. The web portal's operations
   use openPractice directly. Gateway 1.0 continues to handle HealthLinc
   linking, entitlement, and routing under its existing terms. The visit
   task link and the texted Patient Money View continue to resolve independently
   to their scoped guest flows. Neither guest flow creates a portal session
   or upgrades access to other appointments, balances, or documents.

5. **Make the next step easy to find.** On the appointment show practice-
   supplied arrival instructions and the existing task list, where available.
   Calendar downloads require a patient action and contain only the time and
   time zone, a neutral title, and the applicable visit location. The portal
   publishes the practice's scheduling and billing contacts and supports
   mobile layout, keyboard and screen reader use, and assisted service.

## Risks / Trade-offs

| Risk | Mitigation |
|---|---|
| Shared, stale, or restricted contact destination | Confirm a permitted current destination, separate delivery from identity verification, and provide staff-assisted enrollment. Stop acceptance when the invitation, delivery destination, or binding is no longer eligible. |
| Disclosure across patients or guarantor roles | Authorize every protected read, download, and mutation in the owning practice and record scope. Revoke stale access and omit patient details, link credentials, and financial data from general logs and external URLs. |
| Concurrent booking, retry, or payment confirmation | Commit through the owning workflow and preserve the prior appointment on a failed move. Retry against the original operation and reconcile payments against the processor's confirmation. |
| Dependencies arrive in stages | Treat portal account, schedule, billing, processor, and both guest-link paths as integrated MVP acceptance. When a dependency is unavailable, provide a clear state and practice assistance. |

## Rollout and rollback

Verify with synthetic patients, including two practices, shared contact details,
and a patient with a different guarantor. Exercise the invitation flow from
both staff entry points and the signed-in and signed-out flows. Release the
portal once the owning workflows are available and accepted together. A
practice can disable signed-in access and new invitations while preserving
already recorded appointments, transactions, and audit history. The two guest
links stay available during a portal rollback.

## Decisions to confirm in feature planning

- Choose the deployment's approved patient authentication, identity
  verification and recovery process, and invitation delivery profile.
- Confirm patient-service appointment types and actions, which exceptions need
  staff, and the precise balance and document projections supported for each
  authorized billing scope.
- Record the accepted revisions and interfaces for the registry, scheduler,
  billing, guest links, and approved processor. The end-to-end MVP acceptance
  needs these dependencies. The HealthLinc launch link can be verified
  independently of gateway interoperation.
