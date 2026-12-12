# openPractice-spec

The **spec leg** of the `openpractice` project: requirements, decisions and
acceptance criteria. The implementation lives in
[`opensoft/openPractice-code`](https://github.com/opensoft/openPractice-code).

**Clone the assembly root, not this repository.** This leg is mounted as a
submodule at `spec/` inside
[`opensoft/openPractice`](https://github.com/opensoft/openPractice), which
is what pins the commit of this repository that the project currently is:

```sh
git clone --recurse-submodules https://github.com/opensoft/openPractice.git
cd openPractice
make bootstrap
```

Working here directly is fine — it is an ordinary repository with an ordinary
branch. What advancing this leg does NOT do is advance the project: that is a
commit in the assembly root moving the gitlink, `contracts/spec-pin.yaml` and
any workflow `@<sha>` reference together.

Being the spec leg confers no authority over specifications. The split is
navigation; authority travels in grants, and a project that keeps spec and
code in one repository is reviewed identically.

Topic: `xf-project-openpractice`.

## Check the specifications

From the spec directory with Node.js 24, run the same checks as GitHub Actions.

```sh
npm ci --ignore-scripts
npm run check
```

[Validate specifications](.github/workflows/validate-specs.yml) runs on pull requests and pushes to `main`. It checks OpenSpec changes in strict mode, requires a checklist for each active proposal, and verifies local checklist links. The [SL-11 checklist](openspec/changes/add-onboarding-npi-lookup/tasks.md) links each scenario to its implementation and acceptance evidence. CI checks the references offline. A passing run does not establish hosted acceptance.

The contract tests compile Draft 2020-12 schemas, compare each OpenSpec contract directory with its `SHA256SUMS`, and exercise synthetic messages. Keep checksum entries alongside their files. A change to a published contract needs its own review. The staffing provider schema is validated separately and has no published checksum manifest.

### Open EB-15 question

The [clinical facts 1.0 schema](openspec/changes/define-mvp-practice-foundation/contracts/openpractice-ehr-clinical-facts-1.0.schema.json) constrains `resource_refs` for an `entered_in_error` retraction but also permits an Encounter in `supersedes`. [EB-15](openspec/changes/define-mvp-practice-foundation/specs/ehr-boundary/spec.md#scenario-an-encounter-level-retraction-names-a-cause) calls for rejection. The fixture reports this known discrepancy as a warning until the contract owners resolve the versioning question. Direct Encounter and multiple-target retractions in `resource_refs` must fail validation.
