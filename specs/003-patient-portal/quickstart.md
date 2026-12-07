# Patient portal quickstart

## Independent visit tools

Use the [visit-help contract](contracts/visit-help.md) and a confirmed synthetic appointment. Test the Mountain time zone across daylight-saving transitions, explicit download, a neutral calendar entry, separate scheduling and billing phone actions, and the HealthLinc destination with the app absent. For the test fallback, intercept the configured HTTPS destination and verify the outgoing request and that the original portal remains usable. Use synthetic phone numbers and an opaque calendar UID.

After the owning interfaces are accepted, repeat against a scoped patient session and the scheduler's projection. Verify denied direct downloads, live practice help when scheduling or billing is unavailable, and HealthLinc app association and fallback on the configured domain. [Integrated task list](tasks.md)

## Synthetic acceptance evidence

At code `5d4d5c80a20ae2fc94d9ff3e70744c876b97049a`, the Python calendar and Flutter widget tests first failed because the renderer and controls were missing. The passing suite ran five calendar tests and four Flutter widget tests, passed Flutter analysis, and built the browser fixture from the pinned Flutter 3.50.1 source. [Exact CI run](https://github.com/opensoft/openPractice-code/actions/runs/47771753711/job/146469604669)

- Chromium at a 390-pixel viewport activated the download by keyboard and saved `appointment.ics` only after activation. The file contained a neutral appointment title, the exact instant, the appointment time zone and the fixture's public clinic label.
- Both practice phone actions stayed visible when the appointment and HealthLinc configuration were absent. The widget tests also exercised separate phone actions and an announced download failure followed by a successful retry.
- An app-free Chromium session opened the configured synthetic HTTPS fallback after action. The request had the exact destination and carried no referrer, cookies or authorization. The new page had no opener, and the original practice help stayed available.

The hosted acceptance must run the real appointment authorization and the configured HealthLinc domain with and without the installed app. Use the [CI workflow](https://github.com/opensoft/openPractice-code/blob/5d4d5c80a20ae2fc94d9ff3e70744c876b97049a/.github/workflows/portal-visit-tools.yml) to rerun the synthetic checks.
