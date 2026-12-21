# MVP Patient Portal Governance and Handoff

The OpenSpec checklist records governance, acceptance, and the handoff.
The single Speckit feature owns executable implementation tasks.

Brett accepted items 1.1, 1.2 and 3.1 through 3.3 for the **isolated
synthetic MVP only** on 2026-12-20. The [T026 decision](../../../specs/003-patient-portal/t026-acceptance.md)
records the service revisions, evidence and device limits. Item 2.2 was resolved separately on December 21 UTC.
[Item 3.4 and T028 closed](../../../specs/003-patient-portal/t028-closure.md)
on December 21 UTC for the isolated synthetic MVP. Deployment and publication remain on hold.

## 1. Review and Ratification

- [x] 1.1 Confirm the registry list or search results and detail view contracts, invitation authority, permitted channels, identity verification and recovery. Record accepted requirements and evidence for PP-01 and PP-02.
- [x] 1.2 Confirm the owning scheduling actions and exceptions, the billing projection and document authority, processor checkout, and both guest-link contracts. Record the accepted source revisions, release dependencies, and handling of unavailable workflows for PP-03 through PP-08.
- [x] 1.3 Run strict validation on the exact proposal revision and record the result and the owner's decision in [owner-ratification.md](owner-ratification.md).

## 2. Speckit Handoff

- [x] 2.1 After ratification, create one Speckit feature covering PP-01 through PP-08. Carry forward the staff and patient journeys, the roadmap decision, and the dependency and acceptance evidence. [Feature handoff at b2ee513](https://github.com/opensoft/openPractice-spec/blob/b2ee513f754981335ccb1d2d0e8af6531e5e5f57/specs/003-patient-portal/spec.md#requirements) · [Completed source trace](../../../specs/003-patient-portal/checklists/requirements.md#planning-and-acceptance)
- [x] 2.2 At planning, verify the Constitution Check and complete the security review for staff invitations, record and practice scope, guest links, downloads, payment confirmation and log hygiene. Use synthetic patient and payment fixtures.

  On 2026-12-21 UTC, after [ratification of #86](https://github.com/opensoft/openPractice/pull/86),
  Brett accepted the historical evidence limits on code `f395e37` and
  spec `5328e99` for the isolated synthetic MVP. This is an alternative
  evidence decision under Principle III. Original approval and first-failure
  timing remain unverified where the record is incomplete.

  The [dated plan addendum](../../../specs/003-patient-portal/t028-evidence-addendum.md)
  and its preserved index are recorded at openPractice-spec commit
  `cabff17e9b8f36e2a8ed3f93da26d514c41175a9`. Independent local technical and
  security reviewers `add22_arch` and `t028_controls` cleared the record
  on `82d4548`. Review by `add22_static` confirmed the only subsequent
  change fixed the five-column table. The panel found no remaining
  in-scope issue. The [protected run](https://github.com/opensoft/openPractice-code/actions/runs/50697473497)
  verified the original pair. The addendum and checklist do not move either
  reviewed component or confer release authority.

## 3. MVP Acceptance

- [x] 3.1 Accept evidence that staff can invite from both entry points and that expiry, reissue, revocation, restricted channels and shared contacts preserve the correct patient scope.
- [x] 3.2 Accept signed-in evidence for the balance and confirmed payment, next appointment and all appointment actions, visit preparation and calendar download, issued statements and receipts, accessible practice help, and the HealthLinc link. Verify capacity races, retries, cancellation history, and billing scope using the integrated scheduler and payment workflows.
- [x] 3.3 Accept both account-free visit and payment journeys with signed-in portal access disabled and no HealthLinc account. Record the result alongside the signed-in MVP acceptance.
- [x] 3.4 Reconcile the approved spec with feature evidence and verify the merged leg revisions and assembly pins before archival.
