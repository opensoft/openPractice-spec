# Add the MVP Patient Portal

## Why

Patients need a basic web option to see what they owe and manage appointments
with their practice. The MVP adds that option alongside the richer HealthLinc
app and keeps the beta visit and payment links available without an account.

## What Changes

- Include a signed-in patient web portal in the openPractice MVP. Add an
  **Invite to portal** action to each eligible row in the staff patient list
  or search results and to the patient detail screen. Both entry points
  invite the selected, existing registry patient through one audited flow.
- Show the current authorized patient balance, a plain-language explanation,
  a **Pay now** action, and the next confirmed appointment with its details.
  Let patients book, view, reschedule, and cancel their own appointments
  under the practice's rules. Cancellation preserves the appointment history.
- Show visit instructions and link to available previsit tasks. Let patients
  add a confirmed appointment to their calendar, view and download available
  statements and receipts, and reach the practice for scheduling or billing help.
- Provide an **Open HealthLinc** link to the full patient app. The openPractice
  MVP gateway continues to own HealthLinc account linking, access checks,
  and inquiry and escalation routing. Portal scheduling and billing use
  openPractice's own workflows.
- Keep the visit task list and texted balance-and-pay link usable without a
  portal or HealthLinc account. Each link stays scoped to its intended task.

## Capabilities

### New Capabilities

- `patient-portal` covers staff invitations, patient access, appointment
  self-service, the patient balance and documents, practice help, the HealthLinc
  link, and compatibility with the two account-free beta workflows.

### Modified Capabilities

None. The portal uses the owning registry, appointment, billing, and payment
workflows. It adds patient-facing permissions and entry points in this capability.

## Impact

The openPractice staff registry and patient web experience gain portal actions.
The change depends on the patient registry for verified identity and
communication restrictions, the administrative scheduler for appointment
transactions, and the existing billing and payment workflows for balances,
documents, and checkout. A full MVP portal release depends on approved
interfaces and integrated acceptance of these workflows. The checkout sends
the patient to the approved payment processor and consumes its confirmed
outcome through the owning payment workflow.

The HealthLinc app and gateway 1.0 message contract retain their existing scope.
The staff practice-admin signup flow remains a separate identity and permission
path. The portal does not display clinical records or offer clinical messaging.
