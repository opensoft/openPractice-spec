# T028 evidence correction review

**December 21, 2026 UTC · Local pre-PR review · Corrections verified**

The coordinator and 12 local AI reviewers examined the [plan addendum](t028-evidence-addendum.md),
[source manifest](t028-evidence-sources.json) and [validation tests](../../validation/t028-evidence.test.mjs).
The review began at `395dedb` against checklist commit `604bb0e`. Reviewers
checked the follow-up changes in their respective areas through
`80a3d7645682f0cd9c8eb0235e4d623f61360b13`. No actionable finding remains in these corrections.

## Scope and authority

[PR #86](https://github.com/opensoft/openPractice/pull/86) was
[approved by Opensoft-Engineer001](https://github.com/opensoft/openPractice/pull/86#pullrequestreview-6433480509)
at `97f1a6f`. [Merge `80da127`](https://github.com/opensoft/openPractice/commit/80da127aa3c22b909e416bb8f4e022e7c64775fe)
ratified constitution 2.0.0. The original reviewed addendum at `cabff17e9b8f36e2a8ed3f93da26d514c41175a9`
and the [checklist](../../openspec/changes/add-mvp-patient-portal/tasks.md)
at `604bb0e8a41397cb4ee3ade799c6ea2f4ff31ab6` record the owner's one-time alternative
evidence decision for **isolated synthetic use only**. The unchanged
[historical index](t028-alternative-evidence.json) retains the draft status
and timestamps of its original capture.

The decision covers code `f395e37c37b36f04a361a4382d242acbfbf358e4` and spec `5328e99fda3b05cabc70125c10af72297933961a`.
The independent technical and safeguard reviews by `add22_arch` and
`t028_controls` remain scoped to that record. This follow-up reviews
the accuracy and reproducibility of the evidence. It grants no additional
acceptance.

## Findings and disposition

| Original issue | Resolution | Verification |
| --- | --- | --- |
| Earlier test failures described too broadly | Separate each first failure from later assertions. Separate the guest page from the message delivery test. | Seven earlier assertions reproduced at the cited lines. PP-07 stopped at import. All eight corrected methods passed. |
| Passing results attributed to the wrong revision | Separate the `48aebbe` result from the `f395e37` rerun and the `528c52d` fix from the `7c89e94` Flutter run. | Checked original receipts, test sources and the matching staff subtree. |
| Missing method names | Describe 12 failed module imports and eight Flutter outcomes at their available level of detail. Define how repeated subcases count. | Reconciled 36 Python comparisons and eight staff comparisons. Flutter exception banners alone establish no particular failed assertion. |
| Original records hard to retrieve | Record a content-addressed local ZIP, file inventory and verification procedure. | Independently retrieved the archive and verified 142 entries, 14 referenced receipts and the original test files and drivers. |
| Broken historical table | Preserve the five-column correction at `cabff17` and validate the table shape. | Checked all 15 rows and rejected a missing delimiter cell. |

## Panel checks

- **Technical.** `arch22` cleared the final comparison counts, case links and revision boundaries. `qa22` and `contracts22` checked the primary methods and the separate delivery control. The rerun exposed a link-order gap and imprecise PP-07 wording. Both are corrected.
- **Safeguards.** `safeguards22` confirmed the documentary scope, ratification, historical audit and idle evidence, and distinction between earlier import failure and current controls. The seven operational risks in the [risk analysis](../../security/risk-analysis.md#feature-003--patient-portal) stay open. Installed-site security assessment is outside this review.
- **Evidence handling.** `integrity22`, `maintain22`, `reliability22` and `widget22` checked retrieval, timestamps, counting and Flutter attribution. The coverage table counts distinct failure and error names per module. The separate replay reports subcases.
- **Validation and governance.** `static22`, `performance22`, `governance22` and `ci22` checked rendering, cost, scope and CI references. After review the manifest identifies the checklist and reviewed addendum separately. Tests bind the protected run, job and receipt to the historical index.

## Local verification and limits

All 12 strict OpenSpec items and 45 Node validation tests passed. Ten
deliberate changes to the evidence were rejected. The eight focused comparisons ran offline
on the earlier and corrected revisions listed in the addendum. On the
exact code review head, 271 portal, 34 registry portal and 18 audit tests
passed offline. The panel used retained browser, protected
CI and Flutter evidence. It did not repeat those runs or qualify an
installed site.

[Spec #183](https://github.com/opensoft/openPractice-spec/pull/183) merged
as `c8f5f1a08b5fbcc0244dc47e724e396e2079b6ff` with the same tree as the spec review head.
[Code #113](https://github.com/opensoft/openPractice-code/pull/113) merged
as `36c214937a951599a8a0a5e5d6af1af9d52e83d5` with 95 paths differing from the code review
head. The synthetic results do not qualify that combined code tree.
Keep 3.4 and T028 open for the release disposition, final assembly pins and
integrated checks. Live Novitasphere acceptance remains pending.
