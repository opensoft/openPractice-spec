# Tasks · Feature 005

## 1. Definition
- [x] T001 Link the OpenSpec scenarios to spec.md and contracts/clinician-access-v1.md.

## 2. Tests
- [x] T002 [P] [US1] Specify real provider sign-in, switching and repeat launch in deploy/practicelab/openchart_sso_browser.py.
- [x] T003 [P] [US2] Add failing identity, scope and state checks under open_practice/tests and a removal case in openchart_sso_qa.py.

## 3. Provider access
- [x] T004 [US1] Register exact Keycloak callbacks through deploy/practicelab/openchart_provision.py.
- [x] T005 [US1] Add provider navigation and authorization under open_practice/www and open_practice/openchart_provider.py.
- [x] T006 [US1] Implement OIDC and the authenticated workspace under open_chart.

## 4. Isolation and verification
- [x] T007 [US1] [US2] Verify the dashboard return link and exercise access removal and identity reuse across practices on installed sites.
- [x] T008 Run validation, record verification and confirm cleanup in evidence.md.

T002 and T003 can be prepared independently. T004 through T006 share the versioned contract. Run T007 and T008 after integrating both applications.

[QA results](evidence.md)
