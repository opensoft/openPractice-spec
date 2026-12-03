Status: draft

## Why

Practice onboarding starts when an authorized administrator reaches New Practice. A new practice needs a way to request that access, prove control of a work mailbox, and accept an invitation. Signup establishes the administrator's login. Practice onboarding establishes the organization and governs activation for real patient data and billing.

## What Changes

- Use one work-email field and a Next button at the QA front door. Returning administrators can continue to Frappe sign-in, and eligible new applicants receive a verification link.
- Let a QA operator review verified requests and issue the existing Frappe invitation. Completing the invitation signs the administrator in and opens New Practice.
- Connect the shared entry to the approved QA Keycloak realm. Bind existing accounts explicitly and retain operator approval before creating a new practice administrator.
- Add a domain-first QA path that uses Keycloak for existing practices and a work-email link for first-time practice setup.
- Show authorized practice information on Home and give new practice administrators a three-step setup after work-email verification.
- Limit this slice to an isolated synthetic QA site and the existing practice setup role. Onboarding, openHR connection, patient-data activation, and billing readiness remain governed by their owning capabilities.

## Capabilities

### New Capabilities

- `account-signup` (AS-01 through AS-07) covers the public request, email verification, operator-issued invite, sign-in handoff, and QA boundary.

### Modified Capabilities

None.

## Impact

The QA site gains a signup request register and a restricted operator queue. Keycloak owns authentication when enabled. Frappe owns application sessions, the approval queue, and the local user binding. The password invitation remains available in native mode. The existing New Practice flow owns the office and legal entity. The QA signup path creates a single practice-administrator identity on an existing site. The future account register, workspace and account-to-practice model are described in the design for review.
