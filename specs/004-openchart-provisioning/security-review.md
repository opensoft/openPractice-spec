# QA risk assessment

Risks include allocating a site to the wrong practice, accidental reuse after interruption and disclosing peer configuration. Use authenticated owner checks, server-generated identifiers, one-to-one assignments, scoped status, a local-only worker, separate databases and empty-site checks. Retain test artifacts without keys or patient content. Only synthetic QA approvals are generated.

Before merge, obtain independent review of site isolation, credential lifecycle, privileged worker separation, audit and recovery. Shared QA rollout, production enrollment and real patient activation remain pending.
