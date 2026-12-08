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

T008 remains open pending a named integrated reviewer and accepted owning designs. The integrated acceptance tasks and hosted registry T049 remain separate checklist items. [Portal tasks](tasks.md) · [Owning decisions](research.md)
