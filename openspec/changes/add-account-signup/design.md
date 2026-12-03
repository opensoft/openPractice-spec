# Account signup

## First release

| Step | Actor | Result |
|---|---|---|
| Next | Guest | The guest enters a work email and sees the same sign-in and verification instructions. A verification email is queued when eligible |
| Sign in with your password | Returning administrator | The entered address is carried in the browser tab to native Frappe sign-in, which opens New Practice on success |
| Verify work email | Mailbox holder | An explicit confirmation marks the request verified |
| Send practice invite | QA operator | Frappe creates a Website User with the existing Practice Administrator role and queues its native welcome email |
| Set password | Invited administrator | Frappe signs the user in and opens New Practice |
| Set up practice | Authorized administrator | Practice onboarding owns the office, legal entity, and openHR Company connection |

The form asks only for the work email. Mailbox verification proves control of an address. The operator decides whether it belongs to the intended practice administrator. The address is normalized consistently with Frappe's case-insensitive account lookup. Existing registered addresses receive the same public request response and are ineligible for a new invite through this path.

## Request and mail handling

The persistent request records the email, issuance time, verification outcome, and operator who issued the invite. Guest and practice-user roles have no direct read or write access to this register. The verification link expires after 30 minutes. A new message supersedes the previous link, with a two-minute resend interval and a five-per-24-hour window per address. The guest endpoints are also rate-limited.

Use the configured QA origin in email links. A verification token is sent in the URL fragment and submitted in the body only after the user confirms. Store only the current token digest in the request record and clear it upon verification. Email queue access is operator-controlled. Opening or previewing the link does not consume it. Replaying a verified link or issuing an already-issued invite does not repeat the transition.

Lock the request when changing verification or invite state. Use the existing native welcome email and standard password setup. An existing or concurrently created User follows the site's access process and retains its current roles. An invite and its request state must commit together. Delivery errors after a successful enqueue are retried through the existing mail queue.

## Activation boundary

This release runs only on a dedicated site with synthetic practice and openHR data. The signup flag is disabled by default. Only the configured QA HTTPS origin or a local loopback site can enable it. The site must disable Frappe's unrestricted signup and configure its default outgoing account and email queue. A Frappe System Manager operates the QA invite queue. Production activation is outside this release. The only role assigned through signup is the existing openPractice practice administrator role. The first-run path uses the existing access checks for New Practice. Session desk, patient records, billing, and evidence roles are independently controlled. No practice, openHR Company, claim, or patient is created during signup.

The future activation gates are scoped separately. A practice's approved intake and applicable countersigned BAA govern access to that practice's real patient data. An authorized user's MFA and practice membership are additional requirements before such access. Billing readiness and payer enrollment are evaluated for the billing entity and payer. One practice reaching intake or a billing milestone grants no access to other practices in the same workspace.

## Domain-first QA entry

When the domain-first option is enabled, openPractice normalizes the submitted email and checks the practice-domain registry before starting Keycloak. An associated domain routes to Keycloak. Practice ownership and membership still govern access. A previously registered identity also uses the established sign-in route.

For an unassociated domain, send a purpose-bound verification link to the work email. The existing mail queue, resend limits, token expiry and explicit confirmation apply. Confirmation checks the current association again, consumes the link and signs in a new Website User with the practice setup role. This account is marked for QA email-link sign-in. The same mailbox can return by requesting another link while the account remains setup-only. Only accounts created by this flow get email-link sign-in. Existing Keycloak-linked or elevated accounts continue through Keycloak.

The practice setup record carries the normalized signup domain in `signup_domain` after the email-link creator first saves the practice. For an existing practice, a QA operator can record an explicitly verified domain that matches the practice administrator’s work email. The operator confirms the practice’s right to use that domain before recording it. A shared work-email domain only routes new addresses to Keycloak after an association is recorded. The uniqueness constraint prevents two concurrent first saves from claiming the same signup domain. Domain association routes signup and grants no existing practice access. The feature uses the QA-only `open_practice_domain_signup` flag, disabled by default. It changes neither the shared realm registration policy nor the existing invite routes.

## Practice Home and first setup

Home shows one active practice in a workspace with sidebar navigation, a practice header, and a practice overview. Owners and providers can switch between their authorized practices. The overview shows the office, practice type, and openHR connection status. Session panels display an unavailable state until appointment data can be filtered by practice. A setup administrator with no practice sees Start setup. A signed-out visitor uses Start now to open the shared work-email form. Linked administrators with an owned practice land on Home after ordinary Keycloak sign-in.

The first setup has three steps: Verify email, Practice details, and Review & create. The verified prospect continues at Practice details. Review shows the values to be saved and lets the prospect go back and edit without writing a record. Create uses the existing authorized practice save. Home shows the saved practice after success. The administrator can connect openHR from practice setup afterward. Session Desk links retain their role gate. The session records need a practice scope before adding session totals to Home.

## Later account and workspace decisions

| Topic | Decision to resolve before that work |
|---|---|
| Account register (`account-register`) | Identity provider, MFA and recovery policies, lifecycle, staff invitations, and subscription ownership |
| Workspace (`workspace`) | Tenant provisioning, region and residency, authorization across workspace and practice memberships, and the single-practice or MSO model raised in `add-practice-onboarding` O-3 |
| Account-to-practice membership (`account-practice-link`) | Owner and member roles, explicit acceptance of assisted claims, transfer, revocation, and audit |
| Activation | Binding rules between an authorized user, practice intake status, BAA coverage, and the entity and payer billing gate |
| FD-5 | Review ownership transfer, account closure, suspension and assisted claims against the authentic approval tiers before implementing them |

Accounts, workflow actors, credentialed providers and schedulable staff are distinct record types. The same person can appear in several of them, linked by stable identifiers appropriate to each system. Later work must define those links without assuming that a user credential implies staff eligibility, clinician credentials, or financial authority.

## Keycloak in synthetic QA

The QA flag switches Next to the Keycloak authorization-code flow. Frappe retains the local session and permissions. A QA operator links a confirmed existing administrator's issuer and subject to their existing Frappe User. The callback resolves that binding without deriving an account from email.

A Keycloak identity with no link can request approval using its verified email. The operator issues an expiring invitation using the existing outgoing mail account. Acceptance requires the invitation and an identity with the invited verified email. The new Frappe account, subject binding, and invitation consumption commit together. Public signup grants the practice setup role only. The existing native path is available while the QA integration is disabled. Practice membership invitations and openHR browser sign-in are separate capabilities.

QA uses the shared `opensoft` realm at `https://keycloak.opensoft.dev/realms/opensoft` with a dedicated confidential `openpractice-qa` client. Register the exact callback at `https://openpractice.opensoft.dev/api/method/open_practice.frappe_keycloak.callback`. Use Authorization Code and S256 PKCE. Keep the client credential in the approved QA secret store. Enable the integration after registering the client and linking the selected existing QA administrator. An enabled, linked administrator signs in through Keycloak. The native QA operator and other unlinked local access continue to work.
