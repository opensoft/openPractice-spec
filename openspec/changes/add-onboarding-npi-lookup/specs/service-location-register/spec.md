# Service location register

## Purpose

Define organization NPI lookup and synthetic practice identifiers for New Practice.

## ADDED Requirements

### Requirement: SL-11 Distinguish CMS organization NPIs from synthetic practice identifiers

New Practice SHALL send a ten-digit organization NPI only to the CMS NPPES Registry. QA SHALL accept synthetic practice identifiers consisting of an uppercase S and ten digits, resolve them only in the QA fixture catalog, and preserve the prefix when saving. Synthetic identifiers SHALL remain outside real NPI lookup and billing.

#### Scenario: Look up the real organization
- **WHEN** a QA practice administrator enters `1992677330`
- **THEN** New Practice reports MEDS RX INC from CMS, including when the form already contains practice details

**Hosted QA pass on 2026-12-04.** On the deployed `87a819b` build, entering `1992677330` in New Practice returned **MEDS RX INC** from the live CMS NPPES Registry. The form displayed the match and kept the practice details that the administrator had already entered. [QA deployment PR #605](https://github.com/opensoft/Opensoft-Tenant/pull/605) · [CMS registry result](https://npiregistry.cms.hhs.gov/api/?version=2.1&number=1992677330)

**Hosted QA rerun after assembly PR #49.** All five PracticeLab workloads were running the deployed `606466c` image. Entering `1992677330` in New Practice returned **MEDS RX INC** from the live CMS NPPES Registry and preserved the details already entered in the form. [Assembly PR #49](https://github.com/opensoft/openPractice/pull/49) · [QA deployment PR #610](https://github.com/opensoft/Opensoft-Tenant/pull/610)

**Hosted QA rerun after assembly PR #51.** All five PracticeLab workloads still ran `606466c`. Entering `1992677330` in New Practice returned **MEDS RX INC** from the live CMS NPPES Registry, and the form preserved the details already entered. [Assembly PR #51](https://github.com/opensoft/openPractice/pull/51) · [QA deployment PR #610](https://github.com/opensoft/Opensoft-Tenant/pull/610)

**Hosted QA rerun after assembly PR #53.** All five PracticeLab workloads matched the deployed `606466c` image. The live CMS NPPES Registry returned **MEDS RX INC** for `1992677330`, and New Practice preserved the details already entered. [Assembly PR #53](https://github.com/opensoft/openPractice/pull/53) · [QA deployment PR #610](https://github.com/opensoft/Opensoft-Tenant/pull/610)

#### Scenario: Save and reload the synthetic practice
- **WHEN** a QA practice administrator enters `S1992677330` and saves the resulting synthetic practice setup
- **THEN** New Practice loads only the registered synthetic fixture and makes no CMS lookup for that identifier
- **AND** reopening New Practice displays the saved `S1992677330`

**Hosted QA pass on 2026-12-04.** On the same build, `S1992677330` loaded only the **Synthetic Brett PracticeLab T13 LLC** fixture. New Practice displayed the full `S1992677330` after save and reload. A direct database read confirmed the saved value retained the `S` prefix. [QA deployment PR #605](https://github.com/opensoft/Opensoft-Tenant/pull/605)

**Hosted QA rerun after assembly PR #49.** On `606466c`, `S1992677330` loaded only the **Synthetic Brett PracticeLab T13 LLC** fixture. The form showed the full `S1992677330` after save and browser reload, and a direct database read confirmed the stored identifier retained the `S` prefix. [Assembly PR #49](https://github.com/opensoft/openPractice/pull/49) · [QA deployment PR #610](https://github.com/opensoft/Opensoft-Tenant/pull/610)

**Hosted QA rerun after assembly PR #51.** On `606466c`, `S1992677330` loaded only the **Synthetic Brett PracticeLab T13 LLC** fixture. After save and browser reload, the form still showed `S1992677330`. A direct database read confirmed the stored value retained the `S` prefix. [Assembly PR #51](https://github.com/opensoft/openPractice/pull/51) · [QA deployment PR #610](https://github.com/opensoft/Opensoft-Tenant/pull/610)

**Hosted QA rerun after assembly PR #53.** On `606466c`, `S1992677330` loaded only the **Synthetic Brett PracticeLab T13 LLC** fixture. The form still showed `S1992677330` after save and browser reload. A direct database read confirmed that the full value, including the `S` prefix, was stored. [Assembly PR #53](https://github.com/opensoft/openPractice/pull/53) · [QA deployment PR #610](https://github.com/opensoft/Opensoft-Tenant/pull/610)

#### Scenario: Look up an unregistered synthetic identifier
- **WHEN** a QA practice administrator enters a well-formed synthetic identifier absent from the fixture catalog
- **THEN** New Practice reports no synthetic match and makes no CMS lookup

#### Scenario: Keep manual practice details
- **WHEN** a practice administrator has entered practice details manually
- **THEN** they can save with the organization NPI blank
- **AND** any subsequent lookup requires explicit confirmation before replacing existing details
