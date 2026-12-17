# T050 registry fixture inventory
**Current scope** · [T050 closed for the isolated synthetic MVP on d9c7902](traceability.md#t050-owner-decisions-for-d9c7902). Earlier evidence and pending decisions below describe their recorded revisions. T051 remains on hold.
**Earlier inventory, before the independent data decision.** The browser patient now carries a synthetic marker
in each name field, both email addresses and all three coverage IDs. Examples
outside this check still need review. The runtime operator and security
reviewer own [R-PR-07](../../security/risk-analysis.md). Record the named data
reviewer's decision and any remaining exceptions before closing T050.

## Isolated QA on 535c0bf

The [December 14 rehearsal](quickstart.md#isolated-qa-on-535c0bf) used code
`091bca7`. The [PR-14 fixture scenario](traceability.md) still needs a
named data reviewer. The inventory covers 535 source and evidence files,
including all 416 packaged Git files. The original review set grew from
137 to 143 files since `613081d`. The additional sources include changed
files outside that set. These counts overlap.

| Review area | Result and limits |
| --- | --- |
| Source examples | Two distinct test values matched the Medicare identifier pattern in three locations at `src/open_practice/tests/test_billing.py:26` and `tests/registry/bench_acceptance.py:50–51`. The pattern check cannot establish assignment or provenance. The reviewer should also inspect split name fields, including `tests/registry/site_ehr_link.py:209`, and the remaining flagged contacts, coverage examples, addresses and references. |
| Packaged web files | The 35 generated staff files and 11 other web files matched the manifest. None contained the 121 selected fixture literals or the checked Medicare identifier pattern. |
| Retained diagnostics | Of 21 files, 14 had content. The private check in `split-b12-r66-diagnostics-535c0bf.py` confirmed that the sampled HTTP log included the registration endpoint. No selected marker matched. The seven empty files and zero Frappe Error Log records supplied no samples. The check included six patient references and five current account references. Six positive controls and one negative control passed. |
| Local regressions | 19 diagnostic checks, 10 synthetic fixture checks and nine image-source checks passed without skips. These 38 checks ran locally. |

The check covered retained output from the disposable bench, site, proxy,
signup workers and test runners. It cannot clear every generated value,
earlier removed account, browser console or external diagnostic destination.
The [run receipt index](quickstart.md#isolated-qa-on-535c0bf) identifies the
private inventory `split-b12-r66-data-535c0bf.json`. It records locations
and aggregate counts without patient or account values.

### Source attribution and generated examples

A local follow-up on the same application revision checked all 535 inventoried
files against their recorded digests. The 775 matches span 664 lines in
86 files. Comparing each line with its Git attribution identified 164
revisions. Of the matched lines, 104 occur in the packaged source.

| Example on `091bca7` | Earliest occurrence found in the reviewed history | Package |
| --- | --- | --- |
| Roster constant at `src/open_practice/tests/test_billing.py:26` and `tests/registry/bench_acceptance.py:50` | `3de9d50`, ClaimLab sample at `src/claimlab/fixtures/sample_claim.json:26` | Only the Python billing test contains this value in the package. |
| Corrected constant at `tests/registry/bench_acceptance.py:51` | `e094dd2`, registry coverage tests | Outside the package. |

The fixed-value search covered 675 reachable commits and 2,327 text blobs
of selected types under `src`, `tests`, `deploy` and `apps`. Three name
examples carry the demo or synthetic marker in a different component.
Review the components separately at `tests/registry/site_ehr_link.py:209`,
`src/open_practice/frappe_session_desk.py:57` and
`src/open_practice/practicelab_smoke.py:19`.

The in-memory check evaluated the roster expressions at
`tests/registry/bench_acceptance.py:4896–4909` and loaded the CSV through
the application. The 25 generated member values were distinct and differed
from both fixed examples. All 25 appeared in the restricted snapshot and
none in the redacted billing record. With the current exporter and live
roster lookup disabled after an identity edit, reconstruction reproduced
all 8,185 bytes and the original SHA-256. The test used mock openChart
facts and rehearsal POS 60. A simulated accepted 999 returned no
individual decisions. In six independent 277CA simulations, the parser
preserved the original order and matched the rejected claims exactly.
The alternatives rejected none, the first, the thirteenth, the last,
odd positions or all 25. This exercise ran the local exporter and parser.
No file went to a payer.

The [private receipt index](quickstart.md#isolated-qa-on-535c0bf) identifies
the source map and reproduction script. Git attribution cannot establish
whether an example has ever been assigned. A named data reviewer must
confirm the source, visible marking and suitability of the examples
under PR-14. T050 remains open.

## Staff fixture accounts and release files

On December 13, 2026 UTC, the local PR-14 and R-PR-07 review covered
registry code `0426bba` to `d04df65` and integrated code `6e98f43` to
`1bf6b14`. Both paths had the same seven changed files. The app and
Flutter sources stayed unchanged.

### Seeding the isolated sites

The standalone bench, recovery and PracticeLab upgrade use the same user
helper. It marks the surname as a demo value and requires the manifest's
synthetic address format even when called directly. A Windows replay
resolved all 18 existing account inputs from the two callers and ran the
helper with mocked Frappe writes. The 13 bench and recovery accounts and
five upgrade accounts retained their addresses and settings. Five supplied
a role at insertion and one requested an API credential. Welcome emails
stayed disabled. Eight invalid inputs stopped before credential generation,
insertion or password setup.

Three new checks failed before the correction. The 21 fixture and diagnostic
checks passed on both corrected revisions. Browser and server checks caught
the surname and the full display name alone, including double encoding.
This exercise checked the inputs to user creation. The hosted upgrade
still needs real permission and session readback.

### Staff web build and upgrade rehearsal

The previous verifier accepted three local EHR preview scripts in place
of the release entry script because the generated staff files were outside
the Git source comparison. The build now checks the Flutter output and
the staged folder. Upgrade verification scans the packaged staff files too.

| Windows check | Result |
| --- | --- |
| Replayed package | The release passed with all 392 Git files matching. Each of the three preview substitutions failed. |
| Folder command | The saved 35-file release passed. All three preview folders failed. Adding a preview script beneath the release assets also stopped the check. |
| Regression tests | Three new tests failed on the previous verifier. All nine image source tests passed after correction, including split markers and the existing Windows export behavior. |
| Separate package inventory | The 427 files included 35 staff assets, ten other public files and 382 remaining files. None of 100 selected markers or the checked MBI pattern appeared in the 45 public files. The private source test `src/open_practice/tests/test_billing.py` contained the expected format-only example. |

The release entry script SHA-256 was
`180b3b110e7fa308fb416408c3ebce363910ee2a83552b5640b06040f5ef49e7`.
The package manifest SHA-256 was
`78a1e7d825c2317068ee33d13fb30bd5436b2d469d43750382a38f2e055d2dea`.
These are saved assets and temporary archives. The local check reused
the prior build and checked shell syntax. No Linux build, image pull,
hosted deployment or native site acceptance ran for this change. The
built-in check covers six known literal markers. It cannot establish
artifact provenance or detect arbitrary protected content.

### Remaining fixture decisions

The location scan of 127 selected files used integrated code tree
`1c6d172` and input spec tree `59f9723`. It found 116 literal matches for
review. The scope has grown since the earlier 117-file scan. These are
occurrences, including negative controls and mappings.

| Group | Occurrences | Review focus |
| --- | ---: | --- |
| Name fields | 2 | The deliberate refusal inputs in `test_synthetic_fixtures.py`. |
| Contact fields | 2 | Alternate phone diagnostic controls in `bench_acceptance.py`. |
| Coverage | 9 | Two local subscriber IDs, five rejection or override inputs and two mock access mappings. |
| References | 103 | 86 test scope references, seven recovery placeholders, nine NPI fields or negative controls and one generated paging reference. |

The separate format scan still found three occurrences of two MBI-shaped
examples. All 102 matched email occurrences used reserved domains. The
reviewer still checks source provenance, aliases and constrained identifiers.
R-PR-07, the eight T050 dispositions, hosted T049 and T051 remain open.

## Rehearsal subscriber surnames and saved billing work

The December 13, 2026 UTC local PR-14-L207 check covered all 25
openPractice rehearsal subscribers. The same change runs on registry
`e5f049c` to `0426bba` and integrated code `c194d97` to `6e98f43`.
New fallback surnames start with `DEMO-`. The given name remains
`EXAMPLE`. The browser and server diagnostic checks detected each new
surname alone in plain and double-encoded text without echoing its value.

| Synthetic case | Local result |
| --- | --- |
| Saved cases with no configured roster | The 25-claim batch and both Meds Rx G0008 rehearsals at POS 01 and 60 changed only in the subscriber surname. The redacted records matched. |
| Configured format-only CSV | The original and revised exports matched byte for byte. Both fallback names and a stale roster digest failed validation. |
| Frozen pairs | The revised build reconstructed all four original files with live subscriber lookup and the current exporter disabled. All original SHA-256 values matched. Each original and new file correlated with its simulated 999 and 277CA. |
| Linked batch frozen before an upload | Replaying the prior journal preserved the original bytes through the first simulated upload and both reports. A withdrawn link or changed identity prevented the first upload. An already recorded upload kept its history. |
| Diagnosis comparison | An unchanged, active link compared against the original roster. Missing batch membership, a different name or a revoked link made the comparison unavailable. |
| Filing queue | Prior work kept the original cancellation window and released once on the original roster. A change between editions in either direction stopped release. |

The synthetic Desk stores the edition in the charge and batch commitments.
The filing workflow keeps it with the encrypted review. The previous commitment
and original journal format identify prior work. Operators must review and
stage a fresh case for unfrozen linked charges approved under the old edition.
Changing both the roster and patient together cannot transfer approval.
These rules apply to the isolated mock workflows only.

| File | Original SHA-256 |
| --- | --- |
| 25-claim rehearsal | `a8a021ed5c5b9317442a6e861effc5c764c205c5e36f9c64b253cfe0462c8b27` |
| Meds Rx POS 01 | `6316a113979ea39950ddec9778a3a3d6b800a1a35dc18725a552f553a9839588` |
| Meds Rx POS 60 | `e89a7791684cbbf87767302944aa13c0750ce502833f83ef84fa0505fa386f2d` |
| Format-only CSV | `7a5d34980e5d1f90c1f6eda9b4ccdd97dd0a9f975c07fd9f3f168812bfa99000` |

The named reviewer still assesses fixture exceptions and fixed-format
identifiers under R-PR-07. This local run leaves hosted T049, release
approval, the payer-approved roster, actual POS, portal submission and
payer acknowledgments pending.

## ClaimLab given names and historical replay

The local PR-14-L207 follow-up on December 13, 2026 UTC covered the
[previously unmarked given names](#diagnostic-controls-and-fixture-review).
The registry change from `5f0b72b` to `e5f049c` and the integrated change
from `8d293df` to `c194d97` have the same seven-file diff under
`src/claimlab`. Each new given name begins with `DEMO-`. The sandbox
also recognizes each original synthetic member's previous given name
when the member ID, surname and birth date match.

| Local check | Observed result |
| --- | --- |
| Sample, roster, 25-claim example and varied member | All four checks failed on both prior trees with the new assertions. All four passed after the generator, sample and simulator changes. |
| Original roster | `test_sandbox.py` checks the SHA-256 of the 260 original demographic rows and replays each member. A deliberate name change that the sample tests missed failed this check. |
| Seed 837 corpus and six sandbox examples | The comparison found 35,045 changed subscriber given names in 367 files. All other bytes matched. The new simulator verified both sets of 361 corpus files against their respective original manifests. All six examples kept the same simulated outcomes. |
| Demographic comparisons | Both name forms passed for each of 260 members. All 2,080 variations with a changed given name, repeated prefix, changed surname or changed date of birth returned the demographic mismatch code. |

The 35,000 bulk claims produced 24,500 simulated acceptances and 10,500
rejections. The 15 regression claims produced five acceptances, four
rejections and six blocked claims. The JSON sample has its own assertion
in `test_x837p.py` and is separate from the 367 files above.

| Evidence | SHA-256 |
| --- | --- |
| Original roster rows in `test_original_260_member_roster_still_replays` | `43e4bfe736aaca21a5af426dbd64d9ed3002099a316d02a7935af866da04b02e` |
| Original seed 837 manifest | `3e5ef08f063407384a097a84cafd3d2561c11a0a7ed18353f0fa81ce9c4906ae` |
| Revised seed 837 manifest | `8e328839bc108c47f09315327e1c1230944d03f34e8ed2bc5659bbac690a82f1` |

The change leaves the frozen claim implementation and Novitas roster loader unchanged.
The named data reviewer still assesses the earlier examples, generated
format-only identifiers and the remaining fixture exceptions. R-PR-07,
the hosted upgrade and the release decision remain open. The simulations
provide no evidence of payer approval, upload or actual acknowledgments.

## Late denial with a loaded record

On December 12, 2026, Chromium 159.0.8154.6 ran the registry release web
build with synthetic API responses. It loaded a patient, a saved email
address and a member ID, then entered a revised email. The driver held the
write response until the selected navigation had finished.

| Scenario | Observed on `a7b960b` |
| --- | --- |
| HTTP 401 or 403 with editor open | The denied edit and record cleared. Back offered sign-in. |
| HTTP 401 or 403 after Back | The workspace removed the selected patient and search controls. |
| HTTP 403 after reopening the record | The replacement record closed and sign-in was required. |
| Cancel edit, then switch office | Cancel restored the saved email. The office change cleared the patient. |
| Back with an unsaved edit, then switch office | The new office offered an empty search. Neither office-switch case sent a write. |

On `11492cd` the same two late denials left the patient selected, and the
reopened record retained email and coverage after the third denial. The
corrected build checked visible text, titles, accessibility labels and
form values for the synthetic markers. Each case also checked browser
storage with service workers disabled. These checks cannot establish
whether a deployed server enforces a grant revocation.

Flutter analysis and 57 tests passed, including a delayed read denial
after leaving both a lifecycle review and its record. Both the local
code tree and its integration preview passed 745 distinct Python and
21 Desk tests. Five environment-dependent tests were skipped per tree.
The test driver at `2af457b` waits for Flutter focus before typing and
keeps the autofill check. Its combined tree `8c8a101` differs from
`a7b960b` only in `tests/registry/browser_acceptance.py`. All seven cases
and the same Python and Desk suites passed with this driver.
The synthetic chart preview passed at 360 and 1,100 pixels against the
earlier `748903b` schema. See [native evidence](security-review.md#late-access-loss-and-retirement-approval).

| Local evidence | SHA-256 |
| --- | --- |
| `ui-before-record-loss-11492cd.json` | `8ce7f97a42fcd7cfb65ff84463877b8eace9c8010e37ecd9a59bfd08b5aee8f7` |
| `ui-record-loss-a7b960b.json` | `8969ac0ef1b20ebab5358b247464b96de3add317af37afa25d94f35516c541bf` |
| `registry-replay-a7b960b.json` | `4e8a49004a578bb4a6afe1dd129cf3370519dc34d92d97fb31b2f11c686c204e` |
| `ehr-privacy-a7b960b.json` | `d9eaf5338bccf370f9c9c6176bc577028d23ac1555ffe824223afa327f2a6ee9` |
| `ui-field-entry-a7b960b.json` | `4b2a993eb8f5a90a0cfc741636602d2b966fb761dd634636ee41cba0cda0c35c` |
| `registry-8c8a101.json` | `763a203c0032390ed7c61c06431ff43b2c3556e71c830c5ebd4abc21eaee12b0` |

## Browser inputs after access loss

On December 12, 2026, the local check used Chromium 159.0.8154.6 and the
release web build from combined tree
`11492cdd60d1ae40211166087881fdc9f850919d` (`3a999c7` with `82a5544`).
The synthetic staff context and search succeeded. The next patient read
returned HTTP 401 in one case and 403 in the other. On the previous build
(`55ae90d`), three hidden autofill inputs retained given name, family name
and date of birth after each denial and again after Back.

With the fix, neither denial nor Back exposed the tested values in visible
text, accessibility labels, titles, inputs or text areas. Search stayed
disabled on return. The test inspected local and session storage, IndexedDB
and Cache Storage with service workers blocked. It used intercepted responses
and did not exercise live authorization, an already open record or an unsaved
edit. See [registry error handling](security-review.md#registry-error-handling-and-browser-privacy).

The 27-row queue check covered two pages, three invalid paging cases and
loss of an assignment. Six injected browser diagnostics were detected.
The queue run inspected 92 URL observations and 19 diagnostic fields with
no unreadable fields. Synthetic openChart comparison, correction, delivery
holds and reload passed at widths of 360 and 1,100 pixels. The fixture used
the earlier `748903b` contract. OpenChart ratification remains pending.

Flutter 3.50.1 analysis was clean and 51 tests passed. The local verifier
checked 31 input files, 35 web assets and the staged package of 383 app
files plus web assets and packaging files. No container image or hosted
acceptance is claimed. The local evidence set includes the following files.

| Evidence | SHA-256 |
| --- | --- |
| `before-autofill-55ae90d.json` | `5009db5c754bc347a2c50673514d23520d337ce1814d9a61bf12646e9fd68bf0` |
| `ui-access-loss-11492cd.json` | `018d505ba589d6323e491d87fa9b0b3d2d16e9f7904857922ee5198042822de8` |
| `ui-diagnostics-11492cd.json` | `57ba7319481ca8c46025a8499d88a107f56fbcb2bcc32537cecebb463defd7dc` |
| `ehr-privacy-11492cd.json` | `e42aacafb30f41efa38a00b84f73ad3c54b90470cf86c8c43fbdbe3d312b5823` |
| `registry-privacy-11492cd.json` | `4936be8f8278f29c5bb6be4958fff2c90fcbb3025b66d37b36e6bfe755c2e7d9` |
| `verify-registry-privacy-11492cd.py` | `aa6d700f20e9c3e16be56c139988effe43daad4814964a64ec2fd98e725ea7b8` |

## Session Desk and registry identity checks

On 2026-12-12, local code `d566f19892ae6b9706fe3e069c7ddfec3fc64ce7`
combined with `82a5544` as tree `23c3a5a079e381f4dcc29b751c3ff3ab5758c9d6`.
The tests exercise the standalone Session Desk on loopback. The registry
identity parser, booking service and exporter were unchanged.

| Check | Evidence |
| --- | --- |
| Ten booking inputs | In `src/open_practice/tests/test_session_desk.py:38` the helper returns a new record for each input. Both names have a marker. The missing-last-name refusal still omits that field. With the new checks on the previous tree, both saved fields failed the marker check. |
| Persistence and retry | In a disposable Linux copy, the five Desk tests sent 11 successful booking requests including five retries. Eight requests supplied new-patient data that matched on reopening the database. Individual, home and group paths ran. Ten rejected requests left both tables' projected records unchanged. The group header withheld individual details. |
| Exact match | `tests/registry/test_patients.py:22–50` preserves display spelling and compares normalized first given name and family name. The unmarked given name failed the new assertion on the previous tree. Accents and punctuation remain significant. Single and structured names with identical display text have different match keys. These two comparison cases replace the older combined test cited in PR-08-L112. |
| Billing address | The accepted synthetic street contains the word box. The previous street failed the new marker expectation. All eight post-office and lockbox variants still failed address validation. The historical frozen address still reproduced its original bytes and digest. See `src/open_practice/tests/test_billing.py:195–217`. |
| Other roles | `test_coverage.py:90` uses a distinct marked secondary member. `test_filing_review.py:180` uses a marked changed surname. The tests still choose the original primary versions and reconstruct the already released claim after the live edit. |

The [execution checks](t050-acceptance.md#scenario-execution-and-final-removal-receipt)
use the later combined tree `179bd31559f8a4554d76163b2ad371d96400d59f`.
Scanning its 117 scoped paths against spec tree `d631fea` identified
100 literal occurrences for classification, down from 117. There are ten name fields, seven coverage
references, and the same 83 scope, recovery and NPI references. The name
fields include three generated or demo values, one site user, four clinical
or filing examples and two intentionally unmarked inputs. Two coverage values
are generated and five are override or refusal inputs. There are no remaining
unmarked street-address literals found by this scan. The three occurrences of two
identifier-shaped constants remain for the data reviewer. Provenance still requires independent review.

All 418 package files matched their expected hashes before and after
applying the test changes to a disposable copy. Five frozen examples retained their bytes and digests.
The roster reader rejected all 285 locally generated IDs. The image itself,
the hosted site and all release decisions remain unchanged.

## ClaimLab example and generated subscribers

The 2026-12-12 local PR-14 and EB-16 checks used code `0a28a4547566358df517788b25280bd92ee57789`
combined with `82a5544` as tree `d2fa1830f76d49a872a156338e69bbcdeee46770`.
The source inventory used spec input tree `aa94a91d6907ba61d889a9fa5c83ed43b63ea514`.
Only the CLI sample, its README and three test files changed. The exporter,
roster loader, production settings and prior frozen format were unchanged.

| Check | Local result |
| --- | --- |
| Bundled example | The new check at `src/claimlab/test_x837p.py:24` failed against `385c43c`. The example now uses the first ClaimLab demo subscriber in `src/claimlab/synthetic.py`, example addresses and a test contact. CLI build and generic validation passed with ISA15 set to T. The sample has a generic receiver. |
| Separate rosters | All 260 ClaimLab members passed the local claim simulator. The openPractice rehearsal uses 25 different IDs. With the site configuration stubbed, `src/open_practice/site.py:20` and the actual CSV reader refused all 285 IDs individually even with matching file digests. Unknown mode, missing approval, missing file, stale file and stale case also stopped processing. The configured reference and digest bind bytes to a local decision. They cannot verify who authorized it. |
| Frozen pairs | The previous and revised CLI samples, 260-member simulation, 25-case mock chart rehearsal and Meds Rx flu example each reconstructed from two serialized records with the exporter disabled. All five matched their own original bytes and SHA-256. No subscriber ID appeared in the redacted records. The flu example used a local format-only CSV, G0008 and Z23. Replacement of the CSV invalidated the old case approval. Removal of the CSV and clearing the live rows left the original submission reproducible. See also `src/open_practice/tests/test_billing.py:155`. |
| Package | The read-only `faf4040` image and a temporary copy with the five candidate files were checked against 418 expected hashes each, before and after the tests. The base image was unchanged. Of the five old identifier-shaped literals in three packaged sources, one remains at `src/open_practice/tests/test_billing.py:24`. The Frappe test now imports that format-only constant. None of the 56 selected markers appeared in the 45 public files. The disposable container had no network and was removed. |
| Regression | 716 distinct Python passes on Windows, 29 on Linux with one additional permissions test, 717 distinct overall. All 21 Desk tests passed. Three live openHR tests and one live QuickBooks Time test were skipped. This run did not repeat the Frappe site lifecycle test. |

### Source classifications for independent review

The scan covered 117 paths. The following 117 literal matches are separate
from the three identifier-shaped constants found across the full source set.
Counts describe locations and uses. They cannot prove that a number is
unassigned or that a test value has no connection to a person.

| Fields | Uses to examine |
| --- | --- |
| 25 name fields | Three demo or generated fields, ten Session Desk booking inputs, one bench user, five clinical or filing inputs, four normalization checks and two deliberately unmarked inputs. Review split fields in `test_session_desk.py:566–759`, `test_patients.py:15–65` and `test_filing_review.py:180` even when an adjacent field carries a marker. |
| Eight coverage fields | Two generated IDs, five ignored or refused inputs and one secondary coverage example in `test_coverage.py:90`. |
| One address | `test_billing.py:205` accepts a street containing the word box after rejecting PO boxes. Preserve that distinction when marking the address. |
| 83 references | 67 scope references, seven recovery arguments and nine NPI fields. Review format-constrained values separately from opaque test aliases. |
| Fixed-format constants | Two in `tests/registry/bench_acceptance.py:49–50` and one in the packaged billing tests. These three literals represent two distinct strings. The 93 email matches used reserved domains. |

The local replay exercised the serializer and loader. It does not establish
site authorization, an audited read, payer approval, an upload or a correlated
999 and 277CA. Keep the named data and security decisions, hosted T049, T051,
openChart ratification, the confirmed POS and the approved test roster open.

## EHR correction and alternate contacts

On 2026-12-12 UTC the local follow-up tested code commit `385c43c8c7a23daa6605d5b90801d8a168672039`
combined with `82a5544` as tree `56405257d83e9f386a7e1854d8e67c5c9f8b469f`.
The comparison used spec input tree `ba1fe2a95bea2743186b0ac54d7eb352106073ad`.
The twelve changed files are test inputs and assertions. The EHR wire contract,
the registry application and the deployed site were unchanged.

| Check | Evidence |
| --- | --- |
| Registry snapshot and pending correction | In `tests/registry/test_ehr_corrections.py` line 69, the same test failed against `c3da5af` for the current name, requested name and alternate postal address. It passed on the new tree. The two given names remain separate. The family name changes only on approval. Line 95 verifies replay, the approved snapshot, its request reference and the decision. |
| Name comparison | `tests/registry/ehr_link_fixture.py` line 23 supplies fresh fields. The peer retains an independent display string. `test_ehr_link.py` lines 108 and 115 preserve full-width, case, whitespace and accent normalization, explicit confirmation and single-name projection. Preferred names in the publication and resumption cases now carry visible markers. |
| Staff preview | At 360 and 1100 pixels, Chromium passed comparison, cancel, stale confirmation refusal and a single signed link. It recovered delivery alerts, resumed date-of-birth review, refused stale approval, showed the corrected name after reload, preserved the coded decline and hid the held proposal. See `tests/registry/browser_ehr_link.py` lines 66, 117 and 179. The preview intercepted requests with a synthetic peer and SQLite. It used the patient-link schema at `748903b` with SHA-256 `82d87592de7101a5aa0ac4a4c926a4c5ebced906f48508ca4961685905f600a3`. |
| Staff build | Locked Flutter 3.50.1 at `ae9b586f34a8443573f82ef57c3bf914a908cbf7` passed offline dependency resolution, analysis and all 45 widget tests. The EHR preview JavaScript SHA-256 was `4ee0f8dbea258db2c266edf6312ee923841a29abb19768aa8e0538af9c6cb12d`. |
| Registry bench | Disposable site `op-diag-1ab526dc8128` passed 96 HTTPS checks and the full staff browser workflow, including the frozen test 837P and two matching simulated responses after reload. All 39 marker probes detected their inputs. Frappe recorded zero Error Log entries. The proxy emitted zero bytes. All four containers and the temporary network were removed. |
| Combined suites | Windows passed 698 distinct Python tests and 21 Desk tests. Of 29 Linux tests, the Unix permission case added one distinct pass, for 699 in total. The four live provider tests remain skipped. |

### Inventory and package readback

The local index `registry-ehr-sources.json` covers 117 files including this
record at its previous revision. Its SHA-256 is
`6448449ab60d33d4c1579940aa3931bcf57782640d3bf7b63a3a77c1d85bd71f`. Across the twelve changed files, all 67 email
occurrences and 16 PO box occurrences carry a marker. These counts include
assertions. The other PO box references are the physical-address refusal in
`src/open_practice/tests/test_billing.py` line 178, the facility mailing example
in `test_session_desk.py` line 428 and the previous report's prose.

The isolated image `sha256:756d007ab422478680bdfea28c1a736c8e3841c3680c766fa09f5c8302d3beef`
matched the expected hashes of 383 application files and 35 rebuilt staff
assets in a read-only container without network access. The check covered
`pyproject.toml`, `src/open_practice` and `src/claimlab`. A literal scan
of the matching bytes found none of the 56 selected fixture values or
beneficiary-ID patterns in the 35 staff assets and ten other files under
`src/open_practice/public/`. The same test identifier occurred five times
across three packaged source files.

- `src/claimlab/fixtures/sample_claim.json` line 26
- `src/open_practice/tests/test_billing.py` lines 26 and 375
- `src/open_practice/open_practice/doctype/openpractice_claim_batch/test_openpractice_claim_batch.py` lines 137 and 158

Review those embedded examples and the generated roster separately. File
placement does not establish route-level access or prove non-assignment of
any value. The same scan reduced person-field matches needing classification from 64 to
26 and address-field matches from eight to two. The remaining name matches
comprise 12 registry, 11 Session Desk or billing and three ClaimLab examples.
Both address matches are in the billing and ClaimLab sources. The list
includes deliberate invalid inputs. Separately review the eight coverage,
one contact and 83 reference matches in the index. The independent
data and security decisions, live openChart acceptance and hosted T049 remain
open. The sections below describe the earlier tree.

## Original scope and source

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

## Original source locations for the data reviewer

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

## Original isolated checks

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

## Generated Colorado fixtures and frozen claims

**PR-14-L207, FR-007 and FR-012.** On December 12, 2026 the local review
covered `3192116..1b1069c` and the identical four-file diff on the combined
candidate `a85a668..9587076`. The combined code tree was
`8dc883a4294b446c5743f1aaf3d6fd50b48723c9`. The tests used synthetic data
and no external payer. The independent data and security decisions remain open.

### Roster integrity before freeze

Two regression tests in `src/open_practice/tests/test_billing.py` failed
on the prior implementation. A caller could change a subscriber after
the CSV digest was checked. A second export then contained a different address under the same
approval digest. The roster representation also included the member ID.
The test exposed a risk to a new export. It did not alter a frozen submission.

`ApprovedSyntheticRoster` now copies and protects both levels of the mapping
and omits the rows from its representation. Changing the constructor input
had no effect. The getter, nested row and outer mapping rejected edits.
The [approval rules](contracts/registry-api.md#registry-identity-in-a-synthetic-payer-export) still apply to a new
CSV. A missing digest, a changed CSV under the old digest and a stale case
under a replacement digest all blocked the corresponding action.

Five synthetic files covered 29 claims. Four single-claim G0008 and Z23 cases
exercised two place-of-service examples and a roster correction. The other
file used 25 rehearsal subscribers. Reconstruction from the frozen pair after
source edits matched every original byte and SHA-256 digest with the current
segment builder disabled. The redacted record concealed the sensitive values
in all 209 checked segments. The Meds Rx place of service remains unconfirmed.

### Diagnostic controls and fixture review

The 121-file source inventory contained 125 review entries. All still mapped
to the same text after the four-file change. Three literal occurrences
represented two distinct Medicare-format test IDs. The Colorado batch builder
in `tests/registry/bench_acceptance.py` at line 4820 generated 25 more at
runtime. Format checks alone cannot establish approval or provenance.

The original scanner missed 332 of 344 targeted probes. After correction it
rejected all 1,396 expanded probes covering 349 values in plain, URL-encoded,
twice URL-encoded and escaped forms without echoing them. The tests in
`tests/registry/test_registry_diagnostics.py` exercise both scans, including
guarantor dates and shorter rehearsal IDs.

The offline comparison checked 35,046 subscriber occurrences across 361
corpus files, six sandbox examples and one sample. All matched the synthetic
generator or its intentional error cases. The private roster loader refused
all 286 local rehearsal IDs. Eight of the 385 packaged source files contained
expected markers. None of the 35 rebuilt browser assets matched the searched
values. A named reviewer still needs to assess split given names that lack
their own marker, fixed-format identifiers and the earlier examples.

### Isolated execution

Run `cfac` used combined revision `f42ca06`. The installed package passed the
101 baseline checks and two additional native query checks. The record
contains 106 pass markers. Two cover tracing and one confirms both new
roster tests. The observer reached 521 assertion locations in 39 mapped
functions. Only the diagnostic tests and acceptance harness changed
afterward. The same 385 source files and 35 browser assets matched in
both isolated runs.

Run `cfae` used combined revision `9587076` with the corrected scanner in
both the Chromium and server tests. All 108 expected checks passed. Desk
downloaded the frozen test file and retained both matching simulated
acknowledgments after reload. The mixed 277CA showed 24 accepted claims and
one rejection. Revoking Billing Evidence kept the
batch readable and denied access to the results.

Chromium collected 1,247 request and navigation entries with no unreadable
arguments. All 18 handoff controls fired. The scan covered one HTTP source,
seven bench logs and three site logs. Proxy errors and Frappe Error Log had
no entries to inspect. The scan covers only the sampled channels and values.

These results leave hosted T049, all eight T050 risk decisions, T051 release
approval and openChart ratification pending. No Novitasphere upload or payer
acknowledgment occurred.

| Local evidence | SHA-256 |
| --- | --- |
| `roster-evidence-1b1069c.json` | `be3ab32fcfd7d3affc64b92706e1e771811197f4b97a932a1430a19393c30c2b` |
| `roster-replay-1b1069c.py` | `11d0982ac0d8704a9f690a96b3cd1ff25b72ff721b67438a1baf9d54100c19e9` |
| `t050-r8-compared.json` | `1b90036c0651f1231fc8962275fc7ed5c6349dcc5cf2a1f67d9ce7247a45b410` |
| `browser-r6-compared.json` | `dd1db7727930e6386d35b76dc8c1e21b399a1d3dadfbaa2a7cdd427933faa8bc` |
