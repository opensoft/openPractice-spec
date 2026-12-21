# Exercise Feature 006 locally

## v0.3.0 source rehearsal

From the assembled `code/` directory use Python 3.10 or later with the project test dependencies installed. Use only the supplied fictional practices.

```sh
python3 -I -B scripts/verify_portal_release.py
```

Check the output against [the case record](../../releases/v0.3.0-evidence.md). Follow the [candidate walkthrough](https://github.com/opensoft/openPractice-code/blob/3ac4cd2c994197916159da1e8504dce7547d9355/apps/rounds_lab/README.md) for the browser pass. Stop the loopback process when finished. [Installed checks and recovery](release-handoff.md) require separate evidence.

## Historical walkthrough

Run this from the root of [openPractice-code at `6fc511c`](https://github.com/opensoft/openPractice-code/blob/6fc511c9c767c9c207ee51b5961d785b487f088d/apps/rounds_lab/README.md) with Python 3.10 or later. Use fictional information only. Keep the server on loopback.

```sh
PYTHONPATH=src python3 apps/rounds_lab/server.py
```

Open [the walkthrough](http://127.0.0.1:8030/). Use **My Accounts** to switch roles in one exercise. Opening the root again starts a separate exercise. **Sign out** resets the current one. Stopping the server discards them all.

| Story | Try it | Expected observation |
| --- | --- | --- |
| US1 | Login → Register → Simulate email verification → Sign in | No existing roles. Add Login accepts a parent and children, or children only. Each relationship stays pending until the simulated practice review. |
| US2 | Choose Schedule family after approval. Try all four, then repeat in a new exercise with the three children. | Four appointments take 90 consecutive minutes. Three children take 60 minutes. Changing permissions before confirmation prevents a partial booking. |
| US2 | Use the returning demo through Login → Sign in. Open Willow Court, select A4 and add to rounds. Add A5 separately. | The facility submits demand without a date or provider. A5 still needs an estimate. The staff view shows the additional demand. |
| US3 | From My Accounts open Plan rounds. Change the start or return point, block length and margin. | At default capacity, 45 minutes of travel allow seven visits versus five with 65 minutes. $405 reserved at 25% yields $540 per round or $2,340 monthly for 52 rounds at zero visits. |
| US3 | Choose Rebalance week. | A separate two-day example reduces 130 minutes of driving to 70 while retaining a protected Monday stop. The comparison makes no bookings. |

## Repeat the integrated checks

The local development review on 2026-12-21 used Python 3.12.3 at the revision above. Run these commands from the code root. The four runs passed 84, 79, 103 and 223 tests respectively. The last run exercises the combined lab.

```sh
export PYTHONPATH=src:apps/rounds_lab:tests/patient_portal:tests
python3 -B -m unittest test_accounts test_family_intake test_delegation \
  test_relationships test_roster test_facility_calendar test_facility_billing
python3 -B -m unittest test_group_scheduling open_practice.tests.test_clinic_capacity \
  open_practice.tests.test_recurring_rounds open_practice.tests.test_round_rebooking
python3 -B -m unittest open_practice.tests.test_rounds_simulator \
  open_practice.tests.test_rounds_travel open_practice.tests.test_parallel_rounds \
  open_practice.tests.test_timing_history open_practice.tests.test_rebalance \
  open_practice.tests.test_territories open_practice.tests.test_coverage_pricing \
  open_practice.tests.test_scheduling_facts
PYTHONPATH=src python3 -B -m unittest discover -s apps/rounds_lab
```

Use the [v0.3.0 release cases](../../releases/v0.3.0.md) to compare each observation with the remaining acceptance work. These examples use separate fixture states unless a step calls for keeping the same exercise.

### US1 · Access and relationships (030-01 through 030-04)

- Register all four people and leave Eli pending with **Simulate partial approval**. The family can schedule 70 minutes. Finish Eli’s review to reach 90. A new registration has no staff or facility access. A single staff identity may hold several assignments, each with its own permissions.
- Use the returning login. Request A4 at Willow Court and choose **Plan rounds → Simulate transfer**. Willow Court loses access. Oak Terrace can request a visit without receiving the previous request.
- In **Relationships**, compare the child who is both patient and customer with the separate guarantor. Withdraw a simulated offline follow-up. Onboard Maple House in openPractice and check that the lead becomes an organizational customer. The openCRM example grants no chart, portal, marketing or export permissions.

### US2 · Family appointments and rounds (030-05 and 030-06)

Use a fresh exercise with the returning login. Keep the same exercise as you switch between the family, practice and Willow Court.

1. Use **Add Login** to register and approve the four family members. In [family search](https://github.com/opensoft/openPractice-code/blob/6fc511c9c767c9c207ee51b5961d785b487f088d/apps/rounds_lab/README.md#find-family-appointments-around-rounds), select Monday, January 11 and Dr. Lee. His morning trip is protected. With standard visits and **Noon or later**, book 12:00–13:30. Check the four names and consecutive times on the confirmation page.
2. [Publish standing rounds](https://github.com/opensoft/openPractice-code/blob/6fc511c9c767c9c207ee51b5961d785b487f088d/apps/rounds_lab/README.md#book-recurring-visits-at-willow-court) and book all four available dates for A1, then A4. Do not skip Wednesday. Check eight bookings across January 11, 13, 18 and 22.
3. [Close Monday](https://github.com/opensoft/openPractice-code/blob/6fc511c9c767c9c207ee51b5961d785b487f088d/apps/rounds_lab/README.md#close-the-round-with-one-missed-visit) with A1 unavailable and A4 seen. Pause after confirming closeout. As Dr. Lee, [request A4’s follow-up](https://github.com/opensoft/openPractice-code/blob/6fc511c9c767c9c207ee51b5961d785b487f088d/apps/rounds_lab/README.md#request-a-follow-up-after-a-completed-visit). Willow Court should see 15 pending minutes for February 8. No time is reserved for A4.
4. In Willow Court’s **Monday progress**, confirm A1’s replacement on February 8 at 09:30–09:45. Check the **Round calendar** for the original visits and the replacement. Switch to **My Accounts → Plan rounds → Standing rounds → Monday progress** to verify A4 is pending and both billing holds remain.

The Python checks cover capacity and duplicate confirmation. A separate local script also compared the four family appointment references before and after rebooking. Those references are internal to the lab.

### US3 · Capacity, coverage and optional services (030-07 through 030-11)

- In **Plan rounds**, compare the three-stop route above with the separate **Compare clinicians** example. Two available clinicians cover nine visits. One clinician or a shared assistant limits coverage to seven. Dr. Choi’s callout leaves four covered.
- Compare the default Rebalance with **Compare estimates → Use reviewed times**. Reviewed travel changes the weekly comparison. A new booking invalidates an old proposal. Weekly and manual triggers are invoked explicitly in tests.
- In **Territories**, simulate a qualified hire to close the eight-hour North gap. In South, each prospect fits alone. Together they need 98 minutes against 60 available in the walkthrough.
- Check the zero-volume coverage example above. The billing tests separately reconcile $75 facility, $45 patient and $180 insurance under all 16 disclosure settings. Costs and prices require a separate management grant.
- In **Visit estimates**, set a 30-minute override for A1 and select **Connectors off**. The override survives the outage. **Clear override** leaves a missing estimate for review.

## Remaining boundaries

The review covers local models and simulated approvals. The lab keeps reservations in memory. It uses supplied travel times, a bounded one-site clinician comparison and a separate two-day Rebalance example. It has no automatic weekly job, live identity proof, installed portal, clinical connection, openCRM synchronization, payment or outreach. Prices are estimates. No contract or invoice is created.

Keep [T009–T014](tasks.md#next-integrations) open for integrated services, authorization, persistent transactions, rollback and release review. This walkthrough cannot qualify v0.3.0 or replace the separate v0.2.1 Test 16 evidence.

## Earlier checks on 2026-12-19

These results apply to [the original walkthrough at `6f92173`](https://github.com/opensoft/openPractice-code/blob/6f921738163e9bcc0b712241a39cd330f37ef2de/apps/rounds_lab/README.md).

- All 82 focused tests passed on Python 3.12. They cover 14 account cases, seven existing calendar cases, 25 group scheduling cases, 23 simulator cases and 13 combined cases. Tests simulate changes in permissions and distinguish access to schedule routes from permission to see management costs. The browser has no administrative revocation control.
- Chromium exercised registration, existing grants, family booking, a facility request, route recalculation, pricing and logout at 1280 and 390 pixels. After adding A4, changing the starting point from home to the office increased pending visits from one to two.
- The wider Python suite ran 317 tests, including the 23 simulator cases. 313 passed. Three openHR acceptance cases and one QuickBooks Time case skipped because their external environments were unconfigured. The run used the original schema bytes from the two spec revisions pinned in the PracticeLab workflow.
