# Test 17 review and isolated requalification

## Owner decision and independent finding

Brett accepted the [original isolated synthetic pilot](test-17.md) as both
practice owner and chart owner. The reviewed revisions were openPractice
`f4bdd958f586090148cd4a1c42e7163177676499`, openChart
`f2677a52964ae2e19fa665e71047927973cf7be0` and spec
`a5a3cfbe27e9246ff4a7aee26dd6dc207fab17d0`.

The separate **openPractice MVP** main thread (Codex) reviewed those revisions
read-only. It found that ID-07 demonstrated partner refusal and termination
of an open chart, but lacked a launch issued before disconnect and completed
afterward. It also confirmed the documented `manage-users` grant was confined
to the disposable realm. This was a local technical review. Release approvals
remain separate.

## Corrections

- The browser holds the real redirect after the practice has issued the
  North launch. It releases the same redirect after disconnection or withdrawal
  of membership. The check fails if the elapsed time reaches the 45-second
  lifetime. A stale open practice page also tries to open a new chart.
- The browser withholds a successful confirmation response and retries from
  the other tab. The application verifies the link before reporting success,
  requires a one-use server receipt for disconnect confirmation and leaves
  a completed confirmation intact if another tab tries to cancel.
- North and South authenticate to openPractice with separate server credentials.
  The practice verifies the chart, practice and subject before issuing access
  and authenticates the caller before consuming the launch. The synthetic
  hospital now records its own sign-in decisions.
- Browser passwords stay out of the Frappe site installer. Temporary setup
  inputs are removed after use. Test controls use synthetic IDs only.

## Keycloak permissions

The old runtime `manage-users` role was removed. In the disposable home realm
only, a one-shot provisioning process uses a temporary `pilot-setup` client
with `realm-admin`. It installs a policy for the `binding` service account,
checks the effective permissions, verifies denial for an excluded fourth user
and deletes the setup client before Frappe site installation. The setup secret
never enters a site, application or browser configuration.

The runtime client has no assigned realm-management role and has full scope
disabled. Its user `view` and `manage` permissions are scoped to the three
seeded home IDs. It checks link ownership directly across that fixed roster.
The pilot assumes this roster is complete. Managing those users is broader
than linking accounts alone. Keep the design isolated pending a narrower
service boundary, operational recovery policy, assurance review and a design
for trust between separately operated sites.

## Revised builds and controls

The local requalification ran on December 19, 2026 Pacific (December 20 UTC).
The lab used the [original synthetic role matrix](test-17.md#candidate-and-setup)
with fresh home and partner users and a disabled home account as the excluded
control. The application clients were `practice`, `north` and `south` at home
and `hospital` and `broker` at the partner.

| Component | Git revision or image digest |
| --- | --- |
| openPractice | `01c903b9832c68fbdd2b7429daa1daa3649445c6` |
| openChart | `579d2f1c5fd5e86c948e996c60b35210334a9e36` |
| Test plan and initial receipt | `a5a3cfbe27e9246ff4a7aee26dd6dc207fab17d0` |
| Realm generator and runner | `deploy/test17/lab.py` blob `22250a407b4e878ae128d74d5688be6519be325a` |
| Permission provisioning | `deploy/test17/permissions.py` blob `1dcde3b4d8f2d93789bb8093efbc234147763d11` |
| Site configuration | `deploy/test17/prepare.py` blob `37fb0913855471abaf8cd6efc30b13aac5bc12c0` |
| Browser scenarios | `deploy/test17/browser.cjs` blob `a51884805d48ccf6d6edefebf825bb1aeda97e40` |
| Frappe 16.65.0 base | `sha256:68ac007abbde8768c5213fd66a539ab272c51f08b90b3643be3dd011cb9e6e8e` |
| Keycloak 26.8.2, both realms | `sha256:7e66a96e4739239070aeaf72e4c5decf0f7f682cfc725b9f7ea2b336eaba38b3` |
| Playwright | `sha256:02bbb2155cd7109e3e9c741941097ed1608cf8b6fa44ee2595896da2bdc1f471` |

The disposable lab had six services on one internal Docker network and zero
host port bindings. All 398 practice application files, 62 chart files and
eight lab files matched the local worktrees by content. After setup client
removal the three authorized IDs retained view, management, session and
recovery checks. Effective permissions excluded role mapping, impersonation
and group membership management. The two chart channels were distinct.
The test verified that neither chart received the binding or broker secret.

## Observations

All ten [Test 17 cases](../../../../releases/v0.2.1.md#test-17) passed.

| Case | Result |
| --- | --- |
| ID-01 | Staff and doctor returned to their existing practice accounts. Only the clinician had a chart action. The initial account and grant comparison matched. |
| ID-02 | Cancellation and expiry left the realm unlinked. Both users proved their home and hospital logins and explicitly confirmed. |
| ID-03 | The browser withheld a successful confirmation response. A second tab retried the original action. The realm showed the two expected links, hospital sign-in returned to the original users and the account and history comparison matched. |
| ID-04 | The clinician moved North, South, North without extra prompts. Each chart returned to the selected office. Staff access to the North chart returned 403. |
| ID-05 | The hospital opened the authorized North workspace. Selecting South as North staff was refused. |
| ID-06 | Equal email addresses produced no automatic link. Concurrent conflicting claims did not reveal existing owners. Exactly one of two simultaneous claims to a free partner identity succeeded. |
| ID-07 | Loss of fallback blocked disconnect. Fresh home verification with recovery enabled allowed disconnect. The doctor’s pending North launch resumed after disconnect and was refused within 3,437 ms of starting the launch, before the 45-second expiry. Partner access ended and home sign-in worked. This check ran alongside ID-10. |
| ID-08 | After North withdrawal the open chart and practice selection returned 403. The pending launch was refused within 6,355 ms of starting it. A new launch from an existing practice page also failed. South remained usable. North was restored for the final comparison. |
| ID-09 | Local logout, coordinated logout, expiration and partner outage followed their separate recovery paths. Home login worked during the outage. Hospital sign-in recovered after restarting the partner realm. |
| ID-10 | After unlinking, the open South chart returned 403. Both users signed in at home. The realm showed no links and the final account, grant and appointment comparison matched. |

Baseline, post-link and final snapshot SHA-256 prefixes were `2e815ad9a5ae`.
The dedicated audit checks matched only permitted decision labels across
44 practice, six North, five South and eight hospital entries. The related
onboarding, staff session and clinical handoff suites passed all 44 tests.
The original sign-in page returned after disabling the pilot. Connected
Logins and both chart pilot pages returned 404.

## Cleanup and decision

The runner removed the disposable realms, sites, containers, anonymous volumes,
internal network and private run material. Readback found zero labelled Test 17
containers and networks and no run directory. Only sanitized evidence is retained.

The openPractice MVP main thread independently reviewed the corrected
openPractice and openChart revisions above and the run recorded in spec
`12632fe761cfee1ab82849d7c858caaa5062cb0b`. It confirmed the ID-07
finding resolved for the isolated pilot and the binding client's three-user
scope. It retained the limit on user management beyond linking. This was
a read-only review of the code and evidence, with one isolated execution
by the implementation thread.

Brett accepted Test 17 as practice and chart owner for the original isolated
synthetic pilot. The technical checks and independent follow-up are complete
for that scope. No release approval is implied. No hosted CI, real partner,
patient matching, portal, signing, shared QA or production testing is claimed.
Test 14 and v0.2.0 retain their own evidence.
