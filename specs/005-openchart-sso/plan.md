# Plan · Feature 005

## Summary

Extend feature 004 with a provider-only launch and site-local authenticated workspace. Keep the two systems independent through the [provider access contract](contracts/clinician-access-v1.md).

## Technical context

Frappe 16 on the existing QA bench, an isolated Keycloak 26.8.2 realm, one QA client registrar and Chromium. Use the existing practice user binding, authenticated peer channel and native chart session lifecycle. No patient data.

## Constitution check

Synthetic-only fixtures, test first, signed peer authorization and versioned transport. Use TLS for Keycloak and loopback for the local apps. Local providers receive only a workspace role. No autonomous patient or financial actions. A separate independent review remains required before merge or hosted activation.

## Project structure

The practice application evaluates membership and launch routing. The chart application handles its OIDC callback, active membership check and clinician page. Bind the return link to the saved practice identifier in the verified reply. Recheck visibility at the dashboard. The QA worker creates each site's exact callback automatically.

## Complexity tracking

One chart client per practice requires automatic registration. A current-membership check adds a peer call on each workspace visit. Failure closes access.
