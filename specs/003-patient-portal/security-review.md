# Patient portal security review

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

T008 and integrated acceptance remain open for the owning workflows, security design and release evidence. [Portal tasks](tasks.md)
