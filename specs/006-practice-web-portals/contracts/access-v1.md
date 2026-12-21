# Identity, access and exchange · version 1

[Feature 006](../spec.md) · [Access requirements](../../../openspec/changes/add-practice-web-portals/specs/practice-web-portals/spec.md) · [Relationship requirements](../../../openspec/changes/add-practice-web-portals/specs/practice-relationships/spec.md)

This contract defines v0.3.0 behavior for 030-01 through 030-04 and the access checks for 030-10 and 030-11. It applies to API and background operations as well as screens. The source exercise supplies synthetic proofs. Installed adapters and external exchanges require separate acceptance.

## WP-01 and WP-05 · One principal

Use the approved practice host and its branding, keyboard navigation, contact details and one **Login** link. No identity, patient, site, account or credential travels in that link. Registration verifies email and returns to sign-in. Validate the configured Keycloak issuer, client and subject before resolving practice grants. The external identity key is issuer plus subject. Email, domain, contact reuse and openCRM matches cannot grant access. A new principal starts with no workplace roles.

**My Accounts** groups active patient, facility and staff relationships. **Add Login** attaches a relationship to the current principal. It cannot create a second staff login. Enforce uniqueness of both staff and principal in the staff binding transaction. A concurrent duplicate returns the existing binding to its authorized owner. A conflicting claim goes to assisted review without identifying another login. One staff identity may have multiple dated practice assignments. Never infer an assignment from a facility membership. Keep the independent v0.2.1 staff linking work out of these pins.

A selection binds the principal, practice, role, subject, grant revision and any required site and service interval. Switching replaces that selection, including a switch back to the same subject. Verify it again after a delayed lookup and before committing or delivering data. Sign-out invalidates outstanding forms. Clear cached views on switch, expiry or withdrawal. Record the opaque actor, practice, operation, decision, scope revision, time and outcome. Keep proof, contact values and credentials out of logs.

## WP-06 and WP-07 · Enrollment and representation

| Path | Required evidence | On approval or rejection |
| --- | --- | --- |
| Register new patients | Self plus any children, or dependents alone. Confirm reused household answers and per-person overrides. Review identity and representation separately for each person. | Keep one submission key and one review per person. Retry identical input without creating another patient. Reject changed input with the same key. Publish only approved grants. |
| Link an existing patient | Use the practice's independent matching and verification process. | An ambiguous match returns the same neutral pending response as an unresolved match. No patient list or automatic merge. |
| Accept an invitation | Bind the active patient and practice to the intended recipient, current permission revision and the independent identity proof. | Consume once. Reissue, expiry, withdrawal or another recipient stops use. Retain the prior audit trail. |

Each representative has an independent effective interval and operations for viewing, scheduling, intake, check-in, documents, balances and payments. Require current proof at each use and review at guardianship changes, expiry or transition to independent access. If the practice has not approved a proof or renewal rule, hold the affected operation for review. Two households sharing an email or a parent paying for a child confer no additional authority. Replacing a grant does not reactivate a saved booking form, link or download.

## WP-02 · Patient and guest operations

Carry forward [Patient journeys 1.0](../../003-patient-portal/contracts/patient-journeys-v1.md) for its accepted scope. [Test 16 closure](../../003-patient-portal/t028-closure.md) applies only to the recorded inputs. Test the new profile separately.

| Operation | Authority and failure behavior |
| --- | --- |
| Invitation, recovery, sign-in | Practice staff must be current and authorized. Keep the existing single-use 24-hour invitation and assisted recovery rules. A missing identity or registry response leaves the attempt held. |
| Visit history, next visit, scheduling | Limit individual visit reads to one practice and patient. For a family operation show only coordination details for independently authorized participants. Recheck every selected grant before atomic confirmation under the [calendar contract](calendar-v1.md). Preserve neutral calendar content and current preparation versions. A denied lookup must not become a false empty calendar. |
| Statements, receipts, balances and payments | Apply patient responsibility and issued document revision on every read. Use integer cents. No verified responsibility means unavailable. Only the verified processor event can settle once. No browser-return settlement. |
| Guest visit acknowledgment and guest payment | Maintain separate purpose-bound grants independent of sign-in. Changes to instructions, visits, contacts or responsibility invalidate affected links. Acknowledgment cannot check in a patient or create a charge. |
| Help and HealthLinc | Expose the practice contact and optional approved companion link. A companion outage leaves the portal and guest tasks usable. No chart or private clinical detail. |

## WP-03 and WP-04 · Facility boundary

Require current named membership for the organization, practice, physical site, role and operation, plus an active service interval for the resident at that site. Administration, coordination, scheduling, finance and audit are independent. A multi-practice calendar filters each row under its servicing practice and never uses one practice's approval for another. Show only permitted identifiers, room, dates, clinician and coordination status.

Use half-open service periods. A visit ending at discharge fits. A visit crossing discharge does not. On transfer or discharge, close access at the effective instant, including cached and queued output. Preserve original bookings for staff reconciliation. Re-admission starts a new interval. The receiving site cannot see the earlier site's demand. A past invoice needs separate current financial access and cannot navigate back to the roster.

## CR-01 and CR-02 · Party, openCRM and ownership

Apply [ruling 32](../../../openspec/changes/define-customer-financial-data-boundaries/specs/customer-role-boundaries/spec.md) per practice. Every patient is a customer on one Party. A nonpatient person or organization can be a customer. A prospective facility can remain a lead. Confirmed openPractice onboarding establishes a serviced organizational customer with dated site links. Keep guarantor, payer, subscriber, representative and portal roles independent. Medical accounting detail follows approved guarantor or payer rules. Summary journals have no named customer.

openCRM owns relationship contacts, follow-ups and the facility pipeline. openPractice owns registration, Party mapping, service periods, onboarding, scheduling, pricing and billing. The EHR owns clinical content. Customer status grants no chart access, marketing permission or export authority.

| Direction | Permitted v1 content and controls |
| --- | --- |
| openCRM to openPractice | A verified practice-specific prospect link and stage may inform prospect review. A stage cannot onboard a site, grant access or create a patient. Conflicts and ambiguous identifiers go to review. |
| openPractice to openCRM | The synthetic `openCRM.follow-up.v1` example permits only `verified_link` and `task_reference` for the approved follow-up. Check practice, recipient, purpose, effective authority and restrictions again on retry. No chart, roster, residential endpoint, balance or identity proof. |

Keep mapping revision, authorization, link evidence, corrections and task history locally. One task reference identifies one immutable request within a practice. An outage leaves work pending and local registration available. Withdrawal stops dispatch and all later retries. A conflicting replay requires review. No live synchronization or outreach is enabled by this contract.
