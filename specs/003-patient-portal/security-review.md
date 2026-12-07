# Patient portal security review

## Independent visit tools

The review scope is the calendar renderer, practice-contact controls and HealthLinc browser navigation. The synthetic Flutter fixture serves a fixed synthetic appointment projection and uses controlled phone numbers and a browser-intercepted HTTPS destination. The fixture has no production route. [Code at 5d4d5c8](https://github.com/opensoft/openPractice-code/commit/5d4d5c80a20ae2fc94d9ff3e70744c876b97049a) · [Visit-help contract](contracts/visit-help.md)

| Boundary | Control |
| --- | --- |
| Calendar disclosure | The renderer accepts only a calendar UID, aware schedule, time zone, export time and optional public location. It writes no patient or appointment identifier. It escapes location text, rejects URL, email and control-character input, and emits a single neutral event. |
| Calendar authorization | The fixture stands in for the owning scheduler and authorized access. The integrated attachment route must recheck patient, practice and confirmed-appointment scope, including revocation and unavailable scheduling state. |
| HealthLinc navigation | The deployment provides a static HTTPS destination. The UI rejects user credentials, query strings and fragments and opens the exact destination only on activation. Browser navigation omits a referrer and opener. |
| Practice contact | The displayed practice contacts stay available with missing appointment or HealthLinc configuration. The phone action uses only a validated configured number. |
| Staff, patient and guest acceptance | The identity and delivery profile, the real appointment and guest contracts, processor and document authorization, and diagnostics checks remain under integrated review. The deploying team must verify the actual HealthLinc app association and web fallback. |

The independent browser and unit checks passed on code `5d4d5c8`. Integrated authorizations, the production portal route and the configured HealthLinc domain still need the owning security review. [Exact CI run](https://github.com/opensoft/openPractice-code/actions/runs/47771753711/job/146469604669)

Record the implementation reviewer and their disposition before merging the independent controls. T008 and integrated acceptance remain open until the related workflows and release evidence have been reviewed. [Portal tasks](tasks.md)
