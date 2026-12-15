# Decisions

Use the existing Keycloak session through a new authorization on each target site. A silent request keeps the user out of a second login form. Match the stable issuer and subject instead of assigning rights by email. The worker registers a specific redirect for each chart hostname. The QA realm is disposable and contains only synthetic identities.

Protocol references include [OIDC Core](https://openid.net/specs/openid-connect-core-1_0.html) and [Keycloak client registration](https://www.keycloak.org/securing-apps/client-registration).
