## ADDED Requirements

### Requirement: EB-01 Each system owns its own patient record and the records are linked
openPractice SHALL own the administrative patient record, and a connected EHR SHALL own its clinical patient record. The two records SHALL be linked only by cross-references that each side stores.
- openPractice SHALL store the EHR patient reference as the triple (EHR issuer, namespace, value). For openChart, the namespace is `openchart` and the value is the openChart patient identifier.
- The EHR SHALL store the openPractice reference as the triple (openPractice issuer, `openpractice`, openPractice patient identifier). In openChart this triple is an `OC Patient External Identifier` row.

Neither system SHALL replace, merge, deactivate or delete the other system's record.

#### Scenario: A link is established with openChart
- **WHEN** an openPractice patient is linked to an openChart patient
- **THEN** openPractice stores (openChart issuer, `openchart`, openChart patient identifier), openChart stores (openPractice issuer, `openpractice`, openPractice patient identifier), and each system's own identifier is unchanged

### Requirement: EB-02 Every deployment has a configured issuer and references compare as triples
Each openPractice deployment, and each EHR deployment that links to openPractice, SHALL have a configured, stable issuer identifier. The identifier SHALL be unique across deployments and never derived from a host path. Every patient reference exchanged under the EHR contracts SHALL be the triple (issuer, namespace, value), and SHALL be compared as a triple, never by value alone.

#### Scenario: Two openChart sites reuse a local identifier
- **WHEN** two openChart deployments each have a patient `OC-PAT-00001` and both are linked to one openPractice deployment
- **THEN** openPractice holds two distinct links, distinguished by their openChart issuers, and never treats them as the same patient

### Requirement: EB-03 Each EHR contract version has one canonical schema identified by digest
The canonical message schemas SHALL be the following files in this change's `contracts/` directory:
- `openpractice-ehr-patient-link-1.0.schema.json`
- `openpractice-ehr-clinical-facts-1.0.schema.json`
- `openpractice-ehr-clinical-facts-2.0.schema.json`

Each SHALL be identified by the SHA-256 digest of its bytes. Each peer SHALL select the canonical schema by the exact admitted contract name and wire version (EB-10) and validate the complete message against that schema before applying or retaining its content. A digest mismatch, an unavailable schema, or a field outside the selected schema SHALL be a validation failure. Both owning changes SHALL record matching schema digests before either side uses a version. When this change is archived, the files move to the spec repository's `contracts/` directory with their digests intact.

#### Scenario: A message violates the schema
- **WHEN** a receiver gets a message that fails validation against the canonical schema
- **THEN** it answers `rejected` with reason `schema_invalid` and changes nothing

### Requirement: EB-04 Links are created explicitly; linking to an existing patient needs explicit human confirmation
openPractice SHALL create an EHR link only through an explicit `link.request` under contract `openpractice-ehr-patient-link/1.0`. Each request SHALL carry a `link_id` that openPractice mints and that identifies the link for its whole life. A request runs in one of two modes:
- `create_new`: the EHR creates a new clinical patient from the demographic snapshot;
- `link_existing`: the link goes to an EHR patient a user selected.

A `link_existing` request SHALL require an explicit confirmation at governance tier 2, made after both records' demographics are compared side by side. The signer SHALL be an authorized named human or, where `link_existing` confirmation is opted in, a named AI agent identified by an openWallet ID (BAB-17). The confirmation SHALL be recorded with the signer's identity. That explicit confirmation is the approval. The system MUST NOT create a link from automatic demographic matching.

#### Scenario: Staff link to an existing EHR patient
- **WHEN** a user selects an existing EHR patient for an openPractice patient
- **THEN** both records' names, dates of birth and administrative sex are shown side by side, and the request is sent only after the user's explicit confirmation

#### Scenario: Demographics match but nobody confirms
- **WHEN** an openPractice patient's name and date of birth exactly match an EHR patient and no user confirms
- **THEN** no link is created

### Requirement: EB-05 Linkage conflicts enter identity review with a single resolver
Any one condition in either part of EB-05 SHALL send the link to identity review, never a merge. Part 1 covers:
- the openPractice reference is already active on a different EHR patient;
- the EHR patient already holds an active `openpractice` reference from the same issuer with a different value;
- the EHR reports that `link_existing` demographics disagree with its record;

#### Scenario: Two openPractice patients claim one EHR patient
- **WHEN** a link request targets an EHR patient that already holds an active `openpractice` reference with a different value from the same issuer
- **THEN** the new link enters review, the EHR resolves it, it cannot resolve as `confirmed`, and no record is merged

#### Scenario: openPractice finds the returned EHR reference already linked
- **WHEN** a `link.result` returns an EHR reference that is already linked to a different openPractice patient
- **THEN** openPractice raises the review, resolves it itself, cannot resolve it as `confirmed`, and no record is merged

#### Scenario: A revocation crosses a confirmation
- **WHEN** openPractice revokes a link while the EHR is confirming the same link's review
- **THEN** the link ends revoked on both sides

#### Scenario: All conditions for EB-05

- **WHEN** this requirement applies
- **THEN** all the following obligations apply without exception

Each review SHALL have exactly one resolver, the side that raised it. Only that side SHALL send `link.review_resolved`, with outcome `confirmed` or `revoked`. Two kinds of review SHALL NOT resolve as `confirmed`, because each would leave two openPractice patients on one EHR patient: a review the EHR raises because the EHR patient already holds a different active `openpractice` reference from the same issuer, and its mirror, a review openPractice raises because an EHR reference returned to it is already linked to a different openPractice patient. A revocation of the same `link_id` by either side SHALL win over any concurrent or later confirmation. While a review is open, no demographic update SHALL be applied on that link. Resolution MUST NOT merge, overwrite or delete either patient record.

### Requirement: EB-05 part 2 adds independent identity review triggers

A link SHALL enter identity review, never a merge, when any one of these holds, even if no trigger in part 1 holds:
- the EHR reports an empty date of birth on its record;
- the EHR holds an update for review;
- openPractice finds that an EHR reference returned to it is already linked to a different openPractice patient.

#### Scenario: A single trigger suffices

- **WHEN** any one condition in this part holds
- **THEN** the link enters review with the same resolver, confirmation and revocation rules as part 1

