# Feature 005 · Open openChart from My Practice

**Passed in isolated QA on December 14, 2026.** One synthetic provider signed in through Keycloak once. Chromium opened the selected practice’s native chart workspace four times across two sites. None of those four launches showed another login screen.

## Acceptance results

| Check | Observed |
| --- | --- |
| Provisioning | Two owners clicked Start with openChart on new setups. The worker created two Frappe sites, two databases, two Keycloak clients with exact callbacks and two confirmed workspaces. Repeated setup requests created no duplicate sites. |
| Sign-in | The provider entered a work email and used Next on /start. The browser showed one interactive Keycloak sign-in. The provider had a linked identity and an accepted membership at both practices. |
| Routing | The provider used Open openChart for A, then B, then A again. Each time the browser matched the selected practice’s expected host, name and clinician role, including a workspace reload. |
| Return and switch | Return to My Practice from A restored A. Returning from B restored B. Each switch used the dashboard picker. |
| Authorization | An owner without provider membership was ineligible. Each site had exactly one clinician mapping. The account had the clinician role and lacked the tested administrative, synthetic signing and test billing roles. |
| Withdrawal | After membership A was removed, reloading A displayed Chart access unavailable and hid the office. Returning to the dashboard showed only B. Launch four opened B without another interactive sign-in. |
| Separate clinical check | A separate synthetic signing actor verified independent encounter release for each practice. Cross-practice reads were refused. The clinician launch granted no signing authority. No claim batch was created. |
| Cleanup | The runner verified removal of the four disposable containers, four temporary volumes and the internal network. |

## Verification record

- Installed Frappe 16.65.0, Keycloak 26.8.2 with a temporary realm and Chromium 156.0.8078.149. The app verified the issuer over TLS. Practice and chart hosts used private loopback HTTP in the disposable environment.
- The selected Python 3.12 regression suite passed all 467 tests with zero errors, failures or skips. Eligibility and identity mismatch checks were local. Browser acceptance used an active Keycloak session and tested actual membership removal.
- The original run op-chart-sso-a68387fc10 checked sign-in and isolation. After the return link was scoped to the selected practice, the final run op-chart-sso-5fae6d96a8 followed the actual links. Its receipt SHA-256 is `d899eaa591f790b03a3bec349a6db3fb9f5be2e6e2da1fa4224209dc98482db5`. That receipt and the initial regression results are retained locally.
- These initial results came from the local development checkout. The publication check below uses the public code repositories. The QA harness requires the isolated PracticeLab bench and local test images.

## Public branch verification

**Passed on December 14, 2026** with [openPractice-code 086b560](https://github.com/opensoft/openPractice-code/commit/086b560a77e885a0f08297bd28e8ccb47b0129e5) and [openChart-code ceb492c](https://github.com/opensoft/openChart-code/commit/ceb492c5442128c0e6a0d297ad46262b0dfcc607). The staged application files matched the test inputs for both commits. These revisions use openPractice 0.1.1 and exclude dependencies on the separate registry work.

The [redacted run record](public-qa.json) covers two owner-initiated sites, two automatically registered clients, one interactive sign-in and four silent chart launches. The provider returned to the selected dashboard twice, reopened the first chart and lost access to it after withdrawal. Access to the second site continued. The separate clinical isolation checks also passed. All four test containers, four temporary volumes and the isolated network were removed.

The public openPractice regression suite ran 175 tests on Python 3.12. Of those, 172 passed and three live openHR or QuickBooks Time checks were skipped because their separate tenants were not configured. This suite and the earlier 467-test development run cover different checkouts and test selections.

## Limits

This is a clinician landing page. Clinical editing and sign-off, hosted identity configuration and shared logout across sites require separate qualification. Access is rechecked on a workspace request. An already displayed page does not update until navigation or reload. No shared QA or production system was changed. Independent review is pending.
