## Context

The [proposal](proposal.md) separates responsibility for fixing the application from responsibility for answering a patient. Feature 059 provides the engineering workflow. MedxPractice composes the public application and owns its private extensions.

## Goals / Non-Goals

Give each request an accountable recipient and a visible status. Preserve patient escalation, record ownership and financial controls. A support ticket never authorizes a chart change, treatment, payment, refund or repository write.

## Decisions

1. **Choose the destination before the responder.** Offer “Report a software bug” and “Ask the practice” with medical and billing choices. Show the recipient before submission. Validate the destination against the authenticated practice and current permissions. A user-selected category alone cannot authorize sharing.
2. **Separate the two openHelpDesk destinations.** A shared queue with labels would expose practice material to engineering through search, files or notifications. Give each destination its own access checks, conversations, attachments and receipts. Use only an approved technical description, version and synthetic reproduction for a bug. Never forward a practice conversation. Keep any link to the engineering receipt on the practice side.
3. **Reuse Feature 059.** The codeXfactory Project Manager Forman coordinates engineering investigation, a proposed fix and verification. Follow its existing human approvals for replies and resolution. On an uncertain submission, look up the original receipt before retrying. A missing connector leaves the report pending for human follow-up. Reporters without project membership stay with practice staff. Only an authorized project member may submit a sanitized reproduction.
4. **Keep practice ownership local.** Public openPractice routes to an authorized clinician or billing staff member. The private MedxPractice integration can delegate that same practice ticket to the appropriate medXfactory Formen. Check the practice, role, purpose and current grant again before a reply or resolution. Return unassigned, revoked or unavailable work to a qualified human at that practice.
5. **Preserve clinical escalation.** Apply the [gateway and escalation rules](../define-patient-gateway-and-escalation/proposal.md) before routine ticket handling. Urgent concerns bypass the normal queue. Protected clinical exchanges stay in the authorized clinical system. The practice ticket tracks the handoff by reference. Billing contact remains available during a payment hold.

## Practice responder interface

openPractice owns a versioned interface between its practice ticket service and the assigned responder. Follow the Feature 059 pattern of a shared service, interchangeable clients, explicit approvals and recoverable receipts. A practice never needs a codeXfactory connection to answer a question.

| Responsibility | Contract for both responders |
| --- | --- |
| Select | Public openPractice supplies the human responder. MedxPractice registers its medXfactory adapter privately. An authorized practice administrator selects a compatible responder for each queue on the server. A requester cannot select an adapter or supply a destination. Missing configuration or an unsupported version selects human handling. |
| Accept work | Provide the assigned responder a practice-scoped ticket reference, role, assignment revision and permitted actions. Keep content behind the practice's access checks. Record acceptance or a return to staff against that assignment. |
| Propose a reply or resolution | Bind the action to the current assignment and a stable operation ID. The practice service rechecks the actor, grants, current revision and approvals and reserves the operation atomically against reassignment before dispatch. A handoff that wins rejects the stale action. If dispatch wins, reconcile that operation before another attempt. Only the practice service can record the result and issue a receipt. |
| Change responder | Retain the same ticket, history and receipts. Advance the assignment revision, invalidate unsent work and prior approvals, and reject late actions even when returning to the original responder. Reconcile a possibly delivered action against its original receipt before allowing another attempt. Keep unresolved outcomes on hold for human review. |

Switching adapters requires no changes to the patient interface, ticket storage or software bug route. Keep endpoints, identities, credentials, grants and receipt lookup separate from engineering. The codeXfactory advisory tools have no authority to read or change practice tickets.

## Risks / Trade-offs

- A screenshot, pasted log or free-text report may disclose patient information. Hold uncertain material for authorized practice review. Create a separate technical report only after review and sanitization.
- A software fix may leave a charge disputed. Keep each ticket's owner, reply and closure independent. Disabling either integration must preserve pending work and prevent automatic forwarding or resend.