### Requirement: EB-06 Administrative demographic changes are published through the versioned link contract
openPractice SHALL be the source of administrative demographic changes for linked patients. It SHALL publish each change to every active link as a `demographics.updated` message under contract `openpractice-ehr-patient-link/1.0`. Each message SHALL carry:
- the envelope defined by the canonical schema, including `link_id`;
- a `demographic_version` that strictly increases per openPractice patient record;
- the list of changed fields;
- an `identity_significant` flag;
- provenance made of an opaque actor reference, a source, and a reason from the schema's coded list. Free-text reasons MUST NOT be sent;
- a full snapshot: legal and preferred name, date of birth, administrative sex, gender identity, pronouns, preferred language, telecom, addresses, confidential-communication instructions, and administrative status.

The snapshot's confidential-communication instructions SHALL stay in the snapshot, and the receiving EHR SHALL honor them for every patient communication it originates, including communications from any system it drives (ruling 27; openChart PL-16). The message MUST NOT include guarantor, coverage, financial, deactivation-reason or internal-note content. Coverage is excluded from contract version 1.0 and may be added only as a later MINOR version.

#### Scenario: A patient's address changes
- **WHEN** staff change a linked patient's home address
- **THEN** openPractice publishes the next demographic version, with `address` in the changed fields and the full snapshot

#### Scenario: A patient is deactivated
- **WHEN** a linked patient is deactivated in openPractice
- **THEN** the snapshot carries status `inactive` without the reason, and openPractice does not deactivate the EHR's record

### Requirement: EB-07 Publication is reliable, idempotent and version-ordered per link
openPractice SHALL write each `demographics.updated` message to an outbox in the same transaction as the change that caused it, and deliver it asynchronously. Every retry SHALL reuse the original `message_id`. The sender SHALL check the link at dispatch and on retry. Once a terminal transition is recorded, undelivered demographics SHALL be suppressed and no further demographic dispatch authorized for that link. The receiver SHALL compare `demographic_version` with the last version applied on that `link_id`, and SHALL acknowledge with exactly one result:
- `applied` when the version is greater than the last applied version;
- `duplicate` when the `message_id` was already applied, or when the same version arrives with an identical `snapshot` under a new `message_id`, whatever its provenance, because a republish carries a different `provenance.reason` (design call F-24, PROPOSED);
- `stale` when the version is lower, in which case nothing changes;
- `rejected` when the same version arrives with a different `snapshot`, on an admission or validation error under EB-03 and EB-10, or when the link is revoked, superseded or unknown;
- `identity_review` when the link is in review or the update is held.

openPractice SHALL record every acknowledgement and SHALL show staff any `rejected` or `identity_review` result on the patient record. An undelivered message SHALL become work owned by a Roster entry once the retry policy is exhausted. An EHR outage SHALL NOT block or delay any openPractice registry operation.

#### Scenario: Messages arrive out of order
- **WHEN** the EHR receives version 7 after it has applied version 8 on the same link
- **THEN** it answers `stale` and keeps version 8's values

#### Scenario: A republish after review
- **WHEN** openPractice republishes the current version under a new `message_id`, and the receiver has already applied that version with identical content
- **THEN** the receiver answers `duplicate`

### Requirement: EB-08 A held update suspends publication on its link until it is resolved
When the receiver acknowledges an update as `identity_review` because it is holding that update, openPractice SHALL suspend demographic delivery on that link. It SHALL keep recording changes and versions locally while suspended.

- A `link.review_resolved` message with outcome `confirmed` can resume delivery only if the authenticated sender is the current resolver under EB-05, the issuer, subject, `link_id` and `review_id` match the outstanding review, and the link is not terminal. The EHR applies only the exact snapshot the reviewer compared and reports its `applied_version`. A newer snapshot the reviewer has not compared is handled only through normal publication and hold rules.
- On the first valid confirmation, openPractice SHALL publish its current snapshot once with reason `republish_after_review` if `applied_version` is absent or lower than its current demographic version. This rule applies whether or not a held update suspended delivery. An identical snapshot already applied under the same version deduplicates under EB-07, regardless of provenance.
- On `demographics.hold_rejected`, openPractice SHALL keep the link suspended, record the rejection and present it as work. Delivery resumes only after an authorized user either corrects the field or re-asserts the value with reason `reassertion_after_hold_rejected` for a fresh review. A confirmation or replay alone cannot lift this suspension.
- A replay, an obsolete or mismatched review or resolver, and a confirmation on a revoked or superseded link SHALL cause no demographic state change or publication. EB-05's revocation precedence applies to both the resolution and its outbox effects. Commit the resolution and any republication outbox entry together, and suppress undelivered demographic entries under EB-07 if the link becomes terminal before dispatch.

#### Scenario: A newer version arrives while a review is open
- **WHEN** the EHR confirms the exact version 3 snapshot the reviewer compared, while openPractice has since recorded version 4
- **THEN** version 3 is applied by the confirmation, openPractice republishes version 4 once with `republish_after_review`, and the EHR handles it through the normal checks, holding a changed date of birth for review

#### Scenario: Two versions are held and only one is compared
- **WHEN** the reviewer compares a held version 5 and confirms it while a newer held version 6 was not compared
- **THEN** the EHR applies only version 5 in the confirmation and reports `applied_version` 5. Version 6 can only apply through its ordinary publication path and its applicable review checks

#### Scenario: A valid confirmation has no applied version
- **WHEN** a matching valid confirmation omits `applied_version` and publication is otherwise allowed
- **THEN** openPractice republishes its current snapshot once and the EHR deduplicates it if that version and snapshot were already applied

#### Scenario: A late, repeated or terminal confirmation arrives
- **WHEN** a confirmation names a completed or different review, is repeated, or arrives after the link was revoked or superseded
- **THEN** it does not resume delivery or enqueue an additional snapshot, and queued undelivered demographics on a terminal link stay suppressed

#### Scenario: A held date of birth is rejected
- **WHEN** the EHR sends `demographics.hold_rejected` and a subsequent confirmation arrives without an authorized correction or re-assertion
- **THEN** openPractice keeps the link suspended and shows the rejection to staff

### Requirement: EB-09 Correction requests from the EHR are received and resolved, never auto-applied
openPractice SHALL accept `demographics.correction_requested` messages from a linked EHR, proposing a change to legal name or date of birth that originated from EHR staff or an intake submission. It SHALL answer each with `correction.ack` result `received`, and present it as work to authorized staff. It MUST NOT apply a correction request automatically.
- An accepted correction SHALL be made as an ordinary openPractice change. It SHALL be published as a new demographic version referencing the request, and reported with `correction.resolved` outcome `applied`.
- A declined request SHALL be reported with `correction.resolved` outcome `declined` and a coded reason.

