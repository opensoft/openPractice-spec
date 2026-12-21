# Patient portal quickstart

See the [T026 decision](t026-acceptance.md), the [integrated retest](#integrated-retest-on-aa32e0f)
and the [T028 closure](t028-closure.md). Earlier entries describe their original revisions.

## Keycloak sign-in for Test 16

Use the [patient journey contract](contracts/patient-journeys-v1.md).
Keep the HealthLinc companion link and account-free tasks separate.
Use named synthetic users for a patient, a staff member and a person
at a facility. Start in a fresh browser context for each sign-in.

1. Use a disposable Keycloak realm and an authorization code client with
   PKCE S256. Limit the callback to the test server. Bind the response to
   the initiating browser and consume its state once. The server uses the
   existing openPractice verifier for the signed identity and nonce.
2. Before any grant, each person must have an empty account list. Verify
   that the patient cannot open the record before the practice confirms
   the pending invitation. Sign in again and check the same patient binding.
3. Assign staff access and separate facility membership for one practice
   and site. Check each permitted action and refuse the other selection.
   Withdraw membership and repeat the roster operation in the same session.
4. Revoke the patient binding. Check that a fresh assisted verification
   restores access and that the earlier patient view stays closed.

The isolated test uses synthetic practice decisions. For T026, repeat these
checks through Keycloak for patients, staff and facility users. Record the
accepted service revisions and callback configuration. Verify practice
access and delivery independently, including both staff entry points,
shared addresses and assisted recovery. Keep the guest links account-free.
The [evidence limits](security-review.md#keycloak-sign-in-boundary) distinguish
the identity test from the installed journey.

### Configure Keycloak separately for each portal site

Use this setup for the local follow-up on `14694c0`. Keep the selected
phone build unchanged. Use a disposable site and synthetic subjects. Follow
[the host installation](#select-the-portal-host-on-an-isolated-site)
before enabling portal sign-in. The site app can call
`PortalLogin.for_site(admit_user=...)` on each request. The host checks
the linked person against its admission policy and supplies the private
client reader to `PortalEntry`. Keep the reader and credentials out of
the public registration.

Set `open_practice_portal_keycloak` on the site with exactly these
three string fields. The T026 runner sets them for the portal scenarios.

| Field | Meaning |
| --- | --- |
| `origin` | HTTPS origin of this site, without a path or trailing slash |
| `issuer` | Full HTTPS issuer of the approved Keycloak realm |
| `client` | Client ID registered for the portal return |

For that client, register the exact origin followed by
`/api/method/open_practice.patient_portal.sign_in.callback` for sign-in and
`/api/method/open_practice.patient_portal.sign_in.entry` after logout.
The native staff client continues to use the existing staff callback.
Changing the portal client requires a fresh sign-in. Confirm the current
site's settings on each request and leave access unavailable when the
registration is missing. Authentication alone grants no practice access.

For the two native staff-only runs, omit the portal registration,
portal client and portal credential. Leave patient sign-in disabled.
Use the registrar to issue the scoped links and exercise them in a
signed-out browser. Run `--account-free` and
`--contact-window` on separate sites. For the other five sites use
both clients. Compare each browser return with the corresponding
server callback. Reconcile downloads with the journal and check each
database fixture against the same source revision.

See the [site registration results](security-review.md#site-registration-results).

### Run the complete portal test suite

On Linux x86-64 use local code `69f3a2f` for the selected application's
test fix or `768445a` for the combined site checks. Follow the two Python
test steps in `.github/workflows/portal-visit-tools.yml` from the code leg.
Set `PYTHONPATH=src`. Use a separate temporary environment for each version
and install the listed wheels with `--only-binary=:all: --require-hashes`.

| Python | Requirements under `deploy/practicelab/` | Suites |
| --- | --- | --- |
| 3.10 | `portal-py310-requirements.txt` | Entire patient portal directory |
| 3.12 | `regression-requirements.txt` | Entire patient portal directory and the registry’s portal tests |

Run `python -m unittest discover -s tests/patient_portal -v` in each
environment. On 3.12 also run
`python -m unittest discover -s tests/registry -p 'test_portal_*.py' -v`.

Compare the test names across Python versions. Repeat on a temporary
merge with the target branch. Every portal test from the target branch
should still run. On the combined branch also run both missing destination
cases under [practice help](#native-staff-recovery-and-practice-help)
and the short [inactivity check](#native-sign-in-after-inactivity).
Compare each site's public configuration with the intended Keycloak
client before running. See [the results](security-review.md#portal-test-discovery-and-site-checks).

### Test patient and guest journeys with keyboard and touch

Use code `8363703` or a reviewed descendant. Run from the code leg with
Python 3.12 in a fresh environment on Linux x86-64. Use the browser lock
separately from the registry test environment. The host needs IANA time
zones for Denver and UTC.

```sh
python -m pip install --only-binary=:all: --require-hashes -r deploy/practicelab/requirements.txt
python -m playwright install --with-deps chromium firefox
PYTHONPATH=src python tests/patient_portal/browser_acceptance.py
```

The test uses disposable loopback sites and synthetic identities. Check
all four results, covering keyboard and simulated touch in both browsers.
Expect a statement, a calendar entry and a receipt in each signed-in run.
Check that the disabled practice accepts both guest tasks without an
invitation or account. Keep the [phone checks](#supported-phone-observations)
separate. See the [browser results](security-review.md#keyboard-and-touch-journeys).

### Select the portal host on an isolated site

Run `bash t026_host.sh "$bench"` from `tests/patient_portal` after the
base app check and companion setup. Confirm `t026_host` appears alongside
`frappe` and `open_practice` on the registry site only. Check that
`open_practice_portal_host_app` names `t026_host`. The test app supplies
its own `portal_site.py`. Leave the openPractice package untouched.

The worker and site switches for sign-in, invitations and the screen
remain independent. When enabled over HTTPS, these routes look for
`controller()`, `invitation_controller()` and `screen_controller()`
respectively in the selected app's `portal_site` module. The app must
be installed on that site and available on its bench. Existing sites
without the setting retain the bundled module lookup. A configured host
that is missing, invalid or uninstalled must never select a different
app. Run `test_portal_routes.py` for these cases.

Repeat the [seven journeys](#check-all-seven-journeys-with-existing-practice-members)
with fresh sites. Verify that the separate companion site retains its own
app list. See the [site binding results](security-review.md#separate-portal-host).
The synthetic package is for disposable sites only. A hosted owner must
supply a reviewed binding, the identity settings and practice policies.

In a fresh `--account-free` run, repeat the same visit, instructions and
billing values after a guest acknowledges the visit and before the guest
opens the payment form in another tab. Expect a single guest acknowledgment,
the same payable amount and one checkout on retry. Change the instructions
and confirm that the old visit link stops working. Revoke the payment link
and check that a replacement is necessary. Use
`Journeys.test_repeated_owner_snapshot_preserves_visit_and_payment` in
`test_workflows.py` for the corresponding SQLite regression.

### Site-controlled Keycloak entry

Use the isolated host from `tests/patient_portal/installed_browser.md`.
The package supplies `patient_portal.frappe_entry.PortalEntry`. A host
must supply the site check, verification settings, private configuration
reader, local landing method and view setup. Enable the [packaged methods](#use-the-packaged-portal-callback)
only on a disposable site. Leave staff signup and guest links as they are.

1. Start each [Keycloak journey](#keycloak-checks-by-journey) on a fresh
   site. Check the sign-in heading and link, HTTPS, no-store and
   no-referrer. Confirm that each successful return leads to the fixed
   portal screen. Check practice authorization on that screen separately.
2. In `--delivery-timeout`, stop the patient view after the write and before
   commit. The mobile browser must show **Sign-in unavailable** and a
   sign-in action. Check for a 403 without a redirect. The stored view
   count must remain unchanged. Check for zero pending and active grants.
3. Sign in again from that page. Expect one new view and no patient access.
   Present the assisted invitation. Confirm access stays on hold until
   independent staff verification. Count the interrupted return separately.

See the [installed entry results](security-review.md#packaged-portal-entry)
for the tested code, fixture revisions and remaining decisions.

### Repeat a guest task from another tab

Use the isolated setup in `tests/patient_portal/installed_browser.md`.
Use a new site for each row. Disable patient portal access and omit
patient accounts. Only the synthetic registrar signs in.

| Keycloak fixture | Browser journey |
| --- | --- |
| `--staff-only` | `--account-free` |
| `--split-clients --staff-only` | `--account-free` |
| `--split-clients --staff-only` | `--contact-window` |

1. Open each delivered guest link in a fresh browser context. Count
   requests from all tabs in that context, including the first navigation.
   Every request must go to the guest screen. Record counts only.
2. With arrival instructions visible, open the home page in a second
   tab in that same context and resume the task. Submit both open forms.
   Verify one guest acknowledgment for that version. Check that a later
   staff retry preserves the guest as the first person to acknowledge it.
3. Repeat with the payment form. Require one pending checkout and no
   posting or receipt before confirmation. Send the same synthetic
   confirmation twice. Refresh both tabs. Check that both report no
   payment due and that the ledger has one posting and one receipt.
4. Compare both client configurations. On the third site check link
   expiry, contact permission changes and visit start. See the
   [guest retry results](security-review.md#guest-retries-without-sign-in).

### Compare Keycloak client configurations

Use the same code and four synthetic identities on two new sites for
the [independent verification journey](#independent-patient-verification).
Run `--household` in the default configuration on the first site. Follow
**Separate registrar and patient sign-in on one realm** in
`tests/patient_portal/installed_browser.md` on the second site. Run
the full patient-first journey and the interrupted delivery journey
with separate clients on two more sites.

Check the client and exact return requested at Keycloak, the completed
browser return and the subsequent Frappe outcome separately. Count a
return to an unavailable view as a completed sign-in only when Keycloak
sign-in succeeded. Exclude a callback that rolled back the patient view.
Keep both identity and service credentials inside the private fixture.

Compare the two household runs for the same user roles, staff and
patient browser outcomes, pending sign-ins, independent verifications,
prepared views, deliveries, payments, receipts and retained guarantor
assignment. Check the [client comparison](security-review.md#keycloak-client-comparison)
before choosing an integrated profile.

### Independent patient verification

On a fresh isolated site, run the four-user Keycloak household case
from `tests/patient_portal/installed_browser.md`. Give the second
registrar patient read and guarantor verification duties. Keep invitation
and communication permissions off for this person during these steps.

1. Have the first registrar send an invitation. The patient signs in
   and presents it. Check that the patient still cannot open the record
   and that the second registrar cannot open the verification view.
2. Add the practice’s portal verification grant in this office. The
   verifier should see one pending patient, the reference field, the
   in-person confirmation and **Activate access**. No address,
   invitation status, send or revoke action should appear.
3. Withdraw the grant while the form is open. Submit the form and
   check for 403, one pending sign-in and no activation.
4. Restore the grant. Reload, compare the reference in person and
   explicitly confirm identity. Check for a single proof attributed
   to the second registrar and an empty list. Withdraw the grant
   again and check that the verifier loses the view.
5. Continue the [invitation handoff](#invitation-handoff-between-registrars).
   The second registrar issues the other adult’s invitation and the
   first registrar verifies that adult. Check both actor references
   against their respective patients.

See [verification results](security-review.md#independent-verifier-results).

### Invitation handoff between registrars

Use three fresh sites with the private Keycloak and SMTP fixtures in
`tests/patient_portal/installed_browser.md`. Run the patient-first,
household and delivery-timeout journeys. The ordinary registry build
leaves these invitation controls off.

1. Check that [Flutter search and detail](#invite-from-flutter-registry-search-and-the-current-patient-record)
   agree on the status after issue, replacement and revocation.
2. In the household journey, sign in as two staff members and two adults
   who share an email address. Give the second registrar read and
   guarantor verification duties first. Confirm invitation status is
   unavailable until the practice grants both invitation and contact
   resolution authority for this office.
3. Have the second registrar preview the invitation. The first registrar
   should see its current status. Attempt to confirm from the first
   registrar using each displayed revision. Both attempts must stop
   without sending. Only the issuer may complete this confirmation.
4. Confirm, dispatch and repeat dispatch as the issuer. Check one message
   for the second adult. Require fresh verification by the first registrar
   before access. Compare both roster identities with the protected audit.
5. Withdraw the second registrar’s invitation and contact authority.
   Check that invitation status is unavailable again and that the
   separately granted patient read still works. Check recovery from
   delivery interruptions on the third site.

See [two-registrar results](security-review.md#two-registrar-invitation-results).
Use the private test endpoint only for isolated acceptance.

### Installed Keycloak callback for PP-01 and PP-02

For the December 20, 2026 UTC rehearsal, the code revision was
`75bf2d29e2e77d98406ef6b22cfebcbe79e6792c`. Use the matching
`tests/patient_portal/installed_browser.md` instructions for Keycloak,
the installed companion and the disposable mail receiver. Run the
patient-first journey once on each fresh isolated bench.

| Browser user | Sign-ins | Expected practice result |
| --- | --- | --- |
| Granted registrar | 1 | Search and detail share invitation state and verification decisions. |
| First patient | 2 | Await independent proof, open the record, lose access on revocation and sign in again for assisted recovery. |
| Second patient | 1 | The shared delivery address gives no access to the first patient's record. |
| Other practice registrar | 1 | Sign-in succeeds and the practice denies the record request. |
| Facility member without a grant | 1 | Sign-in succeeds and the practice denies the record request. |

Require six HTTPS callbacks in five browser contexts. Check that the
returning subject matches the first identity when Keycloak requests only
the password. Verify an old proof cannot activate a replaced or expired
invitation. On withdrawal of the contact permission, stop dispatch.
Check the assisted replacement and the original guest links separately.
Read only aggregate mail, audit and callback counts.

See the [installed results](security-review.md#installed-keycloak-results)
for the exact coverage. No shared realm or public routes are required to
repeat this isolated run.

### Keycloak checks by journey

Use code `1c058e0eb69599150d49be759193ddbdce00de72`.
Follow `tests/patient_portal/installed_browser.md` on a fresh disposable
site for each row. Use the private HTTPS callback with synthetic subjects.
The setup flag selects the realm. The bridge flag selects the browser task.
Count completed Keycloak callbacks separately from payment confirmations.

| Realm setup | Bridge flag | Expected sign-ins |
| --- | --- | --- |
| `--household` | `--household` | Two per adult, one registrar and one independent verifier |
| Default | `--delivery-timeout` | One registrar and one patient |
| Default | `--installed-healthlinc --patient-first` | Six across the five users above |
| `--staff-only` | `--account-free` | One registrar |
| Default | `--no-healthlinc` | One registrar and one patient on each of two sites |
| Default | `--cancellation` or `--claim-rehearsal` | One registrar and one patient per run |
| Default | `--idle` | Two registrar and four patient sign-ins |

For the shared address, verify the second adult cannot open a record
before independent proof. Check the verifier and the registrar are
different people in the registry audit. Revoke the second adult’s
access, then read the guarantor relationship again.

For recovery, simulate a failed invitation from patient details and
another from staff search. Check both show stopped, the inbox stays
empty and staff can verify a new in-person handoff. On the two
companion tests, omit the destination on one site and use `/intake`
on the other. Confirm both practice phone numbers remain available.

See [shared address and invitation recovery](security-review.md#shared-address-and-invitation-recovery)
for the isolated results and remaining integration checks.

### Facility assignment in an open Keycloak session

On the local candidate at `972b40599107f7d329cbcce2c37a91769d27deb3`,
use the same installed patient-first run. The control process owns the
synthetic membership. Keep the facility browser tab open throughout.

1. Sign in without a practice grant. Verify HTTP 403.
2. Assign only the North ALF roster in practice A. Reload the original
   tab. Expect HTTP 200, one roster alias and no patient or staff forms.
   Exclude the other site, organization and practice. The registrar from
   another practice must still receive HTTP 403.
3. Withdraw membership. Reload the same tab and verify HTTP 403 and no
   roster entry. Verify one roster disclosure in the practice journal
   for the correct viewer and the one synthetic subject.
4. On a separate site, repeat the account-free visit and payment tasks
   with the registrar as the only Keycloak user. Verify no portal accounts
   for patients or facility staff and no facility disclosure.

See the [installed facility results](security-review.md#installed-facility-membership).
The private test callback and roster fixture stay on the disposable sites.

### Installed portal sign-in adapter

On local code `1dcdda9fbda69e0eb1b701d6ce3beeab20785ea6`, repeat the
[installed Keycloak callback](#installed-keycloak-callback-for-pp-01-and-pp-02)
and [facility assignment](#facility-assignment-in-an-open-keycloak-session).
Use the matching disposable site instructions in
`tests/patient_portal/installed_browser.md`. The exercise requires both
the five-user site and an independent site with only a registrar.

- Verify the installed source includes `patient_portal/frappe_login.py`.
  The application owns sign-in and rechecks the local identity link.
  Use the private test entry point only on the disposable site.
- Run `python -m unittest discover -s tests/patient_portal -p test_frappe_login.py`
  with the application installed. Confirm the host configuration stays
  bound to the sign-in and the resulting session. The adapter establishes
  no patient binding or practice grant.
- Check that the original and assisted patient visits use the same verified
  subject, that the current facility assignment controls each roster read
  and that both guest tasks remain available with enrollment disabled.

See [adapter results](security-review.md#installed-portal-sign-in-adapter).
These results do not authorize a hosted callback or select a deployment client.

[T026 scenario evidence](#t026-scenario-evidence)

[T026 database setup and replay](#t026-database-setup-and-replay)

[T026 full idle interval](#t026-full-idle-interval)

[Invitation delivery timeout](#invitation-delivery-timeout)

[PP-07 installed web fallback](#pp-07-installed-web-fallback)

[PP-01 and PP-02 invitation email receipt](#pp-01-and-pp-02-invitation-email-receipt)

## Independent visit tools

Use the [visit-help contract](contracts/visit-help.md) and a confirmed synthetic appointment. Test the Mountain time zone across daylight-saving transitions, explicit download, a neutral calendar entry, separate scheduling and billing phone actions, and the HealthLinc destination with the app absent. For the test fallback, intercept the configured HTTPS destination and verify the outgoing request and that the original portal remains usable. Use synthetic phone numbers and an opaque calendar UID.

After the owning interfaces are accepted, repeat against a scoped patient session and the scheduler's projection. Verify denied direct downloads, live practice help when scheduling or billing is unavailable, and HealthLinc app association and fallback on the configured domain. [Integrated task list](tasks.md)

## Synthetic acceptance evidence

At code `dd5c3b55b7d25d5b4df66cc7ccf654d218872aef`, the Python calendar and Flutter widget tests first failed because the renderer and controls were missing. Review caught Python 3.10 compatibility, so the renderer now uses the standard `timezone.utc` API supported there. The passing suite ran five calendar tests on Python 3.10.22 and four Flutter widget tests, passed Flutter analysis, and built the browser fixture from the pinned Flutter 3.50.1 source. [Exact CI run](https://github.com/opensoft/openPractice-code/actions/runs/47772439107/job/146471774840)

- Chromium at a 390-pixel viewport activated the download by keyboard and saved `appointment.ics` only after activation. The file contained a neutral appointment title, the exact instant, the appointment time zone and the fixture's public clinic label.
- Both practice phone actions stayed visible when the appointment and HealthLinc configuration were absent. The widget tests also exercised separate phone actions and an announced download failure followed by a successful retry.
- An app-free Chromium session opened the configured synthetic HTTPS fallback after action. The request had the exact destination and carried no referrer, cookies or authorization. The new page had no opener, and the original practice help stayed available.

The refreshed review at code `b7b541cdd72ae85eaeaa7f5a22e75b1dbd6c6d2a` repeated the Python 3.10.22, Flutter and Chromium suite against the current registry candidate. The focused widget cases verified that a formatted scheduling number and an unformatted billing number produce the intended `tel:` destinations. A configured HTTPS fallback remained available, and values with spaces, control characters or backslashes were refused. [Updated acceptance run](https://github.com/opensoft/openPractice-code/actions/runs/47795646163/job/146548617757)

The independent suite passed again after checkout of the merged registry candidate `cb27357c01b5bbe5dc0aa53c124b9b9645d7ff71`. Five Python 3.10.22 calendar tests, pinned Flutter analysis and widget tests, and the Chromium fixture passed. Chromium exercised keyboard activation of the neutral calendar download, practice help and the configured HealthLinc fallback without forwarding credentials. [Exact candidate run](https://github.com/opensoft/openPractice-code/actions/runs/47891729818/job/146883487651)

### Keyboard retry and download announcements

A Chromium run on the previous candidate reproduced a failed keyboard retry after the calendar endpoint returned HTTP 503. Code PR #54 keeps the download control focusable while the request runs and retains the existing guard against duplicate requests.

At a 320-pixel viewport the corrected browser fixture navigates with Tab and Enter. It observes the preparing, failure, and success text in the browser's polite live region. Pressing Enter while the first request is pending leaves one request in progress. Pressing Enter again after the failure saves one neutral `appointment.ics`. Tab then reaches the scheduling and billing phone actions and the configured HealthLinc link. [Code PR #54](https://github.com/opensoft/openPractice-code/pull/54) · [Status message guidance](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

The pinned CI run passed seven calendar tests on Python 3.10.22, Flutter analysis and widget tests, and Chromium on code `3f0e29406d4a76c75d2da1aba27c991f3125e104`. The screen-reader evidence here covers the browser's roles, focus, and live-region output. Integrated acceptance still calls for testing with assistive technology. [Portal CI](https://github.com/opensoft/openPractice-code/actions/runs/47930593965/job/147017642447)

Code PR #54 merged the identical tested tree into the registry candidate at `00912a3cee413626426757877d0ce92392f7dc3f`. The scheduling regression and disposable PracticeLab browser checks passed on the reviewed tree. [PracticeLab CI](https://github.com/opensoft/openPractice-code/actions/runs/47930593938)

### Visit availability changes during a calendar download

The Flutter widget regression reproduced a calendar save after the appointment became unavailable and was restored. Code `9cd462392ed6315fa2da23e1601304abf58beee9` discards the pending attachment when the visit action is cleared or replaced. The restored visit starts a new request while the old request is still pending. The old response saves nothing and leaves the new request's announcement intact. The new response saves exactly one attachment. Flutter analysis, five widget tests, seven portable calendar tests and local Chromium passed. [Code PR #66](https://github.com/opensoft/openPractice-code/pull/66) · [Pinned CI](https://github.com/opensoft/openPractice-code/actions/runs/47974748691/job/147169273384)

### Calendar retry when scheduling is unavailable

If a calendar request fails and the practice has no usable scheduling phone,
the portal announces **Calendar download failed. Try again.** The download
control keeps focus, and the configured billing phone action stays available.
A usable scheduling number keeps the scheduling option in the failure
announcement.

The focused Flutter test reproduced the missing retry-only announcement before
the fix. The corrected test and the other five widgets passed. The 320-pixel
Chromium fixture kept keyboard focus on download through the failure, saved one
attachment on retry and then reached the billing phone action by Tab. This is
independent PP-06 evidence. Integrated T026 remains pending.
[Code PR #73](https://github.com/opensoft/openPractice-code/pull/73) · [Python, Flutter and Chromium acceptance](https://github.com/opensoft/openPractice-code/actions/runs/48087380122/job/147551442072)

### Independent screen-reader rehearsal

On December 8, 2026, the synthetic visit tools from code
[4e9f5ca](https://github.com/opensoft/openPractice-code/commit/4e9f5ca2fae9fb87fd81f24f953b7a2896f50724)
ran in an isolated Linux desktop with Orca 43.1 and Chromium 156.0.8078.129.
The test used native keyboard events, a 390-pixel viewport, fixture phone
numbers, and a browser-intercepted HealthLinc destination. Orca captured the
speech sent for synthesis. [Orca debugging guidance](https://orca.gnome.org/debugging)

ACR run `cf4w` verified that Orca spoke the calendar button's name and role,
the preparing status, and the download error with its retry instruction.
A second Enter while the first request was pending left one request in progress.
The retry wrote one neutral calendar file. Chromium's download notification
spoke completion. Orca did not separately speak the portal's success message
during the browser's download notification.

The uninterrupted screen-reader journey remains unverified. Runs `cf4x` and
`cf4y` focused the calendar button but did not produce its speech output in
the fixture. Run `cf50` captured the button's generated utterance with audio
playback disabled but did not capture the preparing utterance. In run `cf51`,
the unavailable-calendar fixture let Tab reach Call scheduling, and Orca
identified it as a push button. The label appeared in Orca's speech generator
trace, but no emitted utterance followed. That run ended before the billing
control and HealthLinc fallback could be verified with Orca.

#### Firefox and Orca practice help

The same synthetic portal build from `4e9f5ca` ran with Firefox 153.8.0 ESR,
Orca 43.1, eSpeak, and a virtual audio device. The portal sources and tests
match those at `d7d4b29`. The rehearsal used OS keyboard input and read focus
from AT-SPI independently of the speech sent to the synthesis service.
[Fixture source](https://github.com/opensoft/openPractice-code/tree/4e9f5ca2fae9fb87fd81f24f953b7a2896f50724/apps/patient_portal) ·
[Orca web navigation preferences](https://help.gnome.org/orca/preferences_web.html)

- Run `cf56` focused **Call scheduling** with the calendar unavailable. Orca
  sent that label and button role to the speech service during the focus check.
  The run ended before verifying the next control.
- Run `cf57` confirmed speech on the plain HTML comparison button. Address-bar
  navigation failed to load the portal fixture. The next run used a keyboard
  link to open the fixture.
- Run `cf58` reached **Call scheduling**, **Call billing**, and **Open HealthLinc**
  in order with the calendar unavailable. Firefox needed two Tab presses to
  advance from scheduling to billing in that run. Orca spoke scheduling during
  its focus check. Speech for billing and HealthLinc appeared in the final trace
  after their focus checks timed out. The plain HTML comparison button received
  focus without recorded speech in the same run.
- Pressing Enter on **Open HealthLinc** in `cf58` attempted a connection to the
  configured synthetic fallback host through an isolated proxy. The run failed
  its timed speech assertions for billing and HealthLinc.

##### Live speech capture with the calendar unavailable

In ACR run `cf5b`, two fresh Firefox ESR and Orca sessions repeated the
synthetic practice-help path. The harness used Orca's customizations hook to
line-buffer its speech trace, then measured each announcement from the
corresponding OS Tab event. The browser accessibility tree confirmed the focused
name and role independently. The fixture build came from `4e9f5ca`. Its portal
source tree `11f74a4` and portal test tree `4093b06` match `d7d4b29`.
[Orca debug configuration](https://orca.gnome.org/debugging)

Both sessions announced the native comparison button and the link into the
fixture. With the calendar unavailable, both announced **Call scheduling**,
**Call billing**, and **Open HealthLinc** as buttons, in that order. Each of
the six portal announcements appeared 0.32 to 0.50 seconds after its Tab
event. Enter on **Open HealthLinc** attempted the configured synthetic
connection through the isolated proxy in each session.

##### Calendar retry and practice help in one screen-reader session

ACR run `cf5d` passed in Chromium 156.0.8078.129 with Orca 43.1, eSpeak and
the same line-buffered capture. The earlier run `cf5c` reached the calendar
button and generated its speech. Its assertion failed because the harness
compared words before removing Speech Synthesis Markup Language markers.

In `cf5d`, Orca announced the calendar button, preparation, and the failure
with retry and scheduling guidance after the fixture returned HTTP 503.
A repeated Enter during preparation issued no duplicate request. The next
Enter saved exactly one neutral calendar attachment with the synthetic visit
time and approved public location label. Chromium announced download
completion and the portal success message was present in its live region.

In the same session, Orca announced **Call scheduling**, **Call billing**
and **Open HealthLinc** as keyboard focus advanced after the retry. Enter
opened the intercepted HealthLinc fallback once in a new tab with no opener
and no referrer, authorization or cookie headers. Closing it returned to a
page where practice help was still available.

##### Calendar retry with no scheduling phone in Orca

ACR run `cf72` rebuilt the portal from registry candidate
`d1cbd125c452bfae4fa2c8acf8ca6b9650eb656e` using pinned Flutter 3.50.1 and ran
Chromium 156.0.8078.129 with Orca and eSpeak at a 320-pixel viewport.
The browser fixture tree was `8ec53dedf272a7ec67d4caa957fef31122c2ceae`.
The test tree was `4e0f70227e325cd088958f296bf5ef2ab37c3de8`.
[Exact portal code](https://github.com/opensoft/openPractice-code/tree/d1cbd125c452bfae4fa2c8acf8ca6b9650eb656e/apps/patient_portal)

With the scheduling phone unavailable, Orca announced the calendar button,
preparation and **Calendar download failed. Try again.** Focus stayed on the
download control. Repeated Enter during preparation sent one request. The
retry saved exactly one neutral calendar attachment, and the browser
announced download completion. Tab reached **Call billing** and
**Open HealthLinc**, and Orca spoke both labels. The configured synthetic
fallback opened once without credential or referrer headers.

The prior run `cf71` captured the correct spoken error but stopped when
Flutter had already cleared the live-region DOM node. The completed run
observed the live-region change as it happened and verified speech separately.
Read the receipt with
`az acr task logs --registry acropensoftxfactoryqa --run-id cf72`.

T026 still needs the accepted owning appointment authorization, the configured
HealthLinc site with and without the installed app, and the integrated staff,
patient and guest paths.

Keep these variations in the integrated screen-reader test matrix under T026.
The pinned Flutter 3.50.1 analysis and five widget tests passed, and all seven
portable calendar tests passed.

The hosted acceptance must run the real appointment authorization and the configured HealthLinc domain with and without the installed app. Use the [CI workflow](https://github.com/opensoft/openPractice-code/blob/dd5c3b55b7d25d5b4df66cc7ccf654d218872aef/.github/workflows/portal-visit-tools.yml) to rerun the synthetic checks.

## HealthLinc QA destination preflight

On December 8, 2026, a fresh signed-out Chromium 159.0.8154.6 session with
Playwright 1.65.2 opened the HealthLinc QA web route listed by Tenant
`0fa94e1a7e045f265ae2ab1a8b876840a9c59d04`. The exact HTTPS URL returned
200 without redirecting. The browser displayed **Your health intake** and
the sign-in link. The initial GET carried no Referer, Authorization or
Cookie headers, and the response specified `Cache-Control: no-store, private`.
The check used signed-out navigation without form submissions.
[QA directory configuration](https://github.com/opensoft/Opensoft-Tenant/blob/0fa94e1a7e045f265ae2ab1a8b876840a9c59d04/gitops/azure/practicelab/overlays/qa/frappe-index.html) ·
[HealthLinc QA web route](https://healthlinc-qa.opensoft.dev/intake)

The standard iOS and Android association URLs both returned HTTP 404.
The root-level Apple association URL also returned 404. HealthLinc main at
b8e7377 contains the Frappe web app. The HealthLinc owner needs to confirm
the intended portal landing URL and supported app launch. A native iOS or
Android link needs the matching signed app and domain association.
[HealthLinc app source](https://github.com/opensoft/HealthLinc/tree/b8e73774b20a9caf5e962a51a830b3ffd1a5a714)
[Apple associated domains](https://developer.apple.com/documentation/xcode/supporting-associated-domains) ·
[Android App Links verification](https://developer.android.com/training/app-links/configure-assetlinks#publish-the-json-verification-file)

The QA route is a reachable browser fallback candidate. T026 still needs
an end-to-end click from the configured portal, return to the same portal
session, and a test of the supported installed-app behavior. Capture a
credential-free request and verify the original portal tab remains usable
with and without the app. HealthLinc intake and
gateway account linking remain owned by their separate interfaces.

## Practice disablement and recovery in the isolated fixture

Use the [patient journey contract](contracts/patient-journeys-v1.md) and
the synthetic SQLite site only. From the code root, run the recovery
check with Python on a system with IANA time zone data.

```sh
PYTHONPATH=src python3 -B -m unittest discover -s tests/patient_portal -p test_recovery.py
```

The test uses a disposable database and a new interpreter for each step.
It changes only the synthetic practice flag. Keep the site, raw links,
and simulated processor data inside the fixture.

1. **Establish the baseline.** Confirm both practices are enabled, each
   has an enrolled patient, and a third patient has valid guest links
   without an account. Save the visit, calendar, statement, ledger and
   ordered audit baseline. Keep an invitation awaiting dispatch.
2. **Pause access for practice A.** Use the fixture's conditional switch
   from enabled to disabled. Require exactly one changed practice, then
   reopen the same database. A process exit before commit must leave the
   prior state intact. Verify practice B remains usable. Practice A must
   hold sign-in, existing protected requests and new invitations. A
   queued dispatch attempted now must stop without delivery.
3. **Continue guest care.** Use the original visit link and acknowledge
   once. Check the payment link independently. Start checkout, reopen
   the fixture and check that payment still shows as pending. Supply the
   matching synthetic processor confirmation once. Expect one receipt.
4. **Restore practice A.** Interrupt the first enable attempt before commit
   and verify A is still paused. Commit the scoped enable change and
   reopen the same site. Sign in again and compare the original visit,
   calendar details, statement bytes, balances and full prior audit rows.
   Retry staff assistance and processor confirmation. Confirm the guest
   actor, single acknowledgment, single receipt, zero guest balance and
   stopped invitation are unchanged. Do not reissue an invitation as a
   side effect of enabling access.
5. **On a mismatch**, stop the rehearsal. Record the revision, failed
   phase and counts, omit patient details and links, and refer differences
   to the practice or billing owner before repeating with a fresh fixture.
   Do not replay a charge or reset an existing site.

This exercise covers the isolated service. A deployed practice needs
its own accepted operator control and integrated recovery evidence.

## Isolated staff, patient and guest matrix

Brett approved the isolated policies in [Patient journeys 1.0](contracts/patient-journeys-v1.md).
The December 18 operator run used `68897ca` on `8cd1fe5` and contract
`77826a2`. Use a temporary synthetic site, Python 3.12 and cached
Playwright browsers. From the code root, run only on loopback.

```sh
export PYTHONPATH="$PWD/src:$PWD/tests/patient_portal"
python3 -B -m unittest test_workflows test_calendar test_recovery
python3 -B tests/patient_portal/browser_acceptance.py
```

The executable rehearsal uses `src/open_practice/patient_portal/workflows.py`
and `views.py`. The fixture and tests are under `tests/patient_portal/`.
Do not route this adapter to a live service. It has no installed route.

| Cases | What the operator verified |
| --- | --- |
| T009–T012 | Staff list and detail share an invitation action. Separate sign-ins, independent identity proof, shared contact, changed destination, expiry, recovery, reissue, revocation and direct denial preserve scope. |
| T016–T017 | Capacity spans locations and remote visits. A failed move preserves the booking. A declined cancellation remains confirmed. Acknowledgment and calendar reads require the current visit. |
| T018–T020 | Unavailable balances differ from authorized zero. Only the currently authorized issued version is available. Pending checkout and repeated processor confirmation preserve one payment and one receipt. |
| T023–T025 | Two purpose-specific guest forms work without enrollment while portal sign-in is off. Staff assistance, refresh, changed details, expiry, revoked access and stale tabs retain the correct task and balance. |
| T026 partial | Chromium 159 and Firefox 159 each ran keyboard and emulated touch at 320 pixels. Four enrolled and four unregistered journeys covered 224 successful responses, 24 expected refusals and 12 downloads. All 24 contexts closed. |
| T027 | The separate restart fixture uses two practices and ten fresh processes. Both interrupted changes rolled back. Records, prior audit, one guest acknowledgment and one receipt survived restoration. |

The service suite passed 19 checks. A network-disabled run also passed
seven calendar checks. A subsequent run with `test_recovery.py` passed 27
checks. The [security review](security-review.md#isolated-patient-workflows)
identifies the scope and remaining owner checks. The December 18 browser
receipt set has SHA-256 manifest
`ab2fd863ebf657e3f050bad2b2818f5857cd93b9a584d005e7b974837dbf7aca`.
The restart test has SHA-256
`4af1355bc31c30ccbb45a449ec2107ee866a7803d14627f9599f40c5cd552340`.

Orca reached 18 control labels and three checked messages, with intermittent
first-field speech requiring reverse navigation. Guest action messages
were spoken, but refresh states required line reading. Keep T026 open for
reliable forward speech, physical devices, supported HealthLinc launch
and fallback, and the full installed owner matrix. T028 requires reviewed
release pins and smoke evidence. Facility acceptance is separate.

## Appointment and browser follow-up

On `48f1394` under `8fbc415`, the network-disabled rehearsal passed 31
tests, including the restart test and four new appointment cases. When
a selected time fills, staff assistance remains available. After a lost
slot, the patient sees that the original remains booked only if the
owner confirmed that state. A pending cancellation stays visible.

The operator repeated the enrolled and guest browser matrix. In each
of Chromium and Firefox with keyboard and emulated touch, the signed-in
portal opened an intercepted synthetic HealthLinc URL in a new tab.
The fixture returned HTTP 200 and then 503. Each time the original
tab still refreshed the authorized visit. The destination received
no referrer, opener, cookies, authorization or fixture identity header.
The calendar action disappeared after revocation and refresh returned 403.
Both telephone links matched the synthetic practice without dialing.
No app was installed and no request reached HealthLinc.

A separate Chromium and Orca run produced speech for booking, a move
conflict, cancellation and help. Further first-field probes still
showed intermittent focus loss. Some refreshed messages required
line reading. Keep T026 open until supported device, application,
accessibility and owning-service checks are complete. This evidence
does not qualify a facility portal or a release.

### Keyboard help and transport

The isolated run on `a053724` under `8fbc415` passed 34 tests with networking
disabled. Orca spoke and retained focus on the first field in eight of
eight trials. The initial announcement omitted the help link label. It
was spoken when navigating back. Check discoverability on supported devices.

A fresh run on the same code with spec `15bd4ed` verified four combinations
of Chromium and Firefox with keyboard and emulated touch at 320 pixels.
In each combination, run one enrolled and one unregistered journey. Activate
the help shortcut as staff, patient and guest, then return to the form.
All 12 shortcuts worked. Eight intercepted HealthLinc navigations covered
success and temporary failure. The original page remained usable, then
denied access after revocation. No real app or external route was used.

The same eight journeys ran over a test-only Playwright bridge to the
loopback HTTPS adapter. The Python client verified the certificate, host
and TLS 1.3 on 36 reads and 212 posts. There were 224 successes, 24 expected
denials and 12 downloads. Each response carried private no-store and
same-origin referrer policies. No system trust change was made. T026
still needs the supported installed owner integrations, browser transport,
physical accessibility and real app launch, fallback and return. T028
still requires reviewed pins, integrated smoke and release disposition.

### Registry invitation acceptance

For `28bce16`, the combined run under `15bd4ed` passed 121 tests but
omitted the portal restart test. Both suites use the name
`test_recovery.py`. Run them in separate interpreters to avoid loading
the registry module twice. The separate portal check found a missing
contact resolver when the fixture reopened an existing database.
The follow-up run under `485decf` verified the same source archive
`c861549bd33ddf1c371371b25a4793e8465aa3cbf07cb483e7682c818643c42d`.
Use both staff entry points. Confirm the destination, then recheck a
linked hold, a changed contact and a missing patient role. Restore the
original state after each stop and try again. Verify the patient still
needs separate staff verification after a fresh invitation.

In four Chromium and Firefox combinations the test-only HTTPS bridge
carried 80 invitation requests. All 12 retries of stopped attempts were
refused. Four new invitations reached the in-memory sink, with no
external messages. The same build repeated the 248-request protected
and guest matrix with 12 downloads. Only the invitation suite used
the registry adapter. The standard journeys used their existing synthetic
email adapter. Preserve both distinctions in T026 and T028 evidence.

### Separate recovery checks

Test-only commit `b2390cb21e9f8b57857f4efc323d5c3484cc7bb5` reuses the
normal contact resolver on reopen without replacing saved records. The
application source is unchanged from the independent review on `28bce16`.
Under `485decf`, separate runs passed 34 portal and 88 selected registry
tests, including one portal and 17 registry recovery tests. Ten processes
replayed disablement, re-enablement and interruptions. The final read
retained 33 audit events, one acknowledgment, one checkout and one payment.

The browser transport replay on the same archive under `3ad94c1` matched
all 80 invitation requests and 248 standard requests. The same integration,
device and release exclusions apply. T026 and T028 remain open.

### Account-free registry checks on 405524b

The separate suites under `485decf` passed 34 portal and 102 registry
tests, including both recovery modules. Reuse the same archive under
`99f5893` with the portal disabled and no account. Exercise arrival by
email and payment by text. Change one channel at a time, try the old
link after restoration and verify that the other channel still works.
Simulate two processor callbacks and verify one posting and one receipt
per journey.

Across keyboard and emulated touch in Chromium and Firefox, the registry
guest run used 132 requests. The invitation regression used 80 and the
standard matrix used 248. The Python HTTPS bridge verified 420 successes,
40 expected denials and 12 downloads in total. No external message or
payment was sent. The help shortcut reached two links for guests and
three for signed-in patients and staff. The eight intercepted HealthLinc
returns covered protected access only.

Keep T026 open for installed services, cross-store coordination, real
browser trust, audit and outage behavior, physical screen readers and
supported HealthLinc installation and fallback. T028 still requires
reviewed pins, integrated smoke and release disposition.

### Registry history and local browser trust

The isolated candidate `53721baf7076d906f79a544d49eb4fc1557c2e8a`
was tested against `dec90991ea07582a37683fa055d08f5a61a6f930`.
Keep the clinical, facility and live service boundaries separate.

Start with a synthetic patient on the disposable Frappe 16.65.0 registry.
Confirm an invitation, revoke and restore the staff grant, then verify that
the original attempt stays stopped. With portal enrollment disabled,
issue one arrival link by email and one payment link by text. Apply and
lift the applicable delivery restriction before the next read. Refuse
the earlier attempt, preserve the other channel and allow a new authorized
attempt. Confirm a payment twice and verify one posting and one receipt.
Check the audit anchor again on a new registry connection.

The installed registry used MariaDB. The synthetic portal used SQLite
in memory. The fixture reported 20 additional registry events, 21 local
portal audit rows, one acknowledgment, no patient account and no external
message. All scoped resources were removed. The focused suites passed 35
portal and 115 registry cases. A separate overlapping backend suite passed
1,156 checks with no skips. It included the legacy reader regression that
failed on `c4e04d3`. Run the two recovery modules separately.

Use the static title to identify the first help link. With Chromium and
Orca on a 320 by 740 virtual display, initial guidance and return to the
link both succeeded on six entries. Forward navigation announced 21
controls and five statuses. Guests reached only the two practice phone
links. Staff and patient views also offered the HealthLinc link.

In a disposable browser home, trust only the temporary test issuer for
the loopback rehearsal. Require normal certificate checks, TLS 1.3 and a
secure context. Chromium verified twelve session entries using keyboard
and emulated touch. A separate HTTPS bridge recorded 420 successful
requests, 40 expected denials and twelve downloads across Chromium and
Firefox. These browser results cover the synthetic adapter. The installed
registry check used a separate Python fixture.

Keep T026 open for installed authenticated routes, coordinated writes,
recovery and audit through those routes, owner service integration and
outages, delivery, payments, documents, supported HealthLinc launch and
fallback and physical accessibility checks. T028 requires the release
disposition, reviewed assembly pins and an integrated smoke run.

## Installed guest transaction recovery

Use the code leg's `tests/patient_portal/installed_recovery.md` instructions
on a disposable, seeded Frappe 16 registry bench. Keep the delivery sink
in memory and use only the two synthetic bills. The site flag and separate
registry audit anchor must be present. Start each run on a new site.

On 2026-12-19 UTC, code `f5c98bf722cc5fccd6a8ca59d51d9c32a3347f87`
passed the following checks on Frappe 16.65.0 with MariaDB. The test
installs 15 InnoDB tables on the temporary site for the fixed portal projections.
Registry writes and portal commands use the same database connection.

| Interruption | Required result after reconnect |
| --- | --- |
| Before committing a held text delivery | The staged registry hold, portal revocation and audit changes all roll back. |
| After commit, before publishing the registry audit checkpoint | The hold and revocation persist. Detect the unpublished tail. Replay the checkpoint twice and verify unchanged counts on the second replay. |
| Before committing the simulated payment | The bill retains its full balance. No new posting, receipt or payment audit entry remains. |
| After commit, before returning the receipt | Retry the same processor event. Return the original receipt with no additional posting, document or audit entry. |

A separate failed commit released no staged visit message. Two
acknowledgments produced one record. Two distinct bills produced two
postings and two receipts. All 35 portal and 115 focused registry tests
passed from the local commit.

These are command-level results. Repeat the interruption and replay
checks through the installed authenticated routes with owner services
and delivery connected. T026 and T028 remain open.

## Installed portal browser rehearsal

For local code `faa4e38f48e8b078ba4a7e47f88731c94f88b64b` run
`tests/patient_portal/installed_browser.md` on a fresh Frappe 16.65.0
acceptance site. Use the normal Frappe login for the synthetic registrar
and a different authenticated user for the simulated HealthLinc subject.
Use separate signed-out browser contexts for arrival and payment.

- Verify the other practice and withdrawn staff authority receive no
  record. Restore the grant and confirm an invitation. Before commit,
  interrupt dispatch and check the inbox is empty. After commit, interrupt
  the response. Read the same sealed delivery twice before acknowledging it.
- Present the invitation. Check protected data stays unavailable until
  staff complete the in-person verification step. Book another appointment,
  request cancellation and check it remains pending until staff decide.
  Download the calendar for the remaining visit.
- Apply a text restriction. Check the registry hold and portal decision
  roll back together on an early interruption and persist together when
  the confirmation is lost. Lift it, disable the portal and complete the
  separate guest tasks. Confirm a single acknowledgment after refresh.
- Check a failed checkout leaves no pending transaction. Recover a
  committed checkout, observe pending status, then submit the matching
  simulated processor event twice outside the browser. Check one receipt
  and one payment. Enable access, download the receipt, then revoke access
  and verify the independent guest acknowledgment remains visible.

The 2026-12-19 UTC rehearsal checked 42 successful pages, 5
expected denials and 7 deliberate service interruptions.
Chromium checked TLS 1.3 using the disposable issuer with normal certificate
verification. The run used keyboard and emulated touch. A separate site
passed the four process-interruption checks with the same table adapter.

## Installed Session Desk and patient portal

Use local code `f9e1153f2d3fb13d790dcbc0f5034229de1039b0` with
`tests/patient_portal/installed_browser.md` and the matching acceptance scripts.
The isolated bench used the Frappe 16.65.0 image
`sha256:68ac007abbde8768c5213fd66a539ab272c51f08b90b3643be3dd011cb9e6e8e` with the
candidate app source installed before migration. The Flutter staff bundle
`main.dart.js` had SHA-256 `bf359ed4286dcd404b5981bf19827f1d70b7b99e33771806685355b2a0a9cc8f`.
The test runner adds the temporary portal endpoint only in the test container.

1. Sign in as the synthetic patient and complete staff verification in
   separate browser contexts. Load the existing booking in the registry
   staff app. Verify the practice, clinic and clinician.
2. Withdraw the clinician designation before the patient submits. Confirm
   refusal without a booking. Restore it, roll back an interrupted booking
   and retry after losing the success response. Compare the portal thread,
   linked Desk ID, clinician, date and time after a fresh staff page load.
3. Interrupt a move before commit. Confirm the original remains. Commit
   the move to 11:00. Check the same portal thread and the new active Desk
   occurrence. Retain the old occurrence as cancelled history.
4. Request cancellation. Verify the appointment still occupies the staff
   schedule. Withdraw scheduling permission and check approval fails.
   Restore permission and approve once. Submit the old staff check-in
   and expect HTTP 409. Reload the staff schedule and confirm only the
   original 09:00 appointment remains. Check cancelled history in the portal.
5. Repeat the guest tasks. Verify one acknowledgment, payment and receipt.
   Use a separate site for the process-exit and audit recovery cases.

The 2026-12-19 UTC local run passed with 48 successful portal
responses, 7 deliberate refusals and 10 injected
service interruptions. The staff API checks are separate from these counts.
The committed source passed 41 portal tests, 1,039 registry tests, 26 Session
Desk tests, 80 billing tests and 11 staffing checks. The 115 focused registry
tests overlap the registry suite. No hosted site or external service was used.

## Independent staff bookings and simultaneous moves

Test 16, PP-03 and T026. Use local code `f0e006d7ebda69a3d2216f74b17e254391dbffaf` and follow
`tests/patient_portal/installed_browser.md` on an empty two-practice bench.
The disposable site used Frappe 16.65.0 with this app source installed before
migration and Chromium 156.0.8078.149. Set the pilot practice explicitly
before starting the two web workers. This check uses standard 15-minute visits.

1. With the registry staff API, book the 09:00 clinic visit and submit the
   same request again. Expect one occurrence and no portal visit before
   invitation. Verify the patient and open the schedule. Check that the next
   appointment, linked record and Flutter staff schedule agree. Repeated
   reads must create only one link.
2. Request cancellation of the separate 11:00 visit. Have staff book the
   same clinician for another patient at 11:05 by telemedicine at North ALF.
   Expect a conflict while review is pending and success after approval.
3. Queue a staff booking at 12:05 and a patient move to 12:00 behind the
   practice lock, in that order. Wait until both requests are blocked.
   Release the lock. Verify that staff keep 12:05, the portal removes the
   conflicting offer and the patient's original 09:00 booking remains.
4. Reverse the order at 13:00 and 13:05. Drop the patient response after
   commit and repeat the original form. Verify a single 13:00 replacement
   on the original thread, no 13:05 visit and a conflict on replay of the
   stale 09:00 staff request.

5. Refresh the original arrival link after the move. Expect HTTP 403. Send
   a fresh link through the local inbox and verify that it requires a new
   acknowledgment. Revoke portal access, confirm the protected view is
   unavailable and complete the current guest task once.

Both orders passed locally. Two portal threads had four history entries.
The browser recorded 57 successful portal responses. The code
passed 45 portal, 1,039 registry, 26 Session Desk, 80 billing and 11 staffing
checks. The 115 focused registry tests are included in the registry suite.
The other patient's two ALF appointments remained separate. The installed
recovery suite also passed on a second fresh site. The shared app manifest
had SHA-256 `4a2da6e22319d9d0cde573008c96fdbaefea19dc4dba9febc9966a2f1f6c5388`. Both temporary sites were removed.
T026 and T028 remain open.

## Unavailable balances, revised statements and payment confirmation

PP-04, PP-05 and PP-08. Local synthetic code `60a854ba81e133360be64c13edb09a7907f6e567`
adds acceptance fixtures and browser checks to the application at
`f0e006d7ebda69a3d2216f74b17e254391dbffaf`. Follow `tests/patient_portal/installed_browser.md`.
The temporary owner publishes its rows through an updatable MariaDB view.
It can withdraw the entire feed while retaining both source rows.

1. After verification, check that the portal shows only the authorized
   $15.40 and its single-patient statement. Download the existing statement
   twice. Compare the issue record before and after.
2. Withhold the billing feed while the page is open. Try the old download.
   Expect refusal. Reload the portal and check that billing offers help
   without showing a dollar amount. The schedule must still work.
3. Restore the feed and have the synthetic owner issue a corrected $12.75
   statement. Use the old download form and both the patient and guest
   payment forms before issuing a new payment link. Check that all three
   requests fail and no checkout exists. Download the corrected statement.
4. With the portal disabled, start guest checkout and interrupt the response.
   Refresh to see pending. Enable protected access. Confirm the balance is
   still $12.75, the receipt is absent and the patient action reuses checkout.
   Confirm the same event twice. Check one posting and one receipt. Verify
   an authorized $0.00 balance, unchanged statement bytes and issue history.

The isolated Frappe 16.65.0 run passed. Chromium 156.0.8078.149 returned
68 successful portal responses, 12 expected refusals
and 11 planned interruptions across the whole journey. The
independent staff booking and concurrent moves also passed. A second
installation matched the 400-file application manifest
`4a2da6e22319d9d0cde573008c96fdbaefea19dc4dba9febc9966a2f1f6c5388` and passed four interruption cases.
The two temporary sites were removed. T026 and T028 remain open.

## Visit preparation, practice help and HealthLinc fallback

PP-06, PP-07 and PP-08. Local synthetic code `93be4977d5fdc16ce156e734990f2e8ee6535663`
extends the installed browser checks on the same application source as
`60a854ba81e133360be64c13edb09a7907f6e567`. Use the disposable Frappe 16.65.0 setup in
`tests/patient_portal/installed_browser.md`.

1. At a width of 360 CSS pixels, open the verified patient's account.
   Confirm initial focus on **Skip to practice help** and its description
   by the status region. Use Enter and Tab to reach the two labeled phone
   links in order, then **Open HealthLinc**. Verify both telephone targets.
2. Launch with Enter. Intercept the fixed synthetic URL in the test
   browser and serve a local web fallback. Repeat with touch, returning a
   simulated 503. In both cases, keep the original visit and scheduling
   assistance available. Refresh the schedule and verify the clinic and
   arrival instructions. Download the existing calendar entry.
3. Repeat an acknowledged guest task from the patient page. Confirm one
   completion for the version, the original guest actor and polite status
   markup. After a move, complete the new version separately. Revoke portal
   access and repeat the keyboard checks for both practice phone actions.

The run passed with Chromium 156.0.8078.149. It repeated the staff and
patient booking races, statement correction and payment confirmation.
Across the complete portal run there were 70 successes,
12 expected refusals and 11 injected interruptions.
These counts exclude the intercepted HealthLinc destination. A separate
install matched the 400-file application manifest
`4a2da6e22319d9d0cde573008c96fdbaefea19dc4dba9febc9966a2f1f6c5388` and passed the recovery checks.
Both sites were removed. T026 and T028 remain open.

## Staff invitations and assisted recovery on the isolated site

PP-01, PP-02 and SC-001. Use code `cbdc3995e29b384a456beda5bb68ad3bce909351` with
`tests/patient_portal/installed_browser.md`. The two invitation entry
points are in the installed portal's staff list and patient detail view.
The separate Flutter registry screen supplies appointment readback.
Delivery goes to a sealed local inbox. Two synthetic patients share an
email address and authenticate with different test subjects.

1. Select **Invite to portal** from the list. Check the selected patient
   and masked email before confirming and dispatching. Verify sent status
   on the list and detail view. Present the invitation as the other member
   of the household. Without independent verification the record stays closed.
2. Reissue from the detail view. Verify that neither the prior invitation
   nor its verification reference can be used. On the replacement, select
   **Revoke invitation**. Check that both presentation and activation fail.
3. Freeze the test clock and issue another invitation. Present it at 86,399
   seconds. At 86,400 seconds expect expired status on both views and refusal
   of both the pending verification and a new presentation.
4. Withdraw email permission in the registry after confirmation. Dispatch
   must stop. A new preview must offer assistance with no additional delivery.
   Use **Assist in person** and the private test handoff. Require verification
   before the record opens. Check the used invitation cannot be reused.
5. Issue and revoke a new invitation while the verified account is signed in.
   Its existing record remains accessible. Use **Revoke access** separately.
   The protected record must now be unavailable.

The Frappe 16.65.0 and Chromium 156.0.8078.149 rehearsal passed locally.
The full run recorded 155 successful portal responses, 24
expected refusals and 11 injected interruptions. The second
installation matched all 400 application files in manifest
`d29c82607013a4b91dd40729062159bd545c73528136f2027a3326ad93291592` and passed four recovery cases. Both
temporary sites were removed. T026 and T028 remain open.

## Invite from Flutter registry search and the current patient record

For the current build, [choose the staff invitation method](#choose-the-staff-invitation-method).
The original synthetic build instructions in `tests/patient_portal/installed_browser.md` apply
at code `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375`. Enable `OPENPRACTICE_SYNTHETIC_PORTAL` only for that
build. The standard registry omits the controls. The disposable Frappe site
supplies the test handler and inbox. This extends the staff portal checks
above to the Flutter entry points in T012 and the integrated T026 rehearsal.

1. Search for the synthetic patient. Select **Invite to portal**, check
   the patient name and masked email, confirm and dispatch. Leave this tab
   open. Verify the staff portal shows the same sent status.
2. Open the patient record in a second registry tab. Confirm the same status
   and issue a replacement. Present the original invitation and expect denial.
   Try to revoke from the older tab. Expect a refresh prompt and HTTP 409.
3. Present the replacement. Verify that it awaits identity verification.
   Revoke from the current record. The replacement must stop working and the
   staff portal must show the stopped state.
4. Restrict email through the private registry fixture. Verify that the
   record offers **Assist in person**, without sending anything. Preview
   and cancel that handoff. Restore the fixture, reload and search again.
   Verify the status agrees with the portal.
5. Withdraw and restore staff authority between confirmation and dispatch
   for email and in-person handoffs. Confirm that a fresh search with no
   invitation authority shows the patient without invitation actions.
   Restoring the grant must require a new confirmation.

## Browser storage and diagnostic checks on the isolated site

Use `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375` and the same Flutter build as the registry invitation
run. Start with new, isolated Chromium contexts. Attach count-only test
observers before visiting the staff, patient and guest pages. Sample
the number of local and session storage entries, IndexedDB databases,
Cache Storage caches and service worker registrations after each portal
page response and at the registry invitation status checks.

Compare page and request URLs, console messages and uncaught browser
errors with a fixed set of synthetic names, addresses, dates, subject
labels and billing phrases. Keep only counts. Do not record the strings
observed, cookies, storage contents, request bodies or authorization data.
The supplementary observer runs in the test harness. The application,
staff bundle, fixtures and endpoint match the uninstrumented run.

## Screen-reader rehearsal for the Flutter registry invitation

Use the synthetic Flutter build from `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375`. Serve the
exact bundle in an offline virtual desktop with synthetic registry replies.
Enable Chromium accessibility, Orca speech and a virtual speech sink.
Search for one eligible patient. From **Search patients**, press Tab to
hear the patient selection button and Tab again to hear **Invite to portal**.
Press Enter once to request a preview. Use Orca's Down Arrow twice to
read the status, patient and masked email before confirming.

Use Tab and Enter on **Confirm invitation** and then **Dispatch invitation**.
Listen for the preview, confirmed and sent announcements. Expect one request
for each action. The changing controls return focus to the patient selection
button after Enter. Tab reaches the next action. Repeat from the patient
record. There, focus returns to **Back** and the masked destination is
reached on the third Down Arrow. Repeat at 390 and 1,200
pixels wide, each 740 pixels high, without delivering an external message.

## End-of-run diagnostic check on the disposable bench

Run local code `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375` with the same Flutter build and test
harness. Leave the proxy access log off. For this rehearsal only,
add a temporary Gunicorn access log with format `%(m)s %(U)s %(s)s`.
This records the method, path and status. Exclude request bodies, query
strings, headers and cookies. Sample counts just before the browser
starts and after the browser and synthetic fixture controller exit.

Read the bench and site log files, Gunicorn output and test status log.
Count proxy diagnostic output before teardown. Apply the same 15 fixed
synthetic markers as the browser observation, case-insensitively after
URL form decoding. Verify the matcher with each uppercase and URL-encoded
marker and a clean control. Retain aggregate counts only. Reconcile the
response totals by route before accepting the result. Remove the disposable
site, access log and browser profile. Keep the additional observer out of
hosted configurations.

## PP-07 · Two-site web handoff without the native app

Use openPractice `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375` and HealthLinc
[`8c9b6f8`](https://github.com/opensoft/HealthLinc/tree/8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5).
Run two fresh, isolated Frappe sites with different databases, the
openPractice pilot on one and the signed-out HealthLinc intake page on
the other. Check the installed file digests for both applications and
the HealthLinc contract directory. Use loopback for browser traffic on the internal
test network. Publish no ports. Trust the test issuer in a disposable
browser profile and leave certificate validation enabled. Do not change system DNS or a shared site.

1. Configure the test browser to resolve `healthlinc.example.test` to
   the local TLS proxy. Map the installed synthetic portal's fixed
   `/app` destination to `/intake` with a 302 on that origin. Serve the
   HealthLinc page from Frappe. Never substitute a successful page
   response in these two checks. Keep the simulated outage separate.
2. Verify a synthetic patient through the staff workflow. Use the
   keyboard shortcut to reach practice help. Capture the URL including
   `#practice-help` and compare the visit before launch and after return
   in memory. Use Enter and repeat with a touch action. Check the GETs,
   status, TLS, signed-out heading and sign-in link. Close the new tab
   without following the sign-in link. Refresh the original visit.
3. Run the patient Flutter fixture from the assembly directory in a
   separate browser context while both sites are active. Configure only the synthetic destination in the fixture as
   `https://healthlinc.example.test/intake`. Exercise calendar retry,
   keyboard activation of **Open HealthLinc**, a direct response with no
   redirect and return to practice help. Test missing configuration.
4. Compare HealthLinc user, intake draft and telemetry counts before and
   after. Check the openPractice invitation, booking, guest and billing
   outcomes. Save counts and source digests. Remove disposable resources.

### Checkout from either entry point and portal audit

On December 19, 2026 UTC, two fresh local fixtures exercised the same
openPractice application at `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375`.
The test-only changes are at `05d67cf6f7503b807e86d2324e16e07b1e539e1e`.
The input spec was `45cf24cc473b324b8015f2be970da69c820029aa`. Both runs used
Frappe 16.65.0, Chromium 156.0.8078.149 and TLS 1.3. The registry had two
synthetic practices. Each run used its own database and internal network.

Use `tests/patient_portal/installed_browser.md` in the test revision
with the synthetic staff build. Run the bridge once with the default
arguments and once on a clean site with `--patient-first`.

| First checkout | Retry from | Portal audit entries | Checkout / posting / receipt |
| --- | --- | ---: | --- |
| Guest payment link | Verified patient | 104 | 1 / 1 / 1 |
| Verified patient | Guest payment link with protected access disabled | 102 | 1 / 1 / 1 |

In each direction an interruption before commit left no checkout. After
a lost reply following commit, both screens showed the pending balance.
The retry preserved the original role and created no second checkout.
Neither screen established payment. The first matching synthetic
confirmation posted the payment. Repeating it produced no additional
posting or receipt. Both screens then showed no amount due and the
authorized patient could download the receipt.

The [audit evidence](security-review.md#portal-audit-and-checkout-replay)
describes the scope and limitations. T026 and T028 remain open.

### Guest tasks before the first patient sign-in

On December 19, 2026 UTC, local code `abe02573aebf8c249eaa8921a29fab3b3de4c703`
used input spec `dd0c9c0e0c51b31aa3183ec3cf46d24394e3cbd6` and the approved isolated
profile. Start a fresh fixture with `--account-free` as the final argument
to the T026 bridge in `tests/patient_portal/installed_browser.md`. This run
omits both patient logins and disables protected access before the first
booking. Only the registrar signs in. Staff use the published clinic
appointment on the native Session Desk.

1. Book the same 09:00 appointment twice with one request key. Open staff
   detail twice. Confirm one appointment, one visit thread and one history
   entry. Staff can send an arrival link without inviting or enrolling the
   patient.
2. Revoke the first link. A fresh link allows a guest to acknowledge the
   instructions. A staff retry keeps the guest as the first actor.
3. Change the instructions. The old link stops working. Staff record the
   revised acknowledgment. The guest retry preserves the staff actor.
   Both acknowledgments leave the visit scheduled with no checkout.
4. Revoke a payment link. Use the replacement to pay through the synthetic
   adapter. The balance stays pending before confirmation. Deliver the
   same confirmation twice and verify one payment and receipt.
5. Mark the patient available on the staff desk. Verify that the two
   pre-visit actions disappear and the prior visit link no longer works.

All five steps passed. Two other clean fixtures repeated the enrolled
patient and guest checkout tests. See the [three browser results](security-review.md#guest-visit-scope-before-enrollment).
The release and integrated service gates remain open.

### Guest contact restrictions and exact deadlines

Use the test bridge in `tests/patient_portal/installed_browser.md` at
`2c9f33b8bbd208d3806223c28c62db4106f7596c`. On a fresh synthetic site,
pass `--contact-window`. Leave both patient accounts absent and protected
access disabled. The private test controller advances only the portal clock.

1. Book at 09:00 in Denver. Issue the arrival and payment links 25 hours
   before the visit. Both views remain usable through the last second of
   their 24-hour lifetime. At expiry, the open forms must produce no
   acknowledgment or checkout.
2. Issue a new arrival link and restrict email in the registry. Verify
   staff cannot send a replacement but can record the task in person.
   Restoring email must leave the old link unusable.
3. Issue a payment link and restrict text delivery. Attempt a replacement,
   then restore permission. The old payment form must still be refused.
4. Revise the instructions and issue both links one hour before the booking.
   Verify staff and guest actions just before 09:00. At 09:00 neither open
   form may complete the new task. The independent payment view remains
   available. Confirm the Session Desk still shows the original booking.

The [combined browser results](security-review.md#guest-deadlines-on-the-v020-release-trees)
record this exercise beside the three checkout journeys. This procedure
does not change any real patient contact preference or any host clock.

### Replacement visit and billing rehearsal

On a fresh disposable Frappe 16 site, follow the setup in
`tests/patient_portal/installed_browser.md` and run the bridge with
`--claim-rehearsal`. Keep the test network internal and use only the
bundled synthetic Meds Rx and mock chart inputs.

1. Activate the portal account and move one clinic appointment from
   10:00 to 11:00. Check for one current visit and a shared thread.
2. From the signed-in staff session, attempt to prepare each slot before
   service. Advance the replacement in the Desk. Try to wrap once without
   chart confirmation and then with confirmation. Verify unsigned
   documentation prevents preparation even after wrap.
3. Finalize the mock documentation and prepare twice. Check that both
   responses identify the same case for the replacement. Submit the local
   batch and reconstruct the file after recording the simulated reports.
   Compare the digest, restricted snapshot pointer and per-claim result.

See [isolated evidence](security-review.md#portal-rebooking-and-a-frozen-test-claim)
for the limits of this check.

### Retrying a cancellation on the same visit thread

Use a new disposable site following `tests/patient_portal/installed_browser.md`.
Run `timeout 540 python3 -u t026_bridge.py "$bench" "$browser" --cancellation`
with the synthetic staff and patient accounts on the internal network.

1. Book 10:00 and request cancellation. Leave the request open in two
   staff tabs. Decline it in a third tab.
2. Move the visit to 11:00 and request cancellation again. From the
   original tabs submit one approval and one decline. Both must explain
   that the request changed and show the current visit. The new request
   must stay pending without a fee decision.
3. Approve the current request and interrupt the response after commit.
   Retry from the other refreshed tab. Check that the patient sees the
   cancellation, the 11:00 slot is free again and there is one approved
   no-fee disposition. No checkout, payment or receipt should be created.

See [PP-03 cancellation evidence](security-review.md#staff-decisions-on-a-repeated-cancellation-request).

In the same run, download the calendar by keyboard and touch at 10:00.
Use touch after moving the visit and the keyboard during the pending
request at 11:00. Compare each file with the Desk day, start, duration
and public location. Verify that the calendar UID survives the move.
After approval, try the earlier page before refreshing. It must offer
no file. Refresh and confirm the cancelled visit has no download
action. See [PP-06 calendar results](security-review.md#calendar-after-a-visit-moves).

### Check the current arrival task

1. On the isolated installed profile, open the confirmed clinic visit in
   two patient tabs. Follow **View visit tasks** by keyboard and touch.
   Focus must land on the heading for that appointment. Check the date,
   time zone, clinician, location and instructions.
2. In the household run, acknowledge the instructions as the patient.
   Submit the earlier form from the second tab and refresh the record.
   Both views should show **Arrival instructions acknowledged** with
   no repeat button. Expect one patient completion.
3. In the guest run, have the guest complete the task first. Refresh one
   patient tab and retry from the earlier form. Check the polite response
   and confirm that the original guest still owns the single completion.
   Move the appointment and verify that the new instructions are due.

See [PP-06 arrival task results](security-review.md#arrival-tasks-for-the-current-visit).

### Check all seven journeys with existing practice members

Use the [member sign-in setup](#invite-patients-after-staff-sign-in) on a
new disposable site for each row in `tests/patient_portal/installed_browser.md`.
Choose the seven rows below. The delivery timeout is a separate recovery check.
Use Keycloak for every signed-in user. Keep the account-free guest link
available without a patient login.

| Journey | Work email sign-ins | Patient or facility sign-ins | Check |
| --- | ---: | ---: | --- |
| Guest pays first | 2 | 4 | One shared checkout, one receipt |
| Patient pays first | 2 | 4 | Same outcome with the order reversed |
| Shared mailbox | 2 | 4 | Verify both adults, sign out, then exchange browsers |
| Cancellation | 1 | 1 | One cancellation, no fee, capacity restored |
| Account-free guest | 1 | 0 | Visit and payment links work without a patient account |
| Expired contact window | 1 | 0 | Both contacts held, no checkout |
| Colorado claim rehearsal | 1 | 1 | One frozen file and two simulated acknowledgments |

In both payment orders, confirm each registrar sees exactly their own practice
under **My Practices**. Expect 403 when the second registrar opens the first
practice's portal. Verify that the facility user can see the assigned resident
only while assigned. Open visit help with the keyboard and by touch. Check
that the return keeps the same visit and creates no HealthLinc account.

Reconcile the browser counts with the staff and portal callbacks in the
local server log. Require zero returns through the test registrar callback.
Retain totals only. See the [isolated results](security-review.md#seven-journeys-with-native-staff-sign-in).

### Patient sign-out on a shared browser

Use the installed `--household` journey with two synthetic patients
who share an email address. Keep their Keycloak identities and verification
decisions separate. The disposable portal client registers
`https://127.0.0.1:8443/api/method/open_practice.patient_portal.sign_in.entry`
as its post-logout return. Keep the sign-in callback unchanged.

1. Verify the two patients, assign one as the other's guarantor and complete
   the simulated payment. Only the patient who paid should see the receipt.
2. Use **Sign out** in the patient header on each browser, once by keyboard
   and once by touch. Confirm the local sign-out message. Open the portal
   in a new tab on each browser before leaving for Keycloak. Expect the
   guest code page with no patient balance.
3. Use **Finish signing out of Keycloak**, confirm at Keycloak and verify
   the return to **Sign in to openPractice**. The local message alone
   does not confirm the Keycloak step.
4. Have each adult sign in on the browser previously used by the other.
   No balance should appear until the patient selects **Open my record**.
   Check the first patient's receipt and the second patient's separate
   zero-balance statement. Revoke only the second patient's portal access.
   Check the original appointment, receipt and guarantor assignment again.

Compare the [shared browser results](security-review.md#patient-sign-out-and-shared-browser-results)
with the two staff and four patient returns. For a hosted run the identity
owner must approve the portal client and its exact return URLs.

### Invite patients after staff sign-in

Use **Sign in an existing member before inviting a patient** in
`tests/patient_portal/installed_browser.md`. Start from an existing
practice membership and a separately assigned registry role. Keep signup
closed. Use two clients and one fixed return for each client. Omit the
test registrar callback. Follow the [installed invitation setup](#enable-staff-invitations-on-an-isolated-site)
and set `open_practice_portal_native_staff` to integer 1 on the
disposable site with staff SSO required. Leave this setting off elsewhere.

1. Start each registrar at `/start`. Enter **Work email** and choose
   **Next**. Confirm Keycloak returns to `open_practice.frappe_keycloak.callback`.
   Check that the work email is prefilled at Keycloak. The browser
   authorization request should contain only the client ID and request
   reference. Check **My Practices** for the expected practice and no
   creation link.
2. In the shared mailbox run, check that the second member can read the
   registry but cannot issue invitations without separate authority.
   Confirm both patients independently. Withdraw the duty and repeat
   the action. Confirm the registry relationship survives access revocation.
3. Check recovery when delivery fails and the patient retries sign-in.
   Then disable patient sign-in on a new site and complete the guest tasks.
   Only the registrar should sign in for the guest run.

Compare [native staff results](security-review.md#native-member-sign-in-for-invitations).
Retain aggregate counts only. Clear the disposable site and realm.

### Enable staff invitations on an isolated site

Use the [staff registry build](#choose-the-staff-invitation-method) and the
synthetic setup in `tests/patient_portal/installed_browser.md`. Check that
the default build has no invitation controls and the default worker has
no invitation method. For the isolated run only, set
`OPEN_PRACTICE_PORTAL_INVITATIONS=1` on the Frappe worker and set
`open_practice_portal_invitations` to integer 1 on that site.
Patient sign-in and the guest screen have separate settings.

Have `t026_host.portal_site.invitation_controller()` supply
`StaffInvitations` with the exact HTTPS origin, practice, office,
current Keycloak principal reader and portal factory. Keep portal writes
in the same transaction as the registry response. Use a registrar with
patient read and communication permissions. Open the same patient in
search and detail, then issue an invitation using local delivery.
Verify both screens refresh, a stale attempt triggers no second delivery
and the registry records the prepared response.

Compare the [isolated results](security-review.md#installed-staff-invitations).
Keep the worker, site and Flutter controls disabled for shared use until
the owning services and delivery policy have been accepted.

### Open the installed portal screen

Use the isolated browser setup in `tests/patient_portal/installed_browser.md`.
The worker must opt in with `OPEN_PRACTICE_PORTAL_SCREEN=1` and the disposable
site must set `open_practice_portal_screen` to integer 1. Provide
`t026_host.portal_site.screen_controller()` for the configured HTTPS
origin. This adapter supplies practice authorization, owner transactions,
facility membership and private view storage.

1. Open `/api/method/open_practice.patient_portal.web.screen`. Check that
   forms post to this route. Guest messages target the visit or payment
   field by fragment. A grant code belongs only in the separate message
   text and the submitted form.
2. Run `--account-free` using a staff-only realm. Leave patient sign-in
   off at both worker and site. Inspect the destinations requested by each
   guest browser context. Only the installed screen should appear. Across
   two tabs, confirm one acknowledgment per instruction version, one
   checkout and a receipt only after processor confirmation.
3. With [portal sign-in](#use-the-packaged-portal-callback) enabled, use
   the same screen as the fixed landing for the guest-first, linked
   administrator and interrupted sign-in journeys. Recheck the current
   patient or facility grant on every request. Verify the staff invitation
   screens and compare the disclosure counts with the previous rehearsal.

See the [screen results](security-review.md#installed-portal-and-guest-screen).
Only these isolated sites use the synthetic binding.

### Use the packaged portal callback

Use a fresh synthetic site for each run. Follow the worker and site setup
in `tests/patient_portal/installed_browser.md`. Only the isolated worker
uses `OPEN_PRACTICE_PORTAL_SIGN_IN=1`. On the test site, set
`open_practice_portal_sign_in` to integer 1 and supply
`t026_host.portal_site.controller()`. Keep the site binding, account
mappings, credentials and access decisions outside the wheel.

Register the portal return on the disposable HTTPS origin at
`/api/method/open_practice.patient_portal.sign_in.callback`.
Use the existing staff callback for practice setup. Keep the temporary
registrar adapter separate. Run the administrator check below, the
guest-first journey and the [interrupted sign-in](#site-controlled-keycloak-entry).
Count completed sign-ins separately from interrupted returns and grants.

See the [isolated results](security-review.md#application-owned-portal-callback).
These settings apply only to this rehearsal.

### Check practice signup alongside the portal

On a fresh isolated site, use the native staff instructions in
`tests/patient_portal/installed_browser.md`. Configure the test site before
starting the application workers. Use one realm and two clients. Keep one
fixed callback per client. Leave self-service signup off for this test.

1. For an existing practice administrator, open `/start`, enter the work
   email and choose **Next**. Complete Keycloak sign-in through
   `open_practice.frappe_keycloak.callback` and check **New Practice**.
2. In another browser context, sign the patient in through the packaged
   portal callback. Confirm the invitation field appears and the patient
   cannot open a record before independent verification.
3. Sign the facility user in separately. Assign one site, reload and check
   the single resident. Withdraw the assignment and reload. Verify that the
   practice administrator can still reload **New Practice**.

Run the [separate registrar journey](#repeat-the-seven-keycloak-journeys)
on its own site. See the [evidence and scope](security-review.md#practice-signup-and-portal-on-one-site).

### Repeat the seven Keycloak journeys

Use the isolated bench instructions in `tests/patient_portal/installed_browser.md`
at the tested code revision. Start a fresh site for each row. Use one
disposable realm with separate staff and portal clients. For the two
guest-only rows, enable Keycloak for the registrar alone. Keep the portal
disabled for the guest and the companion site signed out.

| Bridge mode | What to check |
| --- | --- |
| Default, with installed HealthLinc | Start checkout as a guest. Retry as the patient. Check the original payment and receipt. |
| `--patient-first`, with installed HealthLinc | Reverse the order. Check both invitation entry points and facility assignment, then withdraw access. |
| `--household` | Verify two adults who share an address independently. Check statements and receipts after a responsibility change. |
| `--cancellation` | Move a visit, check the calendar download and resolve a pending cancellation once. Check capacity again. |
| `--account-free` | Retry the visit task and payment from a second tab. Check for one acknowledgment and one receipt. |
| `--contact-window` | Exercise the contact restrictions and deadline. Check that the guest never receives a signed-in grant. |
| `--claim-rehearsal` | Move a visit, complete the administrative stages and finalize the mock chart. Retry preparation and check the single frozen batch against simulated replies. |

Reconcile the [18 scenarios](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md)
with the browser actions and service tests. Count successful identity
returns separately from practice grants. Compare browser page responses
and downloads with server counts, then match downloads to the disclosure
journal. Preserve the [isolated results and limits](security-review.md#seven-journeys-with-keycloak).

### Check the staff identity during an invitation

Use the [configured staff build](#choose-the-staff-invitation-method) on
an isolated site. Both search and detail use the same handler. The site
selects the practice and office, supplies the current Keycloak principal,
resolves registry grants and provides a portal on the registry transaction.
The registry owns the practice lock and final commit. The handler installs
no HTTP method.

1. From the code leg in Linux run
   `PYTHONPATH=src python3 -B -m unittest discover -s tests/patient_portal -p test_installed_invitations.py -v`.
   The `test_binding_` cases change synthetic host responses within one request.
2. Check a stable reader and sign-in. The site reads both again before
   recording the response and releases one status. A missing sign-in or
   mismatched office must stop before the portal opens.
3. Change the person before delivery, change the client during revocation,
   or change the reader during preview. Withhold the result and verify the
   original state, audit and delivery count. A different person cannot
   retire an earlier reader's confirmation.
4. Repeat the [installed journeys](#check-the-registry-journal-in-the-installed-portal).
   Compare the prepared response counts, actors and subjects with the
   prior run. Keep the test method off shared sites.

See [the handler results](security-review.md#staff-identity-at-invitation-time).

### Choose the staff invitation method

Use the Flutter staff registry with the locked dependencies. Run
`flutter test test/portal_invitation_test.dart` without a build setting.
Check that the invitation controls are hidden. Calling the status helper
or requesting `portal_invitation` directly must stop before HTTP. Check
that a malformed method leaves ordinary registry calls available.

After [enabling staff invitations](#enable-staff-invitations-on-an-isolated-site) on the disposable site, build Flutter web with
`--dart-define=OPENPRACTICE_PORTAL_INVITATION_METHOD=open_practice.patient_portal.staff.invitation_v1`.
The old boolean flag applies only to historical builds. The value must
name a dotted method under `open_practice` ending in `.invitation_v1`.
The client supplies the current site and the `/api/method/` prefix.

Use the [registry invitation steps](#invite-from-flutter-registry-search-and-the-current-patient-record)
and compare the [two builds](security-review.md#staff-invitation-routing).
Repeat the installed journeys below with the same configured bundle.
Keep the method unset for ordinary builds until the site handler and
delivery service have been accepted.

### Check the registry journal in the installed portal

Use a new disposable site per row from the [journal results](security-review.md#registry-journal-results-by-journey).
Follow the two-client setup in `tests/patient_portal/installed_browser.md`.
Use the ordinary five-user realm for the patient-first run, the household
fixture for the shared mailbox and the registrar-only fixture for the guest run.

1. Run the six portal cases in `tests/registry/test_audit.py`. Check
   that the writer shares the caller's transaction and that a scope
   mismatch, missing practice lock or inconsistent viewer and response
   leave the journal unchanged.
2. For the full run use `--installed-healthlinc --patient-first`. Include
   both staff entry points, downloads and facility membership withdrawal.
   Use the last Flutter registry read for the final counts.
3. Run `--household` with a second issuer and independent verifier.
   Compare the two patient activations and the verification responses.
4. Run `--account-free` with patient access disabled. Reconcile the
   [two-tab retries](#repeat-a-guest-task-from-another-tab) with the
   five guest grants, including both final payment views.
5. Have the separate controller verify the practice checkpoint and read
   the journal. Count only entries with source `patient_portal` and
   reason `prepared`. Match subjects to the authorized view, guest
   requests to the grant and issued downloads to the business events.
   Count the full journal sequence separately. Retain aggregate results.

### Checking the journal for protected portal responses

Use the disposable setup in `tests/patient_portal/installed_browser.md`.
Use a fresh site for each run. Run the standard journey, repeat with
`--patient-first`, then run `--account-free`. Only the disposable adapter
writes these entries.

1. Compare the controller's `disclosures` and `viewers` counts before and
   after each action. A second process verifies the registry journal
   against the separate checkpoint before checking the entries.
2. When the household shares an address, the staff list includes both
   patients. Opening the first record must narrow the subject to that
   patient. Opening the record after a second activation must use a new
   activation reference. Earlier entries must still verify after revocation.
3. A denied booking, a stale statement, a refused payment or an interruption
   before commit must add no prepared response. Losing the reply after
   booking commit leaves one prepared record view. A retry adds one more
   view while retaining one booking.
4. Match each prepared download to its business audit count. In the
   account-free run with [two tabs](#repeat-a-guest-task-from-another-tab),
   check eight arrival views and seven payment views across
   five distinct guest grants. No patient activation should appear.

See [the isolated journal results](security-review.md#prepared-portal-responses-in-the-registry-journal).

### Two patient accounts sharing a mailbox

Start from a fresh disposable Frappe site as described in
`tests/patient_portal/installed_browser.md`. Run
`timeout 540 python3 -u t026_bridge.py "$bench" "$browser" --household`.
Use the private synthetic inbox. No message leaves the fixture.

1. Activate the first adult and book a clinic visit at 10:00. Give both
   adult patients the same email address. A separate registry verifier
   checks the existing spouse. The registrar records the spouse as
   guarantor and retries the assignment. Expect one current assignment.
2. Withdraw the first patient's balance projection. An earlier download
   must fail, billing help must remain available, and no balance or payment
   action should appear. Opening the spouse's record must require a second
   invitation and independent identity verification.
3. The spouse should see a personal zero balance, their own statement and
   no appointment. Release a $12.75 share to the first patient. Recheck
   the spouse's statement before, during and after checkout. Confirm the
   payment twice. Only the first patient should see the new receipt.
4. With Keycloak, run [patient sign-out on a shared browser](#patient-sign-out-on-a-shared-browser)
   and repeat the spouse's statement check on the other browser.
5. Revoke the spouse's portal access and reload both records. Expect one
   active binding, the first patient's original appointment and receipt,
   and the same guarantor assignment in the registry.

See [the household results](security-review.md#two-activated-patients-and-one-guarantor-assignment).

## Appointment focus and spoken cancellation status

On 2026-12-19 UTC, the isolated portal change at `83e61f6a06c48968f1e1d4e5f0524b942a1da583` ran
with release code `494867a8c14ae6d57ec63cb18507cd9025103bc6` in tree
`8111209aaa30b5be76fc9fdfe28160198f80c7bf`. Use a disposable Frappe 16.65.0 site and
a synthetic patient with independently verified access. Run
`tests/patient_portal/browser_acceptance.py` for the separate loopback
keyboard and touch checks. The keyboard regression traverses the patient
buttons before and after booking and checks the full focus outline.

On the installed test site with Chromium 156.0.8078.129, Orca 43.1 and a
320 by 740 viewport, start on the practice help link after verification.

1. Tab to **Open my record** and press Enter. Book the 10:00 Demo clinic
   visit, then move it to 11:00. Verify both times are spoken and both
   submissions announce confirmation. The first slot is released.
2. Request cancellation. Orca announces that the request is pending.
   Confirm the 11:00 booking remains scheduled with no fee decision.
3. Have staff approve the current request. Tab to **Refresh my record**
   and press Enter. Read forward to hear that no upcoming visit remains,
   then the time and cancelled status in history. This run took 7 Down
   Arrow presses. Check one cancellation, one no-fee disposition and
   renewed availability of 11:00.

The old page clipped the keyboard outline at the viewport edge. After the
scroll padding change, all 22 button positions passed at six viewport
sizes in both Chromium and Firefox. The installed run checked five focused
controls, three automatic messages and the refreshed history. See the
[scope of the speech evidence](security-review.md#appointment-speech-on-the-installed-synthetic-site).

## Seven scenarios on one installed build

On 2026-12-19 UTC, all seven T026 browser modes ran on fresh synthetic sites
with one source manifest. The local preview combined the portal and
native openPractice handoff changes with main. The one
overlapping code path was `src/open_practice/registry/sessions.py`.
Applying the changes in either order produced the same trees.

| Source | Code | Spec |
| --- | --- | --- |
| Merged main | `a57e845481878de3b6a757d30fb26afe5656b403` | `fe36d0866cbab835060124c7c862fadc516820c8` |
| Portal | `83e61f6a06c48968f1e1d4e5f0524b942a1da583` | `3aafbc7f9aeb9b7b421c93794a8aaf453883546e` |
| Native handoff | `7a9c6febc60ae3314c5d97f6f374080c4d488b53` | `dfe757e83a2ca8d89392c8a3763ad00bd26dfe09` |
| Combined Git trees | `29591a96ccefc2307c28b419947a70e159f5ca70` | `6c9a8f44e4d18f5d55d0fa09b9df5e622e392ae2` |

Use the isolated Frappe 16.65.0 procedure in
`code/tests/patient_portal/installed_browser.md`. Run the bridge once
per fresh two-practice fixture. Keep external delivery and payment off.

| Bridge mode | What passed |
| --- | --- |
| Default and `--patient-first` | Search and detail invitations, identity checks, competing bookings, appointment changes, statement correction and checkout in either order. Both paths waited for confirmation and produced one payment and receipt per site. |
| `--account-free` | Without portal enrollment, a guest completed the current visit task. Staff handled revised instructions. One simulated payment was confirmed. |
| `--contact-window` | Email and text holds, restored permission, expiry and visit start kept obsolete requests closed. No checkout was created. |
| `--household` | Two distinct patients sharing one mailbox required separate verification. The spouse kept their guarantor relationship after access ended. |
| `--cancellation` | Earlier decisions could not resolve a new request. Losing the approval reply and retrying left one cancellation and one no-fee decision. |
| `--claim-rehearsal` | Only the 11:00 replacement produced a billing case after mock chart finalization. One frozen Colorado 837P and one restricted snapshot matched the two simulated acknowledgments. No upload occurred. |

The native handoff code was present. Nine separate offline booking tests
substituted the chart response, including explicit unsigned status and
silence. The installed billing run used the mock chart. The two-site openChart pair retains its earlier
separate acceptance.
See [integrated response accounting](security-review.md#integrated-response-accounting).

## Spoken visit and billing journeys

On 2026-12-19 UTC, the installed T026 sites used synthetic Frappe 16.65.0
records, Chromium 156.0.8078.129 at 320 by 740 CSS pixels and Orca 43.1.
The application source matched the [seven-scenario rehearsal](#seven-scenarios-on-one-installed-build).
The guest payment run used the original harness. The follow-up at
`d6c9a5f6f5a9c62268192d7f0931b4e5492158c6` changed two test files. The combined
tree was `097c3cde74e26cf3d5c68eb46a11f2ac41f61955`, with spec input
`827f8f5aef6d9895b224ce6440b89a751d4fae19`.

A signed-in patient acknowledged instructions before any helper.
The portal correctly recorded one patient completion. The old test
controller rejected that event because it recognized completions only
from guests and staff. The corrected controller recognizes the patient
outcome. Run `--household` with two tabs open before the first submission.
Acknowledge in one tab and submit the earlier form from the other. After
revoking the other adult's access, check for one patient completion, no
guest completion and the original appointment.

For a screen-reader rehearsal use a fresh site per row. Use automation for
setup, supplying synthetic links, external events and checking the
browser and ledger.
Keep the guest sites free of patient accounts and use the controlled
inbox to supply the two guest links. Check spoken output, keyboard focus and the records
kept by the application.

| Path | Steps and observations |
| --- | --- |
| Guest visit | Tab to the visit link field and submit. Read the instructions. Acknowledge, refresh and hear that the task was already acknowledged. Follow the skip link to the scheduling and billing links. One completion persisted. |
| Guest payment | Read the permitted share of USD 12.75. Pay and refresh while confirmation is pending. Deliver the same synthetic confirmation twice. Refresh and hear that no payment is due. One payment posted. |
| Patient billing | With billing offline, read the unavailable state and find Call billing. Restore the corrected balance and use Shift+Tab to reach Refresh my record. Pay and verify that the amount stays visible while confirmation is pending. After duplicate confirmation, read USD 0.00 and download the single receipt and corrected statement by keyboard. |
| Patient visit | [Hear the current arrival task](#hearing-the-current-arrival-task), acknowledge once and reopen the visit. Check both phone links, open the signed-out HealthLinc site and return to the same appointment for the calendar download. |

See [speech and event reconciliation](security-review.md#speech-and-event-reconciliation)
for test limits and the initial differences.

### Hearing the current arrival task

Use the installed synthetic profile and a virtual speech sink. Start with
a 09:00 Demo clinic booking from the Session Desk, then invite and verify
the synthetic patient. Use native keystrokes in the patient window.

1. Open the record and Tab to **View visit tasks**. Listen for the time,
   time zone and clinic. Press Enter. Check that focus moves to the matching
   visit heading. Use Down Arrow to read the check-in instructions.
2. Tab to **Acknowledge arrival instructions**. Press Enter once and listen
   for **Acknowledged**. Fetch the patient page again, follow the same task
   link and read the instructions and **Arrival instructions acknowledged**.
   The action should be gone and the ledger should show one patient completion.
3. Use the practice help link. Check the scheduling and billing links,
   open HealthLinc in a separate window and stop at its sign-in link.
   Return to the same visit and request the neutral calendar file.

Use the [two-tab checks](#check-the-current-arrival-task) for a retry from
an older form. See [installed speech evidence](security-review.md#spoken-arrival-tasks-after-refresh).

## Site configuration for HealthLinc navigation

On 2026-12-19, local portal commit `552afa77dd22f9d2a77f7793d93258ab98d071a4` ran in the combined preview
`2fe82bcf8de2e27b026337c6e7b38abe0b2e2da0` on Frappe 16.65.0. The site setting is
`open_practice_healthlinc_url`. Supply a fixed HTTPS address for the
site. Keep patient, appointment and return information out of the URL.
Guest pages omit the link. The disposable Frappe adapter reads this
setting when it renders the portal.

Use `tests/patient_portal/installed_browser.md` and a new isolated site for
each case. These example hosts resolve only inside the test network.

| Setting | Exercise and expected result |
| --- | --- |
| Unset or `/intake` | Run `--no-healthlinc` once for each setting. Open HealthLinc is absent. Call scheduling and Call billing remain available. Move the 10:00 visit to 11:00 and confirm the same appointment after refresh. |
| `https://healthlinc.example.test/intake` | With the test address mapped to a separate installed HealthLinc site, open the signed-out intake page by keyboard and emulated touch. Close it, refresh the original visit, then move that visit and refresh again. The local direct-link probe used no redirect. |
| `https://healthlinc.example.test/app` | Run the default and `--patient-first` cases. Test both available and unavailable responses, then the installed redirect to intake. Close the new tab and confirm the same visit. Each checkout order produces one simulated payment and one receipt. |

All five cases passed in Chromium. See [destination evidence and limits](security-review.md#healthlinc-destination-evidence)
for the source verification and remaining T026 checks.

## Portal idle expiry on Frappe

Use the `--idle` mode in `tests/patient_portal/installed_browser.md`
on a fresh disposable registry site. Test commit `06f0dfbd8d312ab0fecdc9540d62076fd0d96f8f` uses the
registry's System Settings helper to shorten the Frappe interval from
15 minutes to one minute, and to restore the original policy on exit.
Keep the portal view lifetime at 900 seconds. This isolates expiry of the
underlying authenticated session.

1. Activate one synthetic patient, book the 10:00 clinic appointment and
   open the two guest tasks in separate browsers.
2. Leave the staff list, the patient acknowledgment form and the same
   patient's calendar form inactive in separate browsers.
   Refresh a separate signed-in control after 39 seconds.
3. After at least 63 seconds, request the staff detail, acknowledge
   preparation and request a calendar download from the idle views.
   Each must show an unavailable response with help. Check the guest
   landing on reload and verify the booking and journal are unchanged.
4. Refresh the active patient, acknowledge as the guest, refresh the
   independent payment view and sign in again as patient and staff.
   Require the same appointment and a single completion by the guest.
   Confirm the original policy has been restored.

See [idle expiry evidence](security-review.md#installed-portal-idle-expiry)
for the result and scope.

## T026 scenario evidence

On December 19, 2026 UTC, the local synthetic checks covered all 18
[approved scenarios](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md).
**T026 and T028 remain open.** See the [audit checks and limits](security-review.md#t026-disclosure-checks)
before using these results for an acceptance decision.

Repeat the [seven browser modes](#seven-scenarios-on-one-installed-build)
on fresh disposable sites with Frappe 16.65.0. The recorded run used
Chromium 156.0.8078.149, the synthetic inbox and payment processor,
and a second, signed-out HealthLinc web site at `8c9b6f8`.
External delivery and payment stayed off. Use the [configured destination](#site-configuration-for-healthlinc-navigation)
and compare each portal result with its owning record after reload.

| Requirement | Checks to repeat | Browser test lines |
| --- | --- | --- |
| PP-01 | Invite from search and detail. Confirm the masked destination. Check blocked delivery, assisted recovery and denial outside the practice. | 567, 650, 666, 702 |
| PP-02 | Verify each adult independently despite a shared mailbox. Check expiry, replacement, single use, access revocation and invitation revocation. | 708, 709, 786, 830, 1532 |
| PP-03 | Keep the next visit on one thread. Race an office booking against a move, preserve capacity during cancellation review and replay a lost response. | 275, 282, 298, 321, 1304, 1444 |
| PP-04 | Start checkout in each order. Keep the balance pending until confirmation. Replay confirmation and verify one posting and receipt. Distinguish zero from unavailable and withhold the guarantor balance. | 1145, 1179, 1555, 1577 |
| PP-05 | Read the issued statement and receipt. Refuse a replaced version and withhold a family statement containing another person’s visit. | 438, 449, 450, 479, 1203 |
| PP-06 | Download the neutral calendar event, move the visit and require a fresh acknowledgment. Reach scheduling and billing help by keyboard and touch. | 505, 525, 1102, 1213 |
| PP-07 | Use the signed-out web fallback. Return to the same visit and retain practice help if the destination is unavailable. | 526 |
| PP-08 | With portal access disabled, complete the guest visit and payment tasks independently. Check staff assistance, changed instructions, restricted contact, expiry and revocation. | 855, 937, 1003, 1106 |

The line numbers refer to `tests/patient_portal/t026_browser.py` at the
test correction below. Service tests also check direct document requests.
The seven runs used the same 429 application files. The two checkout
orders ran again after the test correction. The five other modes and the
backend suite used the original test code.

| Local input | Git revision or tree |
| --- | --- |
| Portal code and spec | `06f0dfbd8d312ab0fecdc9540d62076fd0d96f8f` and `e02c4f7a3b1298885d41c586b87e3921da16f220` |
| Combined code and spec used by the seven modes | `515cab5bd624cda20fdd1c452d43511042e2cd32` and `5aaec45d8a07f64b44f84515f2e8ebccb75a44f5` |
| Browser test correction and its combined code tree | `325f4598fe2fff03c03be74f68e11de56295cee9` and `eab174d9b0e70149901388a6a91c9242b8cdca52` |

The claim rehearsal used the mock chart. Cancelled, scheduled and unsigned
cases stayed on hold. One finalized Meds Rx visit produced one frozen
Colorado 837P and one restricted snapshot. The simulated 999 and 277CA
both matched and accepted it. No file went to Novitasphere.

The backend suite passed 1,385 tests, including 53 portal tests. Three
openHR checks and one QuickBooks Time check had no live target and were
skipped. The [Orca speech checks](#spoken-visit-and-billing-journeys)
and [idle expiry run](#portal-idle-expiry-on-frappe) have their own
recorded revisions and environments.

## T026 database setup and replay

December 19, 2026 · Isolated synthetic acceptance only

Use the instructions in `tests/patient_portal/installed_browser.md` at
local code `53f393e929e9d419fbabc1e676941679e6589be9`. The tested tree
`9f101f6404ac3d164c74f3abccea194c0e18bedb` combines the portal with base
`494867a8c14ae6d57ec63cb18507cd9025103bc6`. Application files and Flutter
sources match the previous rehearsal. The changes affect only test code
and the test instructions.

Run `--account-free`, `--household` and `--claim-rehearsal` on separate,
fresh Frappe 16.65.0 sites. Use the registry storage setup before seeding.
On a fresh, unconverted site, the controller's storage check must stop
with no portal tables created. After setup, repeat the check and run the
browser. Preserve the separate HealthLinc database and use a read-only
check for both schemas after the browser exits.

| Journey | HTTP 200 | Expected HTTP 403 | Downloads | Final audit position |
| --- | ---: | ---: | ---: | ---: |
| Guest without an account | 49 | 4 | 0 | 56 |
| Two adults with one mailbox | 38 | 6 | 5 | 47 |
| Replacement appointment to mock billing | 14 | 1 | 0 | 22 |

The two adults verified separately. Revoking access left the guarantor
relationship intact. Cancelled and scheduled appointments and unsigned
documentation stayed on hold. Repeated preparation after finalization
left one synthetic Meds Rx 837P and one restricted snapshot. Replaying
the simulated 999 and 277CA twice left exactly two correlated reports.
There were no uploads or external deliveries.

See the [database observations](security-review.md#t026-database-observations)
for the scope of this evidence. T026 and T028 remain open.

## T026 full idle interval

On December 19, 2026, the local browser checks used portal code
`8be0aac65405f9123c11dfc0ad263a7c07255bc4` in the combined tree
`120bc32a1928338d34fca4a9644eacb376873221`. The change covers the test harness and its
instructions. It leaves application code unchanged.

Run each mode on a fresh synthetic site following
`tests/patient_portal/installed_browser.md`. Allow 1,200 seconds for the
`--idle-default` relay. Keep System Settings at 900 seconds in that run.

1. Book the 10:00 clinic appointment. Open separate staff, patient,
   calendar, guest arrival and guest payment views. Keep a second patient
   session active by refreshing it at nine minutes.
2. At 903 seconds, try opening patient details, acknowledging as the
   patient, downloading the calendar entry, acknowledging as the guest
   and refreshing the guest balance. All five actions must return help.
   Reopen the landing page in each browser and check that the forms for
   entering a link return without visit details or amounts.
3. Confirm the active patient still sees the booking. Use the original
   guest links again. Complete one acknowledgment, check that only
   USD 15.40 appears and leave checkout untouched. Sign in again as
   patient and staff. Require the same booking and one active grant.

The [observed results](security-review.md#t026-idle-results) include a
separate `--idle` run that shortened only the Frappe session interval.
That run restored the 15-minute setting before teardown.

## Invitation delivery timeout

Run `--delivery-timeout` as described in
`tests/patient_portal/installed_browser.md` on a fresh disposable site.
The December 19, 2026 run used local code `bc7a73e8143bd1fd8492a60e62a1599badf273cd`
and combined tree `dd39b698f4997992df914acadcccee66449ec97d`.

1. In patient detail, preview and confirm an email invitation. Have the
   private test controller interrupt the inbox write before commit.
   Check that staff see practice help and the invitation is stopped
   when the list reloads.
2. Start a new invitation from Flutter registry search. Interrupt the
   same handoff. Check that the row offers assistance, removes dispatch
   and still shows the stopped state after a new search. Verify two
   stopped attempts, no email, no pending identity and no patient access.
3. Preview and confirm a fresh in-person handoff. Present it in the
   patient browser. Check that the record stays unavailable until staff
   verify identity, then reopen it and verify one active grant.

Repeat the standard guest-first browser run on a second fresh installation.
The [audit results](security-review.md#invitation-handoff-results) distinguish
a failed local handoff from a lost reply after commit.

## PP-07 installed web fallback

The two-site check now runs from `tests/patient_portal/installed_browser.md`
using the repository's browser, relay and companion files unchanged.
The December 19, 2026 local run used portal code `ef1fe985a8e080b44615440afb216b35a4e591e7`
in tree `2701e956a528188a3c224fd3eaf923717d7e6ba7` with HealthLinc `8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5`.

1. Prepare a disposable Frappe bench and verify the 37 HealthLinc
   application and contract files. Create the second site before web
   workers start. Keep the browser routes and both databases isolated.
2. Run `--installed-healthlinc`. On another fresh bench repeat with
   `--installed-healthlinc --patient-first`. The ordinary one-site mode
   still simulates the destination. Only the two-site mode checks the
   installed page. Its only simulated launch is the 503 outage.
3. Check the signed-out heading and the sign-in link on the real
   destination. Close it without signing in. Verify the original visit
   and help fragment after keyboard and touch launches. Compare the
   companion's counters before and after the full workflow.

See the [two-site results](security-review.md#installed-web-return-results)
for scope and evidence.

## PP-01 and PP-02 invitation email receipt

The December 19, 2026 isolated run used portal code `683b8e2528991633350ffb327b1cc6ada7dc66c1`
in combined tree `e394a1205976f4b217b0f37a3e345c03df9f38f9`. Follow the disposable SMTP
inbox instructions in `tests/patient_portal/installed_browser.md` on
a fresh bench for each run. Keep the receiver on loopback with no
published ports, no external relay and no persistent mailbox.

1. Run the installed HealthLinc workflow in each checkout order.
   Interrupt the first dispatch before commit. The mailbox must
   remain empty. Lose the next response after commit. One invitation
   must arrive and staff must see its sent status after reload.
2. Confirm the same recipient and masked preview in the list and
   detail views. Verify each new invitation with the code read from
   the received plain text. Reissuing must retire the earlier code.
3. Run `--household` to verify two adults independently despite
   sharing a destination. Revoking one patient's access must preserve
   the other patient's access and the guarantor relationship.
4. Run `--delivery-timeout` to interrupt the private handoff from
   each staff surface. Check the empty mailbox and complete the
   in-person workflow without sending an invitation.

Compare [mailbox and audit counts](security-review.md#invitation-email-results).
A mismatch fails the run. Never save message content in test results.

## T026 retry and recovery checks

Use synthetic patients and the isolated services in this guide. Keep each
original tab open until its replacement action succeeds.

1. Confirm an invitation, withdraw the staff member's delivery permission
   and restore it. Retry the old confirmation and dispatch. Verify the
   attempt remains stopped. Start a fresh invitation and change the
   patient's delivery preference before verification and before activation.
   In both cases require a fresh decision. Test assisted recovery separately.
2. Recover access while an old staff page is open. Submit the old revocation
   and check that the recovered account still works. In the staff app,
   leave the record during a delayed revocation and verify the search row
   updates. Change patients during loading and check the original patient's
   dispatch action remains available.
3. Change the booked time in the scheduling fixture. Try moving and
   cancelling from the old page. Try both staff decisions after changing
   the appointment or making it ineligible. Check that the current booking
   remains intact and no fee or cancellation was created.
4. Send a link and repeat the same submission after losing the response.
   Expect one delivery. Request a replacement explicitly. Open a visit and
   payment message in separate tabs of the same guest browser. Repeat in
   reverse order. Each new link should show the entry fields. The old tab
   must stop working when the next code is accepted. Use **Resume previous
   task** after a lost response to return to the current task.
5. Keep a checkout unresolved while the billing owner revises the balance.
   Both the patient and guest must see that confirmation is pending. Neither
   can start another checkout. Replay delayed confirmations in both orders
   using previously outstanding test rows. Keep each event once for review.
   With a single current checkout, verify one posting and one receipt.
6. Provide two visits, two balances and two statements. Identify each
   action with the keyboard and a screen reader. Choose the second record
   and check that only its state changes. Check the first announcement
   separately from focus and retries on each supported device.

Record counts only for the browser checks of synthetic delivery markers.
Check both raw and URL-decoded observations after receiving each message.
See [local recovery checks](security-review.md#local-portal-review-and-recovery).

## T026 first Tab on a guest link

Run the [spoken visit, payment and signed-in tasks](#t026-spoken-guest-links-and-visit-tasks)
with the staff window open. Keep the guest in a separate browser context
and set the viewport to 320 × 740 before opening the page. Use only
synthetic codes. Preserve the first attempt even if every retry passes.

| Step | Open the destination | Enter the code | Browser process |
| --- | --- | --- | --- |
| 1 | Directly | Fill the entire field | Same as staff |
| 2 | Directly | Type one key at a time | Same as staff |
| 3 | Tab and Enter on the message link | Type | Same as staff |
| 4 | Directly | Type | Separate |
| 5 | Tab and Enter on the message link | Type | Separate |

1. Use a fresh guest context for each step. Verify that the message
   focuses **Enter your visit code** or **Enter your payment code**.
   Record landing speech separately. Press Tab once to reach the field.
   Check the field name and focus before typing. After entry, press
   Tab once. Record focus, the spoken action name and the button role
   independently. Return with Shift+Tab, then repeat Tab and record
   the retry separately.
2. Use a fresh site for each link type. On another fresh visit site,
   swap only steps 1 and 2. Complete each journey once using the
   keyboard link. Confirm one saved acknowledgment after refresh or one
   posting and one receipt after repeated simulated payment confirmation.
3. Check the unavailable link screen as well. With normal and doubled
   text, verify the focus outline is in view. On supported phones, check
   that **Return to portal** is easy to reach and activate. Record the
   device, browser and screen reader. Keep desktop and device results
   separate.

See [first Tab results](security-review.md#first-tab-on-the-combined-portal).

### Separate staff input from guest input

Repeat the [first Tab matrix](#t026-first-tab-on-a-guest-link) with the
[installed Keycloak callback](#installed-keycloak-callback-for-pp-01-and-pp-02).
Use the same browser process for staff and the first guest, with separate
contexts. Keep the original comparison as a control.

1. Configure the browser running the screen reader for the same disposable
   realm as the server. If the harness replaces the browser after importing
   the local CA, verify the replacement before sign-in. Require the HTTPS
   callback for the registrar. For the guest runs, pass `--staff-only` to
   `t026_keycloak.sh` and `--account-free` to the bridge. Verify contact
   changes on a separate site with the same realm option and
   `--contact-window`. Neither site should have patient accounts.
2. Book in the staff registry tab, repeat the request with the same key
   and close that tab. Verify a single booking. On the registrar page,
   use Tab and Enter on **Patient details**, then **Send arrival link**
   or **Send payment link**. Listen for **Link issued**. Compare with a
   separate run using programmatic focus and activation on those controls.
3. Before first submission, check the field and press Tab once. Record
   whether the button received focus and whether the reader spoke its
   name and role. Keep the advance hint, first Tab and retry separate.
   For Orca, count read-all and focus-mode events around the booking and
   first Tab. Discard raw logs with the fixture. Keep only counts and
   matches to fixed interface labels.
4. On another site, sign in as the registrar and patient through Keycloak.
   Verify the invitation separately. By keyboard, acknowledge the visit,
   reload it, reach both phone links, open HealthLinc and download the
   calendar entry. Check that opening HealthLinc did not sign anyone in.

Compare against the [installed observations](security-review.md#staff-input-and-first-tab).
Keep assisted desktop runs and supported-device checks separate.

## T026 return after a visit moves or access ends

Run both payment orders from `tests/patient_portal/installed_browser.md`
on fresh synthetic sites. Use the two practice phone settings in
[PP-06](#pp-06-practice-phone-settings).

1. Have the guest acknowledge the current instructions. Start checkout
   with one actor and retry with the other. Verify one posting and one
   receipt after the simulated confirmation.
2. Move the visit. Refresh the old guest task. The page should offer
   **Return to portal** and both practice phone numbers without showing
   visit data.
3. Send a fresh link. Return to the portal and enter the new code.
   Check that the changed instructions still need acknowledgment.
4. Revoke the patient's access, then let the patient open the portal.
   Use the keyboard to reach both phone links. Return to the portal.
   Check that it offers sign-in and does not resume the revoked session.
   Let the guest complete the separate task.

See [local results](security-review.md#combined-portal-recovery-results).

## T026 guest keyboard regression

In the code repository, install Playwright, Chromium and Firefox. With
`src` on the Python import path, run
`python tests/patient_portal/browser_acceptance.py`. The guest
cases open the two code fragments at 320 × 740 while protected access is
disabled. Verify only the matching entry link appears. Test Enter and
touch on that link without submitting. In a fresh context, press Tab once
from the entry link or tap the field directly. Check focus **before**
entry and compare the exact code in memory before continuing. Tab once
to the matching action. Press Enter, wait for **Skip to
practice help** to receive focus on the new page, then continue with Tab.
While a payment is pending, **Pay now** comes before **Refresh**.

Run the installed `--account-free` and `--contact-window` cases using
the local receiver in `tests/patient_portal/installed_browser.md`. These
checks observe focus on the delivered links before the action helper runs.
The browser assertions cannot establish what a screen reader announced.

Repeat the [spoken guest procedure](#t026-spoken-guest-links-and-visit-tasks)
in reverse order. Close the staff window before the first guest, use a
separate process and then a fresh context in the original process. Reopen
staff and repeat those two cases. Record the first Tab in each case.
For the navigation comparison, keep staff open. Render just the static
link from the delivered test email in a local message page. Press Tab
and Enter to open it. In a fresh guest context, open the same destination
directly. Repeat in reverse order on a fresh site. Keep the code out of
the URL, the link text and the results. Submit only once at the end of
each comparison.

See [the keyboard and speech results](security-review.md#guest-keyboard-and-speech-results).

### Verify the guest keyboard instruction with staff signed in

Use two new disposable sites, one for a visit and one for a payment.
Follow the [existing member setup](#invite-patients-after-staff-sign-in)
with only the registrar in the Keycloak test realm. Disable patient sign-in.
Have the registrar use **Work email** and **Next**, open the registry,
book the visit and issue the appropriate link. Leave the staff window open.
Start each guest in a separate signed-out browser context.

1. Repeat the [guest entry comparison](#guest-code-page-title-and-first-focus).
   Measure the first 2.6 seconds before pressing Tab. Record the common
   title, **Press Tab to reach the code field** and the specific entry
   link name separately. A title cue cannot prove that the link was spoken.
2. Press Tab once. Require the matching field, its label and the next
   action. Check desktop typing and a second entry after Shift+Tab.
   Compare only in memory. Discard the synthetic code and reader trace.
3. Complete each task through its message link. After refresh, verify
   one guest acknowledgment or one simulated posting and receipt. Include
   the pending state and duplicate confirmation. Require zero patient
   logins, enrollments and external deliveries.
4. Repeat with a delivered message on each supported device. Record
   device speech and any assistance needed separately from desktop
   speech dispatch. See the [desktop results](security-review.md#guest-keyboard-instruction-with-native-sign-in).

### Guest code page title and first focus

Run the [first guest entry checks](#check-the-first-guest-entry-with-a-desktop-screen-reader)
with the registrar window open. Keep default automatic reading enabled.
Use the static visit and payment URLs from the synthetic messages.
Keep the code out of the URL, automation logs and recorded results.

1. In a fresh context, navigate immediately when the tab is created.
   Separately try bringing the blank tab to the foreground for 1.5 seconds
   before navigating. Repeat using Ctrl+L and the desktop keyboard to
   enter the static URL. Keep these three results separate.
2. Also activate the link from a message with Tab and Enter. Compare a
   direct navigation in a separate browser process. For each open, record
   the active element and the fixed phrases sent to speech in the first
   2.6 seconds. Do not infer the link name or role from the page title.
3. Require a title and heading that explain what to enter. The same text
   must appear for both tasks, even if an earlier task can resume.
   Check the specific entry link, field label and next-action hint.
   Tab from the link to the field and verify that the complete desktop
   input matches before continuing. Return from the action with Shift+Tab.
4. At 320 CSS pixels, check normal and doubled text. With a short viewport,
   submit the empty field. Verify native validation stops the request and
   restores field focus. Dismiss the prompt and return to the link.
   Repeat on the supported phone and screen reader with a delivered link.

See [the observed announcements](security-review.md#guest-code-page-announcements).
Keep the first automatic link announcement separate from the task outcome.

### Check the first guest entry with a desktop screen reader

On a new disposable site, keep the staff window open after automated
booking and issue. Use the [first Tab matrix](#t026-first-tab-on-a-guest-link)
with a fresh guest browser context. Keep the read-all setting at its
default. Retain the very first result even if later trials pass.

1. Open the visit fragment directly. Repeat on a fresh payment site.
   Check focus on the entry link, press Tab once and check focus on
   the matching field. Record reader mode and automatic reading at both
   stops. Keep the field hint separate from the button announcement.
2. Send the synthetic code through the virtual desktop keyboard. Compare
   the field value with the code in memory. Keep only whether the field
   is empty, exactly matches and still has focus. Never submit a mismatch.
   Discard the reader log and clipboard with the disposable desktop.
3. If the field still has focus, press Tab once. Check visible focus,
   the spoken action name and the button role separately. Return with
   Shift+Tab. Clear the field, repeat desktop entry and record the
   retry separately. Close this context without submitting.
4. On a fresh site, start from the message and use Tab and Enter on the
   link before typing. Repeat with whole-field fill and clipboard paste as
   first actions on separate sites. Keep browser-generated key events
   separate from desktop input.
5. Complete the task once through a fresh keyboard-opened message.
   Confirm one guest acknowledgment after refresh. Repeat on the supported
   devices with the accepted staff and delivery services. Keep a changed
   test profile out of default-settings acceptance.

[Earlier direct field observations](security-review.md#first-guest-entry-and-reader-mode)
· [Guest entry link results](security-review.md#guest-entry-link-and-code-field)

## T026 spoken guest links and visit tasks

Use the [practice phone settings](#pp-06-practice-phone-settings) and a
fresh isolated site for each journey. Keep the local SMTP inbox, simulated
text delivery and payment processor inside the fixture. Use fictional
contacts. Supply each synthetic code separately from its link.

1. At 320 × 740, open each guest link in Chromium and Firefox with a
   keyboard and with touch emulation. The visit URL ends in `#visit-code`
   and the payment URL ends in `#payment-code`. Each targets a separate
   entry link. Check that following it moves focus to the correct blank
   field without sending a request. Also test Tab from the entry link.
   One Tab from the field must reach the matching action.
2. With Orca and Chromium, leave patient sign-in disabled for both guest
   tests. Open the visit email and press Tab from the entry link.
   Listen for **Visit link code** before filling it. Press Tab and listen for **See arrival instructions**.
   Compare this announcement with the retry after Shift+Tab.
   Use a separate guest browser process and also repeat in a new
   context in the staff browser. Keep staff and guest sessions separate.
   Read the check-in directions, acknowledge once and refresh. Confirm
   the saved status and both practice phone actions.
3. Open the simulated payment text. Tab to **Payment link code**,
   then enter the code. Check the permitted amount, pending status and
   post-confirmation balance. Repeat the processor confirmation and
   check for exactly one posting and one receipt in the fixture. Guests
   must have no receipt download action.
4. Separately, use the signed-in fixture. Check the due and saved
   instructions, practice contacts, return from the HealthLinc web page
   and explicit calendar download. Compare the booking before and after.

Compare the spoken words in order. Preserve the literal comparison when
checking a label that Orca splits across lines. Record match flags and
counts without copying messages, codes or spoken content into the report.
See [spoken task results](security-review.md#spoken-task-results).

## PP-06 practice phone settings

The isolated site presents practice A. Before starting its web workers,
set `open_practice_scheduling_phone` and `open_practice_billing_phone` to
the fictional values in `tests/patient_portal/installed_browser.md`.
Use a separate disposable site for each run. Never place a call.

1. Run `--account-free` with protected patient access disabled. Check both
   phone actions on the signed-out visit and payment pages and again
   after revocation. Run `--contact-window` on a fresh site to check expiry.
   On each refusal page compare the displayed numbers and dial targets
   for both scheduling and billing. Leave the calls unplaced.
2. Run `--installed-healthlinc` with guest checkout first. Follow **Skip
   to practice help** with Enter. Check the two phone actions in order
   with Tab. Compare the displayed numbers and the dial targets on both
   normal and unavailable pages. Verify that help persists after revocation.
3. In the local fixture, omit both numbers, supply only billing, supply
   scheduling with invalid billing and then supply both. Check that each
   missing number has an unavailable message and no dial action. Check
   the working action and appointment choices when the balance is unavailable.

See [the practice contact results](security-review.md#practice-contact-results).

## PP-08 guest message delivery

Use the isolated inbox instructions in `tests/patient_portal/installed_browser.md`.
The earlier [invitation run](#pp-01-and-pp-02-invitation-email-receipt)
counted only invitations. This version also sends a visit email after each
successful issue. Payment texts stay in the encrypted test inbox. Use fresh
synthetic sites for each run. Keep external delivery off.

1. Start with `--account-free`. Only the registrar signs in. Send the
   visit email and simulated payment text through the staff page.
   Open each message link in its own signed-out browser. Check that the
   correct entry link has focus and no balance or visit instructions
   appear. Move into the matching field and enter the separate code.
2. Revoke and replace each link. Acknowledge the visit as a guest, repeat
   with staff assistance and change the instructions. Confirm each version
   keeps the first person who acknowledged it. Submit the same payment
   confirmation twice and check for a single payment and receipt.
3. Repeat with `--contact-window`. Check that contact restrictions prevent
   replacement messages, that restoring contact permission leaves old
   links inactive and that expiry prevents reuse. At the 09:00 appointment
   start the visit task closes while the payment view remains available.
4. Run `--household` and the installed HealthLinc flow with guest checkout
   first. Reconcile the [delivery counts](security-review.md#guest-message-results)
   with the committed actions. Count invitation and visit emails separately.

## Standalone portal on the registry release

The isolated December 19, 2026 run used local code
`82a71959f4f02c65065ddfc722ee7e255b9f4df1`. Its parent `a57e845`
has the v0.2.0 source tree. The candidate carries portal changes
through `683b8e2` and leaves the separate openChart changes out.
The portal remains outside the published release. The explicit
unsigned-chart hold from the native chart branch requires that
separate integration. This candidate retains the registry billing clock.

Use the synthetic staff build and the [disposable inbox](#pp-01-and-pp-02-invitation-email-receipt).
Run the guest checkout first on one fresh site and patient checkout
first on another. After a booking retry, check for one appointment.
Download its calendar file and verify it contains one event and omits
the preparation and billing text. Reload after cancellation and
confirm the appointment remains cancelled. Verify the second checkout
reuses the first and a receipt appears only after simulated confirmation.

On separate disposable sites, repeat the interrupted transaction
and simultaneous request checks. Reconnect to MariaDB before comparing
the ledger and receipts. Compare the [standalone results](security-review.md#standalone-portal-results)
before considering the candidate for integrated acceptance.

## Integrated synthetic replay for a49f63f

The application and test revision is `a49f63fa901a2b845c35bda792244d92ebd19bfa`.
Use the requirements at `992ec1986c6446556c6b03e73d6851a7068cecc3`.
The application tree is unchanged from `76e5f91`. Only the test changed to count both
browser contexts used per guest message. An initial read-only
preview exercises the alternate input method. Only the second context
submits the form. Both must stay on the application screen.

Use seven fresh, private sites with the same synthetic registry,
scheduling, billing, invitation, administrative acknowledgment and
delivery services. Install the separate `t026_host` app. Use the
disposable `portal-test` realm and separate `openpractice-t026` and
`openpractice-t026-staff` registrations. Preserve the fixed loopback
origin and the exact portal and practice callbacks in the realm fixture.
Use the separate HealthLinc application at `8c9b6f8`. The delivery inbox,
text transport and payment processor are synthetic.

The owner approved the link-first guest sequence. Record the opening
title separately from the link name. Tab or Enter from the entry link
must reach the matching blank input. Check the field name and value
before pressing Tab once to reach the action. Test direct entry and
switching tasks separately. Retain the first observation even if a retry
succeeds. Compare screen-reader speech with visible focus independently.


### What to exercise on each site

| Scope | Procedure and expected result |
| --- | --- |
| PP-01 and PP-02 | Invite from search and detail with a masked contact. Verify identity separately. Repeat contact changes before dispatch. Confirm stopped messages stay stopped when the address returns. Use two adults sharing one inbox and browser. Check separate records through local and provider sign-out. |
| PP-03 | Book in both orders, compete for a slot, interrupt a move and retry. Check the original appointment until success. Cancel and reload to verify one capacity return. Repeat stale selections across locations. |
| PP-04 and PP-05 | Start once from each payment surface on separate sites. Require a shared checkout, no receipt while pending, one posting on repeated confirmation, and scoped documents. Distinguish an unavailable balance from an authorized zero. |
| PP-06 and PP-07 | Complete the same administrative acknowledgment from separate workers. Verify the original actor, time and edition. Open HealthLinc, return to the same appointment and check a neutral calendar export. |
| PP-08 | Disable the patient client for the two guest-only journeys. Use separate visit and payment messages. Retry in another tab, republish unchanged values, then change the instructions. Check saved state, single posting, expiry and contact withdrawal. |

Follow the [approved phone scope](#supported-phone-observations).
On Samsung Chrome, exercise both guest tasks with direct and inbox
links, fresh and foreground tabs, typed entry, a retry and a change
of task. Use only a local synthetic account. Never retain codes or
message bodies with the observations.

See the [integrated results](security-review.md#integrated-synthetic-controls-for-a49f63f)
for the observed limitations and remaining mobile work.

## Recheck payment links across billing revisions

Use code `c10cce7ec6e4c20d1fa13c7d60b9799ec64ef833` with the same PP-01 through
PP-08 requirements at `992ec1986c6446556c6b03e73d6851a7068cecc3`.
Only the five files under `tests/patient_portal/` changed from
`a49f63fa901a2b845c35bda792244d92ebd19bfa`.

Start with the [seven isolated journeys](#integrated-synthetic-replay-for-a49f63f).
Use the corrected MariaDB fixture for every site. For the database
recovery check, run both programs in `tests/patient_portal/installed_recovery.md`
on the same disposable bench, in order.

1. Issue a guest payment link. Republish identical values and confirm the
   link still works. Start a separate checkout before withdrawing eligibility.
2. Change and restore the value before the next read. Check eligibility,
   guest permission, visibility, patient, amount and explanation independently.
   The old link must stay retired for both viewing and checkout in all six cases.
3. Deliver the delayed simulated confirmation twice. Require one held event,
   the outstanding balance and no new posting or receipt. Retry a current
   checkout independently and verify one posting and one receipt.
4. Check a rollback, a change on a different bill, an explicit higher
   revision and attempted lower or missing revisions. Issue each statement
   against the revision read from the billing owner.

See [the corrected fixture results](security-review.md#integrated-billing-recheck-on-c10cce7).

## Signed-in appointment and billing speech on a49f63f

Repeat the [installed journeys](#integrated-synthetic-replay-for-a49f63f)
on a fresh synthetic site for each path. Start with the Session Desk
appointment at 09:00. Use Keycloak and the separate in-person verification
step. Run Chromium at 320 × 740 with Orca and a virtual speech sink.
Record focus separately from speech. Keep the browser response, the
spoken status and the owning record as separate checks.

1. **PP-03** Use Tab and Enter to book 10:00, then move 09:00 to 11:00.
   Listen for the original and destination times on the move control.
   Use heading navigation and Down Arrow to read **Next appointment**.
   Expect 09:00, then 10:00 after the move.
2. Request cancellation at 10:00. Check the immediate announcement and
   reopen the patient record. Read the time, clinician, clinic, time
   zone and pending status before reaching **Visits and history**.
   Approve as staff. Verify 11:00 becomes first. Repeat for 11:00 and
   check the empty state again after reload. Require two distinct
   no-fee dispositions and history on the original visit threads.
3. **PP-04 and PP-05** Download the original USD 15.40 statement.
   Take the billing fixture offline. Hear the unavailable state and
   billing assistance. With the unavailable page still open, restore
   billing and correct the amount to USD 12.75. Use Shift+Tab from
   **Call billing** to reach **Refresh my record** and press Enter.
4. Check the amount and explanation. Pay by keyboard, confirm the
   pending announcement and refresh before settlement. Submit the same
   synthetic confirmation twice. Refresh and hear USD 0.00. Verify the
   receipt and corrected statement downloads against the issued bytes.
   Use Shift+Tab from the help link to reach **Sign out**, then Enter.
   Check a fresh tab before completing Keycloak sign-out.

See [the speech results and limits](security-review.md#signed-in-speech-results-on-a49f63f).

## Native staff recovery and practice help

Use a new isolated Frappe site for each row. Follow the native member
setup in `tests/patient_portal/installed_browser.md` with
`--split-clients --native-registrars`. Keep signup closed. Start with
**Work email** and **Next**, check the prefilled address in Keycloak
and return to **My Practices**. Use the patient sign-in separately.
Keep all mail local and use only synthetic data.

| Bridge option | HealthLinc address before worker startup | What to check |
| --- | --- | --- |
| `--delivery-timeout` | Synthetic site | Interrupt each email handoff before commit, once from patient details and once from Flutter search. Confirm both show stopped on reload. Start a fresh in-person handoff. After the failed first patient view, sign in again. Verify the practice still has to confirm identity before the patient can open the record. |
| `--no-healthlinc` | Omit `open_practice_healthlinc_url` | Book 10:00. Use the skip link, Enter and Tab to reach **Call scheduling** and **Call billing**. Verify each telephone target and the absence of **Open HealthLinc**. Move the visit to 11:00 and repeat the checks. |
| `--no-healthlinc` | Set `open_practice_healthlinc_url` to `/intake` | Repeat on the second site. Refresh the record on both sites. Check one visit, two history rows and the same visit thread. Compare HealthLinc counts before and after. |

See [the installed recovery and help results](security-review.md#native-staff-recovery-and-practice-help-results).

## Native sign-in after inactivity

Run [the short and full checks](#t026-full-idle-interval) again with
the installed native registrar from `tests/patient_portal/installed_browser.md`.
Use separate disposable sites, a private synthetic Keycloak realm and
`--split-clients --native-registrars` on each. Start with Work email
and Next. Count the same registrar twice, once before inactivity and
once after fresh sign-in. Expect four patient sign-ins. Reconcile each
client separately against the successful returns on the server.

For `--idle`, verify that the one-minute test ends by restoring the
original 15-minute setting. For `--idle-default`, read the original
setting and leave it unchanged. Wait for the full interval in real
time. Record the active refresh, elapsed time and refused actions.
Check the audit, disclosures, booking, acknowledgment and billing
records before any fresh activity. See [the results](security-review.md#native-inactivity-results).

## Supported phone observations

On December 20, 2026 UTC, Brett approved automating the remaining
Samsung guest checks with TalkBack off. Use browser results for focus,
entry and task behavior. Attribute speech only to the operator's
reports, including the [direct visit check](security-review.md#phone-scope-and-direct-visit-check).
Keep unobserved speech unverified. Brett deferred iPhone Safari with
VoiceOver to a version after v0.9.0. No specific version or date was
chosen. Exclude it from this release's acceptance count.

On the [selected synthetic build](#integrated-synthetic-replay-for-a49f63f),
record operator observations separately from server events. Match
each test inbox link with its page load before attributing speech to
opening that page. Check the field, next action, submit result and
saved state separately. Record retries without replacing the first
attempt. Do not retain codes or message bodies.

Before the patient check on Windows, verify that the same Python
process used for manual testing can load `America/Denver` and display
the appointment times. Run a standalone form check before importing
browser test dependencies. A browser rehearsal can load time-zone
data that the manual process lacks.

After booking, record the spoken confirmation separately from the
date, local time, clinician, location and status under **Next appointment**.
Compare the choice with the saved visit. Distinguish hearing document
controls from retrieving a document. Check practice help, the return
from the local companion page and sign-out in the same session.

### Guest opening and keyboard observations

For each synthetic visit and payment link, start one trial at a time.
Label direct entry, opening from the test inbox in the current tab,
and opening from the inbox in a new tab. Note whether the destination
tab was fresh or already in use. Record the device, input method and
initial focus. For a manual speech check, record what was heard before
moving focus. An inbox event cannot establish what the destination
page announced.

Match the destination request to that trial before assigning a result.
If the report predates the request, retain it as an observation and
repeat the opening. Record silence separately from a missing observation.
For keyboard entry, use Tab from the link, type the synthetic code and
press Tab once. Record the focused control on the first pass. Record
speech only for a manual speech check. Then move back and forward for a separate retry. Never
record the code. A paste and a swipe exercise a different path.

### Returning from HealthLinc

If a local session expires, retain the failed attempt and note whether
the companion page was requested. For a retry, use a fresh synthetic
session with the same appointment already booked. Compare the visit
before and after the handoff within that session. A seeded visit
cannot establish continuity across sessions.

1. Sign in and choose **Open my record**. In this phone fixture,
   Practice help shows only phone links until the record opens.
   Note the appointment, clinician, time, location and status.
2. Choose **Skip to practice help** and **Open HealthLinc**. In the
   new tab record the spoken heading and the name and role of
   **Sign in to start your intake** separately. No login is needed.
   If the local preview says **Return to the practice tab**, record
   that separately from the link announcement.
3. Close the companion tab. In the original tab choose **Refresh my record**.
   Compare the spoken visit details with the appointment in step 1.
4. Choose **Sign out** and record the announcement. Check the help
   links on the immediate response and after reopening the patient
   page. At each point record sight and speech separately. Verify that
   sign-in is available and that no appointment, history or balance
   is visible. With both practice numbers configured, check for
   **Call scheduling** and **Call billing** and no **Open HealthLinc**.
   The standalone fixture must clear its companion destination when
   it ends the simulated patient session.

See the [Samsung observations](security-review.md#samsung-talkback-observations-on-a49f63f)
and the separate [browser and installed site checks](security-review.md#supplemental-portal-checks-on-8363703).

## Verify the appointment after returning from HealthLinc

Use the local code candidate `28b2b86` and the instructions in
`tests/patient_portal/installed_browser.md`. Use separate, disposable sites
for guest-first and patient-first checkout. Use synthetic records only.

1. Before any visit changes, check **Next appointment** against Session Desk.
   Expect one linked visit and one history entry. Match the seeded day,
   09:00 America/Denver, Synthetic Visit Clinician, Demo clinic and Confirmed.
   Keep both appointment and visit references for comparison.
2. Check the simulated unavailable destination, then open the installed
   companion by keyboard and by touch. Close its tab without signing in.
   The practice tab should retain its address, including the help fragment.
   Scroll to the end. On the 360 × 780 test viewport leave at least 102 CSS
   pixels below **Open HealthLinc** for a 96-pixel notice and the focus ring.
3. Compare the appointment again, choose **Refresh my record**, then repeat
   the comparison. The appointment and visit references, status and full
   card must match the original. A matching clinic alone is insufficient.
   The separate keyboard test goes back through both telephone links with
   Shift+Tab to **Refresh my record**, then activates it.
4. On the Samsung use the West clinic fixture and record spoken output
   separately. Check the return with Undo visible, the appointment after
   refresh and the signed-out view before and after reopening. Use the
   device and fixture actually tested for each observation.

See [December 20 results](security-review.md#healthlinc-return-and-appointment-continuity).

## Verify sign-out after HealthLinc return

Use the test driver at `acd133e26cd2d0783e91a5dd40af0777b216a9a8` with
the private Keycloak realm, native registrars and installed companion.
On fresh sites, run `--installed-healthlinc` and repeat with
`--installed-healthlinc --patient-first`. Use the appointment and both
references from the preceding return check.

1. Sign out of openPractice after the refresh. Check the immediate
   response and a new portal tab before completing Keycloak sign-out.
   Both should offer **Call scheduling** and **Call billing** with the
   configured numbers. Neither should show **Open HealthLinc**, the
   appointment, visit history or a balance. Confirm the fresh tab offers
   guest code entry.
2. Confirm sign-out at Keycloak. Follow the return to **Sign in to
   openPractice** and sign back in. Choose **Open my record** and match
   the visit and booking references and the complete appointment card.
   Check that **Open HealthLinc** is available again.
3. Continue the original scheduling, billing and recovery checks.
   With separate clients, expect two staff callbacks and five callbacks
   on the portal client. Include the first patient's additional sign-in.
   Run `--household` separately and verify both adults can sign out and
   exchange browsers without exchanging records.

See the [installed sign-out results](security-review.md#installed-sign-out-after-healthlinc-return).

## Reconcile the seven installed journeys

Use the driver and flag combinations in
`tests/patient_portal/installed_browser.md` at `acd133e`. Keep each run on
fresh sites with separate Keycloak clients and native registrars.

1. Run the three sign-out journeys above. Add `--account-free` and
   `--contact-window` on separate sites, each with `--staff-only` during
   realm setup. Check for one staff callback and zero portal callbacks
   in each guest-only run.
2. Run `--cancellation` and `--claim-rehearsal` separately. Use the mock
   chart, a local claim file and simulated acknowledgments. Verify one
   restored slot after a repeated cancellation decision and a single
   frozen claim after a repeated preparation. Keep external delivery off.
3. Compare the application manifest and driver digest across all seven
   runs. Count staff and portal callbacks separately. Match the browser
   page counts to the server responses by status, adding one success
   per logged download. Investigate any extra response or disclosure.

See the [per-journey counts and database results](security-review.md#t026-installed-journeys-and-recovery-on-acd133e).

## Switch between guest tasks in one tab

At code `dd3bca79fe1881d5844a326cb0c5cb55d79710fd`, run the existing
browser acceptance suite from the code root with its Chromium, Firefox
and time zone dependencies installed.

```sh
PYTHONPATH=src python3 -B tests/patient_portal/browser_acceptance.py
```

Read both `same_tab` entries for each browser and input method. Each
order uses a fresh synthetic store with signed-in access disabled.

1. Start with a visit link. Acknowledge the instructions, choose **Use
   another link** and enter the payment code. Start checkout. Switch back
   to the visit and check that the acknowledgment remains. Reopen payment
   and retry while confirmation is pending.
2. Repeat starting with the payment link. Check that switching leaves
   both fields empty and the previous task cannot be resumed. Each task
   should show only its own information.
3. In each order require one checkout and no receipt until confirmation.
   Deliver the same simulated confirmation twice. Verify a single posting,
   receipt and acknowledgment with no enrollment. Refresh the final task
   and check the zero balance or **Already acknowledged**, as applicable.

See the [device and browser results](security-review.md#guest-entry-and-completion-by-revision).

## Integrated retest on aa32e0f

Use code `aa32e0ffbf6205d5a8503f94e63216725dd55c1d` with the PP-01 through
PP-08 requirements at `792a2ce65d1bf4fbc659811275f7e9a42642cd3e`.
Use HealthLinc `8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5` on a separate
test host and database. Keep the private inbox, text, checkout and claim
responses synthetic. Use a new disposable site per journey. Keep the
installed host separate from the wheel. Leave live services disabled.

Use the earlier seven-journey section only for its argument combinations.
For the historical run use the `aa32e0f` driver, tests, host, wheel and
staff build together. For T028 take **all** of these from the exact code
pin under review. Record both assembly pins and the HealthLinc revision
before running. A mixed build cannot serve as the merged smoke.

The setup in `tests/patient_portal/installed_browser.md` assumes an
external isolated runner. The registry script supplies the bench setup
and storage checks. Running `deploy/registry/run-bench-tests.sh` alone
does not create the portal runner. For each journey the runner must
create its own disposable bench, proxy and browser, internal network,
site databases and temporary storage. Register cleanup before starting
them, publish no ports and use synthetic identities only. Check storage
before seeding and again after browser exit, including the portal tables.
Use native registrars and separate clients as specified in the argument
table. Guest-only sites use `--staff-only`.

Enable the optional Mailpit receiver to reproduce the recorded email
counts. Follow “Invitations and guest messages on the disposable bench”
in that same document. Add the mail container to cleanup before the
bench, then run `bash t026_mail.sh "$bench"` before starting workers.
Check for nine messages and 18 reads in each checkout order. Keep
text and payment confirmations simulated. Run with Python assertions
enabled and record the browser, server and disclosure totals separately.

1. Follow the seven installed journeys above. Use the staff web build with
   the invitation method enabled. Also verify that the default build
   omits it. Exercise search and record invitations, the grant and contact
   changes, assisted verification and a late revoke after navigating back.
   Wait for the actual practice picker. A timed-out write must settle
   before a new status read for that patient can succeed.
2. Move a confirmed visit after another writer removes the destination or
   advances its cutoff. Check that the original remains booked, another
   available choice is shown and no extra history is written. Verify that
   unavailable historical visits do not hide current visits or balances.
   A direct action on an unverified visit must still fail.
3. On a separate database fixture install the host, prepare the practice
   schedule, and run `tests/patient_portal/installed_override.py` beside
   the installed recovery, control and store modules, from the bench sites
   directory. This command calls the owner directly. It seeds its own
   account-free test data. Leave browser client flags off for this fixture.
   Check the registrar, both grants, approved reason and one exception
   for a different patient. Retry, withdraw each grant and try overlapping
   the original patient. Compare both Desk events and the portal audit.
4. Use `installed_recovery.py` on a fresh MariaDB site. Confirm that a
   second writer can replace the pending cancellation request while the
   reader holds a repeatable-read snapshot. Reject both stale decisions
   and observe a withdrawn balance under the same transaction conditions.
   Keep processor confirmation, duplicate retries and recovery independent.
5. On an authorized positive balance, remove the merchant account before
   checkout and change it while an attempt is pending. Check both views
   for the pending or unavailable announcement, billing help, no unusable
   payment action and no extra checkout. A guest must never receive
   merchant fields. Restore only the synthetic test setup.
6. Return from the separate HealthLinc host and verify the appointment,
   practice help, sign-out and re-entry. With a same-host companion,
   including another port, omit its link and keep telephone help usable.
   Use the approved reduced phone scope. Keep the physical device
   observations tied to their original revisions.

See [the panel and isolated results](security-review.md#integrated-retest-on-aa32e0f).
