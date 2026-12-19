## Context

[AS-05](../add-account-signup/specs/account-signup/spec.md) binds a Keycloak issuer and subject to an existing local user. [Feature 005](../../../specs/005-openchart-sso/spec.md) scopes chart access to the selected practice. The [proposal](proposal.md) adds an alternative sign-in for the same person while keeping these checks in place.

## Goals / Non-Goals

Verify a staff member can return from a partner application and a clinician can continue to the right chart with one active sign-in. Use disposable data in isolated QA. Leave patient identity matching, portal account selection, real partners and clinical signing out of the pilot.

## Decisions

1. **Use two isolated Keycloak realms.** The home realm serves openPractice and separate openChart clients. The partner realm serves a synthetic hospital app and acts as an upstream OpenID Connect provider to the home realm. Configure a dedicated broker client, explicit issuer trust and exact callbacks. An app that only has a password login stays separate until it offers a supported federation interface.
2. **Link in the home realm.** A signed-in user chooses an approved organization in Connected Logins, reauthenticates at home, proves control at the partner and confirms the two accounts. Use Keycloak's broker linking flow with automatic signup and email-based linking disabled for this pilot. Bind the confirmation to this user, provider and one short-lived attempt. Require the practice's authentication assurance, including MFA where required. The applications never collect partner passwords.
3. **Keep identifiers separate.** Keycloak owns the unique association between the partner issuer and subject and the home user. Each client continues to resolve its own verified home issuer and subject to its existing record. Do not assume subjects issued to different clients are comparable. Email can change or be shared. A native-only user must first complete approved home identity binding. Hold conflicts for assisted review without disclosing the other account.
4. **Launch through the receiving application.** The partner starts at a registered openPractice entry point. openPractice starts its own authorization-code flow with PKCE, validates the response and rechecks practice membership. The same applies to the chart's own client and provider checks. Take the requested practice only as a hint. Resolve the destination locally and stop on a different identity. Never pass passwords or application sessions between apps.
5. **Separate revocation from recovery.** Recheck active grants on protected operations. Unlinking requires fresh proof and a verified remaining home sign-in or recovery path. Retire affected sessions and pending launches across the participating apps, preserve audit history and verify local access still works. Local sign-out ends local access. For the pilot, also test coordinated home and chart logout without claiming the hospital session ended.

## Risks / Trade-offs

- A cached hospital session may identify a different person. Require the intended account to be confirmed and reject changes during the flow.
- Link creation or removal may be interrupted. Read the authoritative association before retrying. A duplicate attempt must leave at most one binding and never transfer a binding.
- A broker outage may delay a login. Deny unverified launches and allow a separately verified home route only under the existing policy.

## Migration Plan

Keep the feature off by default. Configure only the isolated realms. Seed the existing users, record their local IDs and permissions, exercise [Test 17](../../../releases/v0.2.1.md#test-17), then disable the connection. Check sign-in, retained records and audit events against the baseline. Remove test clients, realms, bindings and temporary material after verification. No live configuration changes are included.