A correction request that arrives through a link openPractice holds in identity review (EB-05), whether or not that link was ever active, SHALL still be received and answered with `correction.ack` result `received`, but it is kept with that review: its work item SHALL show the link's review state, and nothing SHALL be decided on the request while the review is open: it SHALL be neither accepted, applied nor declined until the review resolves the link as `confirmed`. Until then nobody can say whose record the request concerns, so a decline would be a decision on the wrong person's request as easily as an acceptance would, and `correction.resolved` would travel through a link that is not confirmed. The request's age SHALL count from its receipt, and its work item SHALL show that age; the open review SHALL NOT pause the work item's clock (`define-actors-agents-and-work-inbox` WI-06), so an item whose clock expires during the review is raised as any other is, and still nothing is decided on it until the review resolves the link. If the link ends `revoked` or `superseded` before a request through it is decided, whether or not a review is open, and whether a review resolves it as `revoked`, either side revokes or withdraws it, or it is superseded, the request SHALL be closed unapplied, with the reason recorded in openPractice; no `correction.resolved` is sent for it, because the link has ended and contract 1.0 has no decline reason for that case. Otherwise a correction request through an active link is handled as above (design call F-22, PROPOSED).

#### Scenario: openChart staff report a misspelled name
- **WHEN** openChart sends a correction request for a linked patient's legal name
- **THEN** openPractice acknowledges receipt and creates staff work, and the name changes only if staff accept it, after which the new version is published

#### Scenario: A correction arrives through a link in identity review
- **WHEN** openPractice holds a link in identity review because the EHR reference returned to it is already linked to a different openPractice patient, and a correction request for the legal name arrives through that link
- **THEN** openPractice answers `correction.ack` `received`, the work item shows the link's review state and the request's age from receipt, staff can neither accept nor decline the correction, and when the review resolves the link as `revoked`, as that kind of review must, the request is closed unapplied with the reason recorded and no `correction.resolved` is sent

#### Scenario: A correction waits for a review that confirms the link
- **WHEN** a correction request arrives through a link that was active and is now in identity review, and the review later resolves the link as `confirmed`
- **THEN** staff can accept or decline the request only after that resolution, and from then on it is handled as any request through an active link, its age still counted from its receipt

#### Scenario: A correction held on a link that is superseded during the review
- **WHEN** a correction request is held with an open identity review, and the link ends `superseded` before the review resolves
- **THEN** the request is closed unapplied with the reason recorded in openPractice, no `correction.resolved` is sent, and its work item no longer escalates, because nothing is left to decide on it

#### Scenario: The active link of an undecided correction ends
- **WHEN** a correction request arrived through an active link, and before staff decide it the EHR revokes the link as the wrong patient
- **THEN** the request is closed unapplied with the reason recorded in openPractice, staff can no longer accept or decline it, and no `correction.resolved` is sent

#### Scenario: A correction's clock runs while the review is open
- **WHEN** the work item of a correction request held with an open identity review reaches its due time before the review resolves
- **THEN** the item is raised to the owner's cover and to the controller as any other is, the review not having paused its clock, and still no one can accept or decline the request until the review resolves the link

### Requirement: EB-10 Peers admit exact EHR wire versions and schema digests
The `openpractice-ehr-patient-link` and `openpractice-ehr-clinical-facts` contracts SHALL carry a `MAJOR.MINOR` wire version. Version `1.0` is initially the only admitted version of each contract. For every peer, each side SHALL record the enabled contract name, exact version and verified canonical schema digest. Send only a version with a matching digest explicitly admitted by both peers. Except during the explicit predecessor transition below, each exchange SHALL bind the selected contract, version and actual validation schema digest to the authenticated sending and receiving peers. The sender SHALL derive that digest from the schema bytes it verified for this message. The receiver SHALL verify the authenticated selection against its per-peer admission and its own schema bytes. The binding MAY use authenticated transport metadata or an authenticated negotiation that binds the selected schema to each exchange. For a requested read the binding also SHALL tie the response to the request's admitted version and digest. The binding lives outside the closed JSON envelope. A matching MAJOR alone gives no admission.

For each existing peer, enable authenticated binding on both directions of the patient-link and clinical-facts `1.0` paths in a coordinated transition. Until both peers confirm enabled binding for a specific `1.0` pairing, an authorized transition record MAY retain that predecessor's verified exact pin through authenticated per-peer configuration. Any binding that is supplied SHALL match the authenticated peer and verified pin. Once both peers enable strict binding for the pairing, a missing binding SHALL fail admission. Clinical-facts `2.0` SHALL always require binding. An upgraded sender MAY add the binding to a queued `1.0` exchange after verifying its original schema, while keeping its original JSON bytes and message ID.

The receiver SHALL authenticate the peer, select the agreed version and digest before applying or retaining the message content, and validate the whole message under EB-03. It SHALL refuse a structurally valid version marker with an unsupported MAJOR as `unsupported_major_version`. A malformed marker, unadmitted MINOR of a supported MAJOR, missing or mismatched digest pairing, missing required authenticated binding, or invalid payload SHALL be refused as `schema_invalid`. The receiver SHALL check version and digest admission before applying an open-code fallback or keeping any payload. Refusals SHALL produce no domain effect or retention of rejected clinical content. An open value in an otherwise valid, admitted version, such as EB-15's `retraction_reason`, follows that field's documented fallback and does not admit any new wire version.

An additive change SHALL introduce a new MINOR and a newly pinned schema. A breaking change SHALL introduce a new MAJOR, a newly pinned schema and a documented migration path. Clinical-facts `2.0` SHALL use its own pin and per-peer admission. The sender SHALL continue to use mutually admitted `1.0` during transition when it can represent the required facts and retractions safely. Once both peers have verified and explicitly admitted `2.0`, a coordinated per-peer cutover SHALL select it for new messages. A failed `2.0` delivery SHALL follow the governed delivery process for that version.

**Historical fact compatibility.** Before fixing the delivery set, both peers SHALL verify that every fact still subject to correction or withdrawal can be referenced exactly under `2.0`. Include facts already delivered, facts under ended links, and facts that outstanding reads or pending `1.0` deliveries could introduce. Finish or cancel outstanding reads and serialize the final check with the freeze so no unchecked identity can enter the set. If either peer cannot prove compatibility, both SHALL defer cutover, retain the authorized `1.0` path and reconcile the affected facts under their original identities. Never round, truncate or substitute an identifier or version. Repeat the check before proceeding. After cutover, new corrections and withdrawals of compatible historical facts SHALL use `2.0` even if the facts were originally delivered under `1.0`.

