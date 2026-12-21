# Delivery plan · Feature 006

Use one [specification](spec.md) and one [task list](tasks.md) for the three concurrent efforts. The initial development branch was `006-practice-web-portals`. Review `v030-portal-release` across the three repositories. Match the assembly pins to the exact source and [recorded results](../../releases/v0.3.0-evidence.md). Use the [installation and recovery decisions](release-handoff.md) before any installed exercise.

| Workstream | Starting contract | Integration check |
| --- | --- | --- |
| [Accounts](contracts/access-v1.md) | The identity provider supplies a verified principal. The registry confirms the subject. A trusted reviewer supplies evidence, scope and expiry. | Check the current selection and authorized patient set again at confirmation. |
| [Group scheduling](contracts/calendar-v1.md) | The practice supplies local day, site, eligible windows and durations. The caller supplies selections and a retry key. | Return separate appointments or no change. Send distinct outstanding needs to planning. |
| [Scheduling intelligence](contracts/planning-v1.md) | The practice supplies eligible sites, positive minutes or an unknown duration, dated travel estimates, overhead and protected time. | Compare routes and retain each remaining need. Reserve labor costs and fee simulations for authorized management. |

## Isolation and sequence

- Begin with pure Python models and independent tests. The local browser exercise uses fictional fixtures and invokes these same models. No external service or practice database is needed.
- Keep v0.2.1 staff account linking, practice setup, native chart launch, billing handoff and release evidence untouched. Adopt approved identity and service adapters when their owners have tested those interfaces. Do not maintain a second password store.
- Use a single practice-local day for the first booking slice. Before persistent booking, confirm time zones, daylight-saving boundaries, held slots, supporting resources, exceptions and the authoritative transaction boundary with Session Desk. Recheck grants and resource availability in that transaction.
- Replace the fixture reviewer with verified practice workflows before exposing intake. Keep the existing patient visit tools, invitation paths and recovery separate. Confirm registration, grant revocation, audit and retry policies independently.
- Require reviewed routing endpoints and costs. Home location stays private. Clinical scheduling inputs require permission and provenance through openChart or a separately approved openHealthHub route. The EHR owns clinical records. openCRM manages authorized contacts and follow-ups. A roster never implies permission to export.
- Exercise the [release cases](../../releases/v0.3.0.md) independently against a pinned candidate after integration. Retire the local fixture by stopping its process. It creates no persistent accounts, appointments, contracts or schedule revisions.

## Review boundaries

Check authority at the point of use. Exercise overlapping requests, role changes, stale plans and missing timing data. Keep provider recommendations advisory. Require independent security and data review before real records or hosted access. Separate deployment, signed release acceptance and v0.3.1 financial activation.
