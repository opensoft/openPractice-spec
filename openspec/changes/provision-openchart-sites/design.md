## Context

One openPractice site can hold many practice setup records. Existing openChart sites each use one admitted peer. A global chart route cannot identify which practice owns a visit.

## Goals / Non-Goals

Give each new synthetic practice a dedicated site, database and connection through one action. Preserve clinician control of signing. Do not migrate existing sites or issue real patient, claim or production permissions.

## Decisions

- Reserve one stable destination under the locked practice setup. Use opaque identifiers independent of names, users and browser-provided hosts.
- A separate local QA worker owns site creation. The web process records intent and polls scoped state. No database administration is exposed over the web.
- Create an empty Frappe site with openChart and an independent database. Generate pair-specific test identity and trust. Use the existing workspace protocol for the final server-to-server confirmation.
- Bind incoming integrations and billing operators to one pair each. Keep the dedicated single-peer path intact.

## Risks / Trade-offs

Creating a database takes time. A durable request survives page reload and duplicate clicks. An interrupted or conflicting allocation must retain its reserved identity and fail closed. Real deployments require infrastructure, approvals and a protected worker. This change qualifies only isolated synthetic QA.