Before clinical-facts cutover, both peers SHALL record the pending clinical-facts `1.0` deliveries still eligible for delivery or redrive. The sender SHALL stop creating new clinical-facts `1.0` messages for that peer when it fixes the recorded set, and SHALL queue new work for `2.0`. The receiver SHALL install the recorded set before either side enables new `2.0` traffic. Changing the admission mode or installing the recorded set SHALL require cutover authority on both peers, distinct from ordinary integration delivery credentials. Each peer SHALL verify the authenticated approval of the same record for the ordered peers, tenant and schema pair before activating it. Membership SHALL become immutable at activation. Subsequent authorized updates may only record disposition or expire an existing entry. The record SHALL bind the ordered sender and receiver identities, receiving tenant, contract, version, schema digest, message ID and expected validated content. For a retraction the content binding SHALL use the sanitized representation defined by EB-15. The record SHALL retain only the scoped identifiers and the minimum comparison data, with the integration access limits of EB-15. A previously dispatched message SHALL keep its original version, digest, envelope, payload and message ID on retry. In-flight clinical-facts `1.0` read exchanges SHALL finish or be canceled before cutover. A canceled read MAY be requested afresh under the `2.0` admission.

After clinical-facts cutover, the receiver SHALL admit clinical-facts `1.0` only for an exact match to a still-eligible entry in the recorded set. This covers queued messages it has never received. It SHALL refuse an expired or unrecorded `1.0` delivery, or one with different bound content, as `schema_invalid` with no application effects. For retractions, the bound content comparison uses the sanitized representation. Both peers SHALL keep the exact `1.0` schema available while those deliveries or replays remain eligible. Before cutover, the peers SHALL reconcile any pre-upgrade delivery that might already have applied without durable acceptance evidence. They SHALL use the original identity and known evidence to resolve it without applying effects again or assigning a new ID. Both peers SHALL record the disposition of the eligible deliveries before retiring clinical-facts `1.0` admission. Patient-link `1.0` SHALL remain admitted for new exchanges under its separate per-peer binding. Restore and upgrade SHALL preserve the cutover state and the eligibility and disposition of recorded deliveries. A restored peer SHALL verify both peers' agreement against a durable current cutover record before resuming clinical-facts exchange. A restored site snapshot alone SHALL NOT be sufficient to re-enable retired admission or replay eligibility.

#### Scenario: An unsupported major version arrives
- **WHEN** a peer sends `2.0` and the receiver supports only MAJOR 1
- **THEN** it rejects the version with `unsupported_major_version` and changes nothing

#### Scenario: An additive version was not admitted for this peer
- **WHEN** a peer admitted only for `1.0` sends `1.1`, with or without any new field
- **THEN** the receiver rejects it as `schema_invalid` and changes nothing

#### Scenario: A peer version lacks matching schema bytes
- **WHEN** the version marker is supported but the authenticated peer has no matching admitted digest or the canonical bytes fail their digest check
- **THEN** neither side uses that pairing, and an incoming message is rejected as `schema_invalid` before domain processing

#### Scenario: An existing 1.0 peer is upgraded in stages
- **WHEN** one peer still uses the predecessor's authenticated exact pin for patient-link or clinical-facts `1.0` under an agreed transition
- **THEN** an exact valid predecessor exchange remains usable during that transition
- **AND** after both peers enable binding enforcement an upgraded sender can deliver the same stored JSON and message ID with the required authenticated metadata, while an unbound delivery is refused

#### Scenario: The peer cutover has a stale clinical-facts pin
- **WHEN** two clinical-facts `2.0` requests carry identical schema-valid JSON, and the authenticated sender binds one to the admitted digest and the other to a different digest
- **THEN** the receiver can process the first under the admitted schema and rejects the second as `schema_invalid` before any payload fallback, retention or billing effect

#### Scenario: A legacy fact may need withdrawal after cutover
- **WHEN** a previously accepted fact or a fact in a pending `1.0` delivery has version `9007199254740992` or a blank identifier
- **THEN** cutover waits for reconciliation and proof that every remaining obligation is representable in `2.0`
- **AND** a new withdrawal after cutover for a compatible historical fact names its exact original identity under `2.0` and needs no fresh `1.0` delivery

#### Scenario: Only recorded legacy deliveries drain after cutover
- **WHEN** new traffic uses `2.0` and the receiver sees a recorded but previously undelivered `1.0` message, a `1.0` message with different sanitized content reusing the recorded identity, and a fresh `1.0` message ID
- **THEN** only the recorded message can apply, under its original schema and current authorization

#### Scenario: Patient-link 1.0 continues after clinical-facts cutover
- **WHEN** an authorized peer sends a fresh bound patient-link `1.0` message after clinical-facts `2.0` starts and legacy clinical-facts admission is restricted
- **THEN** the receiver evaluates it under the patient-link admission without consulting the legacy clinical-facts delivery record

#### Scenario: The response to a canceled clinical-facts read arrives during its replacement
- **WHEN** a canceled clinical-facts `1.0` read's late response arrives while its replacement bound `2.0` read is pending and eligible legacy retractions can still drain
- **THEN** the late response completes neither read and contributes no billable facts

#### Scenario: A publisher tries to amend the cutover record
- **WHEN** ordinary integration delivery credentials try to install or add a delivery to the recorded set, or one peer verifies a different record
- **THEN** installation or amendment is refused and nothing new becomes eligible

#### Scenario: Restore recovers the current admission and replay state
- **WHEN** the receiver is restored and one legacy entry has expired while another remains eligible
- **THEN** clinical-facts exchange resumes only after verification of current peer agreement, the expired entry stays refused at admission and the eligible original can drain without any repeated effect
- **AND** a restored replay of a still-admitted previously accepted retraction has no new effect

#### Scenario: An earlier delivery has no reliable acceptance evidence
- **WHEN** a pre-upgrade `1.0` withdrawal could have applied and a lost response leaves the peers without reliable acceptance evidence
- **THEN** cutover waits for reconciliation under the original identity, and the reconciliation creates no duplicate billing effects

#### Scenario: An earlier retraction is retried after cutover
- **WHEN** the peers select clinical-facts `2.0` for new messages while an earlier `1.0` retraction remains eligible for retry
- **THEN** the sender retries the original `1.0` bytes and message ID, and the receiver uses the retained `1.0` pin and the existing acceptance record through EB-15
- **AND** the peers retire `1.0` admission only after they reconcile the remaining deliveries and close eligibility for replay

#### Scenario: A pinned version gains an unrecognized field
- **WHEN** an admitted `1.0` retraction contains an extra envelope or payload field outside its canonical schema
- **THEN** it is rejected as `schema_invalid` without preserving that field or applying the retraction

### Requirement: EB-11 No direct database access across the EHR boundary
openPractice and the EHR SHALL exchange links, demographic messages and clinical facts only through the versioned contracts. Neither system SHALL read or write the other's database or tables, even when both run on the same Frappe site.

