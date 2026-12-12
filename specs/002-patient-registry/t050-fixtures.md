# T050 registry fixture inventory

**Data decision pending.** The browser patient now carries a synthetic marker
in each name field, both email addresses and all three coverage IDs. Examples
outside this check still need review. The runtime operator and security
reviewer own [R-PR-07](../../security/risk-analysis.md). Record the named data
reviewer's decision and any remaining exceptions before closing T050.

## Scope and source

The six lines in [PR-14-L207](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L204-L209)
match [the MVP baseline](https://github.com/opensoft/openPractice-spec/blob/de65b804297fc5875ca016a2aceab789e47a0412/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L193-L198)
and the local spec input tree `399c7ae4ec7259c6355e241d42a7201308053238`.
This supplements [T004 and T050](tasks.md) and the [original case map](t050-acceptance.md).

The 2026-12-12 UTC inventory used code tree `c3da5af9640f49b19336ccf2c1023c7a3e8809ef`
from local commit `6bb80aa773f864905356fd87aa7eb2b739c04f20` combined with main `82a5544feb313d789034b9d74bd57ea7fdf77d9b`.
It covers 116 files. The local index `registry-pr14-sources.json` has
SHA-256 `8af3b6c3e6667ceae32f726e6720e71ae7970b04094a595208413fa36c08f42b`. It stores source hashes, categories,
counts and line numbers. It contains no captured patient values.

| Area | Files | Inputs |
| --- | ---: | --- |
| Registry | 50 | `tests/registry/`, including the standalone JSON, bench, upgrade driver, browser, EHR doubles and Desk tests |
| Staff | 9 | `apps/registry_staff/test/` |
| Runner and instructions | 9 | `deploy/registry/` and code README |
| Billing and Session Desk | 11 | Mock openChart, roster loader, billing and frozen export modules, claim batch, session, handoff and acknowledgment tests |
| ClaimLab | 24 | Python, JSON, Markdown, HTML and JavaScript under `src/claimlab/`, including the sample claim |
| Registry requirements and examples | 13 | `specs/002-patient-registry/` and the foundation patient-registry delta in the input tree |

## Source locations for the data reviewer

All references below are relative to the code tree above. These locations
identify candidates for inspection. A marker alone cannot establish provenance.

| Input | Observation and remaining decision |
| --- | --- |
| Standalone and browser | `tests/registry/bench_acceptance.py` lines 35–44, 53–68 and 131–132 check the split browser fields and load the two-practice manifest. The manifest validator checks scopes, reserved actors, dates, display names and dependency cases. Invalid inputs in `tests/registry/test_synthetic_fixtures.py` are refusal tests. |
| EHR names | Inspect the shared given-name pair in `tests/registry/browser_ehr_link.py` lines 85, 105, 181, 194, 206 and 213, `ehr_link_fixture.py` lines 217 and 325 and `test_ehr_corrections.py` line 23. The correction at line 23 has no explicit synthetic name marker. Also check preferred-name edits in `test_ehr_publication.py` lines 71–383 and `test_ehr_resumption.py` lines 64–364. |
| Staff and practice scope | In `apps/registry_staff/test/registration_test.dart` lines 479, 840 and 849 the adjacent given name carries the marker. Check the separate family field and the email displays at lines 362, 428 and 499–588. Classify scope aliases such as `identity_reviews_test.dart` lines 101–126 separately from patient identifiers. |
| Addresses and contacts | Six PO box examples use the address format without an explicit marker in the line itself. See `tests/registry/bench_acceptance.py` lines 1244, 1453, 6045, 6430 and 6472 and `test_privacy.py` line 11. Inspect the phone entries in `browser_acceptance.py` lines 510–520 and `test_contacts.py` lines 11–12. Recovery command arguments in `deploy/registry/recovery.md` lines 19, 39, 43, 52, 63 and 74 are operator examples. |
| Fixed-format inputs | The bench now names two synthetic test constants at lines 49–50. It reuses their original wire bytes for the frozen batch and replacement exercise at lines 4456, 4497–4500 and 4627–4648. Review `src/claimlab/fixtures/sample_claim.json` lines 5–30, `src/open_practice/tests/test_billing.py` lines 23–26 and 375 and `src/open_practice/open_practice/doctype/openpractice_claim_batch/test_openpractice_claim_batch.py` lines 137 and 158. Verify generated rows separately at bench line 4750 and `src/open_practice/test_subscriber_roster.py` lines 66–80. |

The scan found 93 email occurrences, all on reserved domains, and seven
occurrences of two distinct strings shaped like Medicare beneficiary IDs.
Those counts describe source text. They include negative checks and repeated
assertions. The scan cannot verify whether an identifier was assigned or
whether an example came from a real person. It can miss assembled strings,
runtime data and unfamiliar fields. Review the generated files and diagnostic
artifacts in the controlled environment. No payer-approved roster or live
Novitasphere acceptance is implied.

## Isolated checks

- The two new tests at `tests/registry/test_synthetic_fixtures.py` lines 52 and 60 failed against `b29f3d4` because the family marker and browser validation were missing. All eight fixture tests passed after the change. The eight mutations cover missing markers, an unapproved domain and reused values. The command-line check passed the clean fixture and refused three changed fields without echoing the inputs.
- Windows passed 697 distinct Python tests and 21 Desk tests. The network-disabled Linux run passed 29 tests, adding one Unix permissions case for 698 distinct Python passes. Three live openHR tests and one live QuickBooks Time test were skipped.
- On `op-diag-b1df1ce14cd5`, the installed application tree `faf40400dd549fd42eda198ab03969d61164cd44` matched the combined source outside the two test files. Image `sha256:756d007ab422478680bdfea28c1a736c8e3841c3680c766fa09f5c8302d3beef` passed 96 HTTPS checks and the Chromium workflow, including registration, contact history, the frozen test 837P and both matching synthetic acknowledgments after reload.
- The diagnostic controls caught 39 probes across 13 categories. The HTTP and Frappe log checks passed. Frappe recorded zero Error Log entries and the proxy emitted no output to inspect. The runner removed the four containers and the temporary network.

Run the fixture checks from the code root with Python 3.12.

```sh
python -B tests/registry/bench_acceptance.py lint-fixtures
python -B -m unittest discover -s tests/registry -p test_synthetic_fixtures.py
```

Keep hosted T049, the independent data and security dispositions, T051
release approval and openChart ratification open.
