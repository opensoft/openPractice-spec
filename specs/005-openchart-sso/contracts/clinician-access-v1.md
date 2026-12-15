# Clinician access v1

My Practice submits a practice name to a session-authenticated POST. The response identifies the server-selected chart launch with a short-lived opaque reference. No token, email or patient data is carried in that reference.

The chart uses OIDC authorization code with PKCE, state and nonce at the exact site callback. The authenticated chart-to-practice POST carries a signed clinician-access-v1 request with the subject fingerprint, nonce and an optional single-use reference. The response binds the practice title, saved practice identifier for the return link and decision to that request. An absent, expired or inconsistent assignment grants no session. A subsequent workspace check validates the existing chart identity and current membership.

The clinician role grants no administration, EHR sign-off or billing capabilities.
