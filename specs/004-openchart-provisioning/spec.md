# Feature 004 · Automatic openChart sites

The [OpenSpec change](../../openspec/changes/provision-openchart-sites/specs/openchart-site-provisioning/spec.md) owns the requirements. This is the engineering handoff for the synthetic QA pilot.

## User scenarios and testing

### US1 · Start from My Practice (P1)

A saved practice's administrator starts charting without site selection, keys or operator help. Two independent owners must see setup in progress and then Connected. Each new site has its own database.

### US2 · Recover and stay isolated (P1)

An owner returns during provisioning or resubmits later. The original destination is preserved. A provider at another office cannot start it. Two patients can share a local identifier across offices without sharing clinical information.

### Edge cases

Hold an incomplete installation. Refuse unknown practice identifiers and collisions. Preserve any prior dedicated deployment. Do not provision from a page load.

## Requirements

- FR-01 maps to owner start and scoped access.
- FR-02 maps to safe retry and confirmation after matching workspace evidence.
- FR-03 maps to distinct storage and exchange routing.

### Key entities

A practice owns a provisioning request and one chart site. Each site has one workspace, its own encounter scope and clinician authority.

## Success criteria

Two real button clicks, two ready sites, two databases, no duplicate on replay, no cross-practice read and no claim submission.

## Assumptions

QA runs one isolated bench with synthetic users. Each owner already has a saved practice. Site creation may continue after the dashboard closes.
