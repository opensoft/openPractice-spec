## Context

The hub holds accepted provider memberships and an issuer/subject binding. Each connected practice has its own chart host, workspace and integration identity.

## Goals / Non-Goals

Give an authorized clinician a single click to an authenticated workspace. Preserve separation from billing, signing, site administration and practice ownership. No production changes.

## Decisions

- Use a distinct confidential Keycloak client with an exact callback for each provisioned chart. Restrict QA registration to the isolated realm.
- Resolve the host and membership from the selected practice. Associate a short-lived, single-use launch reference with the pair and the linked identity.
- Use a top-level OIDC authorization code flow with PKCE and silent authentication. Keep OAuth tokens on the server. The chart checks its own client, issuer, nonce and state, then confirms the current membership against the assigned practice peer.
- Create a local clinician identity only after confirmation. Resolve the practice title from that same peer and check continued access on each workspace load.

## Risks / Trade-offs

Expired SSO and changed membership must stop navigation without a sign-in loop. Use synthetic QA accounts only. Hosted rollout requires a separate review of identity lifecycle, authorization, transport, audit, logout and real clinician privileges.
