## Why

A patient who asks why a balance changed needs the practice to answer. A user who reports that the balance screen crashes needs a software fix. Routing both through the same support team risks exposing patient information and leaving the practice question unanswered.

## What Changes

- Add two distinct openHelpDesk integrations to the [v0.5.0 roadmap](../../../releases/v0.5.0.md). Tell the requester who will receive the ticket before submission.
- Send software defects to the software engineering Formen in codeXfactory through [Feature 059](https://github.com/codeXfactory/codeXfactory/tree/main/specs/059-openhelpdesk-integration). Reuse its ticket handling, review and recovery process.
- Keep medical and billing questions in the practice's openHelpDesk. Authorized people answer in public openPractice. MedxPractice, the private product fork, can substitute medXfactory Formen for the human responder through the same versioned practice interface. Reuse Feature 059’s service pattern while keeping each domain’s data and authority separate.
- Keep uncertain and mixed requests with the practice. A reviewer can prepare a separate, sanitized defect report when needed.

## Capabilities

### New Capabilities

- [practice-help-routing](specs/practice-help-routing/spec.md) defines the recipient, disclosure limits, fallback and ownership of each ticket.

### Modified Capabilities

None. The proposed [patient gateway](../define-patient-gateway-and-escalation/proposal.md) and [work inbox](../define-actors-agents-and-work-inbox/proposal.md) remain separate dependencies.

## Impact

This is a planning proposal. Public openPractice must work without MedxPractice or medXfactory. The private composition owns the medXfactory connection and its approvals. Feature 059 remains a supervised synthetic QA pilot with Level 1 Advisory access and GitHub writes disabled. No live ticket handling, patient contact, deployment or release is approved here.
