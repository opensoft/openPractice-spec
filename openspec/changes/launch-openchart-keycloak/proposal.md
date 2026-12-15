## Why

Clinicians who already signed in to openPractice need to open the right chart site without entering their password again. A clinician working for several practices needs each destination to follow the selected office.

## What Changes

- Add Open openChart to My Practice for an eligible provider with an active, connected workspace.
- Use the provider's current Keycloak sign-in and authorize the selected practice before establishing chart access.
- Exercise both offices and a removed membership on isolated synthetic QA.

## Capabilities

### New Capabilities

- `openchart-provider-access` covers provider eligibility, single sign-on and site selection.

### Modified Capabilities

The existing owner provisioning and clinical signing requirements are unchanged.

## Impact

Feature 004's QA worker registers chart clients automatically. The practice application checks provider access and the chart application creates site-local clinician identities. Hosted deployment and clinical sign-off authority are outside this change.
