# Staffing and HR integrations · T-28 owner ratification

**Approved by Brett, staffing owner, on December 18, 2026 Pacific for the isolated synthetic MVP.** Brett accepted all six recommendations. He owns the follow-ups unless delegated. The three outstanding live provider checks remain separate.

## Approved scope

1. **Provider and appointment requirements.** Use openHR as the only first-beta Registry connection. Accept synthetic conformance across all ten adapters for this milestone. Use [AP-10 and AP-11](https://github.com/opensoft/openPractice-spec/blob/bf9ae403a8195c418f63d0a56b02bbcdd7d14386/openspec/changes/define-revenue-cycle-core/specs/administrative-appointment/spec.md#L115-L139) for timed appointment demand and the comparison of published, revised and actual staffing. The [appointment draft](https://github.com/opensoft/openPractice-spec/pull/11) at `1f9afb0` omits those two requirements. Carry both forward when reconciling that draft.
2. **Resources and analytics.** Require procedure-specific demand, current qualifications, peak concurrent headcount and uncovered staff-minutes. Defer the full room and equipment model, baseline and per-diem reserves, and forecasting under T-04, T-06 and T-10.
3. **Coverage authority.** A practice-authorized scheduler may request a qualified replacement. An authorized openHR manager publishes the replacement and approves attendance. The practice manager retains overtime approval. The responsible clinician retains decisions affecting care and appointment priority. Defer automated escalation under T-08. No new permissions are granted.
4. **Outages and recovery.** Show uncertain or unavailable coverage when evidence cannot be confirmed. Never infer worked time. Keep T-29 through T-33 separate. Before enabling cached coverage, queued requests or manual observations, require practice policy, supervisor sign-off on credential-sensitive or walk-in coverage and human review by the responsible clinical or payroll owner before decisions affect care or pay.
5. **Fork, branding and QA tenant.** Retain openHR notices and update tracking. Brett owns follow-up for the fork, public branding clearance, remaining extension work and Teams QA stewardship unless delegated. No purchase or branding change is authorized.
6. **Accounting companion.** Defer the Books fork and companion work under T-22 and T-24. Leave ERPNext acceptance and accounting scope unchanged.

## Separate live checks

The [staffing checklist](tasks.md#validation) records adapter implementation and the scope of prior evidence. The following live checks remain pending. Each requires an authorized tenant and fresh evidence with synthetic staff.

| Check | Required readback |
| --- | --- |
| QuickBooks Time v1 · T-12 | Client authorization for the Time service, the pending request and published float, the unchanged baseline and approved 09:12 arrival. QuickBooks Online accounting evidence is separate. |
| ADP Workforce Now · T-17 | Organization-scoped Team Time Cards entitlement, mutual TLS, manager approval and site allocation. |
| BambooHR · T-18 | Scheduling, Open Shifts and Time Tracking, the approved claim mapped to the persisted shift, native shift-linked clock-in and manager-approved time. |

## Decision boundary

The staffing owner approved scope and sequencing. Keep the Test 13 verification record, independent review, code selection and any release authorization separate. Neither an assignment request nor a time feed confirms roster coverage. This decision does not authorize live provider access, a merge, publication, deployment or changes to shared QA or production.

The decision uses the [proposal](proposal.md), [design](design.md), [coverage requirements](specs/coverage-requirement-engine/spec.md), [provider requirements](specs/staff-schedule-provider-contract/spec.md), [provider contract](../../../contracts/staff-schedule-provider/1.0/README.md), [schema](../../../contracts/staff-schedule-provider/1.0/schema.json), [beta sequence](../../../ideation/brainstorm/openpractice-small-practice-beta-scope-and-sequencing.md) and [pre-decision checklist](https://github.com/opensoft/openPractice-spec/blob/8fbe46c6a4e1fdfb0f949b0d774df6efda215d01/openspec/changes/add-staff-scheduling-and-hr-integrations/tasks.md). Those eight inputs are identical at spec `6ec2ed1` and `8fbe46c`. This record resolves the owner questions in the [earlier draft](https://github.com/opensoft/openPractice-spec/pull/81).
