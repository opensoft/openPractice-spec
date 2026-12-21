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

## Release acceptance

The [v0.2.0 Practice MVP plan](releases/v0.2.0.md) defines eight synthetic
acceptance scenarios and the required release decisions. The schedule lives
in codeXfactory Releases.

The [v0.2.1 acceptance plan](releases/v0.2.1.md) covers MVP stabilization and the optional native openChart handoff from Test 14. It also defines [Test 17](releases/v0.2.1.md#test-17) for staff and clinician Keycloak account linking and SSO, plus an upgrade and recovery check from v0.2.0.

The [proposed roadmap](releases/portal-roadmap.md) continues with [v0.3.0 access, group scheduling and facility planning](releases/v0.3.0.md), [v0.3.1 contracts and reconciliation](releases/v0.3.1.md) and later optional EMR exchange through openHealthHub.

## Check the specifications

From the spec directory with Node.js 24, run the same checks as GitHub Actions.

```sh
npm ci --ignore-scripts
npm run check
```

[Validate specifications](.github/workflows/validate-specs.yml) runs on pull requests and pushes to `main`. It checks OpenSpec changes in strict mode, requires a checklist for each active proposal, and verifies local checklist links. The [SL-11 checklist](openspec/changes/add-onboarding-npi-lookup/tasks.md) links each scenario to its implementation and acceptance evidence. CI checks the references offline. A passing run does not establish hosted acceptance.

The contract tests compile Draft 2020-12 schemas, compare each OpenSpec contract directory with its `SHA256SUMS`, and exercise synthetic messages. Keep checksum entries alongside their files. A change to a published contract needs its own review. The staffing provider schema is validated separately and has no published checksum manifest.

### EHR retractions in clinical facts 2.0

The [2.0 schema](openspec/changes/define-mvp-practice-foundation/contracts/openpractice-ehr-clinical-facts-2.0.schema.json) makes `resource_refs` the complete target list for every retraction. Omit `supersedes` or send an empty list. A reason of `entered_in_error` requires exactly one Condition or Procedure. Corrections require at least one predecessor in `supersedes`. Both pointers and returned facts require nonblank identifiers and positive, safe integer versions.

The [1.0 schema](openspec/changes/define-mvp-practice-foundation/contracts/openpractice-ehr-clinical-facts-1.0.schema.json) retains its published bytes and accepts extra pointers. [EB-15](openspec/changes/define-mvp-practice-foundation/specs/ehr-boundary/spec.md#scenario-a-legacy-single-fact-retraction-contains-an-extra-pointer) specifies how receivers handle those pointers. Tests cover both versions. Peers continue using 1.0 until they explicitly admit 2.0 under EB-10. Patient-link stays at 1.0.
