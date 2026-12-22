## Context

The [proposal](proposal.md) separates responsibility for fixing the application from responsibility for answering a patient. Feature 059 provides the engineering workflow. MedxPractice composes the public application and owns its private extensions.

## Goals / Non-Goals

Give each request an accountable recipient and a visible status. Preserve patient escalation, record ownership and financial controls. A support ticket never authorizes a chart change, treatment, payment, refund or repository write.

## Decisions

1. **Route by the request, then by edition.** Offer “Report a software bug” and “Ask the practice” with medical and billing choices. Show the recipient before submission. Validate the destination against the authenticated practice and current permissions. A user-selected category alone cannot authorize sharing.
2. **Separate the two openHelpDesk destinations.** A shared queue with labels would expose practice material to engineering through search, files or notifications. Give each destination its own access checks, conversations, attachments and receipts. Use only an approved technical description, version and synthetic reproduction for a bug. Never forward a practice conversation. Keep any link to the engineering receipt on the practice side.
3. **Reuse Feature 059.** The codeXfactory Project Manager Forman coordinates engineering investigation, a proposed fix and verification. Follow its existing human approvals for replies and resolution. On an uncertain submission, look up the original receipt before retrying. A missing connector leaves the report pending for human follow-up.
4. **Keep practice ownership local.** Public openPractice routes to an authorized clinician or billing staff member. The private MedxPractice integration can delegate that same practice ticket to the appropriate medXfactory Formen. Check the practice, role, purpose and current grant again before a reply or resolution. Return unassigned, revoked or unavailable work to a qualified human at that practice.
5. **Preserve clinical escalation.** Apply the [gateway and escalation rules](../define-patient-gateway-and-escalation/proposal.md) before routine ticket handling. Urgent concerns bypass the normal queue. Protected clinical exchanges stay in the authorized clinical system. The practice ticket tracks the handoff by reference. Billing contact remains available during a payment hold.

## Risks / Trade-offs

- A screenshot, pasted log or free-text report may disclose patient information. Hold uncertain material for authorized practice review. Create a separate technical report only after review and sanitization.
- A software fix may leave a charge disputed. Keep each ticket's owner, reply and closure independent. Disabling either integration must preserve pending work and prevent automatic forwarding or resend.
