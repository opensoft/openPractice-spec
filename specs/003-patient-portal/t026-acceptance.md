# T026 owner acceptance for the isolated synthetic MVP

**Closed on 2026-12-20 by Brett Heap.** Brett accepted the service setup,
PP-01 through PP-08 results and device limits together and authorized
closing T026. This decision covers the synthetic patient and guest portal.
Test 16 stays open for T028.

## Accepted revisions

| Component | Accepted Git commit |
| --- | --- |
| openPractice code | `aa32e0ffbf6205d5a8503f94e63216725dd55c1d` |
| openPractice spec with evidence | `cb47da1d5720d904fb2bc51e5ec0eaf24a6d2a98` |
| HealthLinc | `8c9b6f8c5d5d1becaa44c7c73dd78a42eb4f8cb5` |

The installed matrix used requirements `792a2ce65d1bf4fbc659811275f7e9a42642cd3e`.
Only the quickstart and security evidence changed in the accepted spec.
The closure record preserves these identities. It adds no application changes.

## What Brett accepted

The [replay procedure](quickstart.md#integrated-retest-on-aa32e0f) and
[installed results](security-review.md#integrated-retest-on-aa32e0f)
cover the [patient journey contract](contracts/patient-journeys-v1.md).
The practice revision owns registry, scheduling, access and financial
decisions. Frappe 16.65.0 ran with a separate disposable `t026_host`,
private Keycloak realm, dedicated staff and patient clients, separate
HealthLinc host and database, a local inbox and simulated text and payment
confirmation. The guest-only sites had no patient sign-in client.

| OpenSpec items | Accepted scope |
| --- | --- |
| 1.1 and 3.1 | PP-01 and PP-02. Both staff entry points, restricted channels, independent verification, invitation expiry and replacement, revocation, recovery and shared mailbox isolation. |
| 1.2 and 3.2 | PP-03 through PP-07. Practice scheduling and exceptions, preserved bookings, cancellation, authorized balances and documents, processor confirmation and retries, visit help, calendar download and HealthLinc return. |
| 1.2 and 3.3 | PP-08. Both guest tasks worked without patient sign-in or an account. Unavailable and revoked actions remained restricted. |

Seven browser journeys and six installed database exercises passed.
The run reconciled 26 sign-in returns, 555 successful pages, 80 expected
denials, 23 expected service outages and 22 authorized downloads.
The local evidence manifest covers 78 files. Its SHA-256 is
`f2abc60dd983aeb13aa7a095f4e90a124a4c00d5b34c47dd5db0e5a3ce9fee5c`.
The verified totals file has SHA-256
`ce54dfd2b9a34482981f76a4fd88bf3c57837fb61e467b35b97a95146b5617b0`.

Brett accepted the reduced phone scope. The Samsung observations remain
on their original revisions. No physical phone rerun is claimed on this
build. Desktop Orca spoke 12 of 12 titles and first actions after Tab,
six of 12 initial links spontaneously and all 35 subsequent steps. The
iPhone VoiceOver check remains deferred until after v0.9.0.

## T028 and release limits

The [OpenSpec checklist](../../openspec/changes/add-mvp-patient-portal/tasks.md)
retains two items. The [Constitution Check](plan.md#constitution-check)
and [risk analysis](../../security/risk-analysis.md#feature-003--patient-portal)
apply to the actual change proposed for merge.

| Principle | Review position at closure |
| --- | --- |
| I. Data safeguards | The synthetic checks cover TLS, encrypted portal tables, scope, idle behavior and disclosure reconciliation. Operational verification remains separate. |
| II. Security review | The panel and focused rechecks cover this candidate. Preserve the seven operational risks and review any changes on the proposed merge revisions. |
| III. Test first | The comparison with the parent demonstrates regression coverage. It cannot establish the original approval and failing-run sequence for all corrections. Resolve this evidence gap under the project constitution before completing item 2.2. |
| IV. Clinical boundary | The portal accepts administrative workflows only. The companion link provides no authority over clinical records. |
| V. Versioned contracts | The accepted synthetic contract and service revisions are identified above. Reconcile the contracts again if the revisions change. |
| VI. Portability | The separate host, disabled-by-default build and recovery evidence apply to the disposable profile. Hosted operation retains its own configuration and rollback checks. |

For item 3.4, record release-owner disposition, reconcile the reviewed and
merged spec and code revisions, verify both assembly gitlinks and pin
digests, and repeat integrated smoke on those exact pins before archival.
The temporary preview on assembly `2727a5e` did not advance a pin.
No merge, release, publication, deployment, facility acceptance, hosted
registration, live delivery, payment or payer submission follows from T026.
