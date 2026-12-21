# Owner Ratification Record

Status **Approved**

## Decision on 2026-12-01

Brett Heap approved the `add-mvp-patient-portal` proposal. The signed-in
portal is in the MVP, including appointment self-service, the three portal
additions, the HealthLinc link, and invitations from both staff patient views.
The visit task and payment links remain available without an account.

## Exact revision and validation

The approved scope is the proposal, design, and requirements below, with the
roadmap and handoff checklist carried alongside them. The recorded Git blobs
are in portal revision `3bfda96ec2d7d86b8235873042b858a9f4f8d52b`, whose
parent is `ec80b219da76fdb0a5d4e2c0b0a7821bba0759a3`.

- `ideation/brainstorm/openpractice-feature-list-overview.md` — `bb34283a2647316cb19a2d5a4cbca9d89ed2f62a`
- `openspec/changes/add-mvp-patient-portal/.openspec.yaml` — `785b150741e52e1a4e64caa341084998a650b089`
- `openspec/changes/add-mvp-patient-portal/proposal.md` — `e191152aa876a25366ab84b2a666cf7ef90af4e2`
- `openspec/changes/add-mvp-patient-portal/design.md` — `70b7323cd857fa0b84ef96b53f42a158b7ea4ade`
- `openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md` — `894d0b67cf75b17d3f16eaba3f1990f8f5bd14d3`
- `openspec/changes/add-mvp-patient-portal/tasks.md` — `55f79f10e0816b70b34235351131d4a099495077`

OpenSpec CLI `1.3.1` passed
`openspec validate add-mvp-patient-portal --strict --no-interactive` on
2026-12-01. The handoff checklist carries forward the review of the owning
workflow interfaces and integrated MVP acceptance.

## Handoff

Speckit feature reference — [003-patient-portal](../../../specs/003-patient-portal/spec.md).

The feature records handoff 2.1 in its [checklist](../../../specs/003-patient-portal/checklists/requirements.md).
Brett subsequently [accepted the isolated service interfaces and integrated
results](../../../specs/003-patient-portal/t026-acceptance.md) on 2026-12-20.
The Constitution Check and release handoff remain open. The [dependency evidence](../../../specs/003-patient-portal/research.md)
identifies the required decisions and release evidence.
