# Registry checks on 8516d7c
**Current scope** · [T050 closed for the isolated synthetic MVP on d9c7902](traceability.md#t050-owner-decisions-for-d9c7902). Earlier evidence and pending decisions below describe their recorded revisions. T051 remains on hold.
**December 15, 2026 · Local synthetic evidence for T050.** Use the case
IDs in the [registry inventory](traceability.md)
to find the requirement and assigned test task. The
[original observations](t050-acceptance.md#reading-the-scenario-table)
give the limits of each check. This index locates the tests in the code
that ran. The [live effects by owner](#live-effects-by-owner) still need
separate evidence. It includes the original 30 scenarios at `de65b80` and 46 more
in the approved registry at `748903b`.

| Input | Revision or SHA-256 |
| --- | --- |
| Private assembly used for the local checks | `8bcc684bed3c0c5904b1af1ffd122f5229ea8d26` |
| Code | `8516d7c347d2defbc94b3b2fc8bd7a97b720b325` |
| Spec used during execution | `3dd6e463a301090c3218b7c2f5422c6af0304f4d` |
| Application archive on all three Frappe 16.65.0 sites | `a933685b19a55e1f05875635a677bbcae38d006594946105bcc93419051b3093` |

The 126 references in the three test tables connect 76 scenarios to 72 distinct tests and
helpers under `tests/registry/`. Compared with the earlier map for
`091bca7`, 44 locations changed. For PR-08-L112, the older scenario table
names a single test. The current suite separates accent and punctuation
matching from the distinction between a single name and a structured name.

## What staff observed

- **Registration and matching.** The exact search found the patient and
  a separate guarantor. Changing one surname letter returned no candidates
  in either search mode. The parent relationship and both roles survived.
  Two active patients had no coverage history. Omitted gender identity and
  pronouns stayed blank.
- **Corrected date of birth.** Retrying registration kept one patient.
  Only the corrected date matched after the edit. The audit retained the
  actor and the original and corrected values. The separate HTTP check
  exercised all 13 audit comparisons twice, including the expression at
  L954 of `bench_acceptance.py` whose `assert` begins at L953.
- **Removal receipt.** In addition to the index below, Chromium ran
  `verify_patient_lifecycle_workflow` in `browser_acceptance.py` at L1401
  for PR-13-L192 and PR-13-L196. Staff saw which patient role and audit
  values were removed, why shared identity and guarantor details remained,
  and how backups expire. The dependent retained the same parent. This
  checks the revised wording at PR-13-L192 without claiming immediate
  removal from backups.

## Native checks

The full run on one disposable site recorded 38 completed calls to 37
functions in `bench_acceptance.py`. For eight helpers the earlier map relied on
their callers. Direct observations now cover the contact history, coverage
history and release, audit, service cutoff, subscriber substitution,
billing holds and nonhuman roster helpers. These results concern the
exercised paths. They do not measure application coverage.

| Line | Function in `bench_acceptance.py` | Cases |
| --- | --- | --- |
| L354 | `verify_nonhuman_roster` | `PR-15-L328` |
| L926 | `assert_audit_evidence` | `PR-10-L132`, `PR-10-L140` |
| L2822 | `check_hard_delete_eligibility` | `PR-12-L175`, `PR-12-L179`, `PR-13-L200` |
| L2941 | `check_hard_delete_removal` | `PR-12-L171`, `PR-13-L188`, `PR-13-L192`, `PR-13-L196` |
| L3537 | `check_owner_ending_review` | `PR-15-L296`, `PR-15-L304` |
| L3673 | `check_owner_error_fallback` | `PR-15-L308` |
| L3728 | `check_owner_link_changes` | `PR-15-L308` |
| L3810 | `check_owner_link_recording` | `PR-15-L292`, `PR-15-L300` |
| L4256 | `check_payer_identity_projection` | `PR-02-L21`, `PR-03-L36` |
| L4527 | `check_claim_coverage_history` | `PR-07-L97` |
| L4577 | `_verify_coverage_release` | `PR-07-L97` |
| L5165 | `check_mistaken_retirement` | `PR-15-L344` |
| L5263 | `check_duplicate_retirement` | `PR-15-L352`, `PR-15-L356`, `PR-15-L364`, `PR-15-L368`, `PR-15-L412` |
| L5383 | `check_retired_encounter_charge` | `PR-15-L388`, `PR-15-L424` |
| L5405 | `check_prior_visit_release` | `PR-11-L147`, `PR-15-L264` |
| L5464 | `_check_cutoff_and_subscriber` | `PR-11-L147`, `PR-15-L432` |
| L5564 | `_check_subscriber_substitution` | `PR-15-L268` |
| L5594 | `check_survivor_billing` | `PR-15-L352` |
| L5672 | `_verify_billing_holds` | `PR-15-L388` |
| L5738 | `check_patient_lifecycle` | `PR-11-L151`, `PR-11-L155`, `PR-15-L428`, `PR-15-L432` |
| L5893 | `check_link_boundary_effects` | `PR-15-L320`, `PR-15-L360`, `PR-15-L372`, `PR-15-L392`, `PR-15-L400`, `PR-15-L416`, `PR-15-L420`, `PR-15-L424` |
| L6115 | `check_linked_role_guard` | `PR-15-L332`, `PR-15-L376`, `PR-15-L384` |
| L6205 | `check_linked_safeguards` | `PR-15-L336`, `PR-15-L340`, `PR-15-L376`, `PR-15-L380`, `PR-15-L408` |
| L6311 | `check_safe_link_ending` | `PR-15-L348`, `PR-15-L380`, `PR-15-L396`, `PR-15-L408`, `PR-15-L420` |
| L6411 | `check_split_disposition` | `PR-15-L340`, `PR-15-L348`, `PR-15-L396`, `PR-15-L400` |
| L6580 | `check_guarantor_reuse` | `PR-15-L264` |
| L6629 | `check_confidential_communication` | `PR-05-L63`, `PR-15-L272` |
| L6790 | `check_own_coverage_review` | `PR-15-L276`, `PR-15-L284`, `PR-15-L288`, `PR-15-L312`, `PR-15-L316` |
| L6988 | `check_distinct_guarantor` | `PR-15-L268` |
| L7065 | `check_guarantor_assignment` | `PR-06-L74`, `PR-06-L78` |
| L7138 | `check_guarantor_role_read` | `PR-06-L74` |
| L7338 | `check_bound_patient` | `PR-01-L6`, `PR-15-L324` |
| L7665 | `check_registry_api` | `PR-01-L6`, `PR-02-L29`, `PR-08-L112`, `PR-10-L132` |
| L7780 | `check_native_registry_permissions` | `PR-09-L119` |
| L7875 | `check_contact_history` | `PR-04-L47` |
| L7996 | `check_coverage_history` | `PR-07-L101` |
| L8567 | `check_audit_boundary` | `PR-10-L136` |

## Browser check

| Line | Function in `browser_acceptance.py` | Cases |
| --- | --- | --- |
| L1356 | `verify_inactive_registration` | `PR-08-L108`, `PR-12-L175` |

## Unit checks

The separate Linux run at the same code revision passed all 34 mapped tests.

| File and line | Test | Cases |
| --- | --- | --- |
| `test_audit.py` L213 | `test_chain_rejects_edited_event_or_truncated_database` | `PR-10-L136` |
| `test_authority.py` L237 | `test_another_eligible_human_owns_the_review_even_if_an_accountant_exists` | `PR-15-L276` |
| `test_authority.py` L241 | `test_only_grant_holders_count_but_the_notice_evidence_keeps_everyone` | `PR-15-L312` |
| `test_authority.py` L249 | `test_missing_or_conflicted_accountant_keeps_the_act_held` | `PR-15-L284`, `PR-15-L288` |
| `test_authority.py` L260 | `test_linked_alias_and_their_sponsored_agent_do_not_supply_independence` | `PR-15-L280` |
| `test_authority.py` L281 | `test_agents_block_the_alternative_only_with_an_independent_or_unknown_sponsor` | `PR-15-L280` |
| `test_authority.py` L289 | `test_affected_representative_cannot_supply_an_independent_decision` | `PR-15-L316` |
| `test_contacts.py` L37 | `test_revised_postal_address_keeps_the_original_version_and_dates` | `PR-04-L47` |
| `test_contacts.py` L54 | `test_second_preferred_phone_splits_the_first_and_audits_both` | `PR-04-L51` |
| `test_coverage.py` L74 | `test_zero_coverage_and_day_boundaries_preserve_self_pay` | `PR-07-L101` |
| `test_coverage.py` L179 | `test_overlap_same_priority_on_boundary_is_refused_without_new_data` | `PR-07-L93` |
| `test_dependency_boundaries.py` L49 | `test_existing_charge_dates_require_two_record_owners` | `PR-15-L372` |
| `test_dependency_boundaries.py` L59 | `test_new_resource_cannot_bypass_same_date_charge` | `PR-15-L392` |
| `test_duplicate_retirement.py` L38 | `test_active_link_precedence_and_pending_withdrawal` | `PR-15-L356` |
| `test_duplicate_retirement.py` L46 | `test_conflicting_authoritative_targets_are_preserved_for_ehr_review` | `PR-15-L360` |
| `test_duplicate_retirement.py` L55 | `test_current_appointments_uncharged_visits_and_unbilled_charges_block` | `PR-15-L364`, `PR-15-L412` |
| `test_duplicate_retirement.py` L60 | `test_in_flight_claim_and_balance_can_stay_on_the_retired_record` | `PR-15-L368` |
| `test_hard_delete.py` L42 | `test_missing_unknown_malformed_or_expired_history_stops_removal` | `PR-13-L200` |
| `test_lifecycle.py` L21 | `test_reactivation_preserves_prior_inactive_service_dates` | `PR-11-L155` |
| `test_owner_links.py` L19 | `test_record_accepts_only_factual_ownership_and_provenance` | `PR-15-L292` |
| `test_patients.py` L33 | `test_exact_matching_respects_meaningful_accents_and_punctuation` | `PR-08-L112` |
| `test_patients.py` L43 | `test_same_display_text_in_single_and_structured_names_does_not_merge` | `PR-08-L112` |
| `test_patients.py` L50 | `test_single_legal_name_and_optional_reported_fields_remain_independent` | `PR-02-L29` |
| `test_patients.py` L66 | `test_optional_reported_identity_is_not_inferred_from_administrative_sex` | `PR-02-L25` |
| `test_patients.py` L94 | `test_unknown_and_clinical_fields_never_enter_demographic_projection` | `PR-01-L10`, `PR-03-L40` |
| `test_privacy.py` L23 | `test_restriction_follows_patient_to_guarantor` | `PR-15-L272` |
| `test_privacy.py` L37 | `test_inherited_flags_protect_delivery_using_only_the_recipients_alternate` | `PR-15-L336` |
| `test_privacy.py` L59 | `test_prohibitions_outrank_alternates_and_apply_only_to_their_channel` | `PR-05-L67` |
| `test_redaction.py` L77 | `test_signed_redaction_removes_patient_value_and_key_and_keeps_other_role` | `PR-13-L188`, `PR-13-L196` |
| `test_same_person.py` L32 | `test_alternate_path_survives_ending_one_edge` | `PR-15-L404` |
| `test_split_reviews.py` L44 | `test_dependency_disposition_requires_every_item_and_ready_history` | `PR-15-L416` |
| `test_split_reviews.py` L189 | `test_alternate_path_creates_no_crossing_pairs` | `PR-15-L404` |
| `test_synthetic_fixtures.py` L23 | `test_repository_manifest_passes` | `PR-14-L207` |
| `test_synthetic_fixtures.py` L26 | `test_rejects_invalid_scope_dates_audit_and_dependency_values` | `PR-14-L207` |

## Live effects by owner

The local checks cover the registry side. The designated owners still
need to verify the following effects in their own services.

| Owner or service | Cases |
| --- | --- |
| Administrative appointments | `PR-15-L324`, `PR-15-L364` |
| Agent enrollment | `PR-15-L328` |
| EHR link or revenue cycle | `PR-11-L147`, `PR-15-L320`, `PR-15-L360`, `PR-15-L368`, `PR-15-L372`, `PR-15-L388`, `PR-15-L392`, `PR-15-L424` |
| Finance or agent authorization | `PR-15-L276`, `PR-15-L280`, `PR-15-L284` |
| Messaging or statements | `PR-05-L63`, `PR-05-L67`, `PR-15-L272`, `PR-15-L336`, `PR-15-L340`, `PR-15-L348` |
| Patient gateway and work inbox | `PR-15-L288`, `PR-15-L316` |
| Revenue cycle finalization | `PR-15-L400` |

## Evidence and approvals

The first receipt maps the sources, results and separate owners. The
others record the native and browser run, registration, audit and Linux
tests in that order. The receipts are stored locally with the MVP worklist.

| Local receipt | SHA-256 |
| --- | --- |
| `split-b12-r93-scenario-evidence-8516d7c.json` | `697dea8f5075237e43e105a693ca6dcf30582c82f1c5d07e3158a3fe9bb71aaf` |
| `split-b12-op-r93-ci16-5a551d81b0.json` | `2074d546fd614734ffa8001ddf0ab924e38a2496e72e937e850e3a3cab824a8c` |
| `split-b12-op-r93n-ci16-25b2ded16b.json` | `533cc609cbe348ec93154ae13999ff172a0971bbf91901f15574c0061ea37ac1` |
| `split-b12-op-r93a-ci16-9281a7fe7f.json` | `3aab950e824fbc12f841b456d75dd47fbced9d2b34292d145fce49748d5316d7` |
| `split-b15-r91-linux-8516d7c.json` | `52023c43fbedee7f5c913a70b2a7ffc11e7f696f098cf5ce374da382e5a4cb0a` |

The [hosted rehearsal](quickstart.md#isolated-qa-on-535c0bf) used
`091bca7`. T049 still needs formal acceptance. If the release owner
selects a different image, repeat qualification on that image. The data
review, original test history and approvals, and eight risk decisions
remain open under [T050](t050-acceptance.md#remaining-acceptance-work).
T051 still requires the approved release.
