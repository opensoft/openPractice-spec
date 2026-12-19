# Exercise Feature 006 locally

Use the openPractice-code branch `006-practice-web-portals`. The [walkthrough and repeatable checks](https://github.com/opensoft/openPractice-code/blob/6f921738163e9bcc0b712241a39cd330f37ef2de/apps/rounds_lab/README.md) describe the tested revision `6f92173`. The application requires Python 3.10 or later and synthetic data only.

```sh
PYTHONPATH=src python3 apps/rounds_lab/server.py
```

Open [the walkthrough](http://127.0.0.1:8030/). Use Sign out to reset the demo or stop the process to discard all exercises.

| Story | Try it | Expected observation |
| --- | --- | --- |
| US1 | Login → Register → Simulate email verification → Sign in | No existing roles. Add Login accepts a parent and children, or children only. Each relationship stays pending until the simulated practice review. |
| US2 | Choose Schedule family after approval. Try all four, then repeat in a new exercise with the three children. | Four appointments take 90 consecutive minutes. Three children take 60 minutes. Changing permissions before confirmation prevents a partial booking. |
| US2 | Use the returning demo through Login → Sign in. Open Willow Court, select A4 and add to rounds. Add A5 separately. | The facility submits demand without a date or provider. A5 still needs an estimate. The staff view shows the additional demand. |
| US3 | From My Accounts open Plan rounds. Change the start or return point, block length and margin. | At default capacity, 45 minutes of travel allow seven visits versus five with 65 minutes. $405 reserved at 25% yields $540 per round or $2,340 monthly for 52 rounds at zero visits. |
| US3 | Choose Rebalance week. | A separate two-day example reduces 130 minutes of driving to 70 while retaining a protected Monday stop. The comparison makes no bookings. |

## Local development checks on 2026-12-19

- All 82 focused tests passed on Python 3.12. They cover 14 account cases, seven existing calendar cases, 25 group scheduling cases, 23 simulator cases and 13 combined cases. Tests simulate changes in permissions and distinguish access to schedule routes from permission to see management costs. The browser has no administrative revocation control.
- Chromium exercised registration, existing grants, family booking, a facility request, route recalculation, pricing and logout at 1280 and 390 pixels. After adding A4, changing the starting point from home to the office increased pending visits from one to two.
- The wider Python suite ran 317 tests, including the 23 simulator cases. 313 passed. Three openHR acceptance cases and one QuickBooks Time case skipped because their external environments were unconfigured. The run used the original schema bytes from the two spec revisions pinned in the PracticeLab workflow.

## Remaining boundaries

These checks cover [T001–T008](tasks.md) only. The approval controls are fixture steps. No real verification, chart access, contact exchange, financial execution or persistent scheduling occurs. Site capacity uses prepared inputs. Parallel provider allocation, weekly execution and live feedback remain open. Follow [T009–T014](tasks.md#next-integrations) before claiming any [release acceptance](../../releases/v0.3.0.md).
