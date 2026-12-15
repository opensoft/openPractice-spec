# Feature 005 · Clinician single sign-on

Use [OpenSpec provider access](../../openspec/changes/launch-openchart-keycloak/specs/openchart-provider-access/spec.md) as the behavior contract.

## User scenarios and testing

### US1 · Open the selected site (P1)

A clinician signs into openPractice once. They choose Open openChart, switch practices, and use the same control. Check each browser host and signed-in office title. Return from each chart via Return to My Practice and check the selected practice, then repeat the first visit to check account reuse.

### US2 · Keep access current (P1)

An owner without membership receives no clinical access. A withdrawn membership closes the affected workspace while the second office stays available. An inactive or changed identity cannot enter.

### Edge cases

Handle a site still provisioning, a missing identity, an incomplete redirect and a disabled provider by withholding access.

## Requirements

- FR-01 ties the button and its destination to the saved practice and accepted provider.
- FR-02 requires one interactive sign-in across distinct chart sites.
- FR-03 requires practice-specific revalidation and reuse of local identities.

### Key entities

Provider membership, registered practice, chart site, OIDC subject and local clinician.

## Success criteria

One interactive login, at least two distinct chart destinations, zero additional login prompts, one clinician per site and independent revocation.

## Assumptions

Two provisioned QA practices and an accepted provider with an existing Keycloak identity. No clinical data required.
