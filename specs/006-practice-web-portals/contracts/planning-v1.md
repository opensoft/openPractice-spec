# Practice planning, disclosure and duration inputs v1

[Territories](../../../openspec/changes/add-practice-web-portals/specs/territory-planning/spec.md) · [Facility billing](../../../openspec/changes/add-practice-web-portals/specs/facility-billing/spec.md) · [Exchange](../../../openspec/changes/add-practice-web-portals/specs/facility-exchange/spec.md)

These interfaces consume [calendar and demand revisions](calendar-v1.md) under [current authority](access-v1.md). Estimates and proposals are internal. The source profile uses synthetic data only.

## TP-01 through TP-03 · Where more coverage fits

| Decision | Required inputs | Output and refusal conditions |
| --- | --- | --- |
| Territory | Service area, day and time, authorized origins, travel, credentials, continuity, confirmed shifts and recurring demand by service | Practice-only map and matching accessible table. Recommend primary, secondary and backup assignments. Show current and projected demand, feasible minutes, travel, gaps and assumptions. Recompute after changes without modifying approved assignments. |
| Recruitment | Uncovered intervals after feasible reallocation and a simulated qualified shift with its travel | Count only actual intersections in the same area, service and time. Consume each minute once. Show added coverage and residual gaps. A four-hour net surplus can coexist with an eight-hour North shortage. Two aligned four-hour additions close that gap. |
| Opportunity | Source and verification date, physical site, parent, capacity, permitted contacts, confidence, pipeline stage and contact restrictions | Use approved licensing, directory, NPPES where applicable or verified manual records. Resolve aliases against existing service periods. Separate current, former, unserved and uncertain sites. Hold uncertain, stale or closed entries for review. Respect openCRM suppression. |
| Route comparison | Eligible providers, visit count, service minutes, incremental travel and overhead against one baseline | Compare each site and the combined order. Two individually feasible sites can require 78 minutes together against 60 spare. Report 18 minutes short. A missing combined route yields no combined recommendation. |

Exclude patient identities and private origins from opportunity and hiring outputs. Scheduling access alone grants no access to costs. Neither a recommendation nor a pipeline stage triggers outreach, hiring, a contract or a calendar update.

For authorized management, model low, expected and high participation by service and payer mix. Use mature comparable net collections after refunds and recoveries. Count each service share once. Record source period, sample size, currency, provider cost, vehicle costs, visit and drive time, site overhead, frequency, growth assumptions and uncertainty. Keep charges, unsettled balances, forecasts and actual collections separate. Missing evidence needs an explicit labeled assumption or an incomplete result.

Calculate contribution as estimated collections less direct cost and operating profit after allocated overhead. Count travel labor in provider minutes once. For twelve visits at $110 net each, $720 direct cost and $180 allocated overhead, contribution is $600 and profit is $420 on $1,320, or 31.82%. Show the smallest whole volume that covers costs under the model and whether that volume fits. Report an unavailable break-even if no volume works and an undefined margin at zero revenue. Economic merit cannot make an infeasible route bookable.

## FB-01, FB-03 and FB-04 · Shares and visibility

Use one service reference, currency, effective agreement revision, patient guarantor, applicable payers, dated coverage and separate facility obligation. Preserve estimates separately from adjudicated amounts. Validate nonnegative shares in minor units and exact reconciliation. Hold missing, conflicting or out-of-period terms for review. A $300 example assigns $75 to the facility, $45 to the patient and $180 to insurance. Sole responsibility is also possible. A visibility change never changes liability.

The facility's own authorized share is independent of four practice-controlled flags. Patient billed, patient paid, insurance billed and insurance paid each default off. Exercise all 16 combinations for an eligible finance member and deny access with absent or expired role, site, service or patient authority. Record configuration actor, effective time and access decision with policy revision. Facility members cannot widen policy.

Apply the same decision before querying, filtering, grouping, projecting and delivering screens, APIs, statements, downloads, exports and connector output. Omit restricted fields and any total, difference, row or document that reveals them. Never encode a hidden amount as zero. Reauthorize queued files at delivery. Separate historical invoice authority from roster access.

## FB-05 · Guaranteed coverage simulation

Record practice target margin, any authorized site override, cost basis, approved date set, holiday exceptions, makeups, full months, calculation version and rounding. Use nonnegative costs, a target from zero up to but excluding 100%, and positive covered counts. Count each covered date once. Reserve full provider time including travel, preparation and protected time, plus vehicle and allocated costs. Assume zero patient and insurance collections.

For cost C per occurrence, fractional margin m, N dates and M months, compute the unrounded required fee F = C / (1 − m). Round F and F × N / M **independently upward** to the currency minor unit. Compare each annual total and rounding difference. A $405 cost at 25% yields $540 per round. For 52 dates over 12 months the flat alternative is $2,340 monthly, both $28,080 annually. For 53 dates the monthly amount becomes $2,385. The estimate is neither a fair market value determination nor authorization to charge. [v0.3.1](../../../releases/v0.3.1.md) owns activation and financial settlement.

## FX-01 and FX-03 · Scheduling-only input

The adapter verifies current service and identity independently at use. The following is the complete duration profile for the synthetic comparison. Reject unsupported versions and unrelated fields at the adapter. Clinical records remain with the EHR.

| Object | Required values |
| --- | --- |
| Source | Opaque practice, site and patient references. Direct `via=openChart` requires `system=openChart`. For `via=openHealthHub`, require the independently approved originating system. Recipient `openPractice`, purpose `scheduling`, dataset `visit-duration`, schema `scheduling-duration/1`. |
| Link | Exact source, positive integer revision, verified match and approved route, independently resolved from trusted configuration. A sender cannot assert these permissions. |
| DurationFact | Matching source and revision, offset-aware `observed_at` no later than evaluation time and no older than the positive configured maximum age, integer `value` from 1 through 1440 and `unit=min`. |
| Decision | Minutes or unknown, decision status, reasons and conflict indicator. Limit the decision to one need and retain provenance. A follow-up window requires a separately reviewed schema. |

Use a valid provider override in preference to the estimate and flag conflicting information. For a missing, stale, mismatched or unauthorized source retain the override with a warning. Without it return review, allowing a separately flagged practice estimate. Recheck a fresh link before reuse. Do not automatically shorten an approved visit or replace its booking. Either portal still accepts authorized local work during outages. Preserve the direct openChart path. No record replication, clinical export, admission feed, facility EMR pilot, routing service disclosure or openCRM transfer is authorized.
