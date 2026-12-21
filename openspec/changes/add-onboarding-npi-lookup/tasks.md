# SL-11 · Organization NPI lookup

## 1. Implementation and acceptance

- [x] 1.1 [Look up the real organization](specs/service-location-register/spec.md#scenario-look-up-the-real-organization). Route a numeric NPI through the [registry lookup](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/src/open_practice/frappe_practice_onboarding.py#L100-L111). The hosted check on `606466c` returned the expected organization and preserved the form. See [the recorded QA rerun](https://github.com/opensoft/openPractice-spec/pull/63).
- [x] 1.2 [Save and reload the synthetic practice](specs/service-location-register/spec.md#scenario-save-and-reload-the-synthetic-practice). Resolve the uppercase `S` identifier in the [fixture catalog](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/src/open_practice/frappe_practice_onboarding.py#L102-L105). Browser reload and database readback retained the prefix on `606466c`. See [the hosted evidence](https://github.com/opensoft/openPractice-spec/pull/63).
- [x] 1.3 [Look up an unregistered synthetic identifier](specs/service-location-register/spec.md#scenario-look-up-an-unregistered-synthetic-identifier). The [lookup handler](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/src/open_practice/frappe_practice_onboarding.py#L100-L107) returns before registry lookup. The [browser check](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/deploy/practicelab/onboarding_smoke.py#L108-L125) confirmed the no-match message, then saved and reloaded a registered fixture.
- [x] 1.4 [Keep manual practice details](specs/service-location-register/spec.md#scenario-keep-manual-practice-details). [Preserve edits](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/src/open_practice/public/onboarding/setup.js#L82-L91) until the user chooses [Use registry details](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/src/open_practice/public/onboarding/setup.js#L191). The browser checks cover [explicit replacement](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/deploy/practicelab/onboarding_smoke.py#L84-L105) and [saving a blank NPI](https://github.com/opensoft/openPractice-code/blob/6ac44953c0993492bda7955e8cc587e4119fc30a/deploy/practicelab/onboarding_smoke.py#L158-L169).

[Code PR #89 browser run](https://github.com/opensoft/openPractice-code/actions/runs/48970613948/job/150620330886) exercised disposable PracticeLab sites with mocked registry responses. The live CMS evidence above applies to the earlier hosted build.

## 2. Remaining verification

- [x] 2.1 Add a server-side test with a mocked registry client. Assert zero outbound CMS calls for both known and unknown synthetic identifiers.
- [x] 2.2 Confirm the intended QA image for [Tenant #645](https://github.com/opensoft/Opensoft-Tenant/pull/645) or its approved replacement. Record passing deployment checks and the actual image digest, repeat SL-11 on that digest and link the results in [foundation acceptance evidence](../define-mvp-practice-foundation/closure-evidence.md).

**December 14, 2026 · Local verification for task 2.1.** On private code `ed0f4f4b311679afd5e59603f1d4cf1b3bccc277`, all five tests in `src/open_practice/tests/test_onboarding_npi.py` passed. The registered and unknown synthetic identifiers made zero registry calls on both `practicelab.localhost` and `practicelab.opensoft.dev`. A numeric control reached the mocked CMS transport once. The tests also checked a site outside QA, a disabled practice, a scheduler without the administrator role and a user with no roles. The hosted checks were still pending on December 14.

### Hosted SL-11 on the selected shared QA images

On December 21, 2026, Brett selected the existing shared QA pair as the replacement for [Tenant #645](https://github.com/opensoft/Opensoft-Tenant/pull/645) for this test. The [PracticeLab deployment](https://github.com/opensoft/Opensoft-Tenant/tree/bf0e8b5ec4f7892109792c97bee7eb5012ecb2e5/gitops/azure/clusters/qa/release-groups/practicelab) served [New Practice](https://openpractice.opensoft.dev/new-practice) on Frappe 16.65.0. The `validate` and `platform-validate` jobs passed on the four merged layers, [#720](https://github.com/opensoft/Opensoft-Tenant/pull/720), [#745](https://github.com/opensoft/Opensoft-Tenant/pull/745), [#781](https://github.com/opensoft/Opensoft-Tenant/pull/781) and [#789](https://github.com/opensoft/Opensoft-Tenant/pull/789). Flux reported Ready and Healthy at 17:36:53 and 17:51:59 UTC. All six deployments had one ready, updated and available replica. The running images and initialization containers matched the deployment at both checks.

| Workloads | Running digest |
| --- | --- |
| Frontend, WebSocket, HealthLinc backend and all initialization containers | `sha256:85b53a8949d8e83e0239078cc4663e2f8d474784e8f1bf7281a2bb4dc0938e42` |
| Backend, scheduler and worker | `sha256:62d9982a47a959b715cd5159fdd2f76eab7fc2fc8dce32f301088a849c49885d` |

A synthetic practice administrator signed in through Keycloak and completed [all four scenarios](specs/service-location-register/spec.md) between 17:50:37 and 17:51:45 UTC. The browser used the hosted endpoints without mocked responses.

- A blank organization NPI saved without a lookup. The manual details survived review, reopening and reload.
- The live CMS lookup returned **MEDS RX INC** for `1992677330`. Manual values stayed in place until the administrator selected **Use registry details**. Reopening restored the original saved details.
- `S1992677331` showed no synthetic match, hid the apply action and preserved the form.
- `S1992677330` applied the registered fixture only after confirmation. Browser reload and a database read of the same draft retained the uppercase prefix and all three practice fields.

All five [NPI tests](https://github.com/opensoft/openPractice-code/blob/3ac4cd2c994197916159da1e8504dce7547d9355/src/open_practice/tests/test_onboarding_npi.py) passed in a separate process on the deployed backend. The two synthetic cases asserted zero registry and HTTP calls using test doubles. The numeric unit test reached the mocked CMS transport once.

A separate offline billing test on the same backend image rejected both synthetic identifiers as the billing provider, rendering clinician and service facility NPI. All six rejections passed. The positive control produced a synthetic test claim.

The successful browser run signed out and removed its test draft. A separate read confirmed the original user and access count with no remaining setup. The hosted test created no Company and submitted no claim. Live Novitasphere acceptance remains pending.

For the December 21 SL-11 run, request the following local evidence files from the QA operator. Verify each SHA-256 digest before relying on a copy.

| Local QA evidence | Retained filename | SHA-256 |
| --- | --- | --- |
| Deployment before the test | `sl11-selected-before.json` | `5816575d1af6171cc8e30408346271e7c8b766a5d885de0a9a0d895c7b9cc4d1` |
| Deployed backend tests | `sl11-hosted-85b53a8-62d9982-preflight3.json` | `f445dacf8dead09c641690bfbb1783d09999c47f36ccbc2ac0cbc992f13f5926` |
| Browser and database readbacks | `sl11-hosted-85b53a8-62d9982-browser-ed4aff2dc47cf233.json` | `9ecf83114b62410bf5e3f2510b1e81ef92cb9ab49a355ee3b67d72f3c9c18141` |
| Deployment after the test | `sl11-selected-after.json` | `cd6e95f667975359d6f071185364fde4b9f0e38e03f8585475f848b9ff2a7c79` |
| Offline billing test | `sl11-qa-billing-boundary.json` | `fa3cd540dd8d6880401a87d6a5c63ac38bfa59489db038b99a44970a0b35ffd5` |
| Hosted verification summary | `sl11-hosted-85b53a8-62d9982-result.json` | `656538fa7c7eac7320fcca3b32ef174efc672c43f235bf4fab269f69d01a753e` |
