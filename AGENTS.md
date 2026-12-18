This is the **spec leg** of openPractice (`openpractice`): requirements, decisions
and acceptance criteria.

**The project's rules are not here.** They are in the assembly root
`opensoft/openPractice`, in `AGENTS-shape.md` — read that before touching anything
that spans the legs. This leg is mounted there at `spec/`, and the other leg,
`opensoft/openPractice-code`, beside it at `../code/`, once the root is cloned with
`--recurse-submodules`.

Working here is ordinary — an ordinary repository on an ordinary branch. What
advancing this leg does NOT do is advance the project: that is ONE commit in
`opensoft/openPractice` moving the gitlink, `contracts/spec-pin.yaml` and every
workflow `@<sha>` for this leg together.

Being the spec leg confers no authority over specifications. The split is
navigation.

<!-- SPECKIT START -->
Active implementation handoff for Feature 1 is [Administrative Patient Registry](specs/002-patient-registry/plan.md). The paired code worktree owns runtime work.
<!-- SPECKIT END -->