#### Scenario: Systems share a Frappe site
- **WHEN** openPractice and openChart share a Frappe site
- **THEN** openPractice exchanges data with openChart only through the versioned contracts and never touches openChart tables

### Requirement: EB-12 No PHI in logs, errors, diagnostics or rejection reasons
Logs, error messages, diagnostic bundles and every coded reason exchanged under the EHR contracts MUST NOT contain names, dates of birth, contact details, addresses, identifiers' values or clinical content. Rejections and review reasons SHALL use only the coded values of the canonical schema. Diagnostics SHALL reference messages by `message_id` and `link_id` only.

#### Scenario: A message is rejected
- **WHEN** a demographic message fails validation
- **THEN** the error log and the `rejected` acknowledgement carry the `message_id`, `link_id` and a coded reason, and no demographic value

### Requirement: EB-13 Clinical facts for charge capture come from the EHR through a FHIR R4-compatible contract
openPractice SHALL obtain the clinical facts it needs for charge capture only from the linked EHR, under the exact mutually admitted version of `openpractice-ehr-clinical-facts` (EB-10), in three forms:
- pointer-only notifications, which carry no clinical content. After a link ends, only the pointer-only retraction in EB-15 is permitted (ruling 88).
- a capability result stating whether the EHR supports billable facts.
- authenticated reads of FHIR R4-compatible resources, limited to patients with active links and the billing purpose.

The reads SHALL be limited to:
- Encounter: identifier, status, type, period, location and participating practitioners;
- Condition, encounter-diagnosis category, for diagnoses whose verification status is `confirmed` only (ruling 87): coding, rank and encounter reference;
- Procedure: coding, quantity where documented, performed time, performer and encounter reference;
- a documentation-final indicator with signer reference and signed time.

Codings SHALL carry a code system and a code, never descriptor text. openPractice MUST NOT request or store note text, medication lists, results or orders through this contract.

#### Scenario: A signed visit becomes billable
- **WHEN** the EHR notifies openPractice that an encounter's documentation is final
- **THEN** openPractice reads the encounter, its diagnoses and procedures through the contract and receives no note text

### Requirement: EB-14 Only final clinician documentation is billable
openPractice SHALL treat clinical facts as billable only when the contract marks the encounter's documentation final and names a clinician signer. Patient-reported statements MUST NOT be treated as diagnoses or procedures. A visit whose documentation is not final SHALL remain visible to staff as waiting on clinical documentation, with a clock counting down to the payer's filing deadline.

#### Scenario: Documentation is unsigned
- **WHEN** a visit occurred but its documentation is not final
- **THEN** openPractice creates no charge from EHR facts and shows the visit as waiting on clinical documentation, with the filing-deadline clock

### Requirement: EB-15 Clinical corrections flow forward, and every retraction carries a reason code that reveals no restricted act
A corrected clinical fact SHALL arrive as a new version referencing the version it supersedes. A retraction SHALL arrive as an explicit `clinical_fact.entered_in_error` notification, the contract's single retraction message, with a coded `retraction_reason` (ruling 89):
- `entered_in_error`: exactly one Condition or Procedure that was itself marked entered in error while its encounter stays published;
- `withdrawn`: every other retraction, with no reason given. That includes a diagnosis refuted or otherwise no longer `confirmed` (ruling 87), one moved to the problem list, a coding the canonical schema cannot hold, a correction delivered as a retraction after its link ended (ruling 88), and every retraction that names an Encounter, whatever its cause, together with each fact retracted with it.

No code varies with the cause of an encounter-level retraction, because a restricted act in the EHR always withdraws the whole encounter. The contract has no code for a restricted, refuted or superseded fact, so nothing in it lets openPractice infer that a restricted act exists (proposed follow-up call F-1). A retraction without a `retraction_reason` means `withdrawn` (F-3).

**Exact fact identity.** In clinical-facts `2.0`, resource pointers and returned facts SHALL use nonblank identifiers, including encounter references. Fact versions SHALL be integers from 1 through 9007199254740991 inclusive so that peers can distinguish adjacent versions. Peers SHALL preserve the exact version during decoding and comparison. A `clinical_fact.corrected` notification SHALL identify the previous versions in a nonempty `supersedes` list. The sender and receiver SHALL verify that each predecessor belongs to the corresponding corrected fact.

**Retraction target list.** In `2.0`, `resource_refs` SHALL contain every target version and `supersedes` can have no entries. Corrections retain their separate use of `supersedes`. Producers SHALL use the same target field for new `1.0` retractions. For an otherwise valid legacy `1.0` neutral retraction, including an absent or undefined reason, the receiver SHALL take the union of `resource_refs` and `supersedes`. For all retractions the receiver SHALL treat the selected targets as a set keyed by exact resource type, identifier and version. For a legacy `1.0` retraction explicitly coded `entered_in_error`, only the single pointer in `resource_refs` is a target. If `supersedes` has entries on that message the receiver SHALL raise an identifiers-only integration exception for publisher reconciliation.

openPractice SHALL apply billing effects only to facts it received for the authenticated issuer, under the same tenant and `link_id`, and for the same subject as the retraction. A target that matches neither a received fact nor an independently established pending read as described below SHALL raise an identifiers-only integration exception. A retraction's envelope alone SHALL NOT establish provenance for a target known only outside that scope.

**Withdrawal during a read.** On first acceptance, openPractice SHALL set one withdrawal guard per distinct, in-scope target version. A received fact qualifies when its stored provenance matches the authorized scope. A target absent from that scope qualifies only through a read started before the retraction whose recorded issuer, tenant, link, subject and requested fact or encounter bind the exact target to that scope. For a read that requests an encounter, the receiver SHALL use the authenticated response's encounter association to establish target membership before it applies any provisional guard. Knowledge of a matching identifier under another link or subject is insufficient. A known foreign target with no independent matching read or fact raises an exception and gets no guard. A provisional guard can suppress only a verified member of a matching read. If multiple matching reads are pending, openPractice SHALL keep the provisional guard until membership is established or all matching reads have ended without establishing membership. It SHALL contain no clinical content or reason.

The retraction, read and charge or claim release paths SHALL serialize changes to eligibility for the authorized scope and exact fact version. When a read response commits, openPractice SHALL recheck current read authorization and the withdrawal guard before it accepts facts for billing. It SHALL keep a confirmed guard effective while that exact version can still be received or used for billing in scope. An authorized final version with its own provenance and no guard can become billable. A guard SHALL NOT affect any other link, subject, issuer or tenant. On a terminal link the existing prohibition on reads applies.

