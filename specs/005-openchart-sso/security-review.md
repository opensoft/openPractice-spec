# Pre-merge review scope

The principal risks are binding a clinician by an unverified email, choosing a different practice on redirect and retaining access after membership removal. Use a fixed issuer, registered callbacks, pair-specific authorization, scoped role and a current membership check. Limit the registrar to QA client creation. Keep all secrets out of browser evidence.

This is an isolated design assessment. Independent review of authorization, session termination, staff lifecycle, deployed TLS, auditing and the registrar is pending before merge and hosted use.
