# Patient portal security review

See the [T026 decision](t026-acceptance.md), the [integrated retest](#integrated-retest-on-aa32e0f)
and the [T028 closure](t028-closure.md). Earlier entries describe their original revisions.

[T026 disclosure checks](#t026-disclosure-checks)

[T026 database observations](#t026-database-observations)

[T026 idle results](#t026-idle-results)

[Invitation handoff results](#invitation-handoff-results)

[Installed web return results](#installed-web-return-results)

[Invitation email results](#invitation-email-results)

## Independent visit tools

The review scope is the calendar renderer, practice-contact controls and HealthLinc browser navigation. The synthetic Flutter fixture serves a fixed synthetic appointment projection and uses controlled phone numbers and a browser-intercepted HTTPS destination. The fixture has no production route. [Code at dd5c3b5](https://github.com/opensoft/openPractice-code/commit/dd5c3b55b7d25d5b4df66cc7ccf654d218872aef) · [Visit-help contract](contracts/visit-help.md)

| Boundary | Control |
| --- | --- |
| Calendar disclosure | The renderer accepts only a calendar UID, aware schedule, time zone, export time and optional public location. It writes no patient or appointment identifier. It escapes location text, rejects URL, email and control-character input, and emits a single neutral event. |
| Calendar authorization | The fixture stands in for the owning scheduler and authorized access. The integrated attachment route must recheck patient, practice and confirmed-appointment scope, including revocation and unavailable scheduling state. |
| HealthLinc navigation | The deployment provides a static HTTPS destination. The UI rejects user credentials, query strings and fragments and opens the exact destination only on activation. Browser navigation omits a referrer and opener. |
| Practice contact | The displayed practice contacts stay available with missing appointment or HealthLinc configuration. The phone action uses only a validated configured number. |
| Staff, patient and guest acceptance | The identity and delivery profile, the real appointment and guest contracts, processor and document authorization, and diagnostics checks remain under integrated review. The deploying team must verify the actual HealthLinc app association and web fallback. |

The independent browser and unit checks passed on code `dd5c3b5`. Integrated authorizations, the production portal route and the configured HealthLinc domain still need the owning security review. [Exact CI run](https://github.com/opensoft/openPractice-code/actions/runs/47772439107/job/146471774840)

Codex reviewed the independent controls on December 7 at `b7b541cdd72ae85eaeaa7f5a22e75b1dbd6c6d2a` with no unresolved findings. The Python 3.10 import concern was corrected with `timezone.utc`. The two Dart findings described doubled escapes. The checked-in patterns already match the intended characters, and the focused widget tests verified formatted phone dialing, a valid HTTPS fallback and unsafe URL refusal. Chromium verified the exact fallback without sending a referrer, cookies or authorization. [Codex review](https://github.com/opensoft/openPractice-code/pull/32#issuecomment-7478463413) · [Exact CI run](https://github.com/opensoft/openPractice-code/actions/runs/47795646163/job/146548617757)

Code PR #52 verified that calendar locations reject root-relative and dot-relative paths, a query-only reference, a host-relative link, and an HTTPS scheme form without slashes. The renderer still accepts a descriptive public site label with punctuation. Seven calendar tests passed on Python 3.10.22. Flutter and Chromium verified keyboard-triggered download and the configured HealthLinc fallback without forwarding credentials. The pinned registry bench also passed. Codex reported no findings at `6379339e28e8a62ea9cc01ce3f58556dcfa46fbb`. The registry candidate at `fdbc59222740c47f21a46b35a817515fd53c9fb1` has the same Git tree. [Portal CI](https://github.com/opensoft/openPractice-code/actions/runs/47901665465/job/146915948226) · [Registry bench](https://github.com/opensoft/openPractice-code/actions/runs/47901608033/job/146915692427) · [Code PR #52](https://github.com/opensoft/openPractice-code/pull/52)

The [Orca rehearsal](quickstart.md#independent-screen-reader-rehearsal) adds
screen-reader output for the synthetic calendar flow. The browser announced its
own download completion, and the standalone fixture showed inconsistent speech
on repeat runs. The integrated T026 screen-reader and authorization evidence
remain pending.

## Integrated design and release evidence

Track invitation and identity proof, cross-practice access, browser and diagnostic disclosure, scheduling retries, verified payment, guest scope, and disablement in the shared register. The registry branch holds that register alongside its patient identity and audit risks. [Portal risks R-PP-01 through R-PP-07](https://github.com/opensoft/openPractice-spec/blob/d225d83c01a3301ada24b05d6a5387956acd212d/security/risk-analysis.md#feature-003--patient-portal)

| Checkpoint | Evidence to record |
| --- | --- |
| T008 design review | Name the security reviewer and record the review date, exact portal design and owning interface revisions, and the disposition of each applicable risk. Use the accepted decisions from T002–T005 and the corresponding T007 contracts. The independent calendar and fallback evidence above covers the fixture only. |
| T026 integrated synthetic acceptance | Use two practices, named staff, distinct patient identities and a shared mailbox. Record the exact tested code, spec, configuration and runtime revisions. Attach results for successful and denied requests through staff, patient and guest entry points, with protected audit, browser, transport, diagnostics and accessibility evidence. |
| T027 disablement and recovery | Record the operator steps and test evidence for disabling signed-in access and new invitations. Verify direct access denial, retained records and audit, and both permitted guest paths in a signed-out browser. Repeat the affected checks when access is restored. |
| T028 release | Link the accepted security disposition and runtime results to the reviewed assembly pins. Record the promoted digest and the smoke and recovery evidence against it. |

## Isolated patient workflows

**T008 accepted for synthetic use only.** On December 18, 2026 at 23:37 UTC,
independent reviewer `patient_review` (Codex) reviewed the service, web
handlers and browser test source for openPractice code
`68897caf2f62871c0c7be8e9b2055b7211104ca2`, tree
`5e9f1b39dc33c0377c85e1ffc9b8696f43a42aae`. The reviewed
[patient journey contract](contracts/patient-journeys-v1.md) is from spec
`77826a2bf77c76b204dac243291433da8f5146e0`, SHA-256
`9f86716d7dc9bd3e1925a0a86c8f8fa5696d4ff4b9658247bc71bad34e8c6c30`.
Brett approved the local spec and risk record update as product, practice
and billing owner. The independent reviewer reran all 19 service and view
checks against temporary SQLite databases. No cases skipped.

The first review required masked contact previews, a final destination
check, terminal invitation handling, current issued documents, payment
eligibility, and invalidation when instructions change. The second
required forms bound to the guest grant that rendered them, correct
display of a declined cancellation retry and staff detail limited by
granted role. The reviewer verified those fixes on the revision above.
The separate browser operator ran the [journey matrix](quickstart.md#isolated-staff-patient-and-guest-matrix).
Browser execution and independent code review are distinct evidence.

### Risk disposition

- **R-PP-01** · Masked preview, permission revision at confirmation and dispatch, one-use proof, 24-hour expiry, revocation and recovery passed. Verify real identity and delivery adapters.
- **R-PP-02** · Practice and patient checks, revoked access, reassigned responsibility and current issued versions passed. Verify installed owner projections and storage policy.
- **R-PP-03** · Guarded loopback, private downloads and limited audit fields passed. Verify hosted TLS, diagnostics, browser storage, live app association and external handoff.
- **R-PP-04** · Slot contention, retry, original booking retention and declined cancellation display passed. Verify scheduling and financial dispositions on the owning services.
- **R-PP-05** · Processor event matching and repeated confirmation produced one posting and receipt. Verify actual processor admission and accounting reconciliation.
- **R-PP-06** · Task, grant revision and stale-tab checks passed for both disabled-portal guest journeys. Verify real link delivery and deployed task authorization.
- **R-PP-07** · Disablement and restoration retained records, guest actions and audit rows. Verify installed recovery, operator roles and release evidence.

The [risk register](../../security/risk-analysis.md#feature-003--patient-portal)
keeps installed risks open. R-PP-03 is limited to the guarded loopback
test adapter. The fixture supplies identities, destination permission,
appointment ownership, document versions, guest grants and offline
processor events. It neither configures an installed route nor admits
real people, money, messages or facility access. Recheck changed
interfaces against the owning systems before operational acceptance.
T026 and T028 remain open. [Portal tasks](tasks.md) · [Owning decisions](research.md)

### Appointment follow-up · December 18, 2026 Pacific

Independent reviewer `patient_review` (Codex) accepted local code
`48f139408f691c902662438401f0af8b1c1b77fa`, tree
`270364399fd741195d05a5dd8777d94d23d78d5a`, against the recorded
spec `8fbc415e415b74289af2305bd28cd5db6adc6f35` at 23:54 UTC.
The intervening `1ef4533` added only a recovery test. Four new tests
covered an unavailable initial slot, a competing move, a stale move,
and the next visit while cancellation is pending. Six additional checks
covered practice and office scope, slot eligibility, pending capacity,
staff override and revocation. A declined retry retained one history
record and no cancellation disposition. No blocking findings remain
for this synthetic change. All seven risk decisions retain their scope.

The operator independently reproduced the browser matrix, including
return from the controlled external destination after a simulated outage.
The [follow-up results](quickstart.md#appointment-and-browser-follow-up)
leave installed owner, assistive technology and release gates open.

### T008 follow-up on keyboard entry and refresh

On 2026-12-19 UTC the independent patient portal reviewer accepted the
synthetic UI change from `48f1394` to `a053724ad735cad90c93571f215a912ddb362b9c`
against spec `15bd4ed2a0f55f91ddd3aa5be4ecdf3304287e81`. The view and
keyboard tests were the only changes. All three keyboard and refresh cases
and four appointment cases passed. The initial focus target is a local help
link outside the forms. Each explicit guest refresh reads current state.
Five stale requests left account, invitation, acknowledgment, checkout and
payment state unchanged.

R-PP-01 through R-PP-07 retain their existing synthetic scope. The
[transport rehearsal](quickstart.md#keyboard-help-and-transport) used a
test adapter with scoped synthetic identity. Installed routes, native
browser trust, owning service authorization and physical devices remain open.
No facility acceptance or release decision follows from this review.

### T008 registry invitation review

The independent reviewer accepted the six-file change from `a053724` through
`28bce16ddc83869e85f37a9c48d612efae1abe64` against spec `485decf` on
2026-12-19 UTC for isolated synthetic invitations. This supersedes the
narrower review of `28da730`. The earlier adapter could leave an attempt
confirmed when the registry could no longer return the patient.

The reviewer reproduced the old behavior and passed 13 invitation tests
on the correction. Missing roles at preview, confirmation and dispatch
each stopped the old attempt with one scoped audit event. Restoration
could not reactivate it. Only a new attempt could deliver once in memory.
The four 24-hour expiry boundaries and 20 cases of changing authority
or contact destination also passed. The registry store and grants were
fixtures. Cross-store coordination, installed dispatch and both guest-link
delivery integrations remain open.

### T008 registry guest links

The independent reviewer accepted the seven-file delta from `28bce16`
through `405524bbee95a0d1d1350e9bf48c452b33ac99eb` for synthetic guest
links only on 2026-12-19 UTC. All 14 guest, 13 invitation and seven
contact-hold tests passed. Eight further checks covered dated permission,
practice changes, temporary outage and exact expiry for arrival email
and payment text. The single-process recovery review was separate from
the ten-process fixture run.

The registry adapter kept arrival and payment permission separate.
Restoring a destination could not revive a stopped link. A fresh link
was required. The guest view retained two practice contact links and
offered no external application link. Synthetic owner records, in-memory
delivery and simulated processor callbacks limit this evidence to the
isolated profile. Installed transaction boundaries and owner-service
authorization remain open.

### T008 · Contact history and help on 53721ba

The independent implementation reviewer accepted the isolated synthetic
controls on `53721baf7076d906f79a544d49eb4fc1557c2e8a` against
`dec90991ea07582a37683fa055d08f5a61a6f930` on 2026-12-19 UTC.
This local evidence review covered the four-file change through
`c4e04d3` and the subsequent single-file compatibility correction.
It did not grant authority for a hosted or live service.

- Relevant effective contact and restriction history contributes to the
  portal delivery binding. A lifted restriction cannot revive an old
  invitation or affected guest link. Future restrictions and unrelated
  guest channels remain separate. Fresh authorized attempts can proceed.
- Non-portal projections use the existing current-only call. Portal reads
  explicitly load history even when the caller starts with an empty list.
  The prior failing peer restriction projection passed on this revision.
- The synthetic page title describes the help link without naming the
  patient or disclosing activity. Guest help remains limited to practice
  calls. The independent review covered source and recorded evidence.
- The [isolated evidence](quickstart.md#registry-history-and-local-browser-trust)
  includes a real registry and separate synthetic browser runs. The portal
  database and simulated callbacks do not establish cross-store atomicity
  or live financial authority. T026 and T028 remain open.

## T026 guest transaction evidence

The [disposable recovery run](quickstart.md#installed-guest-transaction-recovery)
on code `f5c98bf722cc5fccd6a8ca59d51d9c32a3347f87` covers a narrow
part of R-PP-07. The previous split-store rehearsal could persist a registry
hold while losing the associated portal audit change. The new fixture
commits both in one MariaDB transaction under the practice lock. A crash
after database commit may still leave the independent audit checkpoint
behind. Verification detected that state and the registry replayed the
valid tail without duplicating records.

The test uses fixed portal projections, a simulated processor and an
in-memory delivery sink. It does not exercise a durable outbound queue,
concurrent edits to the projections, authenticated HTTP recovery or live
money movement. Independent review of the earlier code remains scoped to
that revision. No risk disposition or release approval changes.

## Installed browser evidence for T026

[The browser rehearsal](quickstart.md#installed-portal-browser-rehearsal)
on `faa4e38f48e8b078ba4a7e47f88731c94f88b64b` used a test-only Frappe method,
synthetic authentication fixtures and the installed registry. The method
checked the office grant and the registry's current patient record.
The browser carried an opaque handle. The isolated inbox committed a
sealed message with the issuing command and cleared the payload after
acknowledgment. No message left the test.

Chromium sent a null origin on a form submission under `no-referrer`.
A separate loopback comparison reproduced the refusal. With the existing
`same-origin` policy, the browser sent the expected origin and fixed route
on same-site form posts. The origin check remained in force.

The fixture provided the appointments, financial projections, processor
and synthetic HealthLinc identity. The run does not establish live service
admission, a production transport, physical accessibility or independent
approval. T026 and T028 remain open.

## Portal and Desk booking boundary

The [installed scheduling rehearsal](quickstart.md#installed-session-desk-and-patient-portal)
on `f9e1153f2d3fb13d790dcbc0f5034229de1039b0` exercised the practice roster
and native Desk appointment persistence. A patient received no staff grant.
The browser supplied a published choice. The server resolved the practice,
patient, office, clinician and location. The installed practice lock covered
the portal command, appointment and binding. Replayed confirmation retained
one appointment. A stale check-in after cancellation could not advance it.

The synthetic publication policy covers standard 15-minute, in-person clinic
visits in Denver. Patient changes use the linked native occurrence. Staff
adjudicate pending cancellations in the portal staff view and read the
active schedule in the registry app. The run does not establish staff-side
capacity enforcement across channels, import of unrelated staff bookings,
live identity, billing or delivery integrations, or physical accessibility.
T026 and T028 remain open. No release or facility approval follows from this run.

## Shared booking capacity in the isolated practice

At `f0e006d7ebda69a3d2216f74b17e254391dbffaf`, two authenticated browser sessions submitted
competing requests for the same roster clinician at different sites in
different modes. The controller observed both requests waiting at the
practice row before each release. The staff and patient paths both checked
committed occurrences under that lock. A losing move kept the original
booking and disclosed no ALF details in the patient view. A losing staff
request returned HTTP 409. The committed move survived a lost response
and replay without another visit or history entry. The old guest link
returned 403 after the move. A new link required an independent acknowledgment
and worked after protected access was revoked. Pending cancellation
kept capacity occupied until staff approval.

The patient schedule read checked current access before attaching the
published staff visit. Matching used practice, office, patient, clinician,
location, mode, time and visit details. Ambiguous publications did not link.
The synthetic run recorded one staff appointment link and verified the practice audit chain
after reconnect. Local tests also checked midnight boundaries and disabled
scope. The browser observed 8 protected refusals and
11 interrupted responses over TLS 1.3.

This is evidence for the temporary published schedule and synthetic accounts.
It does not establish hosted transport, live service integration, physical
accessibility, release approval or facility access.

## Patient billing scope and statement replacement

Using local code `60a854ba81e133360be64c13edb09a7907f6e567`, the browser showed neither
the restricted guarantor balance nor a multi-patient statement. With no
owner rows available, the signed-in patient still had schedule access,
saw billing help and had no payment or statement action. A document
requested from an already open page returned 403.

After the owner revised the amount, the old statement form, patient payment
form and guest payment link each returned 403. No checkout had been created.
The old guest link was tested before the practice issued a replacement.
Five successful document reads were audited. The original and corrected
statement issue records retained their respective digests.

The two browser contexts shared a single pending checkout. The isolated
processor confirmed the event twice. The database held one payment and one
receipt, and the authorized zero appeared only after confirmation. These
results cover the synthetic view and simulated confirmation. They do not
establish integration with a live billing owner or processor, external
delivery, production authorization or hosted acceptance.

## Help navigation on the installed synthetic profile

At `93be4977d5fdc16ce156e734990f2e8ee6535663`, only explicit keyboard and touch activations
opened the test destination. The browser intercepted both GETs for the
exact synthetic HTTPS URL, without a query, fragment, cookie or referrer.
The fallback and outage pages had no opener. No request reached a real
HealthLinc service. The patient's schedule remained usable in the original
tab. After revocation, the refusal page kept both phone actions and had no
HealthLinc link.

The status region used polite live markup. Repeating a guest acknowledgment
from the protected patient view preserved the original actor and completion.
This run verifies browser behavior only. Physical screen-reader output,
a supported installed app, association on an approved domain and live
fallback remain separate acceptance checks. It grants no live access or
release approval.

## Distinct invitation and access revocation

At `cbdc3995e29b384a456beda5bb68ad3bce909351`, the practice checked the exact pending
attempt before revoking it. Reissue and revocation retired pending verification
references. The local service tests rejected a stale staff action against
a replacement and confirmed that stopping an invitation preserves the
existing verified binding. The separate full revocation closed protected
access. The browser tested both sides of the 24-hour boundary and denied
record access to the second synthetic subject using the same inbox.

The practice's no-email instruction stopped confirmed delivery and held the
next preview. The in-person substitute delivered no email or text. Its sealed
handoff was collected once and required staff verification. The check matched
audit entries to the actor, patient, channel, time and outcome. The run ended
with no active access, pending verification, unread delivery or waiting handoff.

The synthetic identity provider, private handoff and delivery sink remain
test substitutes. This evidence does not qualify native Flutter invitation
controls, real delivery, live identity, hosted diagnostics or release approval.

## Flutter staff invitation evidence for PP-01 and PP-02

Local code `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375` on Frappe 16.65.0 and Chromium
`156.0.8078.149` passed both registry entry points with synthetic data.
The Flutter SDK was `ae9b586f34a8443573f82ef57c3bf914a908cbf7`. The isolated build and the served
`main.dart.js` matched SHA-256 `e8a41836c7e19aba579852c4cf557f1e8709ea7eeb0b20806f6e0ab10256c010`.
The default setting, delayed response on a patient switch, separate
confirmation, and loss of access were covered in the 144 staff tests.

The two tabs and staff portal used the same portal invitation service.
The office read contained three visits. The selected patient had one clinic
visit. The other patient's two ALF telemedicine visits stayed out of that view.
The registry request resolved the signed-in staff member and practice
under the registry lock. The UI received a masked destination and a
revision for the selected patient. An outdated revocation returned 409.
The replacement still reached pending verification and became unusable
once revoked from the current record. Both invalid presentations returned
403. The restricted email and assisted preview produced zero additional
deliveries. Reload showed the stopped state.

Withdrawing assisted authority left the email confirmation in place.
Withdrawing invitation authority hid the action without removing registry
access. Restoring authority did not revive either the email or assisted
confirmation. Both outdated dispatch requests returned 409 with no delivery.

Browser checks required TLS 1.3, no-store caching, same-origin referrers,
frame denial, content type enforcement and a restrictive content security
policy on portal pages. The two Flutter tabs added three email previews,
three email confirmations and two email sends. Two assisted previews and
one assisted confirmation produced no additional handoff. All channel
entries matched the staff member, patient and a positive timestamp.

The entire rehearsal ended with 11 local inbox deliveries,
7 emailed invitations, 4 targeted revocations,
104 portal audit rows and registry anchor 60. No active
access, pending verification, unread delivery or uncollected handoff remained.
The scheduler and issued document references were unchanged during these steps.
The focused rerun passed 162 cases, the backend suites passed 1,156 and
the separate installation passed four interruption checks. The two sites
were removed. T026 and T028 remain open for integrated acceptance and release.

## T026 browser storage and diagnostic observations

On local code `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375`, the isolated Frappe 16.65.0 site ran
Chromium `156.0.8078.149` with the same staff bundle. The replay
checked 202 portal page responses, including refusals and
planned interruptions, and 21 registry invitation states.
The highest observed entry count for each of the five storage categories
was zero. None of the 15 synthetic markers appeared in
223 page URL checks, 397 request URLs,
62 console messages or 0
uncaught browser error events.

A mid-run diagnostic sample found no matches in five application server
log lines. The proxy had access logging disabled and no diagnostic lines
were available. This sparse sample gives no assurance about full server logs.

The portal audit, dispatch and revocation counts matched the earlier
run. The site sent no external messages and its disposable resources
were removed. These checks cover the sampled states and listed markers.
Full server and provider diagnostics, browser history, downloaded files,
cookies and transient writes between samples remain outside this observation.
The physical accessibility and owner acceptance gates remain open.

## Orca speech for the Flutter search result and patient record

Local code `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375` used the same Flutter JavaScript digest as
the integrated site. In isolated Chromium 156.0.8078.129 with Orca, eSpeak
and native keyboard events, the patient, invite, confirm and dispatch buttons
each received focus and were spoken separately. Orca spoke preview,
confirmed and sent. Both the 390- and 1,200-pixel checks read the patient
name and masked email on the second Down Arrow after preview. The destination
required explicit navigation. The changing buttons did not retain focus.
The detail view at both widths also announced each action and state.
After Enter, focus moved to **Back**. Three Down Arrows read through the
patient name and status to the confirmation and masked address.
The additional desktop run without Down Arrow verified labels and status
announcements only.

These checks used the compiled UI with fixed synthetic registry responses.
They cover both entry points in the virtual desktop. The separate installed
browser run checks real staff requests on the disposable site. Physical
devices and independent T026 acceptance remain open.

## T026 end-of-run diagnostics on the isolated site

On code `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375` against spec `bd3fa9b014e15a28759e9222375f0fc424282522`, the two-practice run used
Frappe 16.65.0 and Chromium 156.0.8078.149 over loopback TLS 1.3.
The same Flutter bundle and application manifest were used. The matcher
recognized all 30 positive controls and ignored the clean control.

| Source | Lines before browser | Lines after browser | Final lines with a marker |
| --- | ---: | ---: | ---: |
| Bench logs | 9,037 | 9,123 | 0 |
| Site logs | 9,006 | 9,092 | 0 |
| Gunicorn output | 5 | 5 | 0 |
| Test-only Gunicorn access log | 1 | 320 | 0 |
| Proxy diagnostics | Not sampled | 0 | No lines to check |

Each Frappe log group grew by 86 lines. The groups can contain the
same events. Neither group contained any of the 15 fixed markers.
The 320 access entries included one readiness request. Of these entries,
208 reached the portal screen. They match the 165 successful pages, 26
expected refusals, 11 planned interruptions and six downloads checked by
the browser. The downloads were four statements, one calendar entry and
one receipt. The staff invitation route recorded 45 successes, three
conflicts and one unavailable record. The remaining entries covered 11
staff page requests and 52 other requests including readiness. Browser
request totals include static assets served by the proxy, so they are
counted separately.

The browser observed 202 portal pages, 21 registry
invitation states and 396 requests. All five sampled browser
storage counts stayed at zero. The final readback retained 104
portal audit entries and 11 synthetic inbox entries.
There were no external messages. The runner verified cleanup.

The proxy had access logging disabled. Zero output from a source means
there was no text there to assess. This exercise covers only the listed
files, time window and markers. It cannot establish hosted transport,
provider logging, coverage of unlisted fields or independent T026 acceptance.

## PP-07 · Signed-out HealthLinc web return on isolated Frappe sites

On December 19, 2026 UTC, openPractice `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375` against spec `f64e0ea622d687c13963c821ec9657a5348270ae` used
two Frappe 16.65.0 sites on the same disposable bench. The separate
HealthLinc site's 37 app and contract files matched
`8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5`. Chromium 156.0.8078.149 reached the installed page over TLS 1.3.

| Entry point | Observed result |
| --- | --- |
| Verified synthetic portal session at 360 CSS pixels | Enter and emulated touch each followed the local test alias to a 200 signed-out page. The portal kept the same URL, including the practice help fragment, and the same visit after each return. Refresh showed the clinic and instructions. |
| Patient Flutter fixture at 320 CSS pixels | The configured direct GET returned 200 without a redirect. The browser returned to practice help after keyboard activation. Analysis and all seven widget tests passed. |

Neither path supplied an identifier or credential in the URL. No
authorization header, referring page or opener was present. The first
installed navigation and the fresh Flutter navigation sent no cookies.
The repeat touch check allowed the destination's own guest state. The
landing page was non-cacheable and offered sign-in. It provided no intake
form to the signed-out visitor. User counts stayed unchanged, with no
additional website users, intake drafts or telemetry events.

The installed browser run included 204 portal page checks and six
downloads. The final readback retained 104 portal audit entries, one
confirmed payment and one receipt. No external messages were sent.
The separate 503 outage simulation and the return from the installed
page both left the portal usable. The runner verified teardown.

The test alias and the direct destination were local. Sign-in to
HealthLinc, account linking, gateway routing, the deployed domain and
native iOS or Android association were outside this run. Physical-device
acceptance, independent review, T026 and T028 remain open.

## Portal audit and checkout replay

The December 19, 2026 UTC [browser runs](quickstart.md#checkout-from-either-entry-point-and-portal-audit)
used the unchanged application at `3fd5df3db45d3f53a8e228fadf9d20ab88ca0375`
and test revision `05d67cf6f7503b807e86d2324e16e07b1e539e1e`. The protected
controller checked every observed portal row against the selected patient,
practice and office. It matched staff actions to the fixture roster binding,
checked the allowed actor, action and result combinations, and checked
timestamps against the test and database clocks. At each snapshot it
compared all prior event fields and their multiplicities, including repeated
events within one second. The audit summary contains only known event
labels and counts.

| First checkout | Staff | Patient | Guest | Schedule | Processor | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Guest | 63 | 17 | 22 | 1 | 1 | 104 |
| Patient | 63 | 18 | 19 | 1 | 1 | 102 |

The guest-first route read the guest balance twice more when reloading
after the two interrupted requests. The pending checkout changed actor
with the starting screen. All other event counts matched.

Both runs verified that booking rollback, a retry of the committed booking,
a refused cancellation decision and stale billing requests added no
business events at those checkpoints. The staff cancellation approval
was recorded once. Each run retained two guest completions, four statement
reads, one receipt read and one payment posting. Replaying the confirmation
preserved the receipt and event counts. The separate registry journal
verified through sequence 60 in each fixture.

These checks cover synthetic roles and the portal business audit. Patient
and guest labels identify roles only. The registry anchor covers its own
journal. This exercise does not establish independent retention of the
portal audit, logging of every refusal, or hosted transport. Delivery and
payment used local adapters. Both fixtures were removed without external
messages or real payments. Integrated owner acceptance, physical device
verification and release disposition remain open.

## Guest visit scope before enrollment

At `05d67cf`, linked desk visits first appeared when a signed-in patient
opened the schedule. The regression fixture could not offer staff an
arrival link for a new patient without a portal account. On
`abe02573aebf8c249eaa8921a29fab3b3de4c703`, staff detail checks for a scoped scheduling,
assistance or visit-link grant before reconciling an existing, uniquely
published appointment. The scheduling owner retains the mapping. The
application still checks the grant for each individual action. The
regression test checked that the patient list and payment-only detail
do not initiate reconciliation. All 48 local portal tests passed.

Three primary synthetic runs on Frappe 16.65.0 and Chromium 156.0.8078.149
used the same application tree and TLS 1.3. The
[account-free procedure](quickstart.md#guest-tasks-before-the-first-patient-sign-in)
covers a patient without an invitation, sign-in, pending proof or active
portal access. The enrolled runs retain the earlier verified patient
and independent guest journeys.

| Scenario | Portal page responses | Portal audit records | Payments | Receipts |
| --- | ---: | ---: | ---: | ---: |
| Never enrolled | 53 | 27 | 1 | 1 |
| Enrolled, guest pays first | 204 | 104 | 1 | 1 |
| Enrolled, patient pays first | 204 | 102 | 1 | 1 |

The new fixture verified a single guest acknowledgment and a single staff
acknowledgment for different instruction versions on the same visit. The
corresponding retries each retained the original actor. Staff arrival
ended the pre-visit actions. On the smaller desktop the first run could
not locate the action before scrolling. A separate 1200 × 780 replay
confirmed staff could reach and use it with one scroll. An earlier
guest-first run stopped during a staff page reload for an undetermined
reason. A fresh run passed with the same assertions. The table includes
only completed primary runs. Each used simulated payment confirmation
and a local inbox. All temporary sites were removed. No external message
or real payment was sent.

This evidence adds to PP-08 under T026. Live identity, dispatch,
processor admission, hosted audit and transport, supported device tests
and independent review remain separate. T026 and T028 stay open.

## Guest deadlines on the v0.2.0 release trees

On December 19, 2026 UTC, isolated Frappe 16.65.0 and Chromium 156.0.8078.149
used the v0.2.0 files recorded by assembly `2727a5ee27d67940014d6a9dade9915932dffa32`.
Its two gitlinks were code `494867a8c14ae6d57ec63cb18507cd9025103bc6`
and spec `8e1060cdf03a470fc1214c2f2abb2f00b0febd93`. The temporary combined
code tree `4f3d529a67413d3dfd56fc1cfc5e3be672bee770` added portal
`abe02573aebf8c249eaa8921a29fab3b3de4c703`. Its companion spec tree
`cbbe0d5cacab141bcd7d290d4d9fb5bddc5b5868` included local portal evidence
through `ea2006a7eb9ce50082dfb0a7c5544facf5b0f4fc`.

| Browser journey | Portal responses | Portal audit rows | Posted payments | Receipts |
| --- | ---: | ---: | ---: | ---: |
| No patient account | 53 | 27 | 1 | 1 |
| Enrolled, guest starts checkout | 204 | 104 | 1 | 1 |
| Enrolled, patient starts checkout | 204 | 102 | 1 | 1 |
| Contact holds and expiry | 58 | 28 | 0 | 0 |

The first three runs matched the earlier response and business event counts.
Each recorded one pending checkout, one posting and one receipt despite
duplicate synthetic confirmation. The fourth used the same installed
application files and added only the [deadline fixture](quickstart.md#guest-contact-restrictions-and-exact-deadlines)
from `2c9f33b8bbd208d3806223c28c62db4106f7596c`. The test tree with the release
files was `14ddd1df11d71584d73599d2d1a3a524cb6fb58b`.

The registry held both attempted replacements. Neither added a delivery
and neither prior link became usable when permission returned. The only
completion belonged to staff during the email restriction. After the
instructions changed, the visit deadline stopped both submitted forms
while the payment view stayed available. The booking remained scheduled.

Each run used a fresh local inbox, a simulated processor and an isolated
network. Browser traffic used TLS 1.3. All fixtures were removed. These
observations cover synthetic activity in the local portal and registry.
They do not establish live delivery, payment authority, independent audit
retention, hosted transport or physical device acceptance. The combined
trees were temporary. T026 and T028 remain open.

### Portal rebooking and a frozen test claim

On December 19, 2026 UTC the [replacement visit rehearsal](quickstart.md#replacement-visit-and-billing-rehearsal)
ran on disposable Frappe 16.65.0. The test-only code was
`e9af28f4a585a1d02e6efec4aa93fcc2369a3167` on `2c9f33b8bbd208d3806223c28c62db4106f7596c`. The temporary
tree `9b55da843e348fbd2515c75b2a6bf0efc632b558` included release source
`494867a8c14ae6d57ec63cb18507cd9025103bc6`. The application source was unchanged.
Chromium 156.0.8078.149 recorded 15 portal responses over
TLS 1.3. The one 403 was the expected denial before identity verification.

The patient moved a clinic booking from 10:00 to 11:00 on one appointment
thread. The cancelled slot kept its original ID in the Desk.
The installed Session Desk API returned three holds for the cancelled
slot, the scheduled replacement and the wrapped visit with unsigned mock
documentation. It declined wrap without confirmation. No case or batch
existed before mock finalization. Two preparation calls returned the same
case for the replacement.

The local Meds Rx batch contained one test claim with G0008 and Z23. Its
opaque reference selected one restricted snapshot. A second download
after commit matched SHA-256
`aff78bc915365472b44274e93e775ccc76a755dd59b40f0dfb2affdc02b32af0`.
The simulated 999 left the batch waiting for the 277CA. Both reports
read back as accepted. Replay left two reports tied to the same upload
reference and digest. No patient payment was posted. The regression
matrix passed 1377 tests and skipped 4 live provider checks.

The mock chart, local roster, POS 60, upload reference and payer reports
were synthetic. No claim left the test site. This does not establish the
real place of service, native chart delivery or payer acceptance.
T026 and T028 remain open.

### Staff decisions on a repeated cancellation request

Two tests failed on `e9af28f4a585a1d02e6efec4aa93fcc2369a3167`. An earlier staff approval
could cancel a replacement booking, and an earlier decline could dismiss
a repeat request for the same slot. Both tests passed on local code
`7f6e80a57e10e36111f473816e4a6a4dc8ac3658`. The staff form carries the visit version
that was displayed. The scheduling operation rechecks the staff grant, the
pending state and that version in the same transaction. A changed request
returns the current detail view without applying either decision.

On 2026-12-19 UTC the [installed cancellation check](quickstart.md#retrying-a-cancellation-on-the-same-visit-thread)
used Chromium 156.0.8078.149, Frappe 16.65.0 and TLS 1.3.
The combined local tree was `90952fe3e827729df6efeba2bac96778be12c5cf`. The release
source was `494867a8c14ae6d57ec63cb18507cd9025103bc6`.

The two older forms left the replacement pending with its original audit
counts. Staff approved the current request once. After the simulated loss
of that response, a second submission left one cancellation, one no-fee
disposition and no payment. The released slot appeared as bookable again.
Across both requests the protected fixture recorded two requests, one
decline and one approval on one thread.

Separate fresh sites verified ordinary cancellation and guest checkout
(204 page checks, six downloads and 104 portal audit entries) and the
replacement visit through the frozen Meds Rx test claim. The
processor and payer responses were synthetic. The backend matrix passed
1,379 checks and skipped four live provider tests. No hosted service,
real account or release pin changed. T026 and T028 remain open.

### Calendar after a visit moves

On December 19, 2026, [the cancellation scenario](quickstart.md#retrying-a-cancellation-on-the-same-visit-thread)
ran on local code `bba2e6ca8f7a5b10a51b7d33996726fcaa78ab0b`, with the
same application source as `82a7195`. Chromium 156.0.8078.149 used a
360-pixel viewport, keyboard and emulated touch on an isolated Frappe
16.65.0 site over TLS 1.3.

All four downloads were named `appointment.ics`. Each contained one
**Appointment** event for Demo clinic, the expected 15-minute UTC
interval and the corresponding Denver time. The two downloads at
10:00 and the two at 11:00 shared one calendar UID. The last came
while the cancellation request was pending. The registry journal
and portal audit each recorded four calendar disclosures.

After approval the earlier view received HTTP 403 and downloaded
nothing. Refresh removed the action. Retrying the interrupted approval
left one cancellation and one no-fee decision. The test deleted each
file and retained aggregate outcomes. This covers the isolated browser
workflow. Supported device and integrated acceptance remain open.

### Arrival tasks for the current visit

On December 19, 2026 UTC, the isolated profile on code
`392392825cb735aa85f254aa42d3afd2f6571c13` ran two installed Frappe 16.65.0
browser checks with synthetic patients. The task link uses a local
numbered fragment. It carries no visit identifier or guest credential.

| First completion | What the signed-in patient saw | Recorded outcome |
| --- | --- | --- |
| Patient | Keyboard and touch moved focus to the visit heading. The earlier tab accepted a retry. A fresh page showed completion and no repeat button. | One patient completion. The second adult at the same address retained separate access. |
| Guest | The refreshed patient page showed completion. Submitting the earlier form returned a polite confirmation. After the move the task was due again. | One guest completion for each of the two visit versions. The patient retry left the original actor intact. |

A separate Chromium check rendered two synthetic appointments with
SQLite and local form handling at widths of 320, 360 and 1200 pixels.
The first visit was already complete through staff assistance. Editing
the second visit's instructions advanced their revision to 2. Each link
focused the right visit. Tab reached the only outstanding action. After
submission and refresh, both completions retained their respective actors.

All four new cases failed before the change. All 63 portal tests then
passed, including independent visits, staff assistance, revised instructions,
empty instructions and pending cancellation. The browser checks used
local inboxes and sent no external messages. The disposable sites were
removed. T026 still needs accepted services and device coverage. T028
still needs release disposition and an integrated smoke test on reviewed pins.

### Separate portal host

The [site selection checks](quickstart.md#select-the-portal-host-on-an-isolated-site)
ran on local code `a5c4dd015e70824d10ad418b6720c026d6590cd2` after incorporating main `6d6e5bbe838a2b24bf86d52073dd70b5e2b2daed`.
The two checks for switching sites and unavailable hosts failed on the
earlier implementation. All eight route tests passed on the candidate.
Each request checked the current site's installed apps. The host selection
came from site configuration. Identity and grant checks stayed separate.

Seven disposable sites installed the synthetic `t026_host` app using
Frappe 16.65.0. The portal host, test controller and comparison callback
were absent from the openPractice package. On the shared-browser bench,
we read the installed modules and compared their hashes with the source.
The companion site listed only Frappe and HealthLinc and had no portal host.
Keycloak 26.8.2 returned ten
staff sign-ins through the native practice callback and fourteen patient
or facility sign-ins through the portal callback. Each facility test saw
one resident during the assignment and lost access after withdrawal.
Two adults sharing a mailbox signed out and exchanged browsers. Each saw
only their own record. Both guest-only journeys kept patient sign-in off.
The audit and browser totals agreed on 22 downloads. The backend passed
1,656 tests, including 241 portal tests. Four live staffing tests were skipped.

A separate guest-only rerun used `1a6edf7fdba0f1b4f70d224efefce973469c7bb1`.
This follow-up kept the host code unchanged and corrected the synthetic
SQLite triggers. An unchanged update previously retired the visit link.
The regression reproduced the failure before the fix. Afterward, the
acknowledgment remained complete and the payable amount remained available.
Actual instruction and eligibility changes still invalidated their links.

The installed MariaDB fixture replayed the same values twice through its
existing adapter. The guest could retry from a second tab. One guest
acknowledgment and one assisted acknowledgment covered two instruction
versions. Two payment tabs produced one checkout, one posting and one receipt.
The follow-up passed 1,657 backend tests including 242 portal tests, with the
same four live staffing skips. The seven-journey results above belong to
the parent revision.

This checks the Frappe integration with a synthetic host. The in-memory
enrollment model from main has separate unit tests. It does not supply the
practice's identity proof. T026 still needs accepted service revisions,
a hosted binding and policy, delivery evidence and supported device checks.
T028 still needs the owner's decision, reviewed pins and integrated smoke.

### Patient sign-out and shared browser results

The [shared browser journey](quickstart.md#patient-sign-out-on-a-shared-browser)
passed on local code `7286f5091bf2842cea546cbc6ea89a226c7f1050` using Frappe 16.65.0,
Keycloak 26.8.2 and Chromium 156.0.8078.149.
The two synthetic adults shared a mailbox. Staff verified them independently.
The patient header offers **Sign out** before and after opening a record.
The application ends its local login and clears the browser's portal view
before the patient follows the separate Keycloak sign-out link.

Both browsers showed the guest code page in a fresh tab after local sign-out.
Both patients confirmed at Keycloak, returned to the configured entry and
signed in on the other browser. Only the first patient saw the receipt.
The spouse downloaded their own statement four times across the journey,
including once after switching browsers. The first run stopped at the
previous expectation of three. The successful rerun reconciled all six
household downloads with the registry audit. Revoking the spouse's access
left one active binding, one booking, one payment, one receipt and the
guarantor relationship intact.

The [seven installed journeys](quickstart.md#check-all-seven-journeys-with-existing-practice-members)
on this revision recorded ten native staff returns and fourteen patient or
facility returns. All 22 downloads reconciled. The two guest-only journeys
needed no patient sign-in. The claim rehearsal used simulated acknowledgments
and uploaded nothing. The backend passed 1,637 tests, including 229 portal
tests. Four live staffing tests were skipped.

In a separate 320 × 370 layout check, Shift+Tab reached the header button
from the practice help shortcut. Enter or a tap selected sign-out in all
16 Chromium and Firefox combinations. At double text size the shortcut's
initial focus placed the header above the viewport in all four touch cases.
Scrolling back to the top exposed the entire button. The test intercepted
the form submission locally. The installed runs verified both sign-out steps.

These results cover fresh navigation in the isolated browser. They do not
establish that sign-out erases already displayed pages or downloaded files.
The earlier immediate-open speech limitation remains open. T026 still needs
accepted service revisions, practice policies, hosted configuration and
supported devices. T028 still needs review, owner disposition, approved pins
and integrated smoke.

### Seven journeys with native staff sign-in

Local code `d489bb3d55aae32d0efdbe4477e2801e1d3360d8` passed the
[seven journeys](quickstart.md#check-all-seven-journeys-with-existing-practice-members)
on separate disposable sites with synthetic data. This change affects tests
and their instructions only. Keycloak authenticated patients, staff and
facility users. The two local clients kept separate callbacks. The hosted
client arrangement remains open.

All ten registrar sign-ins used **Work email**, **Next**, Keycloak and
**My Practices**. Each showed only the expected practice. The server
recorded ten staff returns and twelve portal returns, with no returns to
the test registrar callback. The second practice's registrar was denied
access to the first practice. Both payment orders denied facility access
before assignment and after withdrawal. The installed HealthLinc site
retained zero portal users.

The two guest-only journeys used no patient sign-in. Shared-mailbox adults
had separate proofs. The cancellation restored capacity without a fee.
Four payment exercises each produced one simulated receipt. The Colorado
rehearsal froze one file and read simulated 999 and 277CA results. No
claim was uploaded and no external message was sent.

The backend passed 1,632 tests, including 224 portal tests. Four live
staffing tests were skipped. The seven sites used TLS and each had 24
encrypted portal tables. T026 still needs accepted services, practice
policies, hosted configuration and supported device and speech checks.
T028 still needs final review, release disposition, approved pins and
integrated smoke.

### Native member sign-in for invitations

The [member sign-in checks](quickstart.md#invite-patients-after-staff-sign-in)
ran on December 20, 2026 UTC at local code `294fd5d85421af6e8dc23c8e9c490982776442f6`.
Four registrar sessions used Work email and Next, the native staff
callback and My Practices. The test registrar callback was absent.
Each registrar was an existing practice member without the practice
administrator role. Registry rights came from independent office grants.

The invitation worker, site settings and staff SSO must all opt in.
After successful native admission the portal stores the actor digest
and callback scope in the server session. It rechecks the signed-in user,
issuer, client, return path and current subject link before use.
The patient and staff returns cannot substitute for one another.

The first three registrar runs stopped at the browser privacy check.
The original redirect included the synthetic staff email as a login
hint. To preserve the prefill required by AS-05, the opt-in staff flow
uses [pushed authorization requests](https://www.rfc-editor.org/rfc/rfc9126.html).
The server sends the hint, callback, PKCE challenge, state and nonce to
the configured realm. In all four registrar sign-ins, the browser request
contained only the client ID and an opaque request reference. Keycloak
prefilled the expected email. Tests confirmed an unavailable push stops
the redirect. With the setting off, ordinary signup still uses its previous
login hint. No hosted realm settings changed.

| Isolated site | Keycloak sign-ins | Result |
| --- | ---: | --- |
| Shared mailbox | 4 | Two staff and two patients completed separate verification. The second issuer needed a separate grant. Withdrawal stopped invitations and left registry read available. Revoking one patient's access preserved the guarantor relationship. |
| Delivery recovery | 2 | Both email attempts stopped without delivery. The interrupted patient return created no grant. A retry and in-person verification activated one record. |
| Account-free tasks | 1 | Only the registrar signed in. Five guest contexts completed 26 requests without patient sign-in. Two simulated confirmations produced one receipt. |
| Administrator and facility | 3 | With the new setting off, New Practice reopened. The patient still needed verification. The facility representative saw one resident only while assigned. |

All four sites used the same installed application, TLS 1.3 and 24
encrypted portal tables. No external messages were sent. The backend
passed 1,628 tests, including 220 portal tests. Four live staffing tests
were skipped. After replacing a Python 3.11 test helper with ExitStack,
all 18 login tests passed on Python 3.10, 3.12 and 3.14.

These are synthetic results. T026 still needs accepted services and
policies, hosted client configuration and supported device and speech
checks. T028 requires final review, release disposition, approved pins
and integrated smoke.

### Installed staff invitations

On December 20, 2026 UTC, the [isolated registry check](quickstart.md#enable-staff-invitations-on-an-isolated-site)
ran at code `e62fad1817be7bcf8caae443fc31c51e46db542c`. The Frappe 16.65.0
package registered `open_practice.patient_portal.staff.invitation_v1` for authenticated POST only
after worker opt-in. The site checks HTTPS and its own setting before
loading the binding. The endpoint compares the request host and origin,
uses the registry session and CSRF checks and resolves the current office
reader and communication authority under the practice lock.

Five new tests failed before the endpoint existed. They passed on Python
3.10, 3.12 and 3.14. All 150 Flutter tests passed. Only the explicitly
configured web build contained the invitation method. The backend suite
passed 1,620 tests including 212 portal tests. Four live staffing checks
were skipped.

| Synthetic journey | Observed result |
| --- | --- |
| Keycloak registrar, guest and patient | Search and detail shared the invitation state. Two stale dispatches returned 409. Search stayed available after invitation permission was withdrawn. The audit event counts (100 total), disclosure counts and nine local messages matched the prior run. |
| Delivery recovery | Two failed email handoffs stopped. Assisted verification produced one grant with no email delivery. |
| Practice and facility access with invitations disabled | New Practice reopened. The unverified patient received 403. The facility representative saw one resident only during assignment. |
| Guest visit and simulated payment with patient sign-in disabled | All 26 guest requests used the screen. Two confirmations left one checkout and one receipt. |

These runs used two local Keycloak clients for staff and portal users,
test site bindings and local delivery. All four sites used TLS 1.3 and
24 encrypted portal tables. No external messages were sent. T026 still
needs the accepted hosted client arrangement, owner services and policies,
and supported-device and screen-reader evidence. T028 still needs final
review, release disposition, accepted pins and integrated smoke.

### Installed portal and guest screen

On December 20, 2026 UTC, four [isolated browser runs](quickstart.md#open-the-installed-portal-screen)
used the application screen on Frappe 16.65.0 with Keycloak 26.8.2.
Code `d5343fa140fe135f290f951eb1c5185c7849f68c` contains the installed source. A unit test
fixture was corrected after the sites started. The installed application,
browser scripts and adapter files were unchanged. Both builds produced
the same wheel. The wheel excludes the disposable site binding.

| Run | Result |
| --- | --- |
| Sign-in disabled for patients | Five guest contexts made 26 requests to the packaged screen and none elsewhere. Three visit emails and two payment texts stayed in the test environment. A guest and a staff member each completed one acknowledgment. Retrying across tabs preserved one checkout and one receipt after two simulated confirmations. |
| Guest checkout followed by patient access | A retry kept the booking. Search and detail shared the invitation state. The prior 100 audit events, disclosure counts and nine local messages matched. |
| Practice administrator, patient and facility representative | The administrator reopened New Practice. The unverified patient received 403. The facility roster returned 403, then 200 with one resident, then 403 after withdrawal. |
| Assisted recovery | An interrupted sign-in added no view or permission. A fresh sign-in created a view. A separate staff verification activated access. |

The worker registers no screen by default. Site and worker activation
are separate from patient sign-in. The screen checks the HTTPS origin
and accepts GET and POST. It prepares disclosures and private view state
in the owner transaction before returning a new view cookie. Each run
checked all 24 encrypted portal tables and TLS 1.3. No external messages
were sent. The backend suite passed 1,615 tests including 207 portal tests.
Four live staffing checks were skipped.

These checks cover the packaged screen and callback. The site supplied
synthetic service bindings and test registrar access. T026 still needs
accepted owning services and policies, the hosted identity configuration,
and supported-device and screen-reader evidence. T028 still needs final
review, release disposition, approved pins and integrated smoke.

### Application-owned portal callback

On December 20, 2026 UTC, three [isolated browser runs](quickstart.md#use-the-packaged-portal-callback)
used code `d51650681df303060c72c7da12aff36b99725bf0` with Frappe 16.65.0 and Keycloak
26.8.2. The application now supplies entry, begin and callback for
patients and people acting for facilities. The test host still supplies
the site binding, synthetic account links, permissions and landing screen.

| Journey | Completed sign-ins | Observed outcome |
| --- | ---: | --- |
| Practice administrator, patient and facility representative | 3 | New Practice opened twice. The patient needed verification. The roster returned 403, 200 and 403 before, during and after assignment. |
| Guest checkout followed by patient and registrar actions | 6 | Booking retry preserved the visit. Two simulated confirmations produced one posting and one receipt. Both staff invitation entry points worked. |
| Interrupted return and assisted recovery | 2 | The interrupted return gave 403 and added no view or grant. A fresh sign-in added one view. Only in-person verification activated access. |

The three sites recorded seven successful portal returns. One administrator
used the existing signup callback and three registrar sign-ins used the test
adapter. The interrupted return is excluded. No messages left the isolated
environment.

Two offline builds produced identical wheels without the site fixture.
The default worker registered zero portal sign-in routes. With explicit
worker opt-in, Frappe registered three methods, each declaring GET. Frappe
16.65.0 also registers QUERY for GET handlers. A site must opt in separately
and supply a controller with a matching HTTPS origin and fixed return.
The backend suite passed 1,609 tests including 201 portal cases. Four live
staffing checks were skipped.

The [previous results](#practice-signup-and-portal-on-one-site) used
a fixture callback. T026 still needs accepted service bindings, the hosted
client decision and supported-device evidence. T028 still needs review,
release disposition, pins and integrated smoke.

### Practice signup and portal on one site

On December 20, 2026 UTC, [three separate browser contexts](quickstart.md#check-practice-signup-alongside-the-portal)
used Keycloak on an isolated Frappe 16.65.0 site. The administrator
returned through the existing application callback and opened New Practice
before and after the portal checks. The unverified patient saw the invitation
field and received HTTP 403 on opening the record. The facility roster
returned 403 before assignment, 200 with one resident and 403 on withdrawal.
There was no patient activation or outgoing invitation in this run.

Code `314c06edd3b57857c7812cdddaac94e51eb2888d` accepts HTTPS alongside HTTP for
the existing literal loopback test origin. It preserves the configured
hosted origin, staff callback and disabled-by-default practice settings.
At this revision the private fixture supplied the patient and facility callback.

A separate registrar regression used the test registrar callback. Six
sign-ins covered invitations from search and detail, independent verification,
facility withdrawal and a guest checkout retried by the patient. Two simulated
payment confirmations yielded one posting and one receipt. The backend suite
passed 1,604 tests including 196 portal cases. Four live staffing tests
remained skipped.

These runs do not establish hosted patient access, administrator authority
over registry data, or equivalence between the staff callback and the test
registrar adapter. The [seven earlier journeys](#seven-journeys-with-keycloak)
remain tied to their original code. T026 and T028 remain open.

### Seven journeys with Keycloak

On December 20, 2026 UTC, all 18 scenarios for PP-01 through PP-08
passed the [seven isolated journeys](quickstart.md#repeat-the-seven-keycloak-journeys)
on code `ddb7ec7427476e4ebfa3891d2ca5d11f4e931820`. Four sites ran against the
instructions at `7d586064896f289c2ac52d5cff259ac6993e94cf`. The patient-first,
household and account-free sites used the preceding instructions. Only
the quickstart and review notes changed between the two spec revisions.
All sites matched the same 436-file application manifest, 35 test inputs
and compiled staff interface.

- Ten staff, ten patient and two facility sign-ins completed through local
  Keycloak. The facility user saw one assigned resident. The application
  refused the unassigned, other-practice and withdrawn requests. A shared
  address never replaced independent patient verification.
- Both checkout orders exercised a pending result before confirmation.
  In four payment runs eight simulated callbacks produced four payments
  and four receipts. The two guest-only runs needed no patient sign-in.
- Chromium 156.0.8078.149 recorded 631 page responses including
  80 expected refusals and 23 unavailable responses. The 21 downloads
  explain the difference from 652 server responses. The six non-claim
  journeys recorded 282 audit events. Each site used TLS 1.3 and
  verified all 24 portal tables were encrypted.
- The billing rehearsal held cancelled, scheduled and unsigned visits.
  The completed visit produced one frozen submission with SHA-256
  `fb8f13005cc117d946e2141ead29c27d0e4c01c12ce124068dd3ee1968d8f6e0`.
  Both acknowledgments were simulated. There was no upload.
- The check matched 27 distinct service tests to the scenarios. Changing
  one result in a copy of each scenario's evidence caused the checker
  to reject that scenario in all 18 cases.

The browser checks covered keyboard and emulated touch. The local
HealthLinc website, test inbox, simulated text delivery, processor and
mock chart only establish isolated behavior. T026 still requires accepted
service revisions and policy decisions, hosted client and callback
configuration, supported devices and screen-reader checks. T028 remains
open for independent review, approved pins, integrated smoke and release
disposition.

### Staff identity at invitation time

On December 20, 2026 UTC, four [focused checks](quickstart.md#check-the-staff-identity-during-an-invitation)
failed on `58ed8ab`. The handler checked the initial sign-in and office
reader only once. On local code `ddb7ec7427476e4ebfa3891d2ca5d11f4e931820`, the packaged
`RegistryInvitationHandler` repeats those checks before preparing the
response, while the invitation and any queued delivery are still provisional.
The site supplies the current Keycloak identity and registry grants.
Invitation authority and patient verification remain independent.

All 27 invitation and verification tests passed. The seven new checks
include a person change before dispatch, a client change during revocation,
a changed reader during preview and an expired sign-in during status.
The provisional changes rolled back. No invitation was sent to a real
address. A separate installation of the Python wheel repeated the change
of person in two synthetic practices. Each kept the confirmation and
subsequently accepted one dispatch under the original sign-in.

Three isolated Frappe 16.65.0 sites used the same staff UI and updated
handler. Five staff sign-ins, five patient sign-ins and one
facility sign-in completed through Keycloak. All 259 prepared responses
matched [the earlier journeys](#registry-journal-results-by-journey)
by type and journey. The identity changes within a request were simulated
in the focused tests. The installed browsers exercised ordinary sign-in,
assignment withdrawal and restored staff authority.

T026 still needs owner-approved services, the hosted client and callback,
and supported-device evidence. T028 still needs independent review,
approved pins, integrated smoke and release disposition.

### Staff invitation routing

On December 20, 2026 UTC, the [staff registry check](quickstart.md#choose-the-staff-invitation-method)
reproduced a status request to the ordinary registry API when invitations
were disabled. Local code `58ed8abcf7facdb65e786828eb315d1317654482` checks the configured method for both
invitation entry points before dispatch. The default web build omitted
the disposable handler. In Chromium, the default build used a simulated
registry for practice selection, search and record detail. It made only
the three expected calls (`staff_contexts`, `search_candidates` and
`read_patient`) and showed no invitation controls. The isolated build
selected the test method explicitly. Flutter analysis and all 150 tests
passed, including 15 invitation cases.

The three [installed journeys](#registry-journal-results-by-journey)
used the same configured staff JavaScript bundle. Keycloak handled five
staff sign-ins, five patient sign-ins and one facility representative's
sign-in. The 259 prepared responses matched the prior journey totals.
The staff registry issued, replaced and revoked invitations on the
disposable Frappe site. Mail stayed in the local test inboxes.

Selecting a method grants no access. Keycloak handles sign-in for
patients, staff and facility users. The application still checks practice,
office, patient and current authority. Guest links do not create accounts.
The test handler remains outside the deployed package. T026 still needs
accepted services, client and callback configuration, and device evidence.
T028 still needs independent review, approved pins and integrated smoke.

### Registry journal results by journey

The [installed journal checks](quickstart.md#check-the-registry-journal-in-the-installed-portal)
ran on December 20, 2026 UTC on local code `e46bc04cf1efd8d615d1d20c5eeb56ee34121555` with Frappe 16.65.0,
Keycloak 26.8.2, Chromium 156.0.8078.149 and TLS 1.3. The portal fixture now
calls the packaged `registry.audit.record_portal_response` operation.
The registry checks the office and practice against the resolved actor,
validates the response type and subject list and writes under the
practice lock. The caller still owns authorization, commit and the
independent checkpoint. The method has no HTTP route.

| Synthetic journey | Keycloak sign-ins | Prepared portal responses | Final practice sequence |
| --- | ---: | ---: | ---: |
| Patient first, staff registry and site roster | 6 | 172 | 232 |
| Two adults sharing an address | 4 | 38 | 52 |
| Guest links and second-tab retries | 1 | 49 | 61 |

All 259 prepared responses across 11 types matched the prior counts
by journey and type. The controller also checked the actor references,
practice, office, subjects and source against each site's fixture.
The full practice sequence includes other registry operations. Each
site began with a separate journal. A prepared response records what
the application prepared, even if the browser did not receive it.

A guest event identifies the independent link grant. The caller must
supply that reference, never a link code. The registry cannot infer
who holds the link or independently establish which subjects a screen
was entitled to display. Six tests cover writer behavior in isolation.
Hosted integration, independent review, checkpoint custody, T026 and
T028 remain open. This run grants no facility or release approval.

### Prepared portal responses in the registry journal

The disposable T026 adapter records one entry per prepared, protected
portal response under the same practice lock as its business operation.
The separate controller verifies the journal and its checkpoint outside
the site database. Each entry records UTC time, practice, office, subjects,
the patient portal origin, a unique request reference and the type of view
or download. Staff use their roster reference. Patient views use a
pseudonym for the verified activation. Guest views identify the link grant
without its secret. A grant identifies the authority used for the read.
It cannot establish the identity of the person holding the link.

On 2026-12-19 UTC the [browser checks](quickstart.md#checking-the-journal-for-protected-portal-responses)
ran on Frappe 16.65.0 with Chromium 156.0.8078.149 over TLS 1.3.
Local test commit `1c987ea4210146254b1d368659b663f375ceb5d9` was combined with
release code `494867a8c14ae6d57ec63cb18507cd9025103bc6` in tree
`8898aa179ace17a9a0eb5b5a5fa23f3fa1004239`. The application source stayed unchanged.

| Synthetic journey | Prepared responses | Staff | Patient | Guest |
| --- | ---: | ---: | ---: | ---: |
| Guest checkout first | 188 | 140 | 33 | 15 |
| Patient checkout first | 188 | 140 | 35 | 13 |
| No patient account | 44 | 34 | 0 | 10 |

Each signed-in journey checked four statements, one receipt and one
calendar file. The two activations remained distinguishable after
revocation. Both patients appeared in the staff list after the second
patient was added. The detail view covered one patient. The account-free
journey recorded ten guest views and no patient activation. Each site
posted one simulated payment and issued one receipt.

The outcome `prepared` means the response was ready at commit. The
interrupted booking test distinguishes it from confirmed receipt by the
browser. The denied booking, stale requests and pre-commit interruptions added no
prepared entries. A lost reply after commit left one entry. Retrying
produced a new view without duplicating the booking.

The checkpoint protects this journal while the disposable site exists.
The five-field business log stays separate. This run did not verify
hosted retention, a complete refusal log, live delivery or independent
owner acceptance. T026 and T028 remain open.

### Two activated patients and one guarantor assignment

On 2026-12-19 UTC the [shared mailbox check](quickstart.md#two-patient-accounts-sharing-a-mailbox)
ran against local test commit `67482ef5e6bd6a8e9a2e73a64c370c97083e4791` combined
with release code `494867a8c14ae6d57ec63cb18507cd9025103bc6` in tree
`92148efd6207d58920a07a523a9fe0110fead476`. Chromium 156.0.8078.149 used TLS 1.3
on a disposable Frappe 16.65.0 site.

For PP-02, a registry verifier confirmed the second adult's existing party.
A different staff member assigned that person as the first patient's spouse
and guarantor. The journal tied the two staff actions to the same verification
evidence. Replaying the assignment left one current relationship. Neither
the shared address nor the relationship opened the second record. A second
invitation and simulated in-person verification were required.

For PP-04 and PP-05, the billing fixture withheld the first patient's
projection. The old statement was refused and billing help remained
available. The second patient's personal zero balance remained visible.
The fixture then issued a $12.75 share for the first patient. Replaying
the processor confirmation left one payment and one receipt. The spouse
downloaded the same personal statement three times. The spouse’s portal
showed neither the first patient’s appointment nor the receipt. Revoking the spouse's portal
access preserved both the first patient's access and the registry relationship.

The run checked 42 portal page responses, five downloads and seven
successful registry API responses. The registry relationship, audit
checkpoint and scheduling reads used the installed app. The sign-in
identities, inbox, billing projections and processor were synthetic.
This exercise did not authorize proxy access, external delivery or a live
payment. T026 and T028 remain open.

## Appointment speech on the installed synthetic site

The [appointment keyboard run](quickstart.md#appointment-focus-and-spoken-cancellation-status)
used a virtual Linux desktop with native Tab, Enter and Down Arrow events.
The synthetic staff, enrollment and verification steps used browser
automation. Only the patient appointment sequence used the screen reader.
The harness compared expected phrases in Orca output to eSpeak inside
the disposable browser and kept match results and geometry outside it.
The refreshed history required navigation. It was not an automatic
announcement of staff approval.

The HTTPS route and browser agreed on 18 successful screen responses.
The fixture verified the registry checkpoint, nine business events and
five patient record disclosures. One visit retained two history entries.
No payment, external message or real patient identity was involved.
The temporary test sites, browser profile and virtual desktop were removed.

This is partial T026 evidence. Physical device accessibility, supported
identity and delivery services, hosted review and release disposition
remain open. T028 and facility approval are unchanged.

## Integrated response accounting

For the [seven isolated runs](quickstart.md#seven-scenarios-on-one-installed-build),
Chromium 156.0.8078.149 observed 606 portal page responses with TLS 1.3.
These comprised 513 successes, 70 expected refusals and 23
deliberately interrupted responses. The screen endpoint logged 623
responses. The difference was 17 downloads, six in each checkout order
and five on the household site. The counts exclude separate registry
and sign-in routes.

The journal checks compared protected disclosures and business events
with the separate registry checkpoint. Both checkout orders refused
a revoked portal session, stale documents and payments against the
wrong billing revision. The signed-out HealthLinc web fallback returned
to the same visit by keyboard and touch. The account-free and contact-window
runs had no patient enrollment. The browser and sampled diagnostic checks reported
no fixture marker matches. Sampling does not cover hosted log retention.

The disposable sites, networks and volumes were removed. T026 still
needs independent review, accepted owner services, supported device
accessibility, native app launch and hosted evidence. T028 requires
owner disposition, reviewed pins and smoke verification. Assembly
and facility approval remain unchanged.

## Speech and event reconciliation

The [installed speech checks](quickstart.md#spoken-visit-and-billing-journeys)
used a virtual Linux desktop and eSpeak. The four final runs together
matched 51 speech checks. The HTTPS screen endpoint accounted for 49
page responses plus 3 explicit downloads. The controller compared
business events with the registry checkpoint. The two selected payment sites
each recorded one posting and one receipt after two identical simulated
confirmations. No real funds, outgoing messages or live patient data
were involved.

The first guest visit run focused the entry button without capturing
its complete label. A repeat using Tab to reach the field before filling
the synthetic link captured both labels. On the billing outage page,
literal matching missed “Call billing for help” even though all words
were present.
The repeat required all six consecutive words in order, allowing only
non-word separators. Amounts and the two downloaded documents were
checked separately. Static details required heading and line navigation.
The harness checked outcome announcements after Enter independently.

An initial HealthLinc navigation timed out because the screen-reader
browser lacked the local test hostname mapping. With that mapping,
the separate HealthLinc site returned a redirect and a signed-out page
over TLS 1.3. The test stopped before sign-in. The disposable sites and
browser profiles were removed. Only match results, counts, word offsets and control positions
were retained from the speech checks.

This is partial T026 evidence. Physical assistive technology, supported
native launch, owner service acceptance, hosted verification, independent
review and T028 release disposition remain open.

## Spoken arrival tasks after refresh

On December 19, 2026 UTC, openPractice code `392392825cb735aa85f254aa42d3afd2f6571c13` ran
against HealthLinc `8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5`
on separate disposable Frappe 16.65.0 sites. The installed application
manifest matched the earlier two-tab run. Only the test browser and
its controller used the [speech procedure](quickstart.md#hearing-the-current-arrival-task).

Orca 43.1 with eSpeak and Chromium 156.0.8078.129 at 320 by 740
CSS pixels matched all 13 speech checks. Before and after a fresh
request, the link identified the visit time, zone and clinic. Enter
focused its heading. Down Arrow read the instructions and, on the
second visit to the task, its saved completion. The first submission
announced **Acknowledged**. A fresh page offered no repeat action.

The first run matched 12 of 13 speech checks. The full saved phrase
did not match as a literal string. Two offline line checks of the same
page code placed “Arrival instructions” and “acknowledged” in consecutive
utterances. The repeat required “Check in” and “Arrival instructions
acknowledged” as five consecutive words after following the saved link.
Orca again split the phrase across two utterances. The match allowed
punctuation and line breaks. Four formatting variations passed.
All 133 incorrect phrases failed, including omissions, reordered words and
an intervening negation. The DOM and ledger checks stayed unchanged.

Each installed run recorded one patient completion and one calendar disclosure.
The repeat had 8 portal audit events, 17 successful page responses and
one explicit calendar download. The test checked both phone links and
returned to the same booking from the signed-out HealthLinc web page.
The local inbox received one email. No external message or payment
was sent. All test sites and speech profiles were removed.

This was a virtual keyboard and screen-reader run with synthetic identity.
The recorded matches describe speech sent to the virtual sink. T026 still
requires supported device and integrated service evidence. T028 stays open.

## HealthLinc destination evidence

The previous portal renderer always offered a test address to a signed-in
user even when the site had no destination. The new test reproduced this
on `d6c9a5f`. In `552afa77dd22f9d2a77f7793d93258ab98d071a4` the site supplies the destination. A missing
setting, a relative path or a rejected value leaves practice help and
scheduling available. The focused suite passed seven tests, including
17 invalid values, on the portal branch and the combined preview.

On 2026-12-19 five disposable Frappe 16.65.0 installations ran with
synthetic records and separate HealthLinc databases at `8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5`.
Chromium 156.0.8078.149 observed 461 portal responses. The server also
recorded 12 document downloads. The two checkout orders each exercised
the installed redirect and signed-out landing by keyboard and emulated
touch. The direct route returned 200 twice. The browser sent no
authorization header or referring page to the destination. The original
visit survived the return. No HealthLinc sign-in, real delivery or live
payment took place. The separate HealthLinc database checks stayed
unchanged. All five environments were removed.

The original patient-first report labels its tree `29591a9`. That
inherited field points to the earlier baseline. The runner selected
`2fe82bcf8de2e27b026337c6e7b38abe0b2e2da0` for the source archive and browser inputs. Independent
reconstruction matched the archive, all 21 input digests and the
429-file installed manifest across all five runs. The manifest SHA-256
was `207d77adacb9d21de373eb823782c076fe32cfcf25c9d9c186d18f46ce7e5dc9`. The earlier baseline and the preceding test-only
change both produced a different manifest. The original report is
retained with the corrected attribution in the local evidence.

An unrelated working tree change interrupted recording after the first
backend run. A fresh run of the same preview passed 1,385 tests including
53 portal tests. Four live staffing checks were skipped.

These are local PP-07 web checks. Deployed fallback, supported native
launch, physical accessibility, owner integration acceptance, independent
review and release disposition remain open. T026 and T028 stay unchecked.

## Installed portal idle expiry

On 2026-12-19 the local combined preview `515cab5bd624cda20fdd1c452d43511042e2cd32`
ran the [portal idle check](quickstart.md#portal-idle-expiry-on-frappe)
on Frappe 16.65.0 and Chromium 156.0.8078.149. Code `06f0dfbd8d312ab0fecdc9540d62076fd0d96f8f`
changed only the disposable browser tests, controller, relay and instructions.
The installed application manifest matched the preceding HealthLinc run.

An initial test expected the revised USD 12.75 balance before any statement
revision. The fresh fixture issues USD 15.40. The rerun verified that
original amount before and after the idle window and excluded the
restricted family balance.

The active patient refreshed after 39 seconds. At 63 seconds,
the idle staff detail, patient acknowledgment and calendar request all
returned 403 with practice assistance. The calendar produced no download.
The registry audit sequence stayed at 26 and disclosure counts,
portal business events, the appointment, existing access, delivery and
payment state were unchanged. The active patient continued after the
original deadline. Separate valid guest views allowed one acknowledgment
and the permitted balance refresh. Fresh patient and staff sign-ins
worked without a second invitation. The registry journal verified
through sequence 33 after these successful actions.

There were 43 successful portal responses and four expected
denials, including one before identity verification. Browser and server
counts agreed. The run verified the original 15-minute Frappe policy
after the shortened interval and removed the disposable environment.
This one-minute exercise used real elapsed time. It did not time the full
15-minute interval, qualify an external identity provider, test the separate
guest view timeout or establish hosted behavior. T026 and T028 remain open.

## T026 disclosure checks

The [seven local runs](quickstart.md#t026-scenario-evidence) on December 19,
2026 UTC recorded 608 page responses over TLS 1.3. There were 515 successes,
70 expected denials and 23 simulated interruptions or unavailable responses.
The portal route count on the server was 625 including 17 downloads.
The repeats below are excluded from those totals.

| Mode | Page responses | Downloads | Last verified journal sequence |
| --- | ---: | ---: | ---: |
| Default | 204 | 6 | 248 |
| `--patient-first` | 204 | 6 | 248 |
| `--account-free` | 53 | 0 | 56 |
| `--contact-window` | 58 | 0 | 56 |
| `--household` | 44 | 5 | 47 |
| `--cancellation` | 30 | 0 | 28 |
| `--claim-rehearsal` | 15 | 0 | 22 |

Each sequence belongs to its own site. The six non-claim runs recorded 292
portal business events. The journal also records prepared reads. A staff
invitation status lookup can increase the sequence without changing an
appointment.

The first guest-first run stopped when disclosure counts changed around
a denied booking. The response was 403 and the original visit was intact.
That run did not identify the changed field. The unchanged retry passed.
Waiting for just one staff response still failed in a separate patient-first
trial. On a fresh site, four status lookups each added one `portal_invitation`
entry. With the staff view closed, two denied bookings added none.

Test commit `325f459` checks the denial and interrupted write before
loading the Flutter staff view. It still compares every disclosure, verifies
the original appointment in the staff view and checks the committed retry.
Both checkout orders passed again with 204 page responses, six downloads
and a verified journal sequence of 248 per site. The guest-first run
recorded 104 business events and the patient-first run recorded 102.
Both counts matched the earlier completed runs. No application code changed.

The browser and sampled application, site and proxy diagnostics showed
no matches for the synthetic markers. Sampling does not establish hosted
retention or transport behavior. The delivery and payment services were
simulated. Keyboard and emulated touch reached the signed-out HealthLinc
web fallback and returned to the same visit. Native launch, deployed web
fallback, physical accessibility, accepted owning services, independent
review and remaining audit and transport evidence are still required.
T028 also needs release owner disposition, reviewed pins and an integrated
smoke check.

## T026 database observations

The [three local replays](quickstart.md#t026-database-setup-and-replay)
closed a gap in fixture setup. Early runs checked only the initial portal
tables and left three legacy Frappe tables outside InnoDB. On each fresh
site the new check rejected the legacy tables before portal seeding.
It passed after the standard registry conversion. No conversion ran
during the final observations.

The application connection reported TLS 1.3. The controller checked the
session, forced table encryption, secure transport and the base-table
engines before seeding. Before browser access and again at exit it also
required the full 24-table portal inventory and the `t026_money` view.
The controller needed no additional database privileges.

The independent registry metadata check found all 374 openPractice and
295 HealthLinc base tables on InnoDB. All 387 and 308 dictionary entries,
respectively, had active encryption and a positive key version. Every
portal table had a distinct encrypted tablespace. The separate inventory
also verified 14 practice tables including the billing case, claim batch,
restricted snapshot and acknowledgments.

These observations apply to the disposable databases. They do not
establish hosted transport, backup or cache encryption, audit retention,
identity or provider integration, payer acceptance or independent release
approval. The earlier [disclosure checks](#t026-disclosure-checks) retain
their original code and test scope.

## T026 idle results

The [full interval exercise](quickstart.md#t026-full-idle-interval) ran
on two disposable Frappe 16.65.0 sites with Chromium 156.0.8078.149.
Browser and server counts agreed over TLS 1.3.

| Frappe interval | Active refresh | Idle actions checked | Idle denials | Portal responses |
| --- | --- | --- | --- | --- |
| One minute | 39 s | 63 s | Three signed-in actions | 43 successful, 4 denied |
| Fifteen minutes | 540 s | 903 s | Three signed-in and two guest actions | 47 successful, 6 denied |

Each total includes one earlier denial during enrollment. Across the idle
actions the disclosure journal stayed at 26, audit counts and the booking
were unchanged, and no calendar file was downloaded. The refreshed
patient retained access. In the short run both guest views still worked.
In the full run reopening the valid links generated four additional read
events and two additional disclosures compared with the short run.
Each link was checked and read again to render its page. Both runs ended
with one guest acknowledgment, one confirmed appointment, no checkout,
no payment and no receipt. Fresh patient and staff sessions worked.

This measures the first request after inactivity. It leaves automatic
screen clearing untested. The signed-in timers coincide at 15 minutes,
so that run cannot attribute each denial to a single timer. Both sites
used synthetic identities and local delivery. T026 and T028 remain open.

## Invitation handoff results

Before the fix, an interrupted synthetic handoff left the invitation
confirmed. Retrying it after the service returned sent a message. The
[corrected exercise](quickstart.md#invitation-delivery-timeout) rolls
back the partial inbox write and provisional success, then records the
stop under the same practice lock. The registry response retains its own
transaction. Email and assisted retries both stayed stopped in the service
comparison. A fresh confirmation worked. An unrelated patient's invitation
and the guest visit link rollback retained their original behavior.

On Frappe 16.65.0, the two interrupted emails produced two stops, zero
successful sends and zero inbox rows. One new assisted handoff, one
verified identity and one grant followed. The run recorded 11 workflow
events and a final registry journal sequence of 25. Chromium and the
server agreed on 18 successful portal responses, two expected denials
and five successful registry invitation responses over TLS 1.3. The first
test build omitted practice and office in the status helper and returned
503. Both browser runs used fresh sites after that correction.

The guest-first regression matched the earlier 204 portal page responses,
six downloads, 104 workflow events and registry journal sequence of 248. One simulated
payment posted and one receipt remained. This verifies a local inbox that
participates in the transaction. External delivery, uncertain acceptance
by a remote sender, deployed identity and release approval remain open.
T026 and T028 are unchanged.

## Installed web return results

Both [installed runs](quickstart.md#pp-07-installed-web-fallback) used
the committed test scripts without inserting browser checks at runtime.
Both checkout orders passed. Each simulated outage left practice help
and visit refresh available. Across four successful launches the
loopback alias redirected to the installed signed-out page over TLS 1.3.
The GETs carried no referrer or authorization header. The first launch
in each fresh browser also checked for an absent cookie header. Each
patient returned to the same visit and help fragment. The companion
retained its original user count and zero patient accounts, intake
drafts and telemetry rows.

Each run matched 204 portal page responses and six downloads with
server counts. Guest-first recorded 104 workflow events and
patient-first recorded 102. Each journal reached sequence 248. Each
simulated checkout posted one payment and retained one receipt.
Neither run contacted an external sender or payment provider.

The application and deployment files were unchanged. These results
cover local web navigation only. Supported native launch, hosted web
fallback, actual identity and delivery services, and T026 and T028
acceptance remain open.

## Invitation email results

The [four email checks](quickstart.md#pp-01-and-pp-02-invitation-email-receipt)
used Frappe 16.65.0 to build each invitation and send it by SMTP after
commit. A disposable Mailpit inbox on loopback received the messages.
The browser used the code from the received text. Each second read
returned the same code without another delivery.

| Fresh site | Messages | Reads | Observed outcome |
| --- | ---: | ---: | --- |
| Guest checkout first | 7 | 14 | Both invitation entry points sent mail. A lost response did not duplicate it. |
| Patient checkout first | 7 | 14 | Earlier codes stopped working after reissue or revocation. |
| Shared address | 2 | 4 | Each patient required a separate practice verification. |
| Interrupted private handoffs | 0 | 0 | Both attempts stopped. In-person assistance succeeded. |

Message counts matched committed email events. Checks covered the
recipient, sender, subject, unique message ID and plain-text body.
No external recipient was contacted. The four temporary inboxes and
the test benches were removed.

The test inbox accepts invitations in the application transaction.
The SMTP step checks receipt after that acceptance. The interruption
was at the private handoff, before SMTP. These checks leave real
provider dispatch, retry handling, integrated sign-in, deployment
policy and T026 and T028 acceptance open.

## Keycloak sign-in boundary

In the December 20, 2026 UTC isolated check, a disposable Keycloak 26.8.2
realm authenticated three synthetic people in Chromium. Four separate
browser sessions included a second sign-in by the patient. The verifier
used the existing openPractice Keycloak code exchange. The local callback
checked browser state and passed the verified identity into the portal.
The staff identity index matched the portal index for all three people.

The local practice model required separate patient verification, staff
assignment and site membership. Switching to an unassigned account failed.
Revoking site membership stopped the roster action. Patient recovery issued
a new binding and the earlier view remained closed.

The realm, client and loopback HTTP callback were disposable test fixtures.
The original installed harness mapped synthetic Frappe users to fixture
subjects. The subsequent run below used the new Keycloak option.

### Packaged portal entry

The December 20, 2026 UTC isolated check used local application commit
`01e8f881e91ce9a92d80016df42b2cc412f316bd` and the additional
recovery test at `620b171ae086e6507d1ae1eaab1f96fcdf87c7b0`. The
application source and package definition were identical. Two offline
wheel builds had SHA-256
`c7ac918a943a6682b013c96bf95e7673a2475a97f4822bc469d3fd09552ac739`. The wheel
loaded in Frappe 16.65.0 with two synthetic callback configurations and
contained the controller without a default route or the private fixture.
The site runs installed the matching 435 application files from source.

The [site-controlled entry check](quickstart.md#site-controlled-keycloak-entry)
ran in Chromium 156.0.8078.149 with Keycloak 26.8.2 over local TLS 1.3.
Seven disposable sites recorded 23 completed sign-ins. The first four
runs used the application commit. The last three used the additional test.

| Journey | Completed sign-ins | Observed authorization and recovery |
| --- | ---: | --- |
| Patient, registrar and facility | 6 | The facility member saw one resident only while assigned to that site. The other practice and withdrawn assignment were denied. |
| Two adults at one address | 4 | Each adult needed independent verification. Revocation preserved the guarantor relationship. |
| Guest visit and payment | 1 | Only the registrar signed in. The guest needed no account. Two processor callbacks produced one posting and one receipt. |
| Idle sessions | 6 | Three inactive requests stopped. The active view continued and fresh sign-in restored eligible access. |
| Interrupted invitations and patient view | 2 | Both delivery attempts stopped. A separate held return rolled back the view. A fresh sign-in added one view and still required staff verification. |
| Appointment cancellation | 2 | Four calendar exports passed. Repeating approval preserved one cancellation and restored capacity. |
| Rescheduled visit and billing | 2 | The finalized synthetic visit produced one frozen batch and one restricted snapshot. Simulated 999 and 277CA reports matched. No upload occurred. |

The private fixture prelinked synthetic users. Keycloak authenticated the
person. The practice made each record and roster decision. The callback
handoff used the packaged controller, while site enablement, routes and
view selection remained private. Cancellation at the identity provider
and provider outages used unit doubles. The installed interruption
occurred after authentication. The test established rollback of the
patient view and absence of patient access. It did not test global logout.

T026 still needs accepted service revisions, identity and delivery policy,
a hosted callback and supported-device checks. T028 still needs reviewed
pins and a release decision. No client or site was registered for deployment.

### Guest retries without sign-in

On December 20, 2026 UTC, [three isolated sites](quickstart.md#repeat-a-guest-task-from-another-tab)
ran code `e63bc004fb7eb9a7b32ea048f3d21c17a3f06551` with Frappe 16.65.0, Keycloak 26.8.2,
Chromium 156.0.8078.149 and TLS 1.3. Each site had a single synthetic
registrar sign-in. Patient access was disabled. Neither openPractice
nor HealthLinc had a patient account for these journeys.

| Run | Guest contexts | Guest screen requests | Other guest requests |
| --- | ---: | ---: | ---: |
| Shared client | 5 | 26 | 0 |
| Separate registrar client | 5 | 26 | 0 |
| Contact and deadline checks | 6 | 21 | 0 |

In both retry runs the guest submitted the arrival form twice from
two tabs. The visit retained one guest completion. Staff completed
the revised instructions once. Both payment submissions returned a
pending result. Two simulated confirmations produced one posting and
one receipt. After refresh, both tabs showed no payment due.

The journal recorded eight arrival views and seven payment views
across five guest grants per retry run. Resuming and submitting from
the other tab added two views per task. Refreshing the other payment
tab after confirmation added one more. Neither the additional reads
nor a staff retry created another completion for the same version.

In the third run, expired or withdrawn links stayed closed. At visit
start the arrival task closed and the payment remained available.
There was one assisted completion and no checkout. Only the private
SMTP receiver and simulated text and payment services were used.
Browser request counts cover the guest contexts. Hosted services and
supported-device speech still need acceptance. T026 and T028 remain open.

### Keycloak client comparison

On December 20, 2026 UTC, [four installed journeys](quickstart.md#compare-keycloak-client-configurations)
ran on code `f1b110ff25c915b8f256ab07886c08f6fbb71cf1` with Frappe 16.65.0, Keycloak
26.8.2, Chromium 156.0.8078.149 and TLS 1.3. Each site used a separate
private realm with synthetic users and one or two clients. The site
can check a linked user's eligibility for an entry point before
creating a local session and on subsequent identity reads.

| Journey | Shared client | Registrar client | Patient and facility client |
| --- | ---: | ---: | ---: |
| Household, shared configuration | 4 | 0 | 0 |
| Household, separate configuration | 0 | 2 | 2 |
| Patient first with facility assignment | 0 | 2 | 4 |
| Interrupted delivery and recovery | 0 | 1 | 1 |

The browser checked each client and its exact callback. Both household
runs matched on 19 recorded outcomes, browser response counts and
registry response counts. Two patients used one email address. Each
needed independent proof. The second registrar lost verification
authority with the form open, regained it and activated the first
patient once. The other registrar verified the second patient.
Revoking the second patient’s portal access preserved the guarantor
assignment and the first patient’s receipt.

The facility user needed an active site assignment to see one resident.
The landing withheld the view before assignment and after withdrawal.
During recovery, a separate held return rolled back the view. The
fresh return still required proof. No external messages were sent.

The registrar client in this comparison uses the portal login adapter.
An offline check of the same wheel intercepted the outgoing request
for the existing practice-admin callback, then both portal callbacks
and the admin callback again. The original staff default held both
times. The simulated service returned an error for each request.
This checked route selection only. The private
client names and route mounts do not select a hosted configuration.
The results cover the synthetic PP-01 and PP-02 flows. They confer no
facility release approval. T026 and T028 remain open.

### Independent verifier results

On December 20, 2026 UTC, synthetic [in-person verification](quickstart.md#independent-patient-verification)
ran on code `51ead7ce102425f8e8895d0c5e3132789a4fdae7` using Frappe 16.65.0,
Keycloak 26.8.2, Chromium 156.0.8078.149 and TLS 1.3.

The second registrar signed in with patient read and guarantor duties.
The practice granted portal verification separately. The verifier
saw only the pending patient and the activation form. Withdrawing the
grant before submission returned 403 and left one pending sign-in,
zero verified identities and zero active bindings. After a fresh grant
and reload the explicit in-person check activated the patient once.
The protected journal recorded two prepared responses showing the
pending patient. After the second withdrawal the view returned 403.

The two patients shared a mailbox. The first registrar invited the
first patient and the second registrar verified that patient. The
second registrar later issued the other adult’s invitation and the
first registrar verified that adult. The business audit matched both
patient and verifier pairs. Revoking the second adult’s portal access
preserved the guarantor relationship.

**Two patients pending together.** On a separate local database, the
verifier saw both pending patients. Neither reference worked for the
other patient. Reissuing the first invitation invalidated the older
reference and preserved the second patient’s pending verification.
Each sign-in matched its intended patient after confirmation.

**Separate checks.** The package completed invitation and independent
verification in two practice and office scopes. Twenty focused tests
passed. On twelve fresh SQLite databases, simultaneous requests for
preview, confirmation, delivery and verification produced one of each
per database. In each case the successful verifier matched the audit.
These concurrency results are local to SQLite.

The verification service is packaged. The private test host supplies
the reader under the practice lock and mounts the test view. The
exercise does not prescribe two staff members for every enrollment.
T026 still needs accepted services, the hosted configuration, practice
decisions and device evidence. T028 remains open.

### Two-registrar invitation results

On December 20, 2026 UTC, local code
`65ff59d887360291550aa825fc2ea995c267ea5e` supplied the packaged
registry invitation operation. The host owns the active staff session,
practice lock, current registry grants, contact decision and audit
anchor. The operation checks the named roster entry and selected office.
The site must still supply an approved endpoint and delivery service.

Three disposable sites ran the [staff handoff](quickstart.md#invitation-handoff-between-registrars)
with Frappe 16.65.0, Keycloak 26.8.2, Chromium 156.0.8078.149 and TLS 1.3.
The patient-first run used both Flutter views. The second-issuer checks
used the same private operation through the registry browser session.

| Check | Observed result |
| --- | --- |
| Read and guarantor verification only | The second registrar could read the record. Invitation status returned 404 before the invitation and contact grants and after their withdrawal. |
| Two staff members view the same attempt | The first registrar could see the status. Confirming the issuer’s revision returned 409. Confirming from the observer’s own status returned 404. Neither sent a message. |
| Issuer confirmation and dispatch | The second registrar’s audit showed one preview, one confirmation and one send. Retrying dispatch returned 409. The journal recorded four prepared replies for the issuer and two for the observer. |
| Independent patient verification | The second adult needed verification by the first registrar. Revoking portal access preserved the guarantor assignment. |
| Delivery failure | Two failed deliveries left no sent invitation email. A fresh assisted handoff still required verification. |

**Separate local checks.** All 15 invitation tests passed, including the
interruption matrix. In 12 disposable SQLite databases, 36 paired requests
produced one preview, one confirmation and one email per database. A change
of staff identity before preparing a reply rolled back the preview. These
overlap checks did not use the installed database. The offline wheel
contained the invitation service and exercised two practice and office
scopes without the private endpoint.

T026 remains open for the approved site, delivery provider, service
revisions, supported devices and owner decisions. T028 still requires
reviewed assembly pins, integrated smoke checks and a release decision.

### Installed Keycloak results

On December 20, 2026 UTC, Chromium 156.0.8078.149 completed six authorization
code sign-ins on a disposable Frappe 16.65.0 site and Keycloak 26.8.2.
The browser, login page and callback used TLS 1.3 with a local test CA.
PKCE, state, nonce and the signed response were checked on the server.
The browser had no Frappe password. The site used five prelinked synthetic
identities and retained the practice's separate authorization checks.

Both registrar entry points reflected invitation changes. The first patient
remained on hold until staff confirmed independent proof. The other
registrar and the unassigned facility member received a denial after
sign-in. Sharing an invitation address did not share record access.
The practice revoked access, then verified a fresh in-person handoff
after delivery permission changed. The repeated sign-in returned to the
same identity. The previous patient view and superseded invitation proofs
remained unusable.

The temporary SMTP inbox accepted nine messages. The guest and patient
shared one checkout. Two callbacks produced one posting and one receipt.
The payment processor and payment texts were synthetic. All test services
and temporary data were removed. This run used a private fixture callback
and prelinked users. It did not test account provisioning or grant facility
portal access. Integrated T026 still needs accepted service revisions,
deployment policy, delivery and supported device evidence. T028 is open.

### Shared address and invitation recovery

On December 20, 2026 UTC the [journey checks](quickstart.md#keycloak-checks-by-journey)
ran on local code `1c058e0eb69599150d49be759193ddbdce00de72`. The runner previously expected
six sign-ins for every signed-in patient journey. The household realm also
lacked an independent verifier. The runner now checks the exact realm
members and the sign-ins completed by each user for that journey.
Only the full journey records the facility membership result.

Nine disposable sites completed 27 Keycloak callbacks in Chromium
156.0.8078.149 with Frappe 16.65.0 and Keycloak 26.8.2. Each used
TLS 1.3 and 24 encrypted portal tables. No external messages were sent.

| Journey | Observed outcome |
| --- | --- |
| Two adults sharing a mailbox | Separate sign-ins and verification were required. The audit attributed verification and assignment to different staff. Revocation left one active patient and preserved the guarantor relationship. Two payment callbacks produced one receipt. |
| Invitation delivery | Both failed handoffs stopped with no mail in the inbox. A new assisted handoff opened one record after staff verification. |
| Patient first | The facility member saw one North ALF resident only during assignment. Reload after withdrawal returned HTTP 403. The local inbox received nine messages. |
| Guest | The registrar signed in. Guest tasks completed without patient enrollment. |
| Companion absent or incomplete | Both sites kept practice help and the rescheduled visit available. |
| Cancellation | Four calendar downloads succeeded before approval. Approval restored capacity and the obsolete download was refused. |
| Billing | The replacement visit produced one frozen test 837P and one snapshot. Both acknowledgments were simulated. There was no upload. |
| One-minute idle interval | Three inactive actions were refused. The active patient could continue. Fresh staff and patient sign-ins worked. |

The backend suite passed 1,567 cases including 165 portal cases. Three
openHR site checks and one live QuickBooks Time check lacked environments.
All nine disposable setups were removed. The 15-minute interval was
covered in the earlier fixture only. The new runs used prelinked users
and a private callback. T026 still needs the accepted hosted client,
practice grants, delivery and supported-device results. T028 still needs
independent review, assembly verification and release approval.

### Installed facility membership

The December 20, 2026 UTC follow-up used local code
`972b40599107f7d329cbcce2c37a91769d27deb3` with the roster from
[main at ac8a125](https://github.com/opensoft/openPractice-code/commit/ac8a125d4ba4b950eae660e441f6fe27b57dde5c).
The earlier bench denied the facility member even after a synthetic
assignment. The revised fixture reads the practice decision on each GET.
It passes the verified Keycloak principal to the account policy and
filters four synthetic service periods through the existing facility roster.

In one mobile-sized Chromium tab, the initial landing returned HTTP 403.
After assignment, a reload showed the one North ALF alias. The other site,
organization and practice contributed no entries. The other registrar
remained outside the practice. After withdrawal a reload returned HTTP 403
and the entry was gone. The practice journal contained one prepared
roster response for the facility viewer and only that alias. No new
Keycloak sign-in was needed. The fixture uses synthetic service periods
and a prelinked identity. It establishes no production membership.

The five users completed six HTTPS callbacks. The run verified 98 portal
events, assisted patient recovery and one receipt after two synthetic
payment confirmations. A separate site with only the registrar completed
both guest tasks and recorded no facility disclosure. Both sites were
removed. Follow the [reproduction steps](quickstart.md#facility-assignment-in-an-open-keycloak-session).

Public QA discovery matched the staff issuer and its configured endpoint
paths. The signup page advertised Keycloak and domain routing. Its served
signup script matched the earlier `606466c` version after line-ending
normalization. It differed from the candidate in provider invitation
handling. This comparison identifies one asset. It cannot establish a
running image revision, registered callback or hosted patient sign-in.
T026 and T028 remain open.

### Installed portal sign-in adapter

Code `1dcdda9fbda69e0eb1b701d6ce3beeab20785ea6` moves the browser handoff,
verified subject exchange and current identity check into the Frappe
application. A server-selected issuer, client, origin and callback identify
the sign-in configuration. The local session carries an opaque actor and
a digest of that configuration. The adapter does not choose a patient,
grant a role, send an invitation or commit the host transaction. The existing
staff callback, application hooks and signup script were unchanged.

The isolated package contained ten portal Python modules and excluded the
test routes. Seven sign-in tests passed against that package. They covered
repeat sign-in, configuration changes, browser continuity, cancellation,
missing or disabled accounts, a withdrawn link and HTTPS site selection.
They were also part of the 159 portal cases in the backend regression run.

On the five-user site, six Keycloak callbacks completed. Patient access
remained on hold before verification. Assisted recovery succeeded. The
facility user saw one authorized resident after assignment and none after
withdrawal. The other practice remained outside that assignment. On a
second site only the registrar signed in. Both guest tasks completed with
no patient account or facility disclosure. Two simulated payment confirmations
per site produced one posting and one receipt per site. Both sites were
removed after the checks.

The test owns the private HTTP endpoint, disposable realm, local identity
links and view selection. No shared-site registration, public callback
or live practice policy was included. T026 and T028 remain open.
[Reproduction steps](quickstart.md#installed-portal-sign-in-adapter)

## Local portal review and recovery

The December 2026 local review covered code `a57e845..813656b` and spec
`1627f8f..dab4aea`. The [retry and recovery checks](quickstart.md#t026-retry-and-recovery-checks)
use synthetic records. Code `672550b70deee7b09caf0de77bbd6f529a3f0ced`
includes the corrections. No production service or external payment
processor participated.

| Earlier behavior | Local check of the correction |
| --- | --- |
| A staff member could confirm an earlier invitation after permission returned. | Withdrawing permission stopped the preview and confirmation. A change to the approved contact also stopped verification or activation. Recovery preserved unrelated access. |
| Staff could revoke a later enrollment or resolve an obsolete cancellation from an old page. | The displayed access and booking revisions must still match. Changing the booked time or withdrawing eligibility superseded the request. Both old staff decisions were refused. |
| An invalid slot or retired provider interrupted reconciliation. | A valid appointment still linked. Archived locations and retired clinicians remained unlinked. Capacity used elapsed minutes across the Denver clock change. |
| Repeating a staff submission could send another link. | Retrying the same form sent one message. Deliberate replacement retired the original. Both guest entry fields remained available when another task was open. |
| A revised bill could start a second checkout before the first settled. | An unresolved payment stayed visible after revision. Both new checkout paths stopped. Replaying two historical confirmations in either order kept both events for review without posting them. |
| The staff list could lose the dispatch action or show an earlier status. | Widget tests covered changing patients during loading, leaving a record during revocation and holding in-person assistance. |

Chromium and Firefox each exercised the two possible guest link orders in
one browser context. Obsolete tabs could not change the current task. With
two visits and two balances the keyboard checks used the second action and
verified the affected records. Both browsers exposed different accessible
descriptions for repeated actions. These checks do not measure speech.

In a disposable Frappe 16.65.0 installation, four interruptions around
contact restrictions and payments preserved the committed decisions.
The registry and portal used MariaDB. Two independent checkouts produced
two postings and two receipts. No external messages were sent.
The installed profile controls the grant change in the same transaction.
The integrated service owners still need to demonstrate that behavior.

T026 remains open for integrated services, supported devices and spoken
feedback. T028 still requires assembly review, smoke checks and release
approval.

## Guest keyboard instruction with native sign-in

Code `7894621bb2697e49effe0d9961668846c14dca20` adds **Press Tab to reach the code field**
to the shared entry title and explains both tap and keyboard entry on
the page. The title stays the same for visit, payment and resumable
tasks. It contains no code or patient details.

In the [desktop checks](quickstart.md#verify-the-guest-keyboard-instruction-with-staff-signed-in),
Orca 43.1 sent the following phrases to speech dispatch in Chromium
156.0.8078.129 at 320 × 740. Each task ran on its own Frappe 16.65.0
site. Only the synthetic registrar signed in through Keycloak. The
first two counts measure the first 2.6 seconds. The final two measure
the first Tab into the field.

| Navigation | Keyboard instruction | Specific entry link name | Field label | Next action |
| --- | ---: | ---: | ---: | ---: |
| Immediate navigation | 8/8 | 0/8 | 8/8 | 8/8 |
| Tab brought forward before navigation | 2/2 | 2/2 | 2/2 | 2/2 |
| Address bar | 2/2 | 2/2 | 2/2 | 2/2 |
| Keyboard activation from a message | 6/6 | 6/6 | 6/6 | 6/6 |
| Separate browser process | 2/2 | 2/2 | 2/2 | 2/2 |
| All | 20/20 | 12/20 | 20/20 | 20/20 |

On the prior code `d489bb3`, the immediate opens announced the
specific link name on 0/16 attempts. In eight additional
immediate opens, Orca dispatched the name within five seconds on
0/4 attempts with the staff window in front and
0/4 with a neutral tab in front. On the revised code, the instruction was dispatched
on 8/8 immediate opens and the specific link name
on 0/8.
Overall, the link name was present on 24/40 earlier opens and
12/20 revised opens. The instruction provides a fallback.
Retest the missed announcements on supported devices.

Desktop typing and retries matched both codes. Task completion
through the synthetic messages preserved one acknowledgment after
refresh and one receipt after two simulated confirmations. Neither
guest signed in. A separate run verified the two-tab retries. Chromium
and Firefox also passed keyboard, emulated touch and 16 narrow layout
checks. The backend passed 1,633 tests, with four live staffing tests
skipped.

These results cover a virtual desktop. T026 still requires supported
devices and readers, approved services, practice policies and hosted
configuration. T028 remains open.

## Guest code page announcements

On December 20, 2026 UTC, the [opening comparison](quickstart.md#guest-code-page-title-and-first-focus)
used Frappe 16.65.0, Chromium 156.0.8078.129 and Orca 43.1 on disposable
desktops at 320 × 740. On code `1c058e0`, the reader announced
“Practice visits” on 17 opens, including 7 where it did
not announce the entry link by name. The title gave no instruction for
a guest with a payment or arrival code.

Code `1acf10b904e145007135637160801d9eb2f2fe00` gives both guest forms a common
title and heading, “Enter a visit or payment code”. This works with the
existing fragment URLs and leaves any earlier task, payment amount,
patient, practice and code out of the title. Other pages retain their
prior titles. Four runs used two visit sites and two payment sites.

| Navigation | General instruction before Tab | Specific link name before Tab | Field name after Tab |
| --- | ---: | ---: | ---: |
| Immediate navigation in the same browser | 14/14 | 0/14 | 14/14 |
| Navigation after bringing the tab forward | 2/2 | 2/2 | 2/2 |
| Keyboard entry in the address bar | 2/2 | 2/2 | 2/2 |
| Keyboard activation from a message | 12/12 | 12/12 | 12/12 |
| Direct navigation in a separate browser | 4/4 | 4/4 | 4/4 |
| Total | 34/34 | 20/34 | 34/34 |

Each count concerns speech dispatch during this run. It cannot establish
what a person heard. The link was focused on every open. Orca omitted the specific
link name on every immediate open in a new tab of the same browser.
The title provides a fallback instruction. The first Tab announced the
matching field and next action. In all four desktop typing checks the
first entry and retry matched exactly. Each visit retained one
acknowledgment. Each payment produced one receipt after two simulated
confirmations. A separate Keycloak registrar run verified the account-free
path without enrolling a patient.

Chromium and Firefox retained visible focus on the link, field and action
in all 16 combinations of task, browser, text size and keyboard or touch
emulation. At 320 × 370, empty submission returned focus to the field
without a request. The minimum measured text contrast was 7.67 to 1,
the focus outline measured 5.22 to 1 and the field border at least
3.69 to 1. These targeted desktop checks leave physical devices,
supported readers and actual delivery open for T026. T028 remains open.

## Guest entry link and code field

The December 20, 2026 UTC run used local code
`2b8bc822e3e8b300712da2b7091c962bcd8ec4ed`. The original
[direct field check](#first-guest-entry-and-reader-mode) found a typing
mismatch and missed action announcements. The same static URLs now
target a link for the correct task. Tab, Enter or a tap moves focus into
the matching field. The code stays separate from the URL. See the
[reproduction steps](quickstart.md#check-the-first-guest-entry-with-a-desktop-screen-reader).

An earlier heading target could send Firefox focus back to practice help
after inspecting the field. With the native link, Chromium 159 and Firefox
159 passed keyboard and touch emulation for both guest journeys at 320 CSS
pixels. All 16 layout cases retained visible focus, including doubled text.
The link, field and button each measured at least 44 × 44 CSS pixels.

On four disposable Frappe 16.65.0 sites, Chromium 156 and Orca 43.1 used
default automatic reading. The staff fixture booked and issued the link.
Desktop typing on the first direct open matched the synthetic visit code
and payment code exactly. Separate sites started with whole-field fill
and desktop paste. All four used the same five navigation comparisons.

| Check | Observed |
| --- | --- |
| Field name and next-action hint after Tab | 26/26 |
| Button name and role after entry in the five-case matrix | 20/20 |
| Button name and role on retry in that matrix | 20/20 |
| Entry link name before Tab after keyboard message activation | 12/12 |
| Entry link name before Tab after direct navigation | 4/14 |

The first and last two rows count every measured open, including the two
initial desktop typing attempts and four separate completion journeys.
The middle rows count the comparison matrix alone. The speech monitor
checked dispatch of the fixed label before the first Tab, following a
2.6-second wait after opening the page. The entry link received focus
on every open. Its initial automatic announcement remains inconsistent. Preserve this result when repeating
the check on supported browsers and devices.

All three visit sites kept one acknowledgment after refresh. On the
payment site two simulated confirmations produced one posting and one
receipt. On two further sites only the registrar signed in through
Keycloak 26.8.2. One site verified revocation, replacement, separate
guest and assisted acknowledgments, and one posting and receipt. The
other verified contact restrictions, expiry and assisted completion
without payment. Each recorded 22 audit events. All six sites used TLS
1.3 and 24 encrypted portal tables. All were removed.

These results cover local synthetic delivery and checkout. T026 still
needs accepted service revisions and supported-device evidence. T028
still needs independent review, verified assembly pins and release
approval.

## First guest entry and reader mode

On December 20, 2026 UTC, the [desktop entry checks](quickstart.md#check-the-first-guest-entry-with-a-desktop-screen-reader)
used local code `1dcdda9fbda69e0eb1b701d6ce3beeab20785ea6`,
Frappe 16.65.0, Chromium 156 and Orca 43.1 at 320 × 740 CSS pixels.
The staff fixture booked and issued an arrival link automatically.
The separate [installed Keycloak runs](#installed-keycloak-results)
cover sign-in. The following observations concern account-free visits.

Each row starts on a fresh site. The field received browser focus on
every first attempt. The name and role column measures speech after
Tab, excluding the field's advance hint.

| First visit action | Reader at field | Exact entry | Name and role on Tab |
| --- | --- | --- | --- |
| Direct, whole-field fill, two sites | Browse on both | 2/2 | 0/2 |
| Direct, desktop paste | Browse, reading | Yes | No |
| Direct, desktop typing | Browse, reading | No | Yes |
| Tab and Enter on message, desktop typing | Focus, idle | Yes | Yes |
| Direct, desktop typing with automatic reading off in a disposable profile | Focus, idle | Yes | Yes |

The first three fill and paste attempts each reached the button in one
Tab. The other twelve comparisons on those sites announced its name and
role, as did all fifteen retries. Active reading was sampled at the field
on the second fill and the paste run. The first fill measured mode alone.

On the direct desktop typing attempt, the field retained focus and
contained text that differed from the issued code. No mismatched value
was submitted. After Tab and Shift+Tab the reader reported focus mode,
and retyping matched. The button announcement alone would have missed the
entry failure. An earlier direct attempt also stopped at the equality
check. A separate run stopped before booking and produced no measurements.

All six completed sites retained one acknowledgment after refresh and no
payment. Twelve offline checks with the same guest markup, including four
desktop typing checks, passed first Tab and retry. The cause remains
uncertain. Keep the default direct-open failure visible for T026. The
changed profile is a diagnostic control only. T028 remains open.

## Staff input and first Tab

On December 20, 2026 UTC the [staff input comparison](quickstart.md#separate-staff-input-from-guest-input)
used code `75bf2d29e2e77d98406ef6b22cfebcbe79e6792c` and the matrix from
spec `23086293dcba4ece7c9468a005bdcbc72ce2518f`. Each row used a fresh
Frappe 16.65.0 installation, local delivery fixtures, Chromium 156 and
Orca 43.1. The guest viewport was 320 × 740. The registrar window stayed
open. Each row retained the first attempt and four further comparisons.

| Staff preparation | Guest action | Button focused | Name and role on first Tab | Retry |
| --- | --- | ---: | ---: | ---: |
| Automated booking and issue | Visit, fill first | 5/5 | 4/5 | 5/5 |
| Automated booking and issue | Visit, type first | 5/5 | 4/5 | 5/5 |
| Automated issue without booking | Payment | 5/5 | 5/5 | 5/5 |
| Automated booking and issue | Payment | 5/5 | 4/5 | 5/5 |
| Automated booking, keyboard issue | Visit | 5/5 | 5/5 | 5/5 |
| Keycloak registrar, keyboard issue | Visit | 5/5 | 5/5 | 5/5 |
| Keycloak registrar, keyboard issue | Payment | 5/5 | 5/5 | 5/5 |

The first three rows repeat the original procedure. Adding a registry
booking to the payment run reproduced the missed first announcement.
Orca reported that read-all was preventing focus mode before the missed
payment announcement. During keyboard issuance of the visit link, Orca
entered focus mode when the guest field opened. Input and elapsed time
both varied. These observations narrow the conditions for reproducing the
issue. Keep the automated cases open as regressions.

In the signed-in run on `75bf2d2`, the registrar and patient each
completed a Keycloak callback. All 13 keyboard speech checks matched.
The acknowledgment survived reload, the calendar held one neutral event,
and the separate HealthLinc page opened without signing the patient in.

Two guest attempts on that build stopped before staff could issue a link.
The account-free fixture skipped the registrar binding along with patient
accounts. Code `256ca291a29dbae260f1d527a2f07cb0207eb2fe` limits
that test realm to the registrar and checks the callback before waiting
for a page. Application source stayed unchanged. The last two rows above
used this revision with one registrar callback per site and no patient
login.

On fresh sites the corrected account-free workflow retained one guest
acknowledgment and one assisted acknowledgment for successive editions.
Duplicate payment confirmations produced one posting and one receipt.
The contact-window test ended with one assisted completion and no payment.
The full five-person test retained its six callbacks, independent patient
verification and assisted recovery.

In 12 offline layout checks at 320 CSS pixels, the focus outline stayed
visible with normal and doubled text in Chromium and Firefox. The current
**Return to portal** link measured 44 and 88 CSS pixels high respectively.
All four emulated taps returned to the two code fields.

These results cover synthetic data and a disposable realm. Keep T026
open for the unresolved announcements, accepted service revisions,
practice decisions and supported phone and screen-reader results.
T028 still needs release approval and reviewed assembly verification.

## First Tab on the combined portal

On December 19, 2026 UTC, the [first Tab comparison](quickstart.md#t026-first-tab-on-a-guest-link)
used code `813656bfc3335d5b263d97898783d52af3bdecdd` with synthetic data on
four independent Frappe 16.65.0 installations. Orca 43.1 used Chromium
156 at 320 × 740. The test checked the focused element in the browser
and the announcement in Speech Dispatcher separately.

| Installed run | First Tab reached the action | Name and button role announced | Retry announced | Journey speech checks |
| --- | ---: | ---: | ---: | ---: |
| Guest visit, fill first | 5/5 | 4/5 | 5/5 | 10/10 |
| Guest visit, type first | 5/5 | 4/5 | 5/5 | 10/10 |
| Guest payment | 5/5 | 5/5 | 5/5 | 12/12 |
| Signed-in visit | — | — | — | 13/13 |

In both visit runs Orca announced the field on the first direct open,
then missed **See arrival instructions** and its role. The button was
visible and focused. Shift+Tab and Tab restored the announcement.
Reversing code entry order did not prevent the miss. All six message
link activations announced the button. Eight fresh desktop comparisons
using the rendered guest page outside the installed application also
announced it. These observations do not establish the cause.

Each visit saved one acknowledgment that survived refresh. Payment
remained pending until simulated confirmation. Two confirmations
produced one posting and one receipt. The signed-in check retained
the visit and downloaded one neutral calendar entry. The separate
HealthLinc web fallback did not sign the patient in.

In 12 layout checks, Chromium and Firefox 159 kept focus outlines in
view at 320 pixels wide with normal and doubled text. The focus outline
had 5.22 to 1 contrast against the page. The unavailable screen's
**Return to portal** link measured 21 CSS pixels high with normal text.
Verify touch use and the first announcement on supported devices.
These local runs leave T026 and T028 open.

## Combined portal recovery results

The isolated run on code `813656bfc3335d5b263d97898783d52af3bdecdd` combined the local review fixes
(`33057dc`) with guest delivery, phone settings and keyboard checks
(`ea9d98b`). The test used spec `a1c329afa73d6a836e6b60bb0ba1817c4a52f3fe`.
[Reproduction steps](quickstart.md#t026-return-after-a-visit-moves-or-access-ends)
cover the two ways to return to the portal.

The two fresh Frappe 16.65.0 sites used opposite checkout orders. On
each, the guest needed a fresh code after the visit moved. The patient
could reach practice help after revocation and returned to sign-in.
Each order produced one posting and one receipt. Per site the local
inbox received seven invitations and two guest visit emails. Two
payment messages stayed in the simulated text inbox. No external
message was sent. All 24 portal tables were encrypted on each site.

The first local report incorrectly expected the invitation counter to
include visit emails. The reruns on fresh sites verified the two counts
separately and checked their sum against the nine inbox messages.
The application tree stayed unchanged. All four disposable environments
were removed.

The portable Chromium and Firefox checks passed with keyboard and touch.
Eight separate rendering checks combined two response statuses with
both practice numbers, each alone and neither. The return link remained
available and only configured numbers were shown. The offline suite
passed 1,414 cases, including all 99 portal tests. Four live staffing
checks stayed skipped.

These results cover the isolated adapters. The [speech observation](#guest-keyboard-and-speech-results)
still needs supported-device testing. T026 remains open for integrated
acceptance on the owners' service revisions. T028 requires release
approval, verification of the reviewed pins and another integrated smoke test.

## Guest keyboard and speech results

On December 19, 2026 UTC, [the guest keyboard checks](quickstart.md#t026-guest-keyboard-regression)
used the unchanged application from `558c3a6a198f6b4bae47ed8b7ef51df25dfef841`.
Test revision `ea9d98ba5a27bb0878f262daf70e64490605636a` checks the initial field before
filling it and the button reached by Tab before activation. The previous
loopback test put focus on the button directly. With the visit or payment
button removed from the Tab order in a temporary fixture, that test
missed all four cases across Chromium and Firefox. The revised test
detected all four. A first run also exposed an early Tab after
acknowledgment. Waiting for focus on the new page's help link resolved
the race. Two full runs passed in Chromium 159 and Firefox 159 with
keyboard and emulated touch.

Both installed runs used the same browser script and application as this
revision. The account-free run preceded the final loopback-only change.

| Frappe 16.65.0 guest scenario | Successful responses | Refusals | Result |
| --- | ---: | ---: | --- |
| Account-free links | 49 | 4 | Both link types revoked and replaced, one receipt after two simulated confirmations |
| Contact and expiration | 52 | 6 | One staff acknowledgment, no checkout, payment or receipt |

Links worked one second before the 24-hour boundary. Expired requests
failed at the boundary. Restoring contact permission did not restore an
old link. These tests used a local email inbox and simulated texts with
no external delivery or payment.

Three separate installed speech runs used the original browser fixture
from `558c3a6`, Orca 43.1 and Chromium 156. Each opened one visit email,
checked the first Tab before submission, and saved one acknowledgment that
survived refresh. The booking remained unchanged. In reverse order all
four arrangements announced the field and the matching button, including
the shared process with staff open. That arrangement missed the button
when tested first in the [earlier comparison](#spoken-task-results).

The other two runs kept staff open and used fresh guest contexts
in the same browser. Both tested the delivered static destination and
a local message page containing a keyboard-activated link to it. This
page did not contain a code. Both runs used 320 × 740, sometimes after
resizing from 360 × 780.

| First navigation | First button announced | Later button announcements |
| --- | --- | ---: |
| Tab and Enter on the message link | Yes | 4 of 4 |
| Open the destination directly | No | 4 of 4 |

All ten attempts focused the correct field and reached the button in
one Tab. Orca announced both the destination field and the button in
all six keyboard link activations. It missed the button on one of four
direct navigations, the one tested first at a fixed viewport. Neither
a browser resize nor a shared browser alone explains the difference.
These results cover the test message and local site only.

The comparison establishes an inconsistent announcement. It does not
identify a cause. Preserve the first attempt in the regression evidence.
T026 still needs supported devices and accepted deployed services. T028
remains open for owner disposition, pin verification and integrated smoke.

## Spoken task results

On December 19, 2026 UTC, the [spoken task checks](quickstart.md#t026-spoken-guest-links-and-visit-tasks)
ran on openPractice `558c3a6a198f6b4bae47ed8b7ef51df25dfef841`. Both guest links
focused the right field in all eight local cases across Chromium 159
and Firefox 159 with keyboard and emulated touch at 320 × 740. All
four keyboard cases reached the corresponding action in one Tab.

On disposable Frappe 16.65.0 sites, Orca 43.1 and Chromium 156 produced
these results at the same viewport. Each step checked one or more spoken
labels or status messages against the expected action.

| Journey | Steps matched | Portal pages | Saved result |
| --- | ---: | ---: | --- |
| Signed-in patient | 13/13 | 17 | One acknowledgment and one neutral calendar download |
| Guest visit via local email, first two attempts | 9/10 each | 8 each | One acknowledgment per visit after refresh |
| Guest visit with longer pause or direct text insertion | 9/10 each | 8 each | Unchanged booking and one acknowledgment each |
| Guest visit after Shift+Tab, subsequent attempt | 10/10 | 8 | One acknowledgment |
| Guest visit with sequential keystrokes | 9/10 | 8 | One acknowledgment |
| Guest visit in a fresh browser process | 10/10 | 8 | One acknowledgment |
| Guest payment via simulated text | 12/12 | 8 | One posting and one receipt after two identical confirmations |

On the first two installed visit journeys, one Tab from **Visit link
code** focused **See arrival instructions**. The speech sent to the
synthesizer did not include that button label. Comparing the words
with whitespace normalized did not resolve the mismatch. The comparison
itself accepted 27 spacing variants and rejected 22 altered or incomplete
labels. Waiting 3.5 seconds instead of 1.5 seconds after filling the field
and using direct text insertion in a separate run each reproduced the miss.
The field name, directions, saved state and both phone actions matched.

Sequential typing also missed the first announcement. In a separate
test, the first Tab on the empty field reached the button without
announcing its name. Shift+Tab announced **Visit link code**. Each
subsequent Tab announced the button name and role. A fresh guest browser
announced both on the first Tab and completed all ten steps.

A final comparison used one local visit email and four guest contexts on
the same site. Each context opened the link and received the same code.
Only the fourth submitted it. The first three checks left the booking
and acknowledgment count unchanged.

| Staff window | Guest process | Code field announced | Button label announced on first Tab |
| --- | --- | --- | --- |
| Open | Shared | Yes | No |
| Open | Separate | Yes | Yes |
| Closed | Shared | Yes | Yes |
| Closed | Separate | Yes | Yes |

The final submission recorded one acknowledgment, which survived refresh.
The first setup produced one utterance for Tab and none for the button.
The other three produced the button name and role. The fixed run order
limits causal conclusions. Keep the separate browser as the patient
journey and the concurrent, shared browser as a regression check.

In two standalone experiments the same renderer announced the correct
button and role in all 12 cases. These checks used local HTML and
synthetic strings without submitting a code. Keep the first-Tab issue
open for T026 until the installed workflow is repeatable on supported
devices. Neither guest journey required a patient account.

The guest payment remained at USD 12.75 while pending. Confirmation
changed the displayed balance to USD 0.00. The guest could not download
the receipt. The signed-in journey opened a separate local HealthLinc
sign-in page and returned to the original visit without changing it.
The fixture created no HealthLinc portal user.

All ten installations used TLS 1.3 and encrypted all 24 portal tables.
The monitored logs contained none of the 15 synthetic markers. Cleanup
removed each run's containers, volumes and networks. No external
messages, calls or payments were made.

These are isolated desktop results. T026 still needs accepted services,
hosted evidence and supported device checks. T028 still needs release
owner disposition, reviewed pins and integrated smoke results.

## Practice contact results

On December 19, 2026 UTC, two disposable Frappe 16.65.0 sites ran the
[practice phone checks](quickstart.md#pp-06-practice-phone-settings)
with the application source from `558c3a6a198f6b4bae47ed8b7ef51df25dfef841`. The original regression
showed both fixture numbers when no practice contacts were supplied.
The corrected screen uses the site's public scheduling and billing
numbers. It shows the supplied formatting and removes spaces, parentheses,
periods and hyphens for dialing. Each missing or invalid number has its
own unavailable message.

| Synthetic run | Successful pages | Refused requests | Temporary failures | Phone actions checked |
| --- | ---: | ---: | ---: | ---: |
| Guest without enrollment | 49 | 4 | 0 | 106 |
| Guest checkout first with patient and staff access | 169 | 26 | 11 | 412 |

Every page displayed both configured phone numbers and the expected
dial targets, including the 41 unavailable pages. No calls were placed.
The guest run required no patient sign-in. Both runs posted one simulated
payment and one receipt after two confirmations. Both sites were removed.

On a separate 320-pixel local fixture, Chromium 159 and Firefox 159
each checked four contact configurations by keyboard and emulated touch.
The 16 cases kept the available actions and continued to offer booking.
No missing number produced a dial action.

The installed and browser checks used tree `e65625283089cdbb99fcd63124027ff070ab505f`. The only
subsequent change supplied explicit fictional numbers to a registry test
that relied on the old defaults. The full backend rerun passed 1,385 tests,
including 70 portal tests. Three live openHR tests and one QuickBooks Time
test remained skipped. Deployment still needs verified practice contacts,
supported devices and service acceptance under T026. T028 remains open.

## Guest message results

On December 19, 2026 UTC, the [four isolated runs](quickstart.md#pp-08-guest-message-delivery)
used code `1695a4e440371b455be52ca3f3949b0e488d0523`, input spec `2ed128ae738ff929659215d14057b752da842f6c` and
Frappe 16.65.0. All sites used synthetic data. The first two had no
patient accounts and kept protected portal access disabled.

| Run | Invitations | Visit emails | Simulated texts | Audit events | Receipts |
| --- | ---: | ---: | ---: | ---: | ---: |
| Guest without enrollment | 0 | 3 | 2 | 27 | 1 |
| Contact and expiry | 0 | 3 | 3 | 28 | 0 |
| Shared address | 2 | 0 | 0 | 20 | 1 |
| Guest checkout first with invitations | 7 | 2 | 2 | 104 | 1 |

The disposable SMTP inbox received 17 emails. Each arrived once and was
read twice by message ID. The controller also read each of the seven
simulated texts twice. Delivery counts matched the committed actions.
Both guest flows opened a fixed link to the relevant code field.
The link contained no code or patient identifier. The guest entered
the code from the message before seeing the permitted information.

The guest and staff each completed one version of the instructions.
Retries preserved both original actors. Two simulated confirmations
produced a single posting and receipt on the account-free site.
The contact and expiry run blocked both replacement deliveries under
their respective holds and recorded no checkout. The shared mailbox
required independent verification and preserved the guarantor relationship.

The installed sites and backend suite used tree `c5fb7e2dbcf65c4039466af27b902ac060ad7655`.
Only `tests/patient_portal/browser_acceptance.py` changed afterwards.
It assumed every Tab stop after the help shortcut was a button. The
corrected sequence requires the visit task link after booking and checks
the focus outline on both the link and buttons. On the same application
source, Chromium 159 and Firefox 159 each passed keyboard and emulated
touch checks with enrolled and unregistered patients on the local fixture.

All four benches and their temporary inboxes were removed. All 66 portal
tests passed. T026 still needs integrated checks with accepted identity,
delivery and workflow services and supported devices. These checks used
no external mailbox, mobile carrier or payment processor. T028 remains open.

## Standalone portal results

The [standalone candidate](quickstart.md#standalone-portal-on-the-registry-release)
ran on Frappe 16.65.0 using synthetic data. Each checkout order used
a fresh service pair and a local inbox. Each run recorded one calendar
download, one simulated payment posting and one receipt.

| Checkout started by | Portal audit events | Journal position | Local emails | Inbox reads |
| --- | ---: | ---: | ---: | ---: |
| Guest | 104 | 248 | 7 | 14 |
| Signed-in patient | 102 | 248 | 7 | 14 |

Both runs refused stale payment and document requests and withheld
access after revocation. Each verified 24 encrypted portal tables.
Keyboard and simulated touch opened the HealthLinc web sign-in page
and returned to the same visit. No email left the local receiver.

Four interruptions preserved rollback and replay behavior after
reconnection. Three pairs of simultaneous requests ran in distinct
workers. Repeated payment confirmation produced one receipt.
All run-specific sites, inboxes, volumes and networks were removed.

These runs used synthetic identity and billing services. T026 still
requires the accepted owning revisions, hosted and native checks and
supported device evidence. T028 requires reviewed pins, an integrated
smoke check and release owner disposition.

## Integrated synthetic controls for a49f63f

The isolated replay used code `a49f63fa901a2b845c35bda792244d92ebd19bfa`
with the requirements at `992ec19`. The practice installed a separate
synthetic host. Both portal access and invitation actions remain opt-in.
The private setup used TLS 1.3, distinct staff and portal clients and
separate staff grants and patient verification. The facility control saw only its
assigned test resident. Removing that assignment ended access. Facility
acceptance remains separate.

The SQLite triggers compare old and new values before incrementing the
instruction revision or revoking a link. Repeating existing values kept
the saved acknowledgment and payment link. Genuine changes still
required fresh access. The installed replay checked both outcomes.
A delayed denial rolls back the attempted operation and compares the
current generation under lock before clearing a failed guest task.
The denial response cannot delete the newer guest view cookie. Contract
tests covered both generations. Two-tab retries produced one acknowledgment
and one checkout. Flutter keeps the invitation attached to the
current practice and patient through a history refresh and disables
dispatch while the record is busy.


### Installed results

Seven isolated sites exercised both checkout orders, shared browser
use, the account-free flow, cancellation, contact changes and a
simulated claim with zero uploads. They recorded 24 completed Keycloak
returns, 10 staff and 14 portal, including two facility controls.
Each site verified 24 encrypted portal tables. The 22 downloads agreed
with disclosure totals. Patient views stayed unavailable before identity
verification and after revocation. Stale document and payment requests
were refused. The pending view offered no receipt before simulated
confirmation. Duplicate callbacks produced one posting and one receipt
in each paid workflow. The inbox was local. No external messages were sent.

Five additional database checks exercised four interruptions, three
concurrent writer pairs, reconciliation after a change in amount,
four stale location choices and eight pairs of acknowledgments.
The assistance test used a synthetic identity. The installed sign-in
journeys used the disposable Keycloak realm. In the shared browser,
both adults completed separate verification with the same mailbox.
Sign-out cleared the session before the next sign-in.

A clean build passed 1,658 backend tests including 243 portal tests.
Four live staffing tests were excluded. Flutter analysis, 151 tests
and both web builds passed. Chromium and Firefox exercised keyboard
and emulated touch. The seven-screen phone preflight was emulated.

The page response counts were 547 successes, 80 expected denials
and 23 expected unavailability responses. The 22 downloads are
counted separately. Audit entries reconciled with stored actions.
The portals used a separate application on each disposable test site.
The application package remained disabled by default. Real delivery,
payment services, hosted approvals and facilities were outside this run.

Desktop Orca announced the correct field and first action in both
initial keyboard trials and all ten comparison trials. Each first
action took one Tab from the field. The title cue was spoken on
12 of 12 openings. The opening link name was heard on 6 of 12,
including neither initial trial. This is a remaining observation.
All 10 visit, 12 payment and 13 signed-in navigation checks passed.
The signed-in acknowledgment was announced in order across separate
utterances. The phone results cannot be inferred from these observations.

The original replay left mobile checks open. The subsequent physical
Chrome result and remaining spoken checks are recorded below. The
temporary assembly check changed no repository pins.

## Integrated billing recheck on c10cce7

The original installed billing fixture kept revision 1 after a value
changed and returned to its original state between requests. Five old
payment links still permitted checkout. One delayed confirmation
posted and produced a receipt. The local SQLite reference held it.

The [corrected rehearsal](quickstart.md#recheck-payment-links-across-billing-revisions)
used synthetic data on code `c10cce7ec6e4c20d1fa13c7d60b9799ec64ef833` with the same
application and staff UI as `a49f63fa901a2b845c35bda792244d92ebd19bfa`.
The app wheel matched byte for byte at the original build timestamp.
All 432 unpacked files matched across build timestamps. The new
revision changes the disposable billing owner, statement setup, tests
and test instructions only.

| Check | Isolated result |
| --- | --- |
| Billing revisions | All six changes and reversals advanced the revision from 1 to 3. The earlier links stayed retired. A repeated late event left one hold and no new payment or receipt. |
| Unaffected payments | A rollback preserved access. A higher revision affected only its own bill. Lower and missing revisions were refused. A matching posting preserved access to the paid view. |
| Seven installed journeys | The guest-first run and recovery evidence already matched the corrected tree. Six other browser journeys and four other database checks ran again on that tree. All used Frappe 16.65.0. The two account-free journeys worked with patient sign-in disabled. |
| Sign-in and pages | The isolated Keycloak realm returned 10 staff and 14 portal sign-ins. The browser recorded 547 successes, 80 expected denials and 23 unavailable responses. The 22 document and calendar downloads were counted separately. |
| Payment and claim | Four separate journeys each recorded one payment and one receipt. Cancelled, scheduled and unsigned visits stayed on hold. Preparing the finalized mock chart twice returned the same billing case. One frozen Meds Rx claim received a simulated 999 and 277CA. No claim was uploaded. |
| Recovery and concurrency | Four interruption points, three simultaneous writer pairs, stale charge reconciliation after reconnect, four location races and eight competing assistance pairs passed. |
| Local regression | 1,659 backend tests passed including 244 portal tests. Four live staffing tests remained excluded. |

The separate physical Samsung Chrome checks ran twice on `a49f63f`.
Each passed all seven guest screens using programmatic focus and input
over a local connection. The repeat checked exact entry, pending state
and one receipt after duplicate confirmation. The screen source matches
`c10cce7`. Those checks did not measure touch gestures or speech.

Both phone checks were pending at that point. The later
[owner decision](#phone-scope-and-direct-visit-check) sets the current scope. The corrected fixture supplies additional synthetic
evidence only. Hosted identity, delivery and processor approval,
live payer responses, facility acceptance and the T028 release
decision remain separate.

## Signed-in speech results on a49f63f

On December 20, 2026 UTC the [appointment and billing checks](quickstart.md#signed-in-appointment-and-billing-speech-on-a49f63f)
ran on the selected code `a49f63fa901a2b845c35bda792244d92ebd19bfa` against
`992ec1986c6446556c6b03e73d6851a7068cecc3`. All four completed runs used the same
444 application files, Frappe 16.65.0, Keycloak 26.8.2, Chromium
156.0.8078.129 and Orca 43.1. Each used one staff and one patient
sign-in with synthetic data. The runs used the original fixture.
The [separate billing correction](#integrated-billing-recheck-on-c10cce7)
covers changes reversed between reads.

| Journey | First literal matches | Repeat | Recorded outcomes per run |
| --- | ---: | ---: | --- |
| Appointment changes | 21 of 23 | 23 of 23 | One booked visit and one moved visit. The move retained its thread. Both pending requests kept their place until staff approval. Two no-fee dispositions and no upcoming appointment remained after reload. |
| Patient billing and exit | 19 of 20 | 20 of 20 | The unavailable view withheld amounts and documents. Checkout remained pending until confirmation. Two confirmations produced one posting and one receipt. The three downloads matched their issued content. After local sign-out, a fresh tab showed guest code entry and no balance. |

Immediate announcements after Enter passed on the first runs. The
first line-reading checks missed the literal pending phrase twice and
the billing help phrase once. The repeats required every consecutive
word in order, allowing punctuation and line boundaries. They checked
the pending summary after a fresh read. On both occasions, Orca split
the pending status across utterances and finished it before the history
heading. Billing was refreshed from the existing outage page. The
matcher accepted 10 formatting cases and rejected 970 negative cases
across both phrases. Application code stayed the same.

A separate billing attempt failed in the test driver after sign-out
when the final assertion referenced an undefined name. The fresh repeat
used the same browser steps with the result assertion restored. The four
completed runs recorded 113 successful page responses and 6 downloads.

These checks measure Orca output to its speech service. See the
[current phone scope](#phone-scope-and-direct-visit-check) for the
separate device results. Owning service approval and T028 release
review remain open.

## Native staff recovery and practice help results

On December 20, 2026 UTC the [three installed checks](quickstart.md#native-staff-recovery-and-practice-help)
used separate synthetic sites on Frappe 16.65.0, Keycloak 26.8.2 and
Chromium 156.0.8078.149. Each completed one native staff sign-in and one
patient sign-in through separate clients. All three used the same
444 application files from the selected build and requirements
`992ec1986c6446556c6b03e73d6851a7068cecc3`.

**PP-01 and PP-02** · On `a49f63fa901a2b845c35bda792244d92ebd19bfa` the two interrupted
email handoffs left two stopped audit entries, no inbox item, no
successful email and no patient access. Both entry points showed the
stopped state after reload. Staff confirmed one fresh assisted handoff.
The first patient view rolled back and the retry still required
independent identity verification. One verification and one active
record link remained. No external email provider was involved.

**PP-06 and PP-07** · The original native runner rejected
`--no-healthlinc` before opening the browser. A regression case
reproduced this. Test revision `2536c156438287f19c725206055282c2faf5aaca` extends the
[corrected billing fixture](#integrated-billing-recheck-on-c10cce7)
with the expected single registrar for this option. All 12 Keycloak
journey tests passed as part of the 244-test portal suite.

On the site with no address and the site with `/intake`, the
HealthLinc link stayed hidden. Both telephone links had the expected
keyboard order and dial targets before and after the move. Refresh
showed 11:00 on the original visit thread with 10:00 cancelled. Neither
site created a HealthLinc portal user, intake draft or telemetry event.
No phone call, native app launch or hosted delivery was tested.

The three runs used isolated networks with no published ports. All
24 portal tables on each site had encrypted tablespaces. The test
resources were removed. These local results supplement T026. Physical
speech checks, owning service decisions and T028 review remain open.

## Native inactivity results

On December 20, 2026 UTC [the native sign-in runs](quickstart.md#native-sign-in-after-inactivity)
used `7c266fe478c792f1fd27da53579edf40b244742a` on two isolated synthetic sites. The application
manifest matched all 444 files from `a49f63fa901a2b845c35bda792244d92ebd19bfa`. Both used Frappe
16.65.0, Keycloak 26.8.2, Chromium 156.0.8078.149 and TLS 1.3.

The earlier native runner refused the two inactivity modes before
launch. The regression test reproduced both errors. The runner now
counts the returning registrar’s second sign-in. The 12 Keycloak
journey tests passed within the 244-test portal suite. Each site
recorded two staff returns and four patient returns on separate
clients. Browser and server agreed on all portal responses.

| Interval | Active refresh | Idle check | Idle actions refused | HTTP 200 | HTTP 403 |
| --- | --- | --- | --- | --- | --- |
| 60 s | 39 s | 63 s | 3 | 39 | 4 |
| 900 s | 540 s | 903 s | 5 | 43 | 6 |

Each 403 total includes one denial during enrollment. The three
inactive signed-in actions were staff detail, patient acknowledgment
and calendar download. The full interval also covered guest arrival
and payment views. No file downloaded. The disclosure journal remained at 26. Audit
counts, appointment and financial records were unchanged during
these actions. The active patient retained the 10:00 appointment.

The short run restored the original interval. On the full run the
setting remained at 900 seconds. Reopening the valid guest links after
expiry allowed one acknowledgment and displayed only USD 15.40. Both
runs ended with one acknowledgment, no checkout, no payment and no
receipt. Staff and patient could sign in again. Both sites were removed.
This checks the next action after inactivity. It does not measure when
an idle screen clears.

## Site registration results

On December 20, 2026 UTC all seven browser workflows and five database
checks passed on local code `14694c0f29cedbebaf8609ea761bfeb93a13a878`.
This revision combines the billing fixture correction with
[site-specific Keycloak settings](quickstart.md#configure-keycloak-separately-for-each-portal-site).
The three earlier runs used the same Git tree `29cd6f5ad5b0cf3f6a6cc04aebe97b6b70a851f7`.
The four additional runs used fresh disposable sites. Each browser
site used Frappe 16.65.0, Keycloak 26.8.2 and the same 444 installed
source files. Portal returns include facility users. A successful
sign-in alone did not establish access to a practice or a patient.

| Workflow | Evidence | Staff returns | Portal returns | Downloads |
| --- | --- | ---: | ---: | ---: |
| Patient starts checkout | Rechecked receipt | 2 | 4 | 6 |
| Two adults share an inbox | Rechecked receipt | 2 | 4 | 6 |
| Guest visit and payment | Rechecked receipt | 1 | 0 | 0 |
| Guest starts checkout | New run | 2 | 4 | 6 |
| Contact restrictions | New run | 1 | 0 | 0 |
| Cancellation review | New run | 1 | 1 | 4 |
| Claim rehearsal | New run | 1 | 1 | 0 |
| **Total** | | **10** | **14** | **22** |

The browser recorded 547 successful screens, 80 expected refusals
and 23 simulated outages. The journal accounted for all 22 calendar
and document downloads. Both staff-only realms omitted the portal
client and its site registration. Guest retries produced one payment
and one receipt on the account-free site. Both restricted deliveries
stayed on hold with no checkout. Facility access required an assignment
and ended when the practice withdrew it. The claim rehearsal used a
mock chart and simulated acknowledgments. It sent no file to a payer.

Separate database checks covered recovery, concurrent writes, payment
reconciliation, location changes and assisted acknowledgment. Six bill
changes followed by reversals left earlier links retired. Retrying a
delayed confirmation left one hold, zero postings and zero receipts
for that payment. Three pairs of concurrent operations produced one
acknowledgment, one checkout, one posting and one receipt.

The backend passed 1,663 tests including 248 portal tests. Four live
staffing tests were skipped. Two local builds produced the same wheel.
All disposable sites were removed. Delivery and payment were synthetic.
This evidence supplements the selected T026 pair `a49f63f`
and `992ec19`. It does not change device selection, approve a
hosted binding or authorize release.

## Keyboard and touch journeys

Local code `8363703f13fb4c666e3fd7b5947dc2563e676c54` adds the
[patient and guest browser test](quickstart.md#test-patient-and-guest-journeys-with-keyboard-and-touch)
to the portal workflow. It changes the test and CI configuration only.
The earlier test placed focus on buttons programmatically and clicked
downloads with a mouse in both modes. The new test uses Tab to reach
controls, Space for the verification checkbox and Enter to submit or
download. The touch run taps the target and inserts text into the focused
field. It does not simulate a phone's on-screen keyboard.

On December 20, 2026 UTC, Chromium 159.0.8154.6 and Firefox 159.0 passed
both modes on Linux and Windows at 320 by 740 CSS pixels. Each of the eight
runs verified both staff invitation entry points, the three patient
downloads, visit changes, one acknowledgment, one payment posting and
one receipt. A separate site in each run completed both guest tasks with
portal access disabled and zero accounts or invitations.

A temporary fixture removed **Invite to portal** from the tab order.
The previous test passed despite the missing stop. The new keyboard test
caught it in both Linux browsers. The first Windows setup lacked time-zone
data. The runner now checks for it before opening a browser. The Windows
rerun used the existing test time-zone package.

This is local evidence with simulated services. It does not establish
physical screen-reader results, hosted identity acceptance or a GitHub
Actions pass. T026 and T028 remain open.

## Portal test discovery and site checks

[The local test steps](quickstart.md#run-the-complete-portal-test-suite)
now discover every portal test on Python 3.10. The earlier file list
would have omitted 49 tests in four modules after integration. Full
discovery initially failed because the test setup used
`TestCase.enterContext` and the job lacked the registry dependencies.
The tests now clean up through `ExitStack` and `addCleanup`. The 3.10
job installs its own pinned wheels. The 3.12 job is unchanged.

| Local code | Portal tests | Portal tests after temporary merge |
| --- | ---: | ---: |
| `69f3a2fc1ff4aaa38fd592f0499e5133bfe7d79e` based on `a49f63f` | 243 | 285 |
| `768445ad0f016b5244456f0d1a8d8b0b23f00fe7` combining `14694c0` and `7c266fe` | 248 | 290 |

The passing test names matched on Python 3.10, 3.12 and 3.14 for
each tree. Both previews included all 79 portal tests from
`ef83349b1e77a0de041a7dc41cd75e5a0f4c189f`. Python 3.12 and 3.14 also passed
34 portal registry tests on each tree. These local comparisons did
not change main, the selected phone build or release pins.

Three disposable Frappe sites on `768445a` used the same 444 installed
application files as [the seven workflows](#site-registration-results).
Two sites tested an absent HealthLinc destination and a relative
destination. Both kept the phone links available by keyboard and
moved one visit from 10:00 to 11:00 on its original thread. No
HealthLinc account was created.

On the third site a patient refreshed at 39 seconds. At
63 seconds the idle staff read, patient change and download
were refused. The active patient retained the appointment. Staff and
patient signed in again. The runner restored the 15-minute interval.
The full 900-second results belong to [the previous run](#native-inactivity-results).
The three sites recorded four staff and six patient Keycloak returns
in total and were removed. Phone speech and release approval are separate.

## Supplemental portal checks on 8363703

On December 20, 2026 UTC, two disposable Frappe sites used
`8363703f13fb4c666e3fd7b5947dc2563e676c54` with spec
`07df83972898a8232bd964e19f2d14b2f9364c86`, synthetic identities,
native Keycloak sign-in and separate HealthLinc databases.
Both sites were removed. No live messages or payments were sent.

- **Interrupted invitation** (`--delivery-timeout`). Both email
  handoffs stopped, one from patient details and one from registry
  search. The test inbox received zero messages. An in-person handoff
  succeeded. After an interrupted first view and fresh sign-in, the
  patient still needed independent verification. One verified access
  record remained.
- **Default inactivity** (`--idle-default`). The 900-second setting
  stayed unchanged. One patient refreshed at 540 seconds and kept
  the 10:00 visit. At 903 seconds five idle actions were refused.
  They were the staff read, patient acknowledgment, calendar download,
  guest acknowledgment and guest balance refresh. No protected record
  changed and no file or payment was produced by those attempts.
  Fresh sign-in restored staff and patient access. There were two
  staff and four patient Keycloak returns in this run. Fresh guest
  links reopened the visit and payment views. One acknowledgment
  followed, with no checkout or receipt.

For the browser checks, the driver came from `8363703`. Seven portal
and synthetic service inputs matched the selected `a49f63f` build
byte for byte. Linux WebKit 27.2 passed six journeys covering the
signed-in and guest flows with keyboard, touch and mobile touch. Each
of the three guest runs recorded one acknowledgment and one simulated
posting without enrollment or invitation.

At 320 × 480, the first guest entry run passed 16 combinations.
Eight taps on the blank test inbox page timed out before navigation.
A local inbox page with a mobile viewport fixed the fixture.
All 24 combinations then passed with ordinary taps or keyboard input,
normal or doubled text, both visit and payment links and three entry
paths (direct, current tab and new tab). The checks covered field
focus, the next action, empty input, exact entry and the permitted
result. These browser runs do not establish spoken output on a phone.

Chromium, Firefox and two WebKit viewport checks also opened the
local signed-out HealthLinc page in a separate tab without an opener
or referrer. Refresh retained the appointment. After simulated sign-out
the next page load hid the record. See the [phone procedure](quickstart.md#returning-from-healthlinc).

## Samsung TalkBack observations on a49f63f

On December 20, 2026 UTC the [supported phone check](quickstart.md#supported-phone-observations)
used `a49f63fa901a2b845c35bda792244d92ebd19bfa` with requirements `992ec1986c6446556c6b03e73d6851a7068cecc3`. The operator used
Samsung SM-F956U1, Android 17, Chrome 151.0.7922.137 and
TalkBack 17.0.1.942047762. These are partial operator reports
and synthetic transaction counts, separate from the earlier automated
phone runs.

| Stage | Heard or observed | Corroboration and limits |
| --- | --- | --- |
| Entry | Both entry link names were reported. | At both report times the last recorded page was the inbox. The automatic announcements on the destination pages remain unverified. |
| Visit | The operator heard the editable field and its next action before a test server failure. After correction and manual paste, the first right swipe announced **See arrival instructions, button**. | The first phone attempt reported access denied. A standalone replay reproduced 403. The corrected run used the phone’s paste menu. Field speech after correction and exact keyboard entry need separate evidence. |
| Arrival | The operator heard the instructions, **Acknowledged**, **Already acknowledged** after refresh and both phone links. | One acknowledgment was recorded. No call was required. |
| Payment | The editable field and next action were heard. After paste the first right swipe announced **View permitted amount, button**. The operator heard USD 12.75, **Pay now** and then the pending status. | One checkout with zero postings preceded simulated confirmation. |
| Refresh | **No payment due**, USD 0.00 and no guest receipt download. Switching tasks announced code entry and the practice help link. | Two matching confirmations left one posting, one matching receipt and no portal access. The guest fixture closed and its temporary files were removed. |

On the first signed-in attempt the operator heard **Open my record** followed by
**Unavailable**. Standalone Windows reproduction identified missing
Denver time-zone data. The failed run returned 403 on the third
request. The repaired fixture loaded that data before any browser
dependencies and passed six requests. Chromium and Firefox rehearsals
passed. In separate desktop checks, opening the record after 60 seconds
by emulated tap or Enter also worked. The phone fixture simulates sign-in
and uses a local signed-out HealthLinc template. The installed Keycloak
and HealthLinc results are separate.

The repaired Samsung session opened the record. The operator heard
**Next appointment**, **No confirmed upcoming visit** and the West
clinic option. One booking followed. TalkBack announced **Appointment confirmed** and then read January 17, 2027 at 1:00 AM, Dr. Aspen,
West clinic and **Confirmed**. The local time matched the Denver
fixture. The session contained one historical and one new visit.

Under **My balance** the operator heard USD 0.00, **Download Statement**
and **Download Receipt**. Practice help announced **Call scheduling**,
**Call billing** and **Open HealthLinc**. These observations establish
the spoken controls. No phone download was requested during the
balance check.

### HealthLinc handoff

The operator saw **Site cannot be reached** after the temporary
server closed 45 minutes after the booking. The first session
recorded no request for the companion page.

The retry used the same portal build with the signed-out HealthLinc
template from `8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5`.
A fresh synthetic session had the same West clinic appointment
already booked. The manual fixture's three-hour inactivity window
is independent of the installed site's 15-minute setting.

The Samsung requested the companion page after record access.
The operator heard **Your health intake** and later reported
**Page cannot be found**. Chromium reproduced HTTP 404 when
activating the template's sign-in link. Its destination fell outside
the local preview's route. The corrected preview kept navigation
within the fixture and displayed instructions to return to the
practice tab. Chromium and Firefox reached it with HTTP 200.
The preview collects no credentials and cannot verify HealthLinc
sign-in.

In a fresh session on the corrected fixture, Practice help initially
lacked **Open HealthLinc**. The session had signed in without opening
the record. After **Open my record**, the Samsung requested the
companion and reached the local return instructions. The operator
reported **Close this tab to return to openPractice**. The name and
role of the preceding sign-in link have no separate spoken result.
This attempt did not confirm the return, refresh or sign-out. See
[the corrected phone session](#healthlinc-return-and-appointment-continuity)
for the later return and refresh.

### Independent preview checks

In Chromium and Firefox, both keyboard activation and emulated
touch opened the local return instructions, went back to the
companion and returned to the appointment. The same visit details
survived refresh. Practice help showed both phone links before
record access and added **Open HealthLinc** once the record opened.

An additional Chromium check found that the simulated sign-out page
kept the old companion link until reload. A second run confirmed
this. Clearing the destination when the rehearsal ends the session
fixed the independent harness. All four combinations then showed
only the phone links immediately after sign-out and on reopening.
The visit and balance stayed hidden. This change did not alter the
Samsung session or the installed Frappe handler, which already
renders a guest view on sign-out.

T026 remains open for supported phone evidence and owner acceptance.
T028 still requires review, release approval, verified assembly pins
and smoke testing on the approved revisions.

## HealthLinc return and appointment continuity

On December 20, 2026, four isolated Frappe runs exercised guest-first and
patient-first checkout before and after the phone spacing change. The
baseline test tree was `0d16340`. Both corrected runs used `e66db22` with
HealthLinc `8c9b6f8` on a separate site. Local follow-up `28b2b86` builds
on `9185723` and adds the installed appointment assertions. Its only
difference from `e66db22` is the standalone browser test. All 546 installed
archive entries and the separate installed browser driver matched.

- In Chromium 156, the simulated 503 and two successful tab launches per
  run preserved the 09:00 Demo clinic booking. After closing the tab and
  refreshing, both stored references, one linked appointment, one history
  entry and the complete displayed visit matched the original. Fourteen
  deliberately changed examples failed the comparison as expected.
- The installed destination returned a redirect and a 200 response over
  TLS 1.3. It offered sign-in. There was no opener, referrer or authorization
  header. Its user, draft and telemetry counts stayed unchanged. Each
  corrected run measured 128 CSS pixels below the last link with both
  keyboard and touch after scrolling to the end. This is a layout measure.
- Each run completed four portal and two staff Keycloak
  callbacks. An assigned facility saw one resident. Unassigned, withdrawn
  and other-practice requests returned 403. Two simulated payment callbacks
  produced a single checkout, posting and receipt. No external messages
  went out. The harness removed all four isolated environments.
- On `28b2b86`, Chromium and Firefox 159 passed the standalone keyboard
  and touch journeys on Windows and Linux. Python 3.10, 3.12 and 3.14
  each passed 248 portal tests. A temporary compatibility check with
  code main `31b5204` passed 299 portal tests on each interpreter. No
  main-branch feature was added to this candidate.

On the full Samsung fixture at `92de09a`, Brett confirmed that TalkBack
announced **Your health intake** and **Sign in to start your intake, link**.
He saw all three help links and the whole **Open HealthLinc** link above
Undo on return. The view source matches `28b2b86`. This device used a
local preview and a separate West clinic appointment.

In that same corrected session, the companion opened again at 19:15 UTC.
The practice page received the refresh at 19:28 UTC. At 19:29 UTC,
Brett confirmed that TalkBack read January 17, Dr. Aspen, West clinic
and **Confirmed** under **Next appointment**. The operator did not
separately report the time of day on this refresh. This checks the
seeded appointment within one phone session. The stored identifier
comparison above belongs to the installed Demo clinic runs.

### Samsung sign-out and reopening

At 19:34 UTC on December 20, Brett heard **Signed out of openPractice**
and **Sign in with Keycloak, button** on the corrected Samsung fixture.
The same test server recorded sign-out and another page request
19 seconds later. The record stayed closed. The reopened page showed
sign-in and practice help with no appointment, history or balance.
At 20:08 UTC, Brett confirmed that TalkBack announced **Skip to
practice help**, **Sign in with Keycloak**, **Practice help**,
**Call scheduling** and **Call billing** on the reopened Samsung page.
He heard no appointment details, balance, receipts or statements. This
observation covers the reopened page on `92de09a`. The contents of the
immediate footer remain unconfirmed on the phone. The standalone
simulation did not exercise the Keycloak logout endpoint.

A separate Chromium and Firefox replay of the phone fixture found that
the immediate response still showed **Open HealthLinc** until reload.
Clearing the fixture destination at sign-out left the two telephone
links on both responses. The active phone test was unchanged. The
Frappe screen already renders a guest page on local logout. Code
`a0b9041` adds a regression test for the configured phone links and
the absence of the companion destination on sign-out and guest
reopening. This test uses a simulated Frappe host. The application
files match `28b2b86`.

The [phone decision](#phone-scope-and-direct-visit-check) below updates
the remaining guest and keyboard checks. The [guest trial procedure](quickstart.md#guest-opening-and-keyboard-observations)
keeps first announcements separate from retries.

T026 and T028 remain open for the outstanding device checks, acceptance
of the owning revisions, review, release disposition and a smoke run
against approved assembly pins.

## Installed sign-out after HealthLinc return

On December 20, 2026 UTC, the local driver at
`acd133e26cd2d0783e91a5dd40af0777b216a9a8` ran against isolated Frappe
16.65.0 sites with Keycloak 26.8.2 and HealthLinc `8c9b6f8`. Its application
source matched `582830a`. Only the acceptance driver, its tests and its
instructions changed.

- Both checkout orders kept the confirmed 09:00 Demo clinic visit after
  closing HealthLinc and refreshing. The guest-first run used keyboard
  input for sign-out. The patient-first run used simulated touch.
- The immediate response and a fresh guest tab kept both practice phone
  links and omitted the companion link, appointment, history and balance.
  Before completing sign-out at Keycloak, the fresh tab offered guest
  code entry. After confirmation, the browser returned to sign-in.
  A fresh patient sign-in followed by **Open my record** restored the
  companion link, the same appointment card and both stored references.
- Each run recorded seven HTTPS sign-in callbacks. Two used the staff
  client and five used the portal client. The first patient signed in
  three times, including recovery later in the journey. Each simulated
  payment had two confirmations, one posting and one receipt.
- A separate shared-address run recorded two local and two Keycloak
  exits. Each adult could open the correct record after exchanging
  browsers. The six callbacks in that run included both staff members.

The harness removed all three environments. In separate offline Chromium
and Firefox checks, both signed-out pages passed and the driver rejected
all 40 altered pages, including a stale companion link. The portal suite
passed 250 tests on each of Python 3.10, 3.12 and 3.14. The temporary merge
with code main `bb112b6` passed 313 on each interpreter.

This supplements the selected `a49f63f` rehearsal. It covers the installed
browser journey with synthetic services. The remaining physical screen-reader
checks, service approvals, release review and smoke on accepted pins still
belong to T026 and T028.

## T026 installed journeys and recovery on acd133e

On December 20, 2026 UTC, seven isolated browser runs used the same
444 source files and acceptance driver from `acd133e`. The first three
runs above used spec `6647865`. Spec `a9ab09f` added the sign-out procedure
and results before the four remaining runs. The requirements stayed the
same. All seven used synthetic records, private services and local message
receivers.

| Journey | Staff callbacks | Portal callbacks | Page responses | Downloads |
| --- | ---: | ---: | ---: | ---: |
| Guest starts checkout | 2 | 5 | 217 | 6 |
| Patient starts checkout | 2 | 5 | 215 | 6 |
| Shared mailbox | 2 | 4 | 52 | 6 |
| Guest without an account | 1 | 0 | 65 | 0 |
| Guest contact window | 1 | 0 | 64 | 0 |
| Cancellation | 1 | 1 | 31 | 4 |
| Local claim rehearsal | 1 | 1 | 14 | 0 |

The browser recorded 555 successful page responses, 80 expected access
refusals and 23 expected service outages. The 22 additional successful
responses in the server counts matched the calendar, statement and
receipt disclosures. The two guest-only runs needed no portal account.
The cancellation decision restored capacity once. Only the wrapped
visit with a finalized mock chart produced a frozen claim. Its two
simulated acknowledgments were accepted locally. No claim was uploaded.

Five fresh Frappe 16.65.0 database runs used the same application source.
Two workers racing on each of three operations produced one acknowledgment,
one checkout and one simulated posting with one receipt. Eight assisted
completions recorded one completion audit entry apiece and preserved the actor and
time. Four selection races rejected stale choices. Reconciliation kept
the affected bill on hold after reconnect and let an unrelated bill
settle. Recovery passed four interruptions and six billing reversals.

Separate builds produced the same wheel with SHA-256
`907fa9108a1751707aaf2ee171cfc7800e17bd223652342f863b9ce17010414b`.
A temporary merge with `d1f6e6c` passed 325 portal tests on each of
Python 3.10, 3.12 and 3.14. This compatibility check left the application
candidate and assembly pins unchanged. The [repeat procedure](quickstart.md#reconcile-the-seven-installed-journeys)
covers these isolated checks. T026 and T028 remain open.

## Phone scope and direct visit check

On December 20, 2026 UTC, Brett approved reduced manual testing for
Test 16. Automate the remaining Samsung guest checks with TalkBack off.
Keep iPhone Safari with VoiceOver untested and deferred until a version
after v0.9.0. No release or date was selected for that check.

On synthetic build `a49f63f`, Brett confirmed that TalkBack announced
the title, navigation hint and selected visit link on direct opening
before touch. The first USB Tab moved to the empty visit field. Brett
heard its label, edit box role and next action. The second Tab moved
to **See arrival instructions** and he heard its name and button role.
Shift+Tab and Tab repeated the field and button announcements in order.

This sequence used no typed or submitted code. Keep its spoken evidence
separate from the earlier paste, automated keyboard entry, payment
and inbox openings. The [phone procedure](quickstart.md#supported-phone-observations)
retains these distinctions. T026 and T028 remain open.

## Guest entry and completion by revision

On December 20, 2026 UTC, the [approved phone scope](quickstart.md#supported-phone-observations)
passed on Samsung SM-F956U1, Android 17 and Chrome 151.0.7922.137.
TalkBack was off for automation. The earlier [spoken observations](#phone-scope-and-direct-visit-check)
remain the evidence for speech. iPhone Safari with VoiceOver stays
deferred until after v0.9.0.

| Evidence | Code tested | Observed result |
| --- | --- | --- |
| Samsung guest entry | `a49f63f` with spec `992ec19` | All 36 combinations passed. Both tasks opened directly, in the inbox tab and in a new tab, fresh or with another task active. The 24 keyboard cases reached the action on the first and repeat Tab. All 12 touch cases passed. |
| Samsung patient page | `92de09a` with corrected standalone sign-out fixture | Six screens passed. The prebooked appointment matched after refresh. Sign-out and reopening kept both phone links and omitted the appointment, financial details and companion link. |
| Installed services | `acd133e` | Seven [isolated journeys](#t026-installed-journeys-and-recovery-on-acd133e) used Keycloak with separate staff and patient clients. The two guest-only runs had no patient client. |
| [Same-tab guest completion](quickstart.md#switch-between-guest-tasks-in-one-tab) | `dd3bca7` | Both starting orders passed in Chromium and Firefox with keyboard and simulated touch. Each of eight runs switched tasks three times and recorded one acknowledgment, checkout, posting and receipt. No portal account was created. |

The initial phone trials exposed problems with the driver's Enter event
and tap coordinates. The completed rerun used corrected input events.
It exercised entry, exact typing, focus and switching. It submitted no
acknowledgment or payment. The separate browser runs confirmed those
actions using synthetic services. No external payment was sent.

All seven files loaded by the standalone phone fixtures match between
`92de09a` and `dd3bca7`. Only footer styling differs in those inputs
from `a49f63f`. The installed application also changes site-specific
Keycloak registration and the shared callback constant in
`frappe_login.py`, `frappe_site.py` and `sign_in.py`. The phone fixtures
did not execute those modules. The only change from `acd133e` to
`dd3bca7` is the browser test.

T026 remains open for acceptance of the owning service revisions and
integrated evidence. T028 still requires review, the release decision,
verified assembly pins and a smoke test on those pins.

## Integrated retest on aa32e0f

The local acceptance run used openPractice
`aa32e0ffbf6205d5a8503f94e63216725dd55c1d`, the requirements at
`792a2ce65d1bf4fbc659811275f7e9a42642cd3e` and HealthLinc
`8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5`. See the
[replay procedure](quickstart.md#integrated-retest-on-aa32e0f).
The staff build used the same Git subtree as the candidate. The wheel
was installed separately from the disposable host on Frappe 16.65.0.
The identity, message, patient, claim and payment data were synthetic.

The expanded panel reviewed the portal and corrections in stages.
The controls, data and maintainability reviewers rechecked their areas
on the combined commit. A timed-out invitation write no longer allows
a stale status read. A stopped attempt requires a new permitted action.
Declined or withdrawn appointment choices keep the confirmed source.
A retired history row cannot swallow a failed scheduling write.
Missing or changed merchant configuration suppresses an unusable pay
action and preserves the pending state. Guest billing returns only the
amount, explanation, pending state and retry permission. HealthLinc
requires a separate cookie host. The separate facility control checked denial,
one authorized synthetic roster read for the assigned site, denial at the
other practice and denial after withdrawal. Each run recorded one roster
disclosure. Facility acceptance remains separate.

### Installed evidence

Each of the seven browser journeys used fresh resources and the same
444-file application manifest. The portal and registrar registrations
used separate clients. The guest-only sites had no patient login client.
The test browser used TLS 1.3. The database inspection counted 24 encrypted
portal tables per site. The staff and portal clients completed 10 and
16 callbacks respectively.

| Journey | Successful pages | Expected refusals | Expected outages | Downloads |
| --- | ---: | ---: | ---: | ---: |
| Guest first | 177 | 29 | 11 | 6 |
| Patient first | 175 | 29 | 11 | 6 |
| Shared mailbox | 43 | 9 | 0 | 6 |
| Account-free | 61 | 4 | 0 | 0 |
| Contact window | 58 | 6 | 0 | 0 |
| Cancellation | 28 | 2 | 1 | 4 |
| Synthetic claim | 13 | 1 | 0 | 0 |

The responses matched server counts including 22 authorized downloads.
Guest-first and patient-first payment each used one shared checkout,
one posting after simulated confirmation and one receipt. Both retained
the appointment on return from HealthLinc and after sign-in. The shared
mailbox required two independent proofs. The account-free and contact
window runs completed without patient registration or guest downloads.
The cancellation released capacity once. Only the completed mock visit
produced a frozen claim. No claim or payment left the fixture.

On separate installed sites, two connections retained the older snapshot
while cancellation requests were replaced and financial eligibility was
withdrawn. Both stale decisions were refused and the locked read saw the
withdrawal. Six financial reversals and retry after interruption passed.
The reconciliation exercise preserved the hold across reconnection while
another bill could settle. Concurrent acknowledgment, checkout and
confirmation produced one result apiece. Eight assisted completions
each produced one completion audit entry. Four stale selection races
failed closed. An additional installed command test verified a named
scheduler with explicit extra capacity, one approved reason, a second
patient and a single auditable exception across retries. Grant withdrawal,
an unauthorized user and same-patient overlap were refused.

### Scope and limitations

The backend run passed 1,677 tests including 262 portal tests. Four
external staffing tests stayed separate. The staff client passed analysis,
both web builds and 154 tests. Chromium and Firefox passed keyboard and
touch runs including eight same-tab guest sequences. The emulation checks
covered seven screens at each of three sizes.
Orca 43.1 matched all 12 first actions after one Tab and all 12
opening titles. It spontaneously read the entry link on six of the
12 landings. The title and the link have distinct roles. The approved
link-first procedure does not require a spontaneous link announcement.
Orca matched 35 subsequent keyboard steps across the visit, payment and
signed-in runs. These three extra speech probes used the earlier
`992ec19` procedure with the exact new code and staff build. The only
spec changes since then are the handoff checklist and evidence notes.
All seven primary browser journeys used the requirements at `792a2ce`.

The prior Samsung observations remain tied to the builds identified
above. This run changed invitation and billing behavior and did not
repeat physical phone testing. Brett approved the reduced manual scope
and deferred iPhone VoiceOver until after v0.9.0. No iPhone pass is
claimed.

Brett [closed T026 on 2026-12-20](t026-acceptance.md) for the isolated
synthetic MVP on these revisions. T028, real delivery, live payments,
hosted identity registration and facility acceptance remain separate.
Temporary assembly validation did not change release pins.

## T028 evidence reconciliation

On December 20, 2026 UTC the expanded local review reconciled all seven
[installed journeys](#integrated-retest-on-aa32e0f) from code `aa32e0f`.
The [T026 decision](t026-acceptance.md) covers only the isolated synthetic MVP.
The following figures describe the original installed runs.

- The browser counted 555 successful pages. Adding the 22 authorized
  downloads gives 577 successes on the server. Both sides counted 80
  expected refusals and 23 outages, for 680 portal responses. The native
  route logs recorded 10 staff-client and 16 portal-client callbacks.
  The latter include one facility sign-in per checkout order. A callback
  records a sign-in and does not establish access to any patient.
- In **each** checkout order the unassigned facility request returned 403.
  While assigned, the user could see one synthetic resident at that facility
  (200). The other practice and the withdrawn assignment returned 403.
  The audit recorded one roster disclosure per order. This control leaves
  facility acceptance pending.
- The isolated receiver recorded nine messages and 18 reads in each
  checkout order. No external delivery was tested.

The rows below sum whole diagnostic streams over the seven sites.
The status stream includes other routes. Its totals cannot be used as
portal page counts. Each before and after observation used 31 matcher
controls. None of the configured markers matched the captured streams.

| Stream | Lines before | Lines after |
| --- | ---: | ---: |
| Application | 115,300 | 116,343 |
| Site | 63,084 | 64,127 |
| Server | 35 | 35 |
| Status | 14 | 1,003 |
| Proxy | No baseline | 294 |

The [900-second idle check](#supplemental-portal-checks-on-8363703)
used `8363703`. The next request after expiry was refused. That test did
not measure an already open screen clearing without a request. The seven
journeys above did not repeat the default idle check.

### Review limits for the proposed release

The [corrections](t028-review.md#corrections-under-review) on `f395e37`
have local regression coverage. Repeat the installed workflow, clinical
boundary, access, payment, audit, idle, disable and recovery checks on
the exact merged pair. Keep one synthetic office per practice for the
invitation fixture. Multi-office acceptance and operational performance
remain separate. The [seven risks](../../security/risk-analysis.md#feature-003--patient-portal)
retain their owners and priorities. For the isolated pair, see the
[December 21 technical and security disposition](t028-evidence-addendum.md#technical-and-security-review).
It resolves 2.2 with alternative evidence. The installed retest belongs to 3.4.
