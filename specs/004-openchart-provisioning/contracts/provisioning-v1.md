# Site provisioning v1

Authenticated POST methods are scoped to the current practice owner. Start accepts a single practice ID. The status method accepts the same input. Responses contain state and a connected flag. UI retries use the saved request. No site URL or secret is accepted. Existing fixed-peer requests retain their response shape.

For synthetic-sites-v1 the administrative worker installs openChart in an empty site. It passes an opaque practice reference through synthetic-workspace-v1 and checks the signed reply before publishing Connected. Clinical-facts 2.0 and patient-link 1.0 retain their existing schemas. A failed exchange or missing mapping supplies no clinical facts.
