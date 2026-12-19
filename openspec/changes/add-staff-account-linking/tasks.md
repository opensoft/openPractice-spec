## 1. Prepare the isolated pilot

- [ ] 1.1 Review the [design](design.md) and [staff account requirements](specs/staff-account-linking/spec.md) with the practice and chart owners. Assign one implementation feature with a named reviewer.
- [ ] 1.2 Provision a disposable home realm, partner realm, synthetic partner application and separate application clients. Verify no shared or live endpoints are configured.
- [ ] 1.3 Seed the synthetic users and two authorized practice contexts in [Test 17](../../../releases/v0.2.1.md#test-17). Record the initial account and grant matrix.

## 2. Implement the connection

- [ ] 2.1 Require both identities and explicit confirmation in Connected Logins. Exercise ID-01 through ID-03 and ID-06, including concurrent attempts.
- [ ] 2.2 Verify the two launch directions, active membership, role separation and revocation in ID-04, ID-05, ID-08 and ID-10.
- [ ] 2.3 Implement safe unlinking, fallback, logout, outage behavior and audit. Exercise ID-07 and ID-09.

## 3. Verify and close

- [ ] 3.1 Repeat all ten cases against the selected builds with the isolated Keycloak realms. Record the outcomes separately from Test 14 and obtain independent review.
- [ ] 3.2 Remove all test resources, verify the original sign-in path and attach sanitized results and remaining limits to the release decision.
