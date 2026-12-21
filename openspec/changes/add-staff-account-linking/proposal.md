## Why

A clinician can have a hospital sign-in and an established openPractice account with a different email address. Staff need to move between systems without creating a second local account or changing who can access a practice.

## What Changes

- Add an optional **My Account → Connected Logins** flow for existing staff and clinicians. Require both sign-ins and explicit confirmation.
- Broker a trusted external identity through Keycloak. Reuse the existing openPractice account, practice memberships and audit history.
- Test single sign-on (SSO) from a partner application into openPractice and from openPractice to the selected openChart site. Keep each application's access decision independent.
- Cover disconnection, recovery, denied access and provider outages in [v0.2.1 Test 17](../../../releases/v0.2.1.md#test-17).

## Capabilities

### New Capabilities

- `staff-account-linking` covers linking an external sign-in, launching an authorized workspace and ending the connection.

### Modified Capabilities

None. Retain the [signup binding rules](../add-account-signup/specs/account-signup/spec.md) and [clinician access rules](../launch-openchart-keycloak/specs/openchart-provider-access/spec.md).

## Impact

The pilot uses synthetic users in two isolated Keycloak realms, an external test application, openPractice and openChart. The practice and chart must check their own current grants. Test 14 patient links, portal relationships, clinical signatures, live identity providers and v0.2.0 remain outside this change.
