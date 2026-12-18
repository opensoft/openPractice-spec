# Acceptance Traceability: Administrative Patient Registry

The 76 cases below are the ratified acceptance inventory. Use the case ID to name the fixture or test in the suite identified by the [task list](tasks.md). Record observed RED, GREEN and QA run evidence during implementation. Where a case crosses a later capability boundary, this track proves the registry decision with synthetic inputs and the named owner qualifies the live effect.

[Approved registry spec](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md) · [Owner ratification](https://github.com/opensoft/openPractice-spec/blob/5e34a07951bbcebd0215270967160028fde746b3/openspec/changes/define-mvp-practice-foundation/owner-ratification.md)

| OpenSpec requirement | Ratified scenario | Feature requirement | Case and test task | Planned acceptance owner or context |
|---|---|---|---|---|
| PR-01 | [Practice operates without an EHR](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L6) | FR-001, FR-012 | `PR-01-L6` · T015 | Feature 1 standalone QA with no connected EHR. |
| PR-01 | [Clinical content is offered to the registry](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L10) | FR-001, FR-012 | `PR-01-L10` · T015 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-02 | [Gender identity differs from administrative sex](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L21) | FR-001 | `PR-02-L21` · T015 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-02 | [Optional attributes are not provided](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L25) | FR-001 | `PR-02-L25` · T015 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-02 | [A single-name patient registers](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L29) | FR-001 | `PR-02-L29` · T015 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-03 | [Patient prefers Spanish](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L36) | FR-001 | `PR-03-L36` · T015 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-03 | [Someone tries to record sexual orientation](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L40) | FR-001 | `PR-03-L40` · T015 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-04 | [Patient moves](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L47) | FR-002 | `PR-04-L47` · T016 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-04 | [A second number is marked preferred](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L51) | FR-002 | `PR-04-L51` · T016 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-05 | [Patient asks for statements at an alternate address](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L63) | FR-002, FR-004 | `PR-05-L63` · T022 | Registry restriction and review. Messaging or statement owner proves live downstream handling. |
| PR-05 | [No-voicemail flag is set](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L67) | FR-002, FR-004 | `PR-05-L67` · T022 | Registry restriction and review. Messaging or statement owner proves live downstream handling. |
| PR-06 | [A parent is guarantor for a minor](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L74) | FR-002 | `PR-06-L74` · T016 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-06 | [Guarantor changes](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L78) | FR-002 | `PR-06-L78` · T016 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-07 | [Two overlapping coverages share a priority](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L93) | FR-002 | `PR-07-L93` · T016 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-07 | [Coverage used by a claim is corrected](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L97) | FR-002 | `PR-07-L97` · T016 | Feature 1 immutable coverage-history test using a synthetic claim reference. |
| PR-07 | [Self-pay patient](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L101) | FR-002 | `PR-07-L101` · T016 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-08 | [An exact match exists](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L108) | FR-003 | `PR-08-L108` · T017 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-08 | [A near match exists](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L112) | FR-003 | `PR-08-L112` · T017 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-09 | [A client bypasses the API layer](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L119) | FR-004 | `PR-09-L119` · T006 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-10 | [Staff correct a date of birth](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L132) | FR-004, FR-011 | `PR-10-L132` · T008 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-10 | [Someone tries to alter an audit record](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L136) | FR-004, FR-011 | `PR-10-L136` · T008 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-10 | [An audit value disappears without a redaction](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L140) | FR-004, FR-011 | `PR-10-L140` · T008 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-11 | [A deceased patient's last visit is charged after deactivation](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L147) | FR-005, FR-010 | `PR-11-L147` · T038 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-11 | [Patient with an open balance is deactivated](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L151) | FR-005, FR-010 | `PR-11-L151` · T038 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-11 | [Deactivated patient returns](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L155) | FR-005, FR-010 | `PR-11-L155` · T038 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-12 | [Record created in error has no activity](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L171) | FR-006 | `PR-12-L171` · T039 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-12 | [Record has an EHR link](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L175) | FR-006 | `PR-12-L175` · T039 | Feature 1 hard-delete refusal with a synthetic historical EHR link. |
| PR-12 | [Linked activity races hard deletion](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L179) | FR-006 | `PR-12-L179` · T039 | Feature 1 commit-time hard-delete guard with controlled competing activity. |
| PR-13 | [Audit values are removed and the tombstone remains](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L188) | FR-006 | `PR-13-L188` · T040 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-13 | [A user asks whether the data is gone forever](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L192) | FR-006 | `PR-13-L192` · T040 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-13 | [Eligible erroneous patient role shares data with a guarantor role](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L196) | FR-006 | `PR-13-L196` · T040 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-13 | [An identity or activity check is indeterminate](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L200) | FR-006 | `PR-13-L200` · T039 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-14 | [Fixture review](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L207) | FR-007, FR-012 | `PR-14-L207` · T004 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A guarantor later becomes a patient](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L264) | FR-003 | `PR-15-L264` · T017 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A name and birth date match the wrong person](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L268) | FR-003 | `PR-15-L268` · T017 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A patient's mail restriction reaches her guarantor role](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L272) | FR-002, FR-004, FR-012 | `PR-15-L272` · T022 | Registry restriction and review. Messaging or statement owner proves live downstream handling. |
| PR-15 | [A staff member's own balance](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L276) | FR-011, FR-012 | `PR-15-L276` · T023 | Registry authority boundary with synthetic grant inputs. Financial or agent owner proves live enforcement. |
| PR-15 | [The staff member sponsors an agent with the grant](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L280) | FR-011, FR-012 | `PR-15-L280` · T023 | Registry authority boundary with synthetic grant inputs. Financial or agent owner proves live enforcement. |
| PR-15 | [No accountant is recorded](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L284) | FR-011, FR-012 | `PR-15-L284` · T023 | Registry authority boundary with synthetic grant inputs. Financial or agent owner proves live enforcement. |
| PR-15 | [A sole staff member decides their own patient-app proposal](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L288) | FR-011, FR-012 | `PR-15-L288` · T023 | Registry authority boundary with synthetic inputs. Patient gateway and work inbox own live act. |
| PR-15 | [The practice's owners are recorded](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L292) | FR-011 | `PR-15-L292` · T024 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [An owner ends their own owner link](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L296) | FR-011 | `PR-15-L296` · T024 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A sole owner records themselves as owner](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L300) | FR-011 | `PR-15-L300` · T024 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [An owner link is ended while an outside accountant is on the roster](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L304) | FR-011 | `PR-15-L304` · T024 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A co-owner's link is ended as recorded in error](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L308) | FR-011 | `PR-15-L308` · T024 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [The only holder of the grant, with other staff on the roster](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L312) | FR-011, FR-012 | `PR-15-L312` · T023 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A staff member confirms their own representative authority](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L316) | FR-011, FR-012 | `PR-15-L316` · T023 | Registry authority boundary with synthetic inputs. Patient gateway and work inbox own live act. |
| PR-15 | [A correct link is ended in error, then an old encounter is republished](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L320) | FR-009, FR-012 | `PR-15-L320` · T032 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-15 | [A staff parent books their child's appointment](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L324) | FR-011, FR-012 | `PR-15-L324` · T023 | Registry routine/own-record boundary. Appointment owner proves live booking. |
| PR-15 | [An AI agent joins the roster](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L328) | FR-011, FR-012 | `PR-15-L328` · T023 | Synthetic roster identity boundary. Wider actor owner proves live agent enrollment. |
| PR-15 | [One person is found twice](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L332) | FR-008, FR-011 | `PR-15-L332` · T029 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A mail restriction across linked parties](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L336) | FR-002, FR-008, FR-012 | `PR-15-L336` · T032 | Registry restriction and review. Messaging or statement owner proves live downstream handling. |
| PR-15 | [Two people linked by mistake](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L340) | FR-008, FR-009, FR-012 | `PR-15-L340` · T030 | Feature 1 scoped unlink and hold verification. Messaging owner proves live behavior. |
| PR-15 | [A second signer catches a mistaken link](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L344) | FR-008, FR-010, FR-011 | `PR-15-L344` · T031 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A correct link is ended in error while a letter is held](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L348) | FR-002, FR-009, FR-012 | `PR-15-L348` · T030, T032 | Registry restriction and review. Messaging or statement owner proves live downstream handling. |
| PR-15 | [A duplicate patient record is retired](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L352) | FR-005, FR-010, FR-012 | `PR-15-L352` · T031 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [The linked record cannot be the one retired](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L356) | FR-010 | `PR-15-L356` · T031 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [The EHR may hold two records for the person](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L360) | FR-010, FR-012 | `PR-15-L360` · T031 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-15 | [A duplicate with a future appointment](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L364) | FR-010, FR-012 | `PR-15-L364` · T031 | Synthetic appointment context. Administrative appointment owner proves live behavior. |
| PR-15 | [A duplicate with only a claim in flight](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L368) | FR-005, FR-010, FR-012 | `PR-15-L368` · T031 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-15 | [The EHR resolves its duplicate first](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L372) | FR-008, FR-012 | `PR-15-L372` · T032 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-15 | [Three parties for one staff member](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L376) | FR-003, FR-008, FR-011 | `PR-15-L376` · T029 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A staff member ends the link on their own parties](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L380) | FR-008, FR-009, FR-011 | `PR-15-L380` · T030 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A patient role refused because of the link](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L384) | FR-003, FR-008 | `PR-15-L384` · T029 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A correction for an encounter first received on the duplicate](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L388) | FR-010, FR-012 | `PR-15-L388` · T032 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-15 | [The EHR gives an old encounter a new reference](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L392) | FR-008, FR-012 | `PR-15-L392` · T032 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-15 | [A same-person link is ended](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L396) | FR-008, FR-009, FR-011 | `PR-15-L396` · T030 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [Twins linked by mistake](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L400) | FR-009, FR-012 | `PR-15-L400` · T030, T032 | Scoped split release and controlled charge hold. The revenue-cycle owner proves live finalization. |
| PR-15 | [Removing one edge leaves an alternate path](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L404) | FR-008, FR-009 | `PR-15-L404` · T030 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [An actor tries to use unlink to decide an own-record action](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L408) | FR-009, FR-011 | `PR-15-L408` · T030 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [Concurrent activity invalidates duplicate retirement](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L412) | FR-010, FR-012 | `PR-15-L412` · T031 | Feature 1 commit-time retirement guard with controlled competing activity. |
| PR-15 | [A review that would close without deciding the safeguard](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L416) | FR-009 | `PR-15-L416` · T030 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [The end-of-link review is overdue](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L420) | FR-009, FR-011 | `PR-15-L420` · T030 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A held fact reaches the filing threshold](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L424) | FR-008, FR-009, FR-012 | `PR-15-L424` · T032 | Registry decision with synthetic dependency. EHR link or revenue-cycle owner proves applicable live effect. |
| PR-15 | [A patient record is deactivated while its party is a guarantor](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L428) | FR-005 | `PR-15-L428` · T038 | Feature 1 registry acceptance with synthetic fixtures. |
| PR-15 | [A guarantor dies](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L432) | FR-005, FR-011 | `PR-15-L432` · T038 | Feature 1 registry acceptance with synthetic fixtures. |

