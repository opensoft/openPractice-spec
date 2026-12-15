# Feature 004 · Two-practice QA results

**Passed on December 14, 2026 in isolated QA.** This exercise used two fresh practice setups, one Frappe 16.65.0 practice site and a local provisioning worker. No chart sites or patient links were preallocated. The browser test ran on Chromium 156.0.8078.149.

| OpenSpec scenario | Observed result |
| --- | --- |
| Two new practices | Each owner clicked Start with openChart once. The worker ran new-site, installed openChart and confirmed a signed workspace twice. |
| Another practice selected | The provider's start and status requests were refused. On practice switch, the dashboard hid the other practice's setup controls. |
| Pending and confirmed | Both owners saw setup in progress across reload, then Connected across another reload. The two databases had distinct names, separate integration users and matching workspace IDs at their respective peers. |
| Duplicate requests | Both owners repeated start after confirmation. Exactly two sites and two workspace records remained. |
| Isolation | The same local subscriber number identified different synthetic patients at the two sites. Each site contained one expected patient. Cross-practice preparation and encounter reads were refused. |
| Clinical sign-off | Both visits were initially held. The first clinician's signature made one diagnosis available to its own billing operator while the other practice stayed held. The second signature released only that practice's own visit. No claim batch was created. |

## Engineering checks

The new reservation test initially failed because the reservation module was absent. Four feature checks and 459 existing tests then passed under Python 3.12 with no skips. Strict OpenSpec validation passed all ten changes. The native runtime used Python 3.14.11. The runner confirmed deletion of its three containers, four volumes and private network.

The owner browser started from a saved practice. A fixture created the synthetic owners and practices using the setup service. Neither browser entered a site address, credentials for a peer, nor routing details. Clinical signing used the native openChart API. Site administration and approvals were local and synthetic.

## Revisions and evidence

This initial rehearsal covered workspace provisioning before clinician SSO. See the [feature 005 verification record](../005-openchart-sso/evidence.md) for the paired source revisions and the subsequent combined qualification.

The run `op-multi-chart-06c4cb340f` lasted approximately 210 seconds including setup and disposal. Its JSON receipt has SHA-256 `17328156feddd6dd4c333af63c10eb14afe13301251cde34117553b5ed9d2610`. The native and regression receipts are retained locally.

## Limits

The pilot creates distinct Frappe databases on one MariaDB server and bench. It proves application and data isolation for this scenario. It does not test dedicated servers, clinician SSO, worker crash recovery, hosted routing or live deployment. A worker crash can leave a reservation in progress. An incomplete site requires QA review before recovery. All test data was synthetic. Shared QA, production and independent release review remain pending.
