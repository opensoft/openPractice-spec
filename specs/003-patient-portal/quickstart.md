# Patient portal quickstart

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