openPractice SHALL treat both codes alike. For each retraction it SHALL record a dated event citing the EHR as its source, stop using every in-scope target fact for any new charge, hold any unfinalized charge built from them as work owned by a Roster entry, and, for a claim already submitted with them, make a corrected-claim or voided-claim action available to staff, who decide which applies (F-4). It SHALL drive any corrected or voided claim through its own claim workflow, and MUST NOT edit the frozen copy of a claim as submitted. For the two defined codes only, it SHALL keep the code as given and show `withdrawn` as "withdrawn by the EHR" with no reason. It MUST NOT infer, record or show a cause the code does not state. An undefined value is never kept: it SHALL appear in no record, log, diagnostic or stored copy of the message, and where openPractice keeps a copy of a received message, `withdrawn` replaces the undefined value before the copy is kept.

`retraction_reason` is an open code: an otherwise valid message in an admitted wire version may carry a schema-valid code outside the two defined values. A code openPractice does not define for that version SHALL be applied as `withdrawn`, never refused or dropped, and the retraction SHALL be recorded exactly as a `withdrawn` one, so nothing marks which retraction carried it (F-2, PROPOSED). Such a message validates against the pinned schema, so openPractice never applies a message that fails it, and EB-03 keeps no exception. Refusing the retraction would leave openPractice billing a fact the EHR has withdrawn, while `withdrawn` has the same billing effect as every other code and reveals nothing. Both schemas require exactly one Condition or Procedure in `resource_refs` for `entered_in_error`. Clinical-facts `2.0` permits no entries in `supersedes` for any retraction.

**Clinical retraction retries.** The publisher SHALL retry with the original message and `message_id` under EB-10. After authentication and exact schema validation, and before a replay lookup, openPractice SHALL verify the sender's current entitlement for the receiving tenant, billing purpose, sender role and subject. It SHALL bind the authenticated issuer to the envelope and the authoritative link record. On a revoked or superseded link it SHALL require a current pointer-only retraction entitlement for that exact historical link and subject. A denial SHALL reveal no prior outcome or prior acceptance. openPractice SHALL recheck current entitlement and current EB-10 admission at the replay disclosure decision or first-acceptance commit, whichever applies. It SHALL serialize that decision with entitlement revocation, changes to admission, and the disposition or expiry of any applicable recorded legacy entry. If the delivery is no longer authorized or eligible at that decision, openPractice SHALL withhold any stored outcome and refuse first-acceptance effects.

Within the receiving tenant, openPractice SHALL apply an accepted retraction at most once per authenticated issuer and `message_id`. For comparison, including EB-10's cutover binding, it SHALL use the validated envelope and payload with an absent or undefined reason normalized to `withdrawn`. It SHALL retain neither the original undefined code, a fingerprint of unsanitized content, nor a flag distinguishing it from `withdrawn`. A reuse of the key with a different link, subject or sanitized message SHALL be refused without applying another retraction. An authorized equivalent retry SHALL get the original outcome while it is eligible for retry or redrive. A later equivalent delivery that still passes EB-10 admission SHALL receive a coded retired outcome and have no effect. A failure at EB-10 admission ends processing before replay lookup. No retry creates an event, charge hold, claim action or aggregate count. Diagnostics SHALL carry only identifiers and a coded reason under EB-12.

openPractice SHALL commit first acceptance, its stored outcome and all effects atomically, including any withdrawal guard. It SHALL keep the minimal acceptance identity and sanitized comparison data across compaction, restore and upgrade, for as long as that authenticated issuer and contract can still deliver a message that could be applied under that identity. It SHALL retain the outcome needed for exact replay while retry or redrive is eligible. Planning SHALL coordinate outcome retention with the sender's durable delivery policy. If retention of the acceptance identity ends, an enforced boundary SHALL first make it impossible for a delivery under that identity to be applied again.

**Undefined codes are reported in aggregate (F-2, PROPOSED).** openPractice SHALL create the period's integration exception on the first successful acceptance of a retraction with an undefined code during that period. It SHALL count each independently accepted retraction with an undefined code once, in its first acceptance period. A repeat delivery, refusal or aborted transaction SHALL neither create an exception nor increase the count. The exception SHALL hold only the period and the number of such retractions: no message, patient, link, encounter or fact identifier, and not the code's value, so it cannot single out the encounters whose retractions carried the code. It SHALL be routed only to the integration operator, the person the practice names to run its EHR integration, and never to a staff work queue, a patient record or a report. It means the publisher is sending codes outside the contract. The operator checks the publisher's use of the admitted code set. A later MINOR, if applicable, may be adopted only by the explicit paired version and digest admission in EB-10. The period is a policy value, PROPOSED as one calendar day.

**Companion expectation.** The publisher, openChart under `opensoft/openChart-spec` change `define-openpractice-boundary`, SHALL send only the two defined codes until a governed MINOR version defines another, and never a code that states a cause. The publisher adopts these rules upon owner-approved alignment and explicit per-peer admission under EB-10.

**After a link ends (ruling 88).** openPractice SHALL accept and apply, as pointers only, a retraction of a fact it received under a link that has since ended `revoked` or `superseded`. This is the one exception to the active-link limit of EB-13 and of the contract's `link_id` note. openPractice SHALL request no read on such a link, and none is served.

#### Scenario: A diagnosis is corrected after the claim was sent
- **WHEN** the EHR publishes a corrected diagnosis for a visit whose claim was already submitted
- **THEN** openPractice records a dated event, keeps the submitted claim copy unchanged, and makes a corrected-claim action available

#### Scenario: A published diagnosis is refuted
- **WHEN** the EHR retracts a published diagnosis with `retraction_reason` `withdrawn` after a clinician refuted it
- **THEN** openPractice stops using that diagnosis for any new charge, makes a corrected-claim action available for a claim already sent with it, and records no cause beyond "withdrawn by the EHR"

#### Scenario: A whole encounter is withdrawn
- **WHEN** the EHR retracts an Encounter and every published Condition and Procedure on it, with `retraction_reason` `withdrawn`
- **THEN** openPractice applies the same billing effect to each, offers staff a corrected-claim or voided-claim action for any claim already sent, and draws no conclusion about why the encounter was withdrawn

#### Scenario: One procedure is marked entered in error
- **WHEN** the EHR retracts one published Procedure with `retraction_reason` `entered_in_error`, and its encounter stays published
- **THEN** openPractice stops billing that procedure, and the encounter's other facts stay billable

