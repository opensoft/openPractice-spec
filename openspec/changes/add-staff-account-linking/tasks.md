## 1. Prepare the isolated pilot

- [x] 1.1 Review the [design](design.md) and [staff account requirements](specs/staff-account-linking/spec.md) with the practice and chart owners. Brett accepted the original isolated pilot in both roles. The openPractice MVP main thread reviewed the `add-staff-account-linking` feature independently. See the [review record](evidence/test-17-review.md).
- [x] 1.2 Provision a disposable home realm, partner realm, synthetic partner application and separate application clients. Verify no shared or live endpoints are configured.
- [x] 1.3 Seed the synthetic users and two authorized practice contexts in [Test 17](../../../releases/v0.2.1.md#test-17). Record the initial account and grant matrix.

## 2. Implement the connection

- [x] 2.1 Require both identities and explicit confirmation in Connected Logins. Exercise ID-01 through ID-03 and ID-06, including concurrent attempts.
- [x] 2.2 Verify the two launch directions, active membership, role separation and revocation in ID-04, ID-05, ID-08 and ID-10.
- [x] 2.3 Implement safe unlinking, fallback, logout, outage behavior and audit. Exercise ID-07 and ID-09.

## 3. Verify and close

- [x] 3.1 Repeat all ten cases against the selected builds with the isolated Keycloak realms. Record the outcomes separately from Test 14 and obtain independent review of the original revisions. The [repeat run](evidence/test-17-review.md#observations) includes the pending launch identified in review.
- [x] 3.2 Remove all test resources, verify the original sign-in path and attach sanitized results and remaining limits to the release decision.
- [x] 3.3 Obtain independent confirmation of the ID-07 correction and revised client permissions on the requalified builds. The openPractice MVP main thread [confirmed the fix and remaining scope limit](evidence/test-17-review.md#cleanup-and-decision).
