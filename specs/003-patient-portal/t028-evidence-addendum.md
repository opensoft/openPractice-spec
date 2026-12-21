# Test 16 plan addendum for OpenSpec 2.2

**December 21, 2026 UTC · Alternative evidence for the isolated synthetic MVP**

This is the separate planning record for [gate 2](plan.md#constitution-check)
under [Principle III of constitution 2.0.0](https://github.com/opensoft/openPractice/blob/80da127aa3c22b909e416bb8f4e022e7c64775fe/.specify/memory/constitution.md#one-historical-evidence-decision-for-test-16).
[Engineer001 reviewed the amendment](https://github.com/opensoft/openPractice/pull/86#pullrequestreview-6433480509)
before [ratification by merge](https://github.com/opensoft/openPractice/pull/86).
Constitution 2.0.0 was ratified on December 21 at 00:34:28 UTC by
[merge `80da127`](https://github.com/opensoft/openPractice/commit/80da127aa3c22b909e416bb8f4e022e7c64775fe).
The decision covers only these two review commits.

| Component | Revision | Independent PR review by Opensoft-Engineer001 |
| --- | --- | --- |
| Code | `f395e37c37b36f04a361a4382d242acbfbf358e4` | [#113](https://github.com/opensoft/openPractice-code/pull/113#pullrequestreview-6433311568) |
| Spec | `5328e99fda3b05cabc70125c10af72297933961a` | [#183](https://github.com/opensoft/openPractice-spec/pull/183#pullrequestreview-6433313196) |

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| The historical record cannot demonstrate the full approved test-first sequence for the changes below. | Record the missing steps and judge current regression coverage independently for this pair. Preserve the original plan and test records. | A passing suite, tests in a change or a later PR approval cannot date the original approval or first failure. Reconstructing timestamps would misrepresent the evidence. |

Brett, as owner, explicitly accepted the missing original approvals and first
failing runs for this pair after ratification. He accepted the five historical
matches and later comparisons with the original sequence left unproven.
The acceptance retains the [device and service limits](t026-acceptance.md)
and requires installed retesting under 3.4. It cannot excuse a known process
violation, an omitted test, a failed check or an unresolved in-scope finding.
All new work, including conflict resolutions, follows ordinary test-first rules.

## Evidence sources

The [supporting index](t028-alternative-evidence.json) is preserved byte for
byte from the December 21 draft at local spec `5f7da61`. Its SHA-256 is
`1e44e0c77367882c9f5bc3780daa7e745b380d313799de8e26d1fdf89a48ba01`.
The draft's status, governance and approval fields describe the earlier
snapshot. This dated addendum and the later checklist record the decision.
The checklist at `604bb0e8a41397cb4ee3ade799c6ea2f4ff31ab6`
cites the original decision at `cabff17e9b8f36e2a8ed3f93da26d514c41175a9`.
This follow-up corrects the evidence descriptions and records how to
retrieve the sources. It leaves the decision, review pair and scope intact.

### Retrieve and verify the originals

The [source manifest](t028-evidence-sources.json) identifies the local
archive by its SHA-256 and lists the eight focused comparisons. The archive
contains 142 records and drivers plus `SHA256SUMS`. Its SHA-256 is
`9857dbbc9cd3843e241fbe2fba3c424ee42f6a69dbfdbaf2366040ad5dc15f43`.

On the evidence workstation, use
`%LOCALAPPDATA%\openPractice\evidence\T028\<sha256>.zip` with the digest
above as the filename. Authorized reviewers on another machine can request
that exact file from the release owner. The originals are retained locally.
The supporting index contains summaries and digests only.

1. Match the archive digest with `Get-FileHash -Algorithm SHA256` before
   opening it. Match `SHA256SUMS` to `archive.inventory_sha256` in the manifest.
2. Verify the 142 entries against that inventory. From an extracted copy
   with GNU tools, run `sha256sum --check SHA256SUMS`. Reading evidence
   requires no execution of the archived drivers.
3. For a historical match use `historical_pairs` in the supporting index.
   Check both `artifact` and `driver` names against the listed hashes.
   For a replay, match `source_digests.replay` to `t028-gate22-replay.json`
   and `t028-gate22-replay-checked.py`. The focused comparisons are in
   `t028-gate22-panel-5f7da61-contrasts.json`.

The earlier, narrower search found five matching commits during rounds
381–386 and four comparisons to trees without a corresponding commit.
The five are included in the broader 15 matches below. Neither set of
counts is a count of prior approvals.

## Original evidence and gaps

The 32 historical inventory entries include preparation and observation records. The 14 rounds below match the failing test content to the test file on a subsequent passing tree. There are 15 file matches because round 359 covered two suites. Only the round 375 file is byte-identical at the review head. A match establishes a file and suite sequence. It need not be the first failure, the first correction or a behavioral failure. Approval before implementation remains unverified for every row.

| Round | Test file and SHA-256 prefix | Failure UTC | Earlier source → passing tree commit | Pass UTC and suite count |
| --- | --- | --- | --- | --- |
| 349 | `tests/patient_portal/test_feedback.py` · `56a39b70aa61` | 2026-12-19 19:03:04 | [bba2e6c](https://github.com/opensoft/openPractice-code/commit/bba2e6ca8f7a5b10a51b7d33996726fcaa78ab0b) → [3923928](https://github.com/opensoft/openPractice-code/commit/392392825cb735aa85f254aa42d3afd2f6571c13) | 2026-12-19 19:07:58 · portal 63 |
| 359 | `tests/patient_portal/test_installed_invitations.py` · `abca8dcdb185` | 2026-12-19 23:48:33 | [813656b](https://github.com/opensoft/openPractice-code/commit/813656bfc3335d5b263d97898783d52af3bdecdd) → [672550b](https://github.com/opensoft/openPractice-code/commit/672550b70deee7b09caf0de77bbd6f529a3f0ced) | 2026-12-20 00:13:01 · portal 117 |
| 359 | `tests/registry/test_portal_invitations.py` · `fd3e26d2f5df` | 2026-12-19 23:48:33 | [813656b](https://github.com/opensoft/openPractice-code/commit/813656bfc3335d5b263d97898783d52af3bdecdd) → [672550b](https://github.com/opensoft/openPractice-code/commit/672550b70deee7b09caf0de77bbd6f529a3f0ced) | 2026-12-20 00:13:01 · registry 1026 |
| 368 | `tests/patient_portal/test_keycloak_journeys.py` · `4e6152e73c17` | 2026-12-20 02:55:22 | [2b8bc82](https://github.com/opensoft/openPractice-code/commit/2b8bc822e3e8b300712da2b7091c962bcd8ec4ed) → [1c058e0](https://github.com/opensoft/openPractice-code/commit/1c058e0eb69599150d49be759193ddbdce00de72) | 2026-12-20 02:58:44 · portal 165 |
| 369 | `tests/patient_portal/test_keyboard_entry.py` · `8fc2729bdd7a` | 2026-12-20 03:12:53 | [1c058e0](https://github.com/opensoft/openPractice-code/commit/1c058e0eb69599150d49be759193ddbdce00de72) → [1acf10b](https://github.com/opensoft/openPractice-code/commit/1acf10b904e145007135637160801d9eb2f2fe00) | 2026-12-20 03:16:17 · portal 166 |
| 370 | `tests/patient_portal/test_frappe_entry.py` · `bf59600abdf7` | 2026-12-20 03:24:04 | [1acf10b](https://github.com/opensoft/openPractice-code/commit/1acf10b904e145007135637160801d9eb2f2fe00) → [620b171](https://github.com/opensoft/openPractice-code/commit/620b171ae086e6507d1ae1eaab1f96fcdf87c7b0) | 2026-12-20 03:32:23 · portal 171 |
| 372 | `tests/patient_portal/test_installed_invitations.py` · `7bf5a221e1e1` | 2026-12-20 03:51:17 | [65ff59d](https://github.com/opensoft/openPractice-code/commit/65ff59d887360291550aa825fc2ea995c267ea5e) → [51ead7c](https://github.com/opensoft/openPractice-code/commit/51ead7ce102425f8e8895d0c5e3132789a4fdae7) | 2026-12-20 03:54:52 · portal 181 |
| 373 | `tests/patient_portal/test_frappe_login.py` · `0e159c348f22` | 2026-12-20 04:02:26 | [51ead7c](https://github.com/opensoft/openPractice-code/commit/51ead7ce102425f8e8895d0c5e3132789a4fdae7) → [f1b110f](https://github.com/opensoft/openPractice-code/commit/f1b110ff25c915b8f256ab07886c08f6fbb71cf1) | 2026-12-20 04:05:57 · portal 186 |
| 375 | `tests/registry/test_audit.py` · `f6fd068f76b8` | 2026-12-20 04:23:45 | [e63bc00](https://github.com/opensoft/openPractice-code/commit/e63bc004fb7eb9a7b32ea048f3d21c17a3f06551) → [e46bc04](https://github.com/opensoft/openPractice-code/commit/e46bc04cf1efd8d615d1d20c5eeb56ee34121555) | 2026-12-20 04:26:27 · registry 1032 |
| 379 | `tests/patient_portal/test_native_staff.py` · `c42f9ac3a646` | 2026-12-20 05:15:20 | [ddb7ec7](https://github.com/opensoft/openPractice-code/commit/ddb7ec7427476e4ebfa3891d2ca5d11f4e931820) → [314c06e](https://github.com/opensoft/openPractice-code/commit/314c06edd3b57857c7812cdddaac94e51eb2888d) | 2026-12-20 05:19:26 · portal 196 |
| 381 | `tests/patient_portal/test_portal_screen.py` · `9a9b0cac4ff0` | 2026-12-20 05:42:00 | [d516506](https://github.com/opensoft/openPractice-code/commit/d51650681df303060c72c7da12aff36b99725bf0) → [d5343fa](https://github.com/opensoft/openPractice-code/commit/d5343fa140fe135f290f951eb1c5185c7849f68c) | 2026-12-20 05:48:12 · portal 207 |
| 382 | `tests/patient_portal/test_staff_endpoint.py` · `5aecdcf6d331` | 2026-12-20 05:53:40 | [d5343fa](https://github.com/opensoft/openPractice-code/commit/d5343fa140fe135f290f951eb1c5185c7849f68c) → [e62fad1](https://github.com/opensoft/openPractice-code/commit/e62fad1817be7bcf8caae443fc31c51e46db542c) | 2026-12-20 05:59:32 · portal 212 |
| 383 | `tests/patient_portal/test_frappe_login.py` · `29b1b62964f1` | 2026-12-20 06:15:14 | [e62fad1](https://github.com/opensoft/openPractice-code/commit/e62fad1817be7bcf8caae443fc31c51e46db542c) → [294fd5d](https://github.com/opensoft/openPractice-code/commit/294fd5d85421af6e8dc23c8e9c490982776442f6) | 2026-12-20 06:19:02 · portal 220 |
| 384 | `tests/patient_portal/test_keycloak_journeys.py` · `370bf4f12928` | 2026-12-20 06:25:22 | [294fd5d](https://github.com/opensoft/openPractice-code/commit/294fd5d85421af6e8dc23c8e9c490982776442f6) → [d489bb3](https://github.com/opensoft/openPractice-code/commit/d489bb3d55aae32d0efdbe4477e2801e1d3360d8) | 2026-12-20 06:38:15 · portal 224 |
| 385 | `tests/patient_portal/test_keyboard_entry.py` · `fed0e02f072d` | 2026-12-20 06:54:52 | [d489bb3](https://github.com/opensoft/openPractice-code/commit/d489bb3d55aae32d0efdbe4477e2801e1d3360d8) → [7894621](https://github.com/opensoft/openPractice-code/commit/7894621bb2697e49effe0d9961668846c14dca20) | 2026-12-20 06:58:44 · portal 225 |

Round 370 uses the tests from `01e8f88` on the passing tree at `620b171`. Rounds 368 and 384 concern test work. In round 382 the staff module was missing. Round 385 records an assertion failure. Do not treat the two as equivalent. See the [original T028 record](t028-review.md#test-first-evidence).

The [earlier review](t028-review.md#test-first-evidence) cites the
`allportal382` and `allportal385` runs at 05:55:18 and 06:55:23 UTC.
Rows 382 and 385 use the later `core382` and `core385` runs on the same
respective trees. Both sets report 212 and 225 portal tests.

### Later corrections

Times below are UTC on 2026-12-20. These dated local reviewer records establish their stated technical scope only. The recorded code commits do not date the beginning of implementation.

| Reviewer and evidence | Observed sequence | Remaining limitation |
| --- | --- | --- |
| QA410, Python patch `b41b7140` at 23:40:41 | `68c3fb1`, 12 methods failed at 23:41:04. The draft passed 269 at 23:42:14 before `528c52d`. | The review identifies the patch. It cannot establish approval for the earlier portal implementation. |
| Flutter410, invitation refresh design at 23:41:47 | The lifecycle test failed at 23:44:17. The correction at `528c52d` followed test revision `18b3943`. The full suite passed 155 on `7c89e94` at 23:47:32 (`uifinal410`). The separate retrospective comparison at `528c52d` passed 20. | The design review predates the run. The patch comparison came later. |
| QA410, unknown visit end scenario at 23:47:40 | `07ab6fa` produced two type errors at 23:48:02. `48aebbe` corrected them. At 23:49:07, `confirm410` recorded 270 portal tests passing on `48aebbe` and a separate preview run on tree `3c9f6c4`. | Scenario review does not establish approval of the written tests. |

The linked-visit test and fix were reapplied as `f64094d` and `f395e37`.
The source and linked-visit test match `48aebbe`. Five harness and test
files differ. The separate `t028-gate22-mapped.json` receipt at 00:24:03 UTC
on December 21 records 271 passing portal tests on `f395e37`.

The test harness separately recorded four failed optimized-Python subcases at `074d7e3` before `7f3afd2`. The comparisons of `aa32e0f` with its parent were retrospective. Preserve any evidence that work actually departed from the rule for separate disposition.

## Requirement checks on synthetic data

On Python 3.14.11 the candidate passed 271 portal, 34 registry portal and
18 audit tests without skips. Each comparison selected the first linked method
from the corrected revision for both source versions. On the earlier side,
seven reached the indicated assertion and PP-07 stopped at module import.
All eight passed on the corrected side and on the candidate. The line links
identify the first observed failures in the corrected test files. Each
method's parsed body matches the candidate. Fixtures can differ. Later
assertions and additional candidate controls are separate evidence.

| Requirement | Earlier → corrected source | First result on earlier source | Passing method and candidate controls |
| --- | --- | --- | --- |
| **PP-01** Staff assistance | [dd3bca7](https://github.com/opensoft/openPractice-code/commit/dd3bca79fe1881d5844a326cb0c5cb55d79710fd) → [aa32e0f](https://github.com/opensoft/openPractice-code/commit/aa32e0ffbf6205d5a8503f94e63216725dd55c1d) | Assistance was unavailable after stopped delivery despite a current grant. [Line 206](https://github.com/opensoft/openPractice-code/blob/aa32e0ffbf6205d5a8503f94e63216725dd55c1d/tests/patient_portal/test_installed_invitations.py#L206) | [`test_stopped_delivery_refresh_offers_fresh_assistance_only_with_current_grant`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_installed_invitations.py#L200) · [`test_revoked_or_expired_handoff_never_returns_a_code`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_installed_invitations.py#L398) After the fix, removing the grant also prevents assistance. |
| **PP-02** Sign-in return | [b8997fe](https://github.com/opensoft/openPractice-code/commit/b8997feac259e438cae976d6a19fe1e0d3e5566f) → [75bf2d2](https://github.com/opensoft/openPractice-code/commit/75bf2d29e2e77d98406ef6b22cfebcbe79e6792c) | The verifier call did not forward the staff callback. [Line 22](https://github.com/opensoft/openPractice-code/blob/75bf2d29e2e77d98406ef6b22cfebcbe79e6792c/tests/patient_portal/test_identity.py#L22) | [`test_return_paths_keep_one_identity`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_identity.py#L20) · [`test_no_exchange_for_a_different_issuer_or_client`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_identity.py#L28) · [`test_site_roles_are_scoped_expire_and_revoke_across_open_sessions`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_accounts.py#L204) The corrected run also checks the portal callback and identity equality. |
| **PP-03** Booking replay | [3923928](https://github.com/opensoft/openPractice-code/commit/392392825cb735aa85f254aa42d3afd2f6571c13) → [33057dc](https://github.com/opensoft/openPractice-code/commit/33057dcf242fbe4144474e6b0daabb8587e7d3c1) | After a move, replay lacked the expected already-processed message. [Line 89](https://github.com/opensoft/openPractice-code/blob/33057dcf242fbe4144474e6b0daabb8587e7d3c1/tests/patient_portal/test_feedback.py#L89) | [`test_booking_replay_after_move_then_cancellation_shows_no_false_confirmation`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_feedback.py#L167) · [`test_competing_move_preserves_original_then_allows_another_time`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_feedback.py#L211) · [`test_linked_visit_with_unknown_end_cannot_be_assumed_historical`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_registry_sessions.py#L364) The corrected run also checks replay after cancellation and final counts. |
| **PP-04** Balance display | [18b3943](https://github.com/opensoft/openPractice-code/commit/18b39437611af53df48089b9e0da450c6ba1bb7d) → [528c52d](https://github.com/opensoft/openPractice-code/commit/528c52d521c04357f62848571b9deb89a720b0a6) | The unavailable-balance label was missing. [Line 423](https://github.com/opensoft/openPractice-code/blob/528c52d521c04357f62848571b9deb89a720b0a6/tests/patient_portal/test_workflows.py#L423) | [`test_unavailable_with_zero_is_not_all_clear_before_checkout`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L415) · [`test_money_accepts_only_whole_cents_or_unavailable`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L401) · [`test_processor_retry_requires_same_checkout_and_event`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L535) The corrected run also checks the zero amount, absence of an all-clear message and no checkout. |
| **PP-05** Statement labels | [813656b](https://github.com/opensoft/openPractice-code/commit/813656bfc3335d5b263d97898783d52af3bdecdd) → [672550b](https://github.com/opensoft/openPractice-code/commit/672550b70deee7b09caf0de77bbd6f529a3f0ced) | A numbered statement download label was missing. [Line 225](https://github.com/opensoft/openPractice-code/blob/672550b70deee7b09caf0de77bbd6f529a3f0ced/tests/patient_portal/test_workflows.py#L225) | [`test_multiple_statements_have_distinct_download_labels`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L296) · [`test_responsibility_and_document_changes`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L496) · [`test_unissued_documents_and_paused_payments`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L763) · [`test_same_practice_reassignment_never_transfers_documents`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L752) The corrected run distinguishes the two labels. Authorization is checked separately. |
| **PP-06** Calendar download | [18b3943](https://github.com/opensoft/openPractice-code/commit/18b39437611af53df48089b9e0da450c6ba1bb7d) → [528c52d](https://github.com/opensoft/openPractice-code/commit/528c52d521c04357f62848571b9deb89a720b0a6) | The incomplete request did not raise the expected hold. [Line 63](https://github.com/opensoft/openPractice-code/blob/528c52d521c04357f62848571b9deb89a720b0a6/tests/patient_portal/test_feedback.py#L63) | [`test_calendar_form_expires_after_a_move_or_publication_change`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_feedback.py#L49) · [`test_unconfigured_healthlinc_keeps_visit_actions`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_keyboard_entry.py#L77) The corrected run also rejects stale forms after a move or publication change. |
| **PP-07** HealthLinc link | [a57e845](https://github.com/opensoft/openPractice-code/commit/a57e845481878de3b6a757d30fb26afe5656b403) → [82a7195](https://github.com/opensoft/openPractice-code/commit/82a71959f4f02c65065ddfc722ee7e255b9f4df1) | A module import failed before the method ran. | [`test_unconfigured_healthlinc_keeps_visit_actions`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_keyboard_entry.py#L77) · [`test_healthlinc_uses_only_the_site_destination`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_keyboard_entry.py#L85) · [`test_invalid_healthlinc_destination_preserves_help`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_keyboard_entry.py#L97) Only the later controls demonstrate behavior. |
| **PP-08** Guest entry page | [1dcdda9](https://github.com/opensoft/openPractice-code/commit/1dcdda9fbda69e0eb1b701d6ce3beeab20785ea6) → [2b8bc82](https://github.com/opensoft/openPractice-code/commit/2b8bc822e3e8b300712da2b7091c962bcd8ec4ed) | The page lacked the link to the visit code input. [Line 157](https://github.com/opensoft/openPractice-code/blob/2b8bc822e3e8b300712da2b7091c962bcd8ec4ed/tests/patient_portal/test_keyboard_entry.py#L157) | [`test_guest_message_links_have_distinct_code_targets_without_access`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_keyboard_entry.py#L202) · [`test_guest_independence`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L694) · [`test_switch_between_guest_tasks_retires_the_previous_form`](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_workflows.py#L859) The corrected run also checks the payment input and absence of guest access. |

For PP-08, the [separate message delivery test](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/test_keyboard_entry.py#L217-L233)
checks that visit and payment messages lead to the correct fragments.
The earlier failure above concerns the entry page only.

PP-07 could not load the keyboard suite on `a57e845`. That version lacked the required portal modules. At `82a7195` the suite loaded and passed. On the review head, the signed-in page uses the configured site address even when a different address is supplied in the form. A guest has no destination. Missing and invalid configuration retain help and scheduling. Treat this as equivalent control evidence only. It cannot prove an original regression. PP-05 separately checks successful repeated reads of an issued statement and refuses other patients, retired or unissued documents and withdrawn access.

For PP-07 the [browser test](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/patient_portal/browser_visit_tools.py#L126-L145)
in the [protected job](https://github.com/opensoft/openPractice-code/actions/runs/50697473497/job/156438501475)
opened the configured synthetic HealthLinc fallback without sending a
Referer, Authorization or Cookie header. The new page had no opener.
Closing it returned to visible scheduling. With the destination unavailable,
the action disappeared and both practice contacts remained. Installed
appointment persistence on return is separate evidence from `aa32e0f`.

## Change coverage

The [index](t028-alternative-evidence.json) lists 68 relevant commits from the comparison with `6d6e5bb`, including tests and supporting changes. The table covers all 37 that touched implementation files in that inventory. For **each row** full prior test approval remains unverified. A dash in the history column means that no matching initial failure was established here. A round or reviewer reference identifies only the evidence described above. Initial failures outside those records remain unverified.

For the 36 Python comparisons, the tests and fixtures stayed at the
change revision while the source varied, including both parents for two
merges. Nineteen comparisons reproduced at least one failed assertion.
Seventeen reported errors only. All corrected suites passed. Twelve module
imports failed across four comparisons. Those records identify only the module.

In the table below, Python failures and errors count distinct names per module for each outcome. Repeated subcases
of the same method count once. A failed import counts as one error for
that module. For example, the row for `528c52d` counts the whole-cents
method once. The separate [retrospective checks](#retrospective-checks)
report its four failed subcases individually.

All eight corrected Flutter runs passed. On the earlier side six recorded a
Flutter framework exception and two stopped at setup or compilation.
The original `assertion` flag identifies the framework banner. All eight
`failures` lists are empty. The comparisons provide suite-level evidence
only. The separately recorded lifecycle regression below identifies its
test by name. No import, setup or framework error establishes a specific
behavioral failure. The equivalent controls below cover those cases.

| Change | History | Earlier source and result → corrected result |
| --- | --- | --- |
| [82a7195](https://github.com/opensoft/openPractice-code/commit/82a71959f4f02c65065ddfc722ee7e255b9f4df1) Isolate synthetic patient and guest journeys on the v0.2.0 registry | — | Python [a57e845](https://github.com/opensoft/openPractice-code/commit/a57e845481878de3b6a757d30fb26afe5656b403) · 7 errors → 85 passed / Flutter [a57e845](https://github.com/opensoft/openPractice-code/commit/a57e845481878de3b6a757d30fb26afe5656b403) · setup or compile error → 4 passed |
| [3923928](https://github.com/opensoft/openPractice-code/commit/392392825cb735aa85f254aa42d3afd2f6571c13) Show current visit tasks and remember completed arrival instructions | R349 | Python [bba2e6c](https://github.com/opensoft/openPractice-code/commit/bba2e6ca8f7a5b10a51b7d33996726fcaa78ab0b) · 4 assertion failures → 10 passed |
| [33057dc](https://github.com/opensoft/openPractice-code/commit/33057dcf242fbe4144474e6b0daabb8587e7d3c1) Apply Test 16 local review fixes for invitations, scheduling and payment recovery | — | Python [3923928](https://github.com/opensoft/openPractice-code/commit/392392825cb735aa85f254aa42d3afd2f6571c13) · 11 assertion failures, 6 errors → 77 passed / Flutter [3923928](https://github.com/opensoft/openPractice-code/commit/392392825cb735aa85f254aa42d3afd2f6571c13) · framework exception → 7 passed |
| [1695a4e](https://github.com/opensoft/openPractice-code/commit/1695a4e440371b455be52ca3f3949b0e488d0523) Direct guest visit and payment messages to separate code fields | — | Python [3923928](https://github.com/opensoft/openPractice-code/commit/392392825cb735aa85f254aa42d3afd2f6571c13) · 1 assertion failure → 10 passed |
| [558c3a6](https://github.com/opensoft/openPractice-code/commit/558c3a6a198f6b4bae47ed8b7ef51df25dfef841) Use practice scheduling and billing contacts on portal pages | — | Python [1695a4e](https://github.com/opensoft/openPractice-code/commit/1695a4e440371b455be52ca3f3949b0e488d0523) · 2 assertion failures, 11 errors → 44 passed |
| [813656b](https://github.com/opensoft/openPractice-code/commit/813656bfc3335d5b263d97898783d52af3bdecdd) Combine portal review fixes with guest delivery and practice contacts for isolated QA | — | Python [33057dc](https://github.com/opensoft/openPractice-code/commit/33057dcf242fbe4144474e6b0daabb8587e7d3c1) · 1 assertion failure → 16 passed / Python [ea9d98b](https://github.com/opensoft/openPractice-code/commit/ea9d98ba5a27bb0878f262daf70e64490605636a) · 6 assertion failures → 16 passed |
| [672550b](https://github.com/opensoft/openPractice-code/commit/672550b70deee7b09caf0de77bbd6f529a3f0ced) Keep portal decisions current across retries, recovery and schedule changes | R359 | Python [813656b](https://github.com/opensoft/openPractice-code/commit/813656bfc3335d5b263d97898783d52af3bdecdd) · 12 assertion failures, 5 errors → 129 passed / Flutter [813656b](https://github.com/opensoft/openPractice-code/commit/813656bfc3335d5b263d97898783d52af3bdecdd) · framework exception → 10 passed |
| [aa4fb8c](https://github.com/opensoft/openPractice-code/commit/aa4fb8c3b355e0cbd1458a3951a3e91acf1a4a78) Use Keycloak identities for isolated patient, staff and facility access | — | Python [38696ec](https://github.com/opensoft/openPractice-code/commit/38696ec1c8639d57a38a201795be0ed086d61e79) · 3 errors → 53 passed |
| [263dd0e](https://github.com/opensoft/openPractice-code/commit/263dd0efc3ddd7a3f9d6e44043c454ccf034b4f8) Keep portal actions bound to current visits, invitations and unsettled balances | — | Python [672550b](https://github.com/opensoft/openPractice-code/commit/672550b70deee7b09caf0de77bbd6f529a3f0ced) · 12 assertion failures, 1 error → 77 passed / Flutter [672550b](https://github.com/opensoft/openPractice-code/commit/672550b70deee7b09caf0de77bbd6f529a3f0ced) · framework exception → 12 passed |
| [b8997fe](https://github.com/opensoft/openPractice-code/commit/b8997feac259e438cae976d6a19fe1e0d3e5566f) Combine the portal corrections with the Keycloak identity boundary | — | Python [aa4fb8c](https://github.com/opensoft/openPractice-code/commit/aa4fb8c3b355e0cbd1458a3951a3e91acf1a4a78) · 4 assertion failures, 1 error → 42 passed / Python [263dd0e](https://github.com/opensoft/openPractice-code/commit/263dd0efc3ddd7a3f9d6e44043c454ccf034b4f8) · 1 error → 42 passed |
| [75bf2d2](https://github.com/opensoft/openPractice-code/commit/75bf2d29e2e77d98406ef6b22cfebcbe79e6792c) Exercise installed Frappe invitations and recovery through a disposable Keycloak realm | — | Python [b8997fe](https://github.com/opensoft/openPractice-code/commit/b8997feac259e438cae976d6a19fe1e0d3e5566f) · 1 assertion failure → 3 passed |
| [1dcdda9](https://github.com/opensoft/openPractice-code/commit/1dcdda9fbda69e0eb1b701d6ce3beeab20785ea6) Use one packaged Keycloak sign-in adapter for isolated portal sessions | — | Python [972b405](https://github.com/opensoft/openPractice-code/commit/972b40599107f7d329cbcce2c37a91769d27deb3) · 1 error → 7 passed |
| [2b8bc82](https://github.com/opensoft/openPractice-code/commit/2b8bc822e3e8b300712da2b7091c962bcd8ec4ed) Give guest codes a keyboard and touch entry step before typing | — | Python [1dcdda9](https://github.com/opensoft/openPractice-code/commit/1dcdda9fbda69e0eb1b701d6ce3beeab20785ea6) · 1 assertion failure → 14 passed |
| [1acf10b](https://github.com/opensoft/openPractice-code/commit/1acf10b904e145007135637160801d9eb2f2fe00) Announce the guest code entry page without disclosing the selected task | R369 | Python [1c058e0](https://github.com/opensoft/openPractice-code/commit/1c058e0eb69599150d49be759193ddbdce00de72) · 2 assertion failures → 15 passed |
| [01e8f88](https://github.com/opensoft/openPractice-code/commit/01e8f881e91ce9a92d80016df42b2cc412f316bd) Package Keycloak portal entry and return for site-controlled Frappe mounts | R370 | Python [1acf10b](https://github.com/opensoft/openPractice-code/commit/1acf10b904e145007135637160801d9eb2f2fe00) · 5 errors → 5 passed |
| [65ff59d](https://github.com/opensoft/openPractice-code/commit/65ff59d887360291550aa825fc2ea995c267ea5e) Share the scoped registry invitation operation and verify a second issuer | — | Python [620b171](https://github.com/opensoft/openPractice-code/commit/620b171ae086e6507d1ae1eaab1f96fcdf87c7b0) · 15 errors → 15 passed |
| [51ead7c](https://github.com/opensoft/openPractice-code/commit/51ead7ce102425f8e8895d0c5e3132789a4fdae7) Verify pending portal patients with a separately authorized practice reader | R372 | Python [65ff59d](https://github.com/opensoft/openPractice-code/commit/65ff59d887360291550aa825fc2ea995c267ea5e) · 5 errors → 20 passed |
| [f1b110f](https://github.com/opensoft/openPractice-code/commit/f1b110ff25c915b8f256ab07886c08f6fbb71cf1) Exercise separate registrar and patient clients in the isolated Keycloak realm | R373 | Python [51ead7c](https://github.com/opensoft/openPractice-code/commit/51ead7ce102425f8e8895d0c5e3132789a4fdae7) · 3 errors → 18 passed |
| [e46bc04](https://github.com/opensoft/openPractice-code/commit/e46bc04cf1efd8d615d1d20c5eeb56ee34121555) Journal prepared portal responses through the registry audit interface | R375 | Python [e63bc00](https://github.com/opensoft/openPractice-code/commit/e63bc004fb7eb9a7b32ea048f3d21c17a3f06551) · 6 errors → 18 passed |
| [58ed8ab](https://github.com/opensoft/openPractice-code/commit/58ed8abcf7facdb65e786828eb315d1317654482) Select the staff invitation method explicitly and keep it off by default | — | Flutter [e46bc04](https://github.com/opensoft/openPractice-code/commit/e46bc04cf1efd8d615d1d20c5eeb56ee34121555) · setup or compile error → 15 passed |
| [ddb7ec7](https://github.com/opensoft/openPractice-code/commit/ddb7ec7427476e4ebfa3891d2ca5d11f4e931820) Recheck the Keycloak sign-in and registry reader before preparing staff invitations | — | Python [58ed8ab](https://github.com/opensoft/openPractice-code/commit/58ed8abcf7facdb65e786828eb315d1317654482) · 20 errors → 27 passed |
| [314c06e](https://github.com/opensoft/openPractice-code/commit/314c06edd3b57857c7812cdddaac94e51eb2888d) Exercise the practice signup callback and portal clients on one isolated TLS site | R379 | Python [ddb7ec7](https://github.com/opensoft/openPractice-code/commit/ddb7ec7427476e4ebfa3891d2ca5d11f4e931820) · 1 assertion failure → 3 passed |
| [d516506](https://github.com/opensoft/openPractice-code/commit/d51650681df303060c72c7da12aff36b99725bf0) Package opt-in Keycloak sign-in for portal users with per-site binding | — | Python [314c06e](https://github.com/opensoft/openPractice-code/commit/314c06edd3b57857c7812cdddaac94e51eb2888d) · 5 errors → 35 passed |
| [d5343fa](https://github.com/opensoft/openPractice-code/commit/d5343fa140fe135f290f951eb1c5185c7849f68c) Serve portal and guest workflows from the opt-in application screen | R381 | Python [d516506](https://github.com/opensoft/openPractice-code/commit/d51650681df303060c72c7da12aff36b99725bf0) · 28 errors → 48 passed |
| [e62fad1](https://github.com/opensoft/openPractice-code/commit/e62fad1817be7bcf8caae443fc31c51e46db542c) Serve staff invitations from the installed registry with site opt-in | R382 | Python [d5343fa](https://github.com/opensoft/openPractice-code/commit/d5343fa140fe135f290f951eb1c5185c7849f68c) · 27 errors → 32 passed |
| [294fd5d](https://github.com/opensoft/openPractice-code/commit/294fd5d85421af6e8dc23c8e9c490982776442f6) Carry native Keycloak member sign-in into scoped registry invitations | R383 | Python [e62fad1](https://github.com/opensoft/openPractice-code/commit/e62fad1817be7bcf8caae443fc31c51e46db542c) · 8 errors → 18 passed |
| [7894621](https://github.com/opensoft/openPractice-code/commit/7894621bb2697e49effe0d9961668846c14dca20) Give guests a keyboard cue when the portal link is silent | R385 | Python [d489bb3](https://github.com/opensoft/openPractice-code/commit/d489bb3d55aae32d0efdbe4477e2801e1d3360d8) · 3 assertion failures → 16 passed |
| [7286f50](https://github.com/opensoft/openPractice-code/commit/7286f5091bf2842cea546cbc6ea89a226c7f1050) Let portal patients sign out before sharing a browser | — | Python [7894621](https://github.com/opensoft/openPractice-code/commit/7894621bb2697e49effe0d9961668846c14dca20) · 3 assertion failures, 1 error → 27 passed |
| [a5c4dd0](https://github.com/opensoft/openPractice-code/commit/a5c4dd015e70824d10ad418b6720c026d6590cd2) Resolve the portal through a site-installed Frappe app and exercise a separate test host | — | Python [8065d31](https://github.com/opensoft/openPractice-code/commit/8065d311e9b410eddcb550c70b65462f2f4c8ba1) · 2 assertion failures → 49 passed |
| [1a6edf7](https://github.com/opensoft/openPractice-code/commit/1a6edf7fdba0f1b4f70d224efefce973469c7bb1) Keep guest acknowledgments and payment links valid on unchanged owner updates | — | Python [a5c4dd0](https://github.com/opensoft/openPractice-code/commit/a5c4dd015e70824d10ad418b6720c026d6590cd2) · 1 error → 43 passed |
| [4123a25](https://github.com/opensoft/openPractice-code/commit/4123a252ba9f4b7cb4d99aec86a6d083882682d0) Keep portal tasks and staff invitations current across refreshes and retries | — | Python [7286f50](https://github.com/opensoft/openPractice-code/commit/7286f5091bf2842cea546cbc6ea89a226c7f1050) · 4 assertion failures, 1 error → 69 passed / Flutter [7286f50](https://github.com/opensoft/openPractice-code/commit/7286f5091bf2842cea546cbc6ea89a226c7f1050) · framework exception → 16 passed |
| [8275f83](https://github.com/opensoft/openPractice-code/commit/8275f837f2bedcda4a92af397a003c7301f181d1) Resolve portal Keycloak settings per site and run guest links with only a staff client | — | Python [1a6edf7](https://github.com/opensoft/openPractice-code/commit/1a6edf7fdba0f1b4f70d224efefce973469c7bb1) · 3 errors → 25 passed |
| [9185723](https://github.com/opensoft/openPractice-code/commit/91857231e77bcbbd97410c0593b55a862e9a391a) Keep practice help clear of phone notices and test the keyboard return to refresh | — | Browser [8363703](https://github.com/opensoft/openPractice-code/commit/8363703f13fb4c666e3fd7b5947dc2563e676c54) · practice help check failed → four modes passed |
| [aa32e0f](https://github.com/opensoft/openPractice-code/commit/aa32e0ffbf6205d5a8503f94e63216725dd55c1d) Keep invitation, cancellation and billing actions current on the combined Test 16 candidate | — | Python [dd3bca7](https://github.com/opensoft/openPractice-code/commit/dd3bca79fe1881d5844a326cb0c5cb55d79710fd) · 5 assertion failures, 3 errors → 164 passed / Flutter [dd3bca7](https://github.com/opensoft/openPractice-code/commit/dd3bca79fe1881d5844a326cb0c5cb55d79710fd) · framework exception → 19 passed |
| [528c52d](https://github.com/opensoft/openPractice-code/commit/528c52d521c04357f62848571b9deb89a720b0a6) Hold uncertain portal data and stale forms, refresh invitation rows and improve guidance | combined-tests, lifecycle-test | Python [18b3943](https://github.com/opensoft/openPractice-code/commit/18b39437611af53df48089b9e0da450c6ba1bb7d) · 10 assertion failures, 2 errors → 119 passed / Flutter [18b3943](https://github.com/opensoft/openPractice-code/commit/18b39437611af53df48089b9e0da450c6ba1bb7d) · framework exception → 20 passed |
| [7c89e94](https://github.com/opensoft/openPractice-code/commit/7c89e9484e910e99362dab9243e0ca1fce8fb64a) Apply the pinned Dart formatter to the patient search row key | — | Dart formatting only. Checked whitespace and trailing comma. No behavior comparison. |
| [f395e37](https://github.com/opensoft/openPractice-code/commit/f395e37c37b36f04a361a4382d242acbfbf358e4) Hold linked visits with an unknown end time during history checks | linked-test | Python [f64094d](https://github.com/opensoft/openPractice-code/commit/f64094d1c86295632c329be5cd30db9e76bc2eb6) · 1 error → 31 passed |

## Retrospective checks

A new offline replay used Python 3.14.11 and synthetic fixtures. Run
`unittest` discovery in `tests/patient_portal` with `src` on the module
path. For the earlier comparison start with `aa32e0ffbf6205d5a8503f94e63216725dd55c1d`
and replace only the six changed `test_*.py` files there with the versions
from the eligible code commit. Leave the earlier application and helpers
intact. For the candidate use that commit without overlays. Each disposable
container had networking disabled and was removed.

The earlier code passed 257 of 271 methods. Fourteen methods reported
20 failures and seven errors including subcases. All 271 methods passed
on the candidate, with no skips. The following table identifies every
affected method. The runner check concerns test reliability. This is a later comparison against a single baseline.
Do not add these counts to the earlier comparisons.

| Test in the six changed modules | Earlier result including subcases | Candidate |
| --- | --- | --- |
| `test_browser_storage.BrowserRunnerSafety.test_optimized_python_stops_before_browser_setup` | 4 FAIL | Pass |
| `test_feedback.AppointmentFeedback.test_calendar_form_expires_after_a_move_or_publication_change` | 1 FAIL | Pass |
| `test_feedback.AppointmentFeedback.test_repeated_actions_describe_the_displayed_visit_and_balance` | 1 ERROR | Pass |
| `test_frappe_entry.PortalEntryTests.test_cancel_and_provider_failure_offer_a_clean_retry_without_a_view` | 3 FAIL | Pass |
| `test_frappe_entry.PortalEntryTests.test_held_view_rolls_back_and_never_redirects` | 1 FAIL | Pass |
| `test_portal_screen.PortalScreenTests.test_local_exit_still_works_when_portal_sign_in_is_disabled` | 1 FAIL | Pass |
| `test_portal_screen.PortalScreenTests.test_sign_out_ends_local_access_and_offers_the_configured_keycloak_exit` | 1 FAIL | Pass |
| `test_registry_sessions.DeskBooking.test_invalid_publication_times_do_not_hide_another_booking` | 3 ERROR | Pass |
| `test_registry_sessions.DeskBooking.test_linked_visit_with_unknown_end_cannot_be_assumed_historical` | 3 ERROR | Pass |
| `test_workflows.Journeys.test_appointment_and_instruction_revisions_are_required` | 2 FAIL | Pass |
| `test_workflows.Journeys.test_money_accepts_only_whole_cents_or_unavailable` | 4 FAIL | Pass |
| `test_workflows.Journeys.test_refresh_keeps_unavailable_distinct_from_another_bills_zero` | 1 FAIL | Pass |
| `test_workflows.Journeys.test_unavailable_after_settlement_starts_a_new_responsibility_revision` | 1 FAIL | Pass |
| `test_workflows.Journeys.test_unavailable_with_zero_is_not_all_clear_before_checkout` | 1 FAIL | Pass |

For the staff UI, `lifecycle record revoke refreshes the matching search row`
failed on `18b3943` and passed after the refresh fix. The full 155-test
Flutter suite and static analysis passed on `7c89e94`. Its staff subtree
`e913d8b8fa016b77cde33bebbf0b367828be32a9` is identical at the candidate.

### Coverage across the eight requirements

The earlier baseline already contains the portal. For behavior present
on both revisions the comparison alone cannot demonstrate the original
failure. The controls below pair permitted results with refusals or changed
conditions on the reviewed code. Each named Python method passed in the
candidate replay. See [the requirements](../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md)
for the scope of each row.

| Requirement | Observed controls | Passing cases in the candidate |
| --- | --- | --- |
| PP-01 | Issue under current staff authority. Stop when contact rights change. | `test_installed_invitations.InstalledInvitations.test_second_registrar_uses_live_grants_and_their_own_audit_identity`, `test_workflows.Journeys.test_scope_and_delivery_stop` |
| PP-02 | Verify identity and retire superseded access. Refuse the wrong scope or missing proof. | `test_workflows.Journeys.test_expiry_reissue_and_identity`, `test_enrollment.EnrollmentTests.test_wrong_scope_or_missing_proof_does_not_spend_invitation` |
| PP-03 | Compete for capacity across sites and preserve the original visit on a lost move. | `test_workflows.Journeys.test_last_place_across_locations`, `test_feedback.AppointmentFeedback.test_competing_move_preserves_original_then_allows_another_time` |
| PP-04 | Post once on verified confirmation. Keep unknown and zero separate. | `test_workflows.Journeys.test_checkout_and_verified_payment`, `test_workflows.Journeys.test_unavailable_with_zero_is_not_all_clear_before_checkout` |
| PP-05 | Select authorized statements. Reject another patient or changed responsibility. PP-04 also verifies issued receipt bytes and document count. | `test_workflows.Journeys.test_responsibility_and_document_changes`, `test_workflows.Journeys.test_same_practice_reassignment_never_transfers_documents` |
| PP-06 | Keep preparation specific to one booking. Retire stale calendar requests and show configured help. | `test_feedback.AppointmentFeedback.test_signed_in_visit_task_persists_and_is_specific_to_one_booking`, `test_feedback.AppointmentFeedback.test_calendar_form_expires_after_a_move_or_publication_change`, `test_keyboard_entry.KeyboardEntry.test_practice_help_uses_only_the_configured_phone_actions` |
| PP-07 | Use only the configured destination. Retain help when the destination is invalid. | `test_keyboard_entry.KeyboardEntry.test_healthlinc_uses_only_the_site_destination`, `test_keyboard_entry.KeyboardEntry.test_invalid_healthlinc_destination_preserves_help` |
| PP-08 | Permit both guest tasks with account access off. Refuse cross-task and superseded forms. | `test_workflows.Journeys.test_guest_independence`, `test_workflows.Journeys.test_switch_between_guest_tasks_retires_the_previous_form` |

The additional replay record has SHA-256
`2937cc05a100277f52c947e1b7f687059e249429b3c21e4db543d69f773ef547`.
The record captures both source trees, test file hashes, test identifiers,
runtime image, failure types, successful cases and cleanup.

## How inconclusive comparisons were resolved

Seven requirement comparisons reproduced an assertion, then passed on
the corrected revision and the candidate. PP-07 uses the equivalent checks
above. Missing modules and incompatible APIs can prevent an earlier test
from reaching its assertion. A later fix may also change helper behavior.
The following controls cover those cases without attributing a cause or
a historical approval to an exception.

- For identity, staff and invitation changes, use PP-01 and PP-02, the
  indexed staff invitation and practice scope cases, and the staff-client
  lifecycle regression. Current authority permits an invitation. A stale
  contact, switched identity or revoked grant stops access. The two earlier
  Flutter setup failures carry no behavioral weight.
- For visits, money and downloads, use PP-03 through PP-06. Confirm valid
  bookings, posted payments and authorized reads, then check contested
  moves, unknown amounts, changed responsibility and withdrawn documents.
  The linked-visit errors demonstrate an exception only. Current tests
  require a hold when the end time is missing, alone and alongside other
  visits, and preserve valid bookings when a separate offer is invalid.
- For navigation, guest tasks and browser setup, use PP-06 through PP-08,
  the practice-help browser comparison and the optimized-Python guard.
  Configured help and correctly scoped tasks work. Invalid destinations
  cannot replace practice help, crossed tasks are refused, and a runner
  without assertions stops before browser setup.
- For cross-cutting safeguards, the indexed audit and recovery cases check
  authorized preparation, attribution, disabled access, scoped recovery
  and continued guest operation. Retain the seven operational risks and
  repeat installation-dependent checks under 3.4.

## Technical and security review

On December 21 UTC the independent local reviewers examined the exact
pair against the amended constitution. Technical reviewer `add22_arch`
confirmed the architecture, history, staff tree and unchanged assembly pins.
Security reviewer `t028_controls` found no unresolved finding in the synthetic
scope. Both requested the observed audit evidence now recorded below.
QA reviewer `add22_qa` verified the 14-method comparison and all eight
control pairs and requested the receipt cross-reference now in PP-05.
The independent data, API and reliability reviewers `add22_data`,
`add22_api` and `add22_rel` verified the combined record, including
the payment controls, the mapped tests, the equivalent PP-07 controls
and the scope of the earlier errors. No in-scope issue remains from those
reviews. These are local AI review roles, separate from Engineer001's
GitHub decisions.

The [checklist](../../openspec/changes/add-mvp-patient-portal/tasks.md)
records the technical and safeguard clearances at `82d4548` and the
`add22_static` check of the table-only correction at `cabff17`.
Separately, the December 21 review of the earlier `5f7da61` draft
identified imprecise failure descriptions, revision attribution, missing
case names, retrieval instructions and table formatting. The technical
reviewers `qa22` and `integrity22` checked the comparisons and provenance.
The documentary safeguards reviewer `safeguards22` verified 21 control
references and the limits on installed evidence. These reviews concern
the evidence record. The original reviews of the synthetic pair remain
bound to the revisions above.

The [protected run](https://github.com/opensoft/openPractice-code/actions/runs/50697473497)
used workflow revision `a9cabaaa738288fe9ba20e5ec439fd4de23fe056`.
Opensoft-Engineer001 independently approved the isolated environment.
The job verified both full review revisions and passed on attempt 1.
The portal suite passed 271 tests each on Python 3.10 and 3.12. The
synthetic browser journeys passed keyboard and touch checks in Chromium
and Firefox. Counts overlap across runs. No deployment was created.

The review covered the [risk analysis](../../security/risk-analysis.md#feature-003--patient-portal),
including the update in the spec change. The seven risks remain open
for operational use. For this isolated decision the following controls apply.

- **R-PP-01 and R-PP-02.** Invitations use the current permitted contact
  and staff authority. Access requires identity proof and a current
  practice and patient grant. Reassignment cannot transfer a document.
  The lifecycle fix refreshes the affected patient in the selected office.
- **R-PP-03.** Calendar actions recheck the displayed revision. Help and
  HealthLinc destinations come from practice configuration. Review the
  [historical log checks](security-review.md#t028-evidence-reconciliation)
  separately from the current browser checks. A zero marker count applies
  only to the captured synthetic streams.
- **R-PP-04 and R-PP-05.** Contended changes retain the original booking.
  Invalid offers cannot hide a valid booking. A linked visit with unknown
  end time is held. An unknown balance stays distinct from zero. The
  checkout return cannot post money. Confirmation, responsibility,
  whole cents, replay and held states protect the ledger and receipt.
- **R-PP-06 and R-PP-07.** Guest operations stay bound to their authorized
  task. Access changes retire stale forms. Disable and recovery retain
  independent guest work. Actions require a person to initiate them.

The [installed evidence](security-review.md#integrated-retest-on-aa32e0f)
belongs to `aa32e0f`. It covers TLS 1.3, 24 encrypted portal tables per site, scoped
access and recorded disclosures. The default idle refusal was observed
separately on `8363703`. The [audit tests](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/registry/test_audit.py#L110-L163)
in the protected run verify authenticated and guest views, actor, role,
practice, office, scoped subjects, action, request and source. The
[journal](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/src/open_practice/registry/audit.py#L321-L331)
records the origin, UTC timestamp and integrity metadata. The
[retention cases](https://github.com/opensoft/openPractice-code/blob/f395e37c37b36f04a361a4382d242acbfbf358e4/tests/registry/test_audit.py#L310-L342)
detect edits and truncation and refuse commitment without the independent
anchor. Hosted retention is outside this decision. No real records
or live processors were used. The decision does not establish operational
compliance or qualify a different build.

## Limits

The checklist identifies the original reviewed decision and its immutable
revision. Item 3.4 and T028 remain open. They require the release owner's
disposition and, after separate authorization, verification of actual merged
revisions, both gitlinks and reviewed pin digests and the
[integrated retest](t028-review.md#checks-on-the-merged-pair). Include
the installed login, idle, financial, audit, disable and recovery checks
and the late linked-visit fix. Facility, multi-office, live and physical
device checks retain their own scope. No other merge, deployment or
publication is authorized. Live Novitasphere acceptance remains pending.