#### Scenario: An encounter-level retraction names a cause
- **WHEN** a retraction includes an Encounter in `resource_refs` and carries `retraction_reason` `entered_in_error`
- **THEN** it fails the canonical schema, because every encounter-level retraction carries `withdrawn`

#### Scenario: A retraction arrives after the link was revoked
- **WHEN** the EHR delivers a retraction of a fact published under a link that has since been revoked
- **THEN** openPractice accepts it as pointers only, applies it, and requests no read on that link (ruling 88)

#### Scenario: An admitted retraction carries an undefined reason code
- **WHEN** a retraction carries a well-formed reason code that openPractice does not define
- **THEN** the message validates, openPractice applies and records it exactly as a `withdrawn` retraction, bills nothing the EHR withdrew, keeps the code's value in no record, log, diagnostic or stored copy, and counts it only in that period's aggregate exception to the integration operator

#### Scenario: A 2.0 correction lacks a predecessor
- **WHEN** a `clinical_fact.corrected` notification omits `supersedes` or includes an empty list
- **THEN** the `2.0` schema rejects it before any billing effect

#### Scenario: A 2.0 fact has no exact identity
- **WHEN** a returned fact or pointer has a blank identifier or a version above 9007199254740991
- **THEN** the `2.0` schema rejects the message

#### Scenario: A malformed single-fact retraction carries extra pointers
- **WHEN** a `2.0` retraction, including one coded `entered_in_error`, carries a pointer in `supersedes`
- **THEN** the canonical schema refuses the retraction before openPractice applies any billing or audit effect

#### Scenario: A legacy neutral withdrawal lists targets in both pointer fields
- **WHEN** an admitted `1.0` retraction with reason `withdrawn`, no reason, or an undefined reason includes the same exact pointer in both lists and a second only in `supersedes`
- **THEN** the receiver applies each authorized target at most once and normalizes an absent or undefined reason to `withdrawn`

#### Scenario: A legacy single-fact retraction contains an extra pointer
- **WHEN** an admitted `1.0` retraction explicitly coded `entered_in_error` has a Condition or Procedure in `resource_refs` and another pointer in `supersedes`
- **THEN** the receiver applies the single authorized target and raises an identifiers-only exception for the extra pointer, without applying billing effects to it

#### Scenario: A 2.0 withdrawal repeats an exact target
- **WHEN** a valid `2.0` neutral message lists one fact version twice and another fact version once
- **THEN** each in-scope target gets one guard and one set of billing effects

#### Scenario: A read returns a fact after its exact version was withdrawn
- **WHEN** an authorized read starts before a matching retraction and returns the withdrawn version after first acceptance, even when the authorized pending read had not yet returned that in-scope fact at first acceptance
- **THEN** openPractice cannot create a new charge from that version, and an authorized final version with a different fact version remains eligible

#### Scenario: Provisional withdrawal guard covers multiple pending reads
- **WHEN** two matching reads are pending and the first ends without confirming the target but the second independently confirms it
- **THEN** the provisional guard survives the first response and the verified withdrawn version never becomes billable
- **AND** if every matching read ends without confirming the target, the provisional guard clears and an otherwise eligible later read does not inherit it

#### Scenario: Read authorization ends before the response commits
- **WHEN** an active authorized read returns after the link or read scope was revoked and no withdrawal guard applies
- **THEN** the result contributes no billable facts

#### Scenario: A clinical retraction is retried across aggregate periods
- **WHEN** openPractice accepts a retraction with an undefined reason and the authenticated publisher retries the same message after the period rolls over
- **THEN** openPractice returns the first outcome and keeps one dated event, one set of billing effects and one aggregate count in the first acceptance period
- **AND** the later period gets no new exception from that retry, and no message copy, replay record or diagnostic retains the undefined reason

#### Scenario: An equivalent retry gives an explicit or omitted neutral reason
- **WHEN** openPractice first accepts a retraction carrying an undefined reason and the authenticated publisher later sends otherwise identical retries with `withdrawn` and with no reason
- **THEN** each authorized retry receives the original outcome with no additional effect or aggregate count, and stored comparison data reveals no original code

#### Scenario: A replay outcome has expired
- **WHEN** the full outcome is compacted and the issuer sends an identical message and then a message with the same ID and different sanitized content
- **THEN** the receiver returns a coded retired outcome for the duplicate and refuses the conflicting reuse, with no additional event, claim effect or aggregate count

#### Scenario: Concurrent deliveries race and one attempt aborts
- **WHEN** equivalent retractions race, one attempt aborts, and the publisher retries after an ambiguous delivery
- **THEN** exactly one successful acceptance commits the replay record, the withdrawal guard, and its billing and aggregate effects

#### Scenario: The publisher's scope is revoked before replay
- **WHEN** a credential for the same issuer loses the applicable scope or cannot bind to the historical link and subject before retry
- **THEN** the receiver refuses access before using the receipt and reveals no original outcome

#### Scenario: Entitlement is revoked during retraction processing
- **WHEN** revocation takes effect after the first authorization check but before the acceptance commit or replay disclosure decision
- **THEN** openPractice commits no new effect and discloses no previous outcome

#### Scenario: A legacy retraction expires during processing
- **WHEN** a recorded clinical-facts `1.0` retraction passes initial admission and its legacy entry expires before the acceptance commit or replay disclosure decision
- **THEN** openPractice applies no effect and returns no prior outcome

#### Scenario: A publisher reuses the retraction message identifier
- **WHEN** the same authenticated issuer repeats an accepted `message_id` with a different link, subject or sanitized message
- **THEN** openPractice refuses the retry, leaves the first outcome intact and reports only identifiers and a coded cause

#### Scenario: A publisher sends an undefined code only when an encounter is withdrawn
- **WHEN** a faulty publisher sends an undefined code, such as one that states a cause, only on some Encounter retractions
- **THEN** each retraction is recorded as `withdrawn` like every other, the period's exception holds only a count, and no record, log or exception shows which encounters carried the code

#### Scenario: A retraction names another link's fact
- **WHEN** a retraction on the current link names a fact known only on another link or for another subject, with no matching provenance or pending read in the current scope
- **THEN** openPractice raises an identifiers-only exception and creates no guard or billing effect for the reference
- **AND** a later authorized read of the fact in its own scope remains governed by EB-14

### Requirement: EB-16 openPractice keeps references and submitted copies, not clinical truth
openPractice SHALL store references to EHR clinical facts, and SHALL freeze only the copies that a third party will judge, namely the claim as submitted. The EHR SHALL remain the source of truth for every clinical fact. openPractice MUST NOT present a stored copy as the current clinical record.