## Additional requirement example

The [PR-15 rule on changes to one's own record](https://github.com/opensoft/openPractice-spec/blob/748903bb7c7e9de4ca7edd5d827376daae8a0901/openspec/changes/define-mvp-practice-foundation/specs/patient-registry/spec.md#L257) also has a T026 example. The bench exercised a staff member changing an assignment in which they hold a role. It verified independent named approval, stale-proposal refusal, and the accountable one-person alternative. [Protected guarantor changes](quickstart.md#protected-guarantor-changes)

## Observed evidence on the registry candidate

The ratified source has 76 scenario headings. Each scenario row above
matches its source heading, line number and requirement at `748903b`.
The [post-merge bench on code `330de38`](https://github.com/opensoft/openPractice-code/actions/runs/48022913914/job/147328230686)
passed 166 registry tests, 36 billing and X12 tests, the native Frappe
acceptance, and the staff Chromium flow. The following index connects that
run to the scoped evidence used in the T050 review.

| Scope | Observed evidence |
|---|---|
| PR-01 through PR-03 | Standalone administrative registration, independent identity fields, single-name registration and refusal of clinical or unsupported fields. The restricted payer projection used administrative sex and omitted staff-only identity. [Standalone bench](quickstart.md#standalone-registry-runtime-and-staff-smoke) · [Patient tests](https://github.com/opensoft/openPractice-code/blob/330de38c61b33ee1ae18fcb953b4a1f51f2b729e/tests/registry/test_patients.py) · [Frozen payer projection](quickstart.md#registry-identity-in-the-frozen-synthetic-colorado-837p) |
| PR-04, PR-06 and PR-07 | Dated address and preference changes, replacement of a parent guarantor with self, retained history, refused priority collisions, corrections to used coverage and self-pay. [Dated facts](quickstart.md#dated-contacts-and-coverage-evidence) · [Guarantor history](quickstart.md#dated-guarantor-assignment-and-replacement) · [Coverage tests](https://github.com/opensoft/openPractice-code/blob/330de38c61b33ee1ae18fcb953b4a1f51f2b729e/tests/registry/test_coverage.py) |
| PR-05 and PR-15 contact restrictions | Role-scoped alternate address and voicemail restrictions, held delivery without a safe destination, and signed link and split changes that preserve the applicable restrictions. Live reminders and statement delivery remain with their owning services. [Guarantor contact](quickstart.md#guarantor-instructions-and-review-of-a-held-contact) · [Linked confidentiality](quickstart.md#confidentiality-and-own-record-safeguards-across-active-links) |
| PR-08 and PR-15 party reuse | Exact, inactive and existing guarantor matches, separate registration with a coded reason, named verification on reuse, and serialized registration that keeps one patient role. [Exact search](quickstart.md#concurrent-registration-and-scoped-exact-search) · [Separate registration](quickstart.md#separate-registration-after-an-exact-patient-match) · [Verified party reuse](quickstart.md#verified-reuse-of-an-existing-guarantor) |
| PR-09 and PR-10 | Denials across Frappe Desk, resource, import and report paths. The named change and protected read were audited. A dropped audit publication held the response, and same-key retry anchored the original write exactly once. Portable verification rejected edits, missing key material and truncation. [Frappe permissions](quickstart.md#native-frappe-entry-points-and-scoped-registry-access) · [Attributed changes](quickstart.md#audited-v1-patient-api-increment) · [Audit tests](https://github.com/opensoft/openPractice-code/blob/330de38c61b33ee1ae18fcb953b4a1f51f2b729e/tests/registry/test_audit.py) |
| PR-11 through PR-13 | Dated deactivation and reactivation, eligible earlier service and retained balance, refusal with an EHR link or concurrent hold, and eligible removal that erased patient-role data and keys while preserving a separately authorized guarantor. The receipt describes backup aging. [Lifecycle](quickstart.md#ordinary-dated-deactivation-and-reactivation) · [Eligibility](quickstart.md#hard-delete-eligibility-and-the-concurrent-hold) · [Removal and receipt](quickstart.md#guarded-patient-role-removal-and-restore-record) |
| PR-14 | The pinned fixture manifest passed synthetic identity, scope and dependency checks. Published recovery also used disposable synthetic sites. [Fixture validation](quickstart.md#synthetic-fixture-manifest-and-validation) · [Published candidate recovery](security-review.md#protected-recovery-on-the-published-candidate) · [Generated roster, release and diagnostic checks](t050-fixtures.md#generated-colorado-fixtures-and-frozen-claims) · [ClaimLab given names and historical replay](t050-fixtures.md#claimlab-given-names-and-historical-replay) · [Rehearsal surnames and saved work](t050-fixtures.md#rehearsal-subscriber-surnames-and-saved-billing-work) · [Staff fixture accounts and release files](t050-fixtures.md#staff-fixture-accounts-and-release-files) |
| PR-15 authority and ownership | Independent own-record decisions, verified outside-accountant conditions and first-owner recording without gaining authority. Registry tests use synthetic financial, gateway and agent inputs. [Named authority](quickstart.md#own-coverage-review-and-outside-accountant-acknowledgement) · [Ownership](quickstart.md#factual-owner-recording-and-ordinary-endings) · [Authority tests](https://github.com/opensoft/openPractice-code/blob/330de38c61b33ee1ae18fcb953b4a1f51f2b729e/tests/registry/test_authority.py) |
| PR-15 identity links, duplicate retirement and downstream holds | Alternate paths, distinct split releases, competing writes, protected duplicate retirement, and controlled EHR, billing and gateway decisions. Live receiving-system actions retain the owners listed in the scenario rows. [Split decisions](quickstart.md#independent-disposition-of-separated-pairs) · [Retirement](quickstart.md#protected-duplicate-retirement) · [Encounter and filing holds](quickstart.md#same-date-charge-holds-and-retired-encounter-reconciliation) · [Gateway handoff](quickstart.md#controlled-duplicate-gateway-handoff) |

The [PracticeLab smoke on `330de38`](https://github.com/opensoft/openPractice-code/actions/runs/48031184590)
also passed. The browser verified the Session Desk, saved staffing demand
and attendance, self-service signup, provider invitations, existing
Keycloak access, and solo Company creation and group Company linking.
A dropped Company response was retried without a duplicate. The
[regression job](https://github.com/opensoft/openPractice-code/actions/runs/48031184590/job/147356310432)
reported 184 tests with four integration skips. Both native openHR
T-26 cases passed separately on the disposable fork at `0a54d2c`. The
float stayed pending until a submitted assignment confirmed it, another
company could not cover the gap, and the approved 09:12 arrival left
two RN-minutes short. [Browser and native openHR results](https://github.com/opensoft/openPractice-code/actions/runs/48031184590/job/147356310927)

#### PracticeLab browser acceptance on the registry candidate

The December 8, 2026, PracticeLab run built its disposable image from
exact code `f4a4b82027cd70242167a1e79e19f2886e45a0ec`. Chromium completed a
Session Desk booking through wrap-up. Staffing QA restored both saved procedures
after reload and displayed pending, confirmed and approved results. MariaDB
also passed the staffing receipt ordering and failure-state checks.

A new prospect verified their work email and created a practice without an
operator invite. The browser exercised the provider invite, existing Keycloak
sign-in, practice switching, sign-out, and request-only access for an uninvited
user. It refused a stale verification link after the domain association changed
and gave access to only one of two verified prospects claiming the same domain.

In the disposable openHR site, the solo setup created a Company, the group
linked to an existing Company, and a dropped create response retried without
a duplicate. Both native T-26 cases passed, including company isolation. The
separate regression job reported 186 tests with four integration skips and
passed the hosted session cleanup retry checks.
[Browser acceptance](https://github.com/opensoft/openPractice-code/actions/runs/48072636346/job/147499271487) ·
[Regression job](https://github.com/opensoft/openPractice-code/actions/runs/48072636346/job/147499270766) ·
[Published-image T-26 evidence](https://github.com/opensoft/openPractice-spec/blob/0d57f367288a88d04bc622cd1f222938e5179b70/openspec/changes/add-staff-scheduling-and-hr-integrations/tasks.md#native-openhr-t-26-on-the-published-registry-candidate)

The isolated evidence is ready for review under T050. The [hosted T049 rehearsal](quickstart.md#hosted-t049-rehearsal-on-the-selected-image-pair)
records both running digests. Flutter lifecycle, case denials, outbound traffic checks and named review evidence remain open. T050 retains deployed
diagnostics and the named reviewer disposition. T051 retains release
approval, lockstep pins, and promoted smoke and recovery.

## Local registry acceptance index

The [T050 test map](t050-acceptance.md) pairs the 76 case IDs above with
test locations, scope limits and isolated observations for application tree
`faf4040` and combined test tree `3671703`. See the [risk evidence](security-review.md#t050-local-registry-and-claim-evidence)
for checks that still require deployed observations or a named decision.

The [updated scenario map](t050-acceptance.md#corrected-assertion-counts-and-live-owners)
groups the 23 live obligations by owner and corrects the nested assertion
count. The [queue paging test](t050-acceptance.md#paging-and-diagnostic-evidence)
separates the packaged browser checks for PR-15-L364 and PR-15-L412 from the
pending native rerun.

The [held mail tests](t050-acceptance.md#held-mail-and-original-guarantor-assignment)
add portable resolver evidence for all six Messaging cases and a regression
for changes to an implicit guarantor assignment. The [appointment observations](t050-acceptance.md#appointment-observations-in-the-earlier-isolated-run)
identify the native checks for PR-15-L324 and PR-15-L364. The live owners
and the ratified inventory above are unchanged.

The [same-day booking regression](t050-acceptance.md#same-day-retirement-check)
covers PR-15-L364 and PR-15-L412 using the practice clock. The test changes
the scheduling inputs after the comparison. The scheduler owner still verifies
the staff actions. The [roster checks](t050-acceptance.md#own-record-routing-and-nonhuman-roster-entries)
separate registry routing from finance, gateway and enrollment evidence.

The [reissued encounter tests](t050-acceptance.md#charges-after-a-split-or-ledger-change)
cover first arrival after unlinking and recovery of unresolved charge work
after the ledger changes. The [EHR and revenue cycle evidence](t050-acceptance.md#registry-evidence-for-ehr-and-revenue-cycle-owners)
maps all nine related cases to earlier isolated observations and the
remaining owner checks.

## Test history for the registry

The [dated failures and later passing jobs](t050-audit.md#dated-registry-test-failures)
cover parts of T022–T024, T029, T030 and T047. They establish the order
of recorded outcomes for nine test-only commits. The current candidate
passed the 34 unit tests cited by the scenario map. The other 42
scenarios rely on separate HTTP, browser or caller evidence. Original
test approval and the named risk decisions remain open under T050.

The [combined local run on 1700731](t050-acceptance.md#combined-registry-and-claims-checks-on-1700731)
adds evidence for scheduled coverage corrections, preservation of frozen
claim references and claim outcomes read by authorized billers. It leaves
the hosted upgrade and release decisions unchanged.

The [review decision tests](t050-acceptance.md#coverage-and-guarantor-reviews-on-301c5b6)
connect FR-002 and FR-011 to T023, T026 and T028. They cover an independent
scheduled correction on `1700731` and rejection of stale requests on
`301c5b6`. The [isolated upgrade](quickstart.md#isolated-qa-on-535c0bf)
used `091bca7` and contributes separate evidence to SC-005.

The [registry checks on 8516d7c](t050-controls.md#registry-checks-on-8516d7c)
map all 76 case IDs to the tests on that local revision. The
[remaining live effects](t050-controls.md#live-effects-by-owner) still need
separate evidence for 23 cases. Use the
[hosted run on 535c0bf](quickstart.md#isolated-qa-on-535c0bf) for T049.

## Release and security cases

| Feature requirement or criterion | Case | Test task |
|---|---|---|
| FR-004, FR-011, FR-013, SC-002 | Setup-only, wrong-practice and revoked staff access, and raw API/Desk denial | T006, T049 |
| FR-004, FR-006, SC-002, SC-004 | Protected read and replay evidence, anchoring, truncation, isolated recovery, post-snapshot redactions, revocations and held work | T008, T040, T047 and [T048 isolated release](quickstart.md#authorized-release-of-the-isolated-restore) · [Published candidate recovery](security-review.md#protected-recovery-on-the-published-candidate) |
| FR-007, FR-012, SC-001, SC-004 | Visibly synthetic standalone install, migration and staff smoke without ERPNext, openHR or EHR installed | T004, T046 |
| FR-013, SC-005 | Durable setup binding, explicit named registrar, one verified grant receipt and denied setup-only or cross-practice access on the disposable bench | T044, [T045 locked bench](quickstart.md#offline-registrar-provisioning-on-the-migrated-setup) |
| FR-013, SC-005 | Upgrade of the exact qualified alpha.1 source, registration on the deployed alpha.2 candidate and preserved binding across migration replay | [T045 published-image reconciliation](quickstart.md#rehearsal-with-published-image-digests), [isolated shared-image rehearsal](security-review.md#shared-image-for-registry-candidate-4e9f5ca), [T049 hosted API evidence](quickstart.md#hosted-t049-rehearsal-on-the-selected-image-pair) |
| FR-004, SC-004 | Synthetic registration and record changes with diagnostic checks in Chromium, Frappe and the bench proxy | [T050 standalone diagnostics](security-review.md#synthetic-diagnostics) |
| FR-004, FR-006–FR-013, SC-002–SC-005 | Exact merged candidate on disposable Frappe, including authorization, explicit grants, attributed audit, recovery, and release safeguards | [T050 published e3d5660 review index](security-review.md#t050-review-index-for-published-candidate-e3d5660) |
| FR-004, FR-006–FR-013, SC-002–SC-004, partial SC-005 | Exact combined image in disposable services with HTTPS authorization, audit and recovery, Tenant proxy and diagnostics, and MariaDB at-rest verification. The isolated signup and registrar rehearsal contributes to SC-005. Deployed alpha.2 acceptance remains under T049. | [T050 combined candidate review index](security-review.md#t050-review-index-for-the-combined-registry-candidate), T049 |
| FR-004, FR-006–FR-013, SC-002–SC-004, partial SC-005 | Packaged Session Desk candidate `d654eb9` on disposable services. Signup, Company binding, encrypted transfer and replay passed in `cf8t`. HTTPS controls, audit, protected recovery and MariaDB encryption passed in `cf8u`. | [Isolated upgrade](quickstart.md#packaged-isolated-t049-for-the-mixed-format-session-desk-candidate) · [T050 evidence](security-review.md#t050-isolated-evidence-for-the-packaged-session-desk-candidate) |
| SC-001–SC-005 | Security sign-off, all observed acceptance, lockstep pins and exact deployed revision | T050, T051 |

## December 17 isolated registry evidence

| Requirement | Executed control | Evidence |
| --- | --- | --- |
| FR-004, FR-006, FR-011, SC-001 through SC-004 | Named grants, permission denials, expiry, audit, protected recovery, exports and data review | [Independent reviews and checksums](security-review.md#t050-evidence-for-cd36321) |
| FR-013, SC-005 | Fresh site, signup owner, exact application image, upgrade and replay, scoped registrar, Flutter and source recovery | [Running images and recovery point](quickstart.md#isolated-t049-recovery-for-cd36321) |
| P01 through P08 | Disposable signup, practice and patient isolation, clinician selection at save, session lifecycle and prelinked chart holds | [Qualification evidence](security-review.md#t050-evidence-for-cd36321) |

These references preserve the reviewed revisions. Any replacement build
requires a fresh disposition.

## Installed registry evidence for d9c7902

On December 17, 2026 Pacific, synthetic P01–P08 passed against the image
identified in [security review](security-review.md#isolated-security-and-data-review-of-d9c7902).
The [upgrade and Flutter evidence](quickstart.md#isolated-recovery-on-d9c7902)
has a separate recovery point. No assembly or release pin changed.

| Scope | Implementation and verification |
| --- | --- |
| P01–P04 | Onboarding, Keycloak, practice setup and membership. Hosted signup and invitation controls. |
| P05 | Patient registration, verified reuse, identity isolation and Flutter edits. |
| P06–P07 | Registry roster eligibility at booking, four concurrent conflicts with one winner each, 16 stale refusals and 24 audited events. |
| P08 | Session billing holds, clinical review, claim batch freeze and booked renderer checks. Paired services held the stale UI and returned 409 immediately. |
| Implementation | 276 installed tests, 963 registry and 80 billing source tests. Installed bench emitted 149 pass records. |

| Private record | SHA-256 |
| --- | --- |
| `hosted/signup-a-receipt.json` | `d92e9532ddd9f6238a177917c281a2e873eb44d8e4d0f5e049ef9145531aacb4` |
| `hosted/upgrade-a-invitation.json` | `e855bbc18ae827cc20aec349d7549f823815863aabfe3fc83cda46dd9213a0f1` |
| `hosted/patient-a-receipt.json` | `e02e75469631c05f9975a2e815ddc162049a1a87a76b8fede8e6172fac6b3615` |
| `direct.json` | `d41d1c7d3659b7bc406c110ef1d932ba1cce145ae5866add9ee24c6109792dac` |
| `session.json` | `b2c84f7a6234c2cbd35f83aee4ad40ca33b6b3af865708e5e1d2e0d88add4373` |
| `hosted/session-a-receipt.json` | `6bb2953ba18b5641f116a6f8580ab77ca040a31e4efa6f675069c03e2507e78f` |
| `hosted/chart-a-diagnosis.json` | `f02900d5c34c9dabeb3506013e445b6a3994213ce5fb7783c9db90e2555e92be` |
| `hosted/screen-a-diagnosis.json` | `c0a80a53ecc7ee023053ea77e182ea2d9ff0f0ef4434ba931a0d18622809c9fa` |
| `hosted/chart-b-receipt.json` | `ec81fb58dfb0201cf6e765bf8b68db0daf5c2d07ee2983a2daa562d8d973ea78` |
| `hosted/screen-b-receipt.json` | `804aec161c79983dfcd8bf4145b97931e8d147759676e5bef7b8f8fe13fae65b` |
| `regression.json` | `633011a966fdb872f11c596a53ee68c7bd48b13e8ee3b97a2cbaf03e4fc2a0d3` |

## T050 owner decisions for d9c7902

The [isolated reviews](security-review.md#isolated-security-and-data-review-of-d9c7902)
cover the tested digest only. [T049](quickstart.md#isolated-recovery-on-d9c7902)
is closed. **T050 closed on December 17, 2026 for the isolated synthetic
MVP only.** Brett, the release owner, approved both recommendations for
`d9c7902` at the image digest recorded in the independent reviews.

1. Brett accepted a candidate-specific exception for the [historical evidence gaps](t050-audit.md#outstanding-approval).
   The nine test-only commits across six tasks have dated failures and
   later passes. Missing approvals and implementation start times remain
   unverified. The three later reproductions concerning former guarantor
   contact, conflicting reservations and PR-15-L416 charge history remain
   retrospective. Future work still requires approved tests and recorded
   failures before implementation.
2. Brett approved the proposed deferral for each of the [23 live effects](t050-controls.md#live-effects-by-owner).
   The exercised registry boundaries satisfy the isolated scope of SC-001.
   Each live action stays disabled until its assigned service provides
   evidence and receives separate approval. No live result was inferred.

The [independent reviews](security-review.md#isolated-security-and-data-review-of-d9c7902)
cover SC-002 and SC-003 with the documented operating conditions.
The [isolated rehearsal](quickstart.md#isolated-recovery-on-d9c7902)
supports SC-004 and SC-005. T051 retains landing, hosted CI, approval,
promoted-build verification and publication. A changed build requires
fresh qualification.

The private map in `v16-native-2703d97/decision-d9c7902` resolves
76 cases and 78 task assignments to 126 references across 72 current
tests and helpers. Eight method bodies changed from the earlier map.
The current installed suite supports 37 direct checks and one audit
helper through its caller. The registry unit receipt is aggregate evidence
for the 34 mapped methods. See the worksheets for scope and limits.

| Original proposal and trace | SHA-256 |
| --- | --- |
| `T050-decisions.md` | `6d103b6a6107a2e4a76908a5fd4da4e886463ad96b9cd3db4a735ffe51c1371c` |
| `T050-history.csv` | `dc08155d93bb32a952efa6efc3c15cce86b3a72f48a6314d6e9fa59ddd76602f` |
| `T050-live-effects.csv` | `3d00cccb2265f1271c96a22b5fd57cd44707172e9fd11f3f1a84e659c2c1cb77` |
| `T050-trace.csv` | `6c77cb8ec9fe3126bb434a616900597e6ace61c5c615c27a4c4bb06937875885` |

Brett’s decisions supersede the pending statuses in the original proposal.
The completed records are in `v16-native-2703d97/t050-closed-d9c7902`.

| Approved record | SHA-256 |
| --- | --- |
| `T050-closed.md` | `9697afa25f259277b5c4324860b1c88114b5488a45093f5f14c5b7175e17a038` |
| `T050-history.csv` | `0283e9de2fa016a29ef5dae60f13f2134b7dea87026560d8c9b0ea7df8b3d636` |
| `T050-live-effects.csv` | `12d24a170aae6dfac4ffbbdf1a104b95cc4e4670acea254ef8477622554b2e96` |
