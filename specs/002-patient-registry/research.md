# Research: Administrative Patient Registry

## Runtime and app layout

**Decision**. Extend the existing `open_practice` package under `code/src/open_practice/`. Use Frappe v15 with Python 3.11 and MariaDB 10.6 as the first compatibility target. The known PracticeLab base is `frappe/erpnext:v15.127.0@sha256:5892977201bf5c40146f39f5ecaa84c43a626d1652153c2187ef3b645f859f67`. The immutable Linux amd64 image SBOM identifies Frappe 15.128.0, Bench 5.31.1 and Python 3.11.18. Frappe source tag 15.128.0 resolves to `fd94443a1c5ffe6f1ef0fc02436d62d9ceaa9917`. Use these exact service inputs from the recorded CI run:

- `mariadb:10.6@sha256:75079c0fb96894284d00d035bc4bef94234814f6f6c28b79877bc69d3285d760`
- `redis:6.2-alpine@sha256:3f9c6e23ed6bea3b41d0ef709fc164c1a0b7c00d5a21a60e0e9c33ada5496881`

Capture the running Frappe git revision, Python, precise DB/Redis images and site app list before counting evidence. The ERPNext image tag describes packaging. Standalone registry installs only Frappe and openPractice. [Frappe release](https://github.com/frappe/frappe/releases/tag/v15.128.0) · [Recorded CI run](https://github.com/opensoft/openPractice-code/actions/runs/46317646127)

**Rationale**. Keep startup close to the checked onboarding bench and verify the alpha.1 upgrade path on the eventual exact candidate. The local registry code checkout was seeded before later code main changes. Confirm approved upstream history and current layout before starting code tasks. Install only Frappe and openPractice for standalone Registry. The upgrade rehearsal can use a separate QA openHR site for the existing alpha.1 Company.

**Alternatives considered**. An independent registry app risks introducing a second runtime and an unnecessary migration. The hosted PracticeLab image alone does not qualify portable bench installation.

## Staff client and contract

**Decision**. Create the Flutter Web staff application in `code/apps/registry_staff/`. Pin Flutter 3.50.1 at `ae9b586f34a8443573f82ef57c3bf914a908cbf7`. Serve it on the same HTTPS origin as Frappe's named staff session and route all operations through the v1 contract. [Official Flutter source tag](https://github.com/flutter/flutter/tree/3.50.1)

**Rationale**. The constitution specifies Flutter for staff and patient applications. Same-origin cookies and CSRF preserve the platform's authentication boundary. Scope and protected action decisions still belong to server-side registry logic.

**Alternatives considered**. Frappe Desk cannot serve as the release UI or expose raw patient DocTypes. A separate domain and token stack would add session and protected-data handling without helping the first release.

## Practice binding and grants

**Decision**. Use seeded practice and roster context for standalone development. Alpha.2 binds authoritative completed alpha.1 setup to one pair of opaque practice and primary-office identifiers. Prefer existing authoritative IDs if published by the owning feature; otherwise persist a one-time registry binding to its immutable internal setup key. The current QA setup response exposes display data and the Company connection, so verify the candidate before choosing which source identity is available. Neither email, legal entity name nor openHR Company identity establishes permission. [Signup and setup design](https://github.com/opensoft/openPractice-spec/blob/e14b44fa0cb3babd868df9a3ad14e4e68e6ed816/openspec/changes/add-account-signup/design.md)

**Rationale**. Registry can ship and qualify as part of alpha.2 while the onboarding session retains its own interface and setup lifecycle. Promotion from setup login to explicit practice-scoped registry grant is put under a named, audited authority.

**Alternatives considered**. A global Practice Administrator, generic first-login self-service grant or client-selected practice ID would cross the permission boundary. Blocking isolated development on the final tag would delay tests that can use equivalent scoped state.

## Transaction and audit boundary

**Decision**. Serialize the alpha mutations under one practice lock and keep data, signed event commitments, redaction, review records and outbox intents in one transaction. Keep independent protected journal/anchor evidence off the app snapshot. All effect and hold ports that interlock with retirement and deletion must use the same guard or supply a tested authoritative fence. Unknown, stale or unfenced results fail closed. Use per-value encryption keys and a separate keyed commitment retained in the chain, with the corresponding key and payload removed together when role-scoped redaction is authorized. [Ratified T-14 and follow-up calls](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/design.md)

**Rationale**. A lock per practice suits the initial scale and provides a tractable check-and-write boundary across graph edges, holds, prior activity and authorization. Independent chain heads detect rollback and truncation. Independent redaction and revocation history keeps older snapshots from silently restoring deleted records or old grants.

**Alternatives considered**. Per-patient locks miss cross-party changes and complicate lock ordering. Mutable version history alone cannot demonstrate tamper evidence or scoped sanctioned redaction. A peer service accepting PHI for audit storage would conflict with the owner-local requirement.
