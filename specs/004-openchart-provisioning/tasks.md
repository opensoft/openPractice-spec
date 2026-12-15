# Tasks Â· 004 openChart site provisioning

## Phase 1 Â· Setup
- [x] T001 Trace FR-01 through FR-03 to the OpenSpec change in spec.md.
- [x] T002 Document the integration and readiness boundary in contracts/provisioning-v1.md.

## Phase 2 Â· Test first
- [x] T003 [P] [US1] Write the Chromium test for two starts and dashboard reload in deploy/practicelab/openchart_sites_browser.py.
- [x] T004 [P] [US2] Add synthetic isolation and replay assertions in deploy/practicelab/openchart_sites_qa.py. Record the failing baseline.

## Phase 3 Â· US1
- [x] T005 [US1] Queue durable requests in open_practice/openchart_sites.py and display progress in www/home.html and public/onboarding/openchart.js.
- [x] T006 [US1] Allocate and activate actual Frappe sites in deploy/practicelab/openchart_provision.py.

## Phase 4 Â· US2
- [x] T007 [US2] Scope operator and callback routing to one pair in ehr_transport.py and confirm separate admissions in ehr_admission.py.
- [x] T008 [US2] Exercise replay, access boundaries and signed clinical isolation with the paired runner.

## Phase 5 Â· Verification
- [x] T009 Validate OpenSpec, run regression tests and record cleanup in evidence.md.

T003 and T004 can be written independently. T005 and T006 follow the failing contract checks. T007 depends on the reservation contract. Run T008 and T009 after both workflows are complete.

[Feature 004 QA evidence](evidence.md)
