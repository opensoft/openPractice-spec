# Implementation plan · Feature 004

## Summary

Implement [OpenSpec provisioning](../../openspec/changes/provision-openchart-sites/proposal.md) in the dashboard, a local worker and the versioned exchange. Use the existing Frappe owner check, site creation command, signed workspace activation and 2.0 clinical handoff.

## Technical context

Frappe 16.65, MariaDB, Redis and Chromium on the disposable QA bench. One practice application handles multiple practices. Each chart site has a distinct database, integration identity and approved test peer. Provisioning runs out of process. Requests are durable and asynchronous.

## Constitution check

Use synthetic identities only, encrypted peer configuration, no browser secrets and no real clinical or financial actions. Write tests before runtime changes. Provision through the bench, use each site's native administrative APIs for enrollment and exchange clinical data only by versioned HTTP. Keep activation disabled on existing sites. Independent security review is required before merge. Only QA loopback transport is enabled here.

## Project structure

- openPractice-code/src/open_practice owns the owner API, persisted job and practice peer resolution.
- openPractice-code/deploy/practicelab owns the isolated worker and paired acceptance runner.
- openChart-code/open_chart owns the existing signed workspace and patient identity check.
- The SpecKit folder holds the engineering contract, tasks and evidence.

## Complexity tracking

Serialize provisioning per QA bench. Reuse the original reservation after a retry. Keep unconfirmed data unavailable. The worker never uses the user's text as a hostname, database or command.
