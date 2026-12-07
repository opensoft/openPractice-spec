# Owner Ratification Record — Staffing and HR integrations

- **Status** Pending owner decision
- **Review prepared** 2026-12-07
- **OpenSpec task** T-28 in [the staffing checklist](tasks.md#validation)

This is the proposed staffing scope at `c4752e508e0116397cf92a8826097c471592a801`, the head of [spec PR #80](https://github.com/opensoft/openPractice-spec/pull/80). It includes the evidence reconciliation on top of `de65b80`. Brett Heap's signed decision and the dispositions below are pending.

## Exact review inputs

OpenSpec 1.3.1 passed `openspec validate add-staff-scheduling-and-hr-integrations --strict --no-interactive` on 2026-12-07. The change reports 18 of 34 tasks complete. The Git blob IDs below tie the review to the actual proposal, design, requirements and contract.

| Review input | Git blob ID |
| --- | --- |
| [Proposal](proposal.md) | `78db90dcc0b38e83ed5c7c66868a4c10621af930` |
| [Design](design.md) | `258edbe8da2fcaebe7d8fbb284ee82add45314ac` |
| [Coverage requirements](specs/coverage-requirement-engine/spec.md) | `6dcd9e310a1b58de815be63f2b22fd17033e6489` |
| [Staff schedule provider requirements](specs/staff-schedule-provider-contract/spec.md) | `32b0a5cd0ad59e5356517c40caa3c6b0989631c2` |
| [Task and acceptance checklist](tasks.md) | `b667b545a86815a66e33a5cde40a3364e618a345` |
| [Contract README](../../../contracts/staff-schedule-provider/1.0/README.md) | `a3cb28766cb1f5d1ef2cbff585270f2270163bbf` |
| [Contract schema](../../../contracts/staff-schedule-provider/1.0/schema.json) | `b033e1e2d8c191c216d38687c21a2e085ab0f642` |
| [Small-practice beta sequence](../../../ideation/brainstorm/openpractice-small-practice-beta-scope-and-sequencing.md) | `e38cb06ebf1d3fd0f09bf1fa80635b124179651e` |

The proposal names the [AP-10 and AP-11 scheduler source](https://github.com/opensoft/openPractice-spec/blob/bf9ae403a8195c418f63d0a56b02bbcdd7d14386/openspec/changes/define-revenue-cycle-core/specs/administrative-appointment/spec.md#L115). The active [revenue-cycle proposal](https://github.com/opensoft/openPractice-spec/pull/11) is a separate draft. Record the accepted dependency revision and any compatibility decision before relying on that proposal for additional scheduling behavior.

## Evidence available for review

- The exact demand, roster reconciliation and credential-expiry checks passed in the synthetic suite at code `ac45365`. The 09:10–09:20 overlap required two procedure-qualified RNs and 20 RN-minutes. [MVP evidence](tasks.md#mvp-contract-demand-variance-and-openhr-evidence)
- Native openHR T-26 kept an open shift pending through the draft assignment, applied the confirmed float, preserved the published roster and reported a two-RN-minute actual shortfall after the approved 09:12 arrival. [Native and hosted T-26](tasks.md#t-26-validation-evidence)
- The corrected PracticeLab Teams T-13 run has hosted evidence. QuickBooks Time v1, ADP and BambooHR have local conformance and still need live tenant acceptance. The other adapter evidence has its own recorded feed scope. [Teams evidence](tasks.md#t-13-microsoft-teams-shifts-validation-evidence) · [QuickBooks Time evidence](tasks.md#t-12-quickbooks-time-validation-evidence) · [ADP evidence](tasks.md#t-17-adp-workforce-now-validation-evidence) · [BambooHR evidence](tasks.md#t-18-bamboohr-validation-evidence)
- The openHR fork record is in review. Publishing the fork record and verifying its review, release and companion references remain separate from runtime acceptance. [openHR PR #1](https://github.com/opensoft/openHR/pull/1)

## Decisions for the owner

| Decision | Scope to confirm | Owner disposition |
| --- | --- | --- |
| Reference staffing release | The draft calls for openHR as the MVP reference provider and the other adapters as a portfolio. Confirm the release provider set and which live tenant checks gate release. Preserve each adapter's evidence scope. | Pending |
| Resource model, reserves and analytics | Decide when to require the complete visit-type equipment and room model, baseline and per-diem reserve policy, and explicit variance and forecast measures under T-04, T-06 and T-10. | Pending |
| Resolution ladder and visit changes | Confirm which steps of T-08 belong in the initial release. Identify who can request coverage, who can approve overtime, and who must sign off on appointment triage. Keep openHR authoritative for workforce approval and staffing confirmation. | Pending |
| Provider outages and recovery | Decide how T-29–T-33 are sequenced, including stale evidence, queued writes and provisional attendance. Identify the practice policy and approvers for credential-sensitive assignments, walk-in coverage and reconnect decisions affecting patient records or pay. | Pending |
| Forks, companion apps and QA tenant | Confirm which T-21–T-25 and T-27 obligations gate the staffing release, who owns fork review and branding, and who owns the Teams test tenant. | Pending |

For each decision, record the accepted scope, any requested amendment, or an explicit disposition for work that will follow later. Identify who owns any required dependency handoff. Approved written scope and verified release acceptance are recorded separately.

## Approval record

- Owner: Pending
- Decision and date: Pending
- Reviewed revision and exact amendments, if any: Pending
- Dispositions for the decisions above: Pending
- Authorized implementation or release handoff: Pending

Once the owner records those decisions, reconcile any amendments to the proposal, requirements and checklist. Re-run strict validation on the exact revision being approved, then update T-28. Keep the product checks and live provider evidence linked to their tested revisions.
