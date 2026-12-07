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

The hosted acceptance must run the real appointment authorization and the configured HealthLinc domain with and without the installed app. Use the [CI workflow](https://github.com/opensoft/openPractice-code/blob/dd5c3b55b7d25d5b4df66cc7ccf654d218872aef/.github/workflows/portal-visit-tools.yml) to rerun the synthetic checks.
