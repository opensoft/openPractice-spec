# Quickstart: Verify Administrative Patient Registry

These are the target commands and evidence sequence for the build handoff. Task IDs identify the harness and suites that implement them. Run only against operator-approved disposable synthetic sites.

## 1. Prepare standalone registry

1. Check out the paired `002-patient-registry` leg revisions and record the ratified spec SHA. Resolve the code base and lock runtime inputs under `code/deploy/registry/` (T001–T003). Verify actual Frappe and Python, DB/Redis image digests, and Flutter versions.
2. In the bench, use `bench --site "$REGISTRY_SITE" install-app open_practice` and `bench --site "$REGISTRY_SITE" migrate` on the fresh site. Confirm `bench --site "$REGISTRY_SITE" list-apps` shows Frappe and openPractice only. The harness configures QA HTTPS, encrypted data/log policies and disposable credentials.
3. Use the `code/tests/registry/` fixtures to create two distinct practices, opaque office IDs, named registrar, reviewer, restricted staff and read-only auditor identities, and zero live downstream integrations. Include an eligible outside accountant fixture only for the corresponding authority cases. Mark every identity, datum and case as synthetic.
4. Verify session login and explicit grants. Open the same-origin Flutter app. Search, register, edit history, deactivate and reactivate. Test inactive and cross-role search, scoped reads, protected denial, holds and audit. Demonstrate link, split, independent review, duplicate retirement and hard deletion with both passing and refusal fixtures.

## 2. Run evidence suites

From the pinned code leg, use the registry workflow in `code/.github/workflows/registry-qa.yml` and the matching portable commands in `code/deploy/registry/`. Use `bench --site "$REGISTRY_SITE" run-tests --app open_practice` for framework integration tests and run `flutter test` in `code/apps/registry_staff/`. The harness runs the same generated request/response fixtures, paused two-transaction tests and hosted browser cases. Capture the test IDs and RED/GREEN evidence against each [traceability row](traceability.md). Verify T-14 chain commitments, scoped redaction and denial of bypasses. Exercise encrypted backup and failed-migration recovery, then restore a snapshot taken before deletion and revocation. Reconcile the restore feed and authorization before opening access. [Security review](security-review.md)

## 3. Rehearse the alpha.1 upgrade

1. In dedicated synthetic QA, use the onboarding session's approved alpha.1 build and exact acceptance artifacts. Sign up and onboard a synthetic practice through its existing workflow; capture the setup, office and verified Company identifiers in restricted QA evidence.
2. Apply the candidate alpha.2 migration from that build. Prove one registry practice/office binding across reruns, with the same setup and Company connection. Ensure the setup account alone sees no registry data. Grant a named registrar using the approved scoped operator path. Search and register a synthetic patient through Flutter, then repeat the lifecycle smoke.
3. Verify a user in the second practice and a setup-only user cannot discover the patient or case. Check no live registry traffic, the audit verifier and the recovery gates. Record both release revisions, code and spec pins, running image digests, smoke and recovery results, operator and security reviewer.
4. Repeat hosted smoke on the exact promoted assembly `main` candidate before the release owner approves the root alpha.2 tag. Record source package verification separately.
