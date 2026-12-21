# Test 17 · Staff and clinician sign-in

Local isolated verification on December 19, 2026 (Pacific). This records
[the v0.2.1 acceptance cases](../../../../releases/v0.2.1.md#test-17).
This is the original run. See the [owner decision, independent review and
follow-up checks](test-17-review.md) for the current status.

## Candidate and setup

| Component | Revision |
| --- | --- |
| openPractice code | `f4bdd958f586090148cd4a1c42e7163177676499` |
| openChart code | `f2677a52964ae2e19fa665e71047927973cf7be0` |
| Test 17 plan | `589e5a624f512d91fc398e8bc8b1aac591b1b211` |
| Realm and client generator | openPractice `deploy/test17/lab.py`, Git blob `17dcbe455d251d9bac34aad4770a0d1c93e9095a` |
| Site setup | `deploy/test17/prepare.py`, Git blob `6977950784c1be4eba0bfa5f4b41e2883f001c26` |
| Browser cases | `deploy/test17/browser.cjs`, Git blob `931c195a78bfbc08b809c3a9e1cb73acbd82d9d0` |

The local bench ran Frappe 16.65.0 with one practice site and two chart sites.
All 398 tracked practice application files and 62 chart application files
matched the running copies. Six disposable containers shared a Docker
internal network with no published ports. Two Keycloak 26.8.2 instances
served independent home and partner test realms. Each had three synthetic
people. The hospital was simulated. Chromium followed actual HTTPS redirects.

The home clients were `practice`, `north`, `south` and a management service
named `binding`. The partner clients were `hospital` and `broker`. The first
clean import rejected an unused realm field. After removing it, both issuer
discovery responses and both imported client configurations matched the
corrected generator. The fixture used independent temporary passwords.

| Synthetic account | Starting access |
| --- | --- |
| Staff | North practice administrator without provider membership |
| Doctor | Accepted North and South provider, existing clinician identity at each chart, different home and partner emails |
| Other | South practice administrator without provider membership, same email in both realms, initially unlinked |

There were three existing home identity bindings and one synthetic appointment
with history. Chart users had only the base website roles. Each chart required
a current practice grant before displaying its clinician landing page.

## Browser results

| Case | Observed result |
| --- | --- |
| ID-01 | Home sign-in returned staff and the doctor to their original practice contexts. Only the doctor saw the chart action. |
| ID-02 | Cancellation and expiry left both identities unlinked. Fresh proof at both issuers and explicit confirmation connected each approved pair. |
| ID-03 | A second tab resubmitted the same confirmation after the first completed. It recovered the existing link. Both hospital launches reached the original users. The snapshot matched. |
| ID-04 | The clinician entered North, South and North again with no additional password and returned to the selected office each time. The staff chart request was denied. |
| ID-05 | The hospital route opened the authorized practice and denied an unauthorized South selection for North staff. |
| ID-06 | Matching email alone did not link a user. Parallel claims for existing bindings failed without identifying the owners. When two different home users simultaneously confirmed a previously free hospital identity, exactly one succeeded. |
| ID-07 | Removing the remaining fallback blocked disconnection. With verified recovery and fresh proof, disconnect succeeded. Hospital sign-in stopped and home sign-in still worked. |
| ID-08 | After withdrawing North membership the next North chart request and practice selection both returned 403. The open South chart remained usable. The fixture restored North before comparison. |
| ID-09 | Local logout, coordinated practice and chart logout, and session expiry behaved separately. With the partner container stopped, the hospital launch offered recovery and home sign-in remained available. Restarting the partner restored hospital sign-in. |
| ID-10 | Disconnecting the doctor ended chart access. Both home users could still sign in. Keycloak showed no remaining links and the account, access and appointment snapshot matched the baseline. |

The baseline, post-link and final snapshot SHA-256 prefixes were all
`0bde4e0ac6eb`. The application audit checks accepted only the expected
decision labels across 41 practice events, four North events and five South
events. These checks covered the dedicated decision logs. No raw realm exports,
credentials, login URLs or browser state are attached.

## Corrections and limits

- The first run allowed a second owner of a partner login. The pilot now
  serializes changes by home and partner identity. It checks the reverse
  lookup before writing and verifies both directions after a write and on reuse.
- The fixture reloads the disposable web workers when the recovery policy
  changes. It checks that the request hooks are loaded on all three sites.
  Pilot sign-in requires the hooks, and the chart page requires a successful
  check on that request. This addressed stale Frappe configuration and
  missing checks after updating an already-installed site.
- This was an isolated browser run on local source. No hosted CI, publication,
  live partner, clinical signing, patient matching or portal approval is implied.
  Test 14 retains its own evidence. No real-person data was used.
- The home service account has the Keycloak `manage-users` grant inside
  the disposable realm only. The application currently targets fixed test
  hosts on one bench. The proposed production role, assurance requirements
  including MFA, recovery policy and trust between separate deployments
  still need review. No production identity configuration was exercised.

## Restoration and decision

Disabling the pilot brought back the original practice sign-in path.
Connected Logins and both chart pilot pages returned HTTP 404. The runner
removed the labelled containers, temporary volumes, network, disposable
realms and local run material. The code and sanitized results remain local.

At the time of this run, practice and chart owner review, independent
review and closure remained open. The v0.2.0 release and its evidence
are unchanged.