Before making an 837P file available for upload, openPractice SHALL freeze the redacted billing data and the PHI in separate, access-controlled records for that submission. The redacted submission record SHALL hold an opaque pointer to the exact frozen PHI snapshot. openPractice SHALL assemble the complete 837P from those records and retain the values and serialization details needed for byte-for-byte reconstruction, including the envelope control values, ordering and encoding. It SHALL record the SHA-256 digest of the outbound bytes and associate upload evidence with the same frozen submission. Authorized, audited reconstruction SHALL use the frozen records and verify the resulting file against the recorded digest.

#### Scenario: A clinical fact changes after use
- **WHEN** an EHR diagnosis is later corrected
- **THEN** openPractice shows the original as submitted and the correction separately, and overwrites neither

#### Scenario: A submitted 837P is reconstructed after changes
- **GIVEN** an 837P was uploaded from frozen billing and PHI records and its outbound digest was recorded
- **WHEN** an authorized biller reconstructs the submission after patient data has changed or the exporter has been upgraded
- **THEN** the redacted record resolves to the original frozen PHI snapshot and the reconstructed file matches the uploaded bytes and recorded digest

### Requirement: EB-17 Manual charge entry is allowed without EHR facts and is marked manual
openPractice SHALL let authorized staff enter a visit's billing codes manually in three cases:
- the practice has no linked EHR;
- the patient is linked to an EHR whose capability result reports no billable-facts support;
- the patient's link is in identity review and the visit has reached the filing threshold of EB-18.

In the third case, a signer under BAB-17, meaning a named human or, where that action type is opted in, a named AI agent identified by an openWallet ID, SHALL first record an attestation of two facts: the patient's identity for the visit was verified, and the visit's clinical documentation is final and signed by a clinician. The attestation SHALL carry provenance: the attesting actor, the time, a coded basis for the identity verification, the `link_id` under review, and the visit. EB-14 still applies, so codes MAY be entered only for documentation the attestation states is final and signed. When the signer does not attest to both facts, the system SHALL refuse the manual entry, keep the visit waiting, and raise work owned by a Roster entry. An attestation SHALL NOT confirm or change the link.

Every manual entry SHALL be marked manual and SHALL carry provenance: the actor, the time, and why EHR facts were unavailable. The system MUST NOT represent it as a signed clinical record. When the linked EHR later reports billable-facts support, new visits SHALL use EHR facts, and existing manual entries SHALL remain marked manual.

#### Scenario: Linked EHR cannot yet supply facts
- **WHEN** a patient is linked to openChart and openChart's capability result reports no billable-facts support
- **THEN** staff may enter the visit's codes manually, and the charge is marked manual, with provenance naming that reason

#### Scenario: Practice has no EHR
- **WHEN** a practice with no EHR enters codes from its own superbill
- **THEN** the charge is marked manual, with staff-entry provenance and no clinical-record status

#### Scenario: Manual entry under identity review, with attestation
- **WHEN** a visit's link is in identity review at the filing threshold, and a staff member attests that the patient's identity was verified and that the documentation is final and signed
- **THEN** the codes may be entered manually, the charge is marked manual, the attestation is recorded with its provenance, and the link stays in review

#### Scenario: The attestation is refused
- **WHEN** a staff member at the filing threshold cannot attest that the documentation is final and signed, or that the patient's identity was verified
- **THEN** the manual entry is refused, no claim is created, the visit stays waiting, and the work is raised to a Roster entry

### Requirement: EB-18 Gates that could stall a claim carry the FD-5 deadline escape
Every gate in this capability SHALL name its deadline escape, as FD-5 requires. If a link held in identity review would stall billing of a visit past the payer's filing threshold, then at that threshold the claim SHALL be released from the identity gate:
- staff are notified;
- staff may enter the charge manually under EB-17's third case, after the attestation it requires;
- the claim enters the outbound claim batch at tier 3, delay plus cancel window.

The link itself MUST NOT be confirmed automatically. Demographic holds and link creation stall no claim, because claims use openPractice's own demographics, so they need no escape.

#### Scenario: Review would cost the filing window
- **WHEN** a visit's facts are unavailable because its link is in identity review, and the filing deadline reaches the threshold
- **THEN** staff are notified, the visit may be charged manually after the EB-17 attestation and claimed at tier 3, and the link stays in review

### Requirement: EB-19 openPractice owns the administrative appointment; the EHR owns the encounter
openPractice SHALL be the system of record for the administrative appointment (ruling 31, closing R-7). The EHR SHALL own the clinical encounter and MAY keep a reference to the openPractice appointment. The 1.0 versions of both EHR contracts MUST NOT carry appointment create, update or cancel operations; appointment events SHALL be added only as a later MINOR version.

#### Scenario: Appointment sync is proposed
- **WHEN** a feature plan proposes exchanging appointment events under the 1.0 contracts
- **THEN** it is out of scope for 1.0, openPractice remains the appointment's system of record, and the exchange waits for a governed MINOR version

#### Scenario: A walk-in visit has no appointment
- **WHEN** the EHR documents an encounter that has no openPractice appointment
- **THEN** the encounter stays the EHR's record, and billing proceeds from the clinical facts without requiring an appointment

### Requirement: EB-20 Each system operates without the other
openPractice SHALL operate fully with no EHR linked, and the EHR contracts SHALL be optional for every deployment. openPractice MUST NOT require openChart. openChart's own operation without openPractice is governed by openChart's ratified `expanded-patient-intake` requirement and by `opensoft/openChart-spec` change `define-openpractice-boundary`.

#### Scenario: Deployment has no EHR
- **WHEN** an openPractice deployment configures no EHR
- **THEN** registration, scheduling, billing and accounting integration operate, and charges are entered manually

### Requirement: Status-only documentation response for the isolated handoff
For the isolated synthetic Test 14 handoff only, the system SHALL validate
`openpractice-ehr-documentation-status-1.0.schema.json` against SHA-256
`173ae7bdb56fca3a15e9a6bf4f5807417e8071158ac8ec0ef00301d2ac1cbe6d`.
This separate response leaves the EB-03 contract set unchanged for all other use.
The system SHALL check the admitted practice and office and bind the response to
the request, tenant, issuers, link, patient and encounter. The system SHALL hold
draft creation until matching final evidence is available. A final status alone
SHALL NOT replace clinical facts or authorize a charge.

#### Scenario: Explicit unsigned status
- **WHEN** a mapped encounter has an authorized clinician start and no signature
- **THEN** the practice displays the waiting message with the filing clock and creates no draft

#### Scenario: Unconfirmed status
- **WHEN** an exact authorized response is unavailable
- **THEN** the practice cannot infer an unsigned state or create a draft
