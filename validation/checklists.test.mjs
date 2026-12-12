import assert from "node:assert/strict";
import { globSync, readFileSync, statSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { before, test } from "node:test";

const changes = "openspec/changes";
const proposals = globSync(changes + "/*/proposal.md");
before(() => assert.ok(proposals.length > 0, "No OpenSpec proposals found"));

function headingId(heading) {
  return heading.replace(/^#{1,6} /, "").trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, "").replaceAll(" ", "-");
}

function hasAnchor(text, anchor) {
  const lines = text.split(/\r?\n/);
  if (lines.at(-1) === "") lines.pop();
  const range = /^L([1-9]\d*)(?:-L([1-9]\d*))?$/.exec(anchor);
  if (range) {
    const first = Number(range[1]);
    const last = Number(range[2] ?? range[1]);
    return first <= last && last <= lines.length;
  }
  return lines.some(line => /^#{1,6} /.test(line) && headingId(line) === anchor);
}

function checkLocalLink(checklist, link) {
  if (link.startsWith("https://")) return;
  const [target, fragment] = link.split("#");
  const file = target ? resolve(dirname(checklist), decodeURIComponent(target)) : checklist;
  const path = relative(process.cwd(), file);
  assert.ok(!isAbsolute(path) && !path.startsWith(".." + sep) && path !== "..", "Link outside repository: " + link);
  const stat = statSync(file, { throwIfNoEntry: false });
  const message = checklist + " has a broken link to " + link;
  assert.ok(stat, message);
  if (fragment) {
    assert.ok(stat.isFile() && hasAnchor(readFileSync(file, "utf8"), decodeURIComponent(fragment)), message);
  }
}

test("Reject dangling local evidence anchors and invalid line ranges", () => {
  const source = resolve(changes, "add-onboarding-npi-lookup/tasks.md");
  for (const link of ["#missing-evidence", "proposal.md#missing-heading", "proposal.md#L999999"]) {
    assert.throws(() => checkLocalLink(source, link), /broken link/);
  }
  assert.ok(hasAnchor("a\r\nb\r\n", "L1-L2"));
  assert.ok(!hasAnchor("a\nb\n", "L2-L1"));
  assert.ok(!hasAnchor("a\nb\n", "L3"));
});

for (const proposal of proposals) {
  const directory = dirname(proposal);
  test("Checklist for " + directory, () => {
    const checklist = resolve(directory, "tasks.md");
    const text = readFileSync(checklist, "utf8");
    const lines = text.split(/\r?\n/);
    assert.ok(lines.some(line => /^- \[[ xX]\] \S/.test(line)), "Missing task in " + checklist);
    for (const link of text.matchAll(/\]\(([^)\r\n]+)\)/g)) {
      checkLocalLink(checklist, link[1]);
    }
  });
}

test("SL-11 links every scenario to implementation and acceptance evidence", () => {
  const directory = changes + "/add-onboarding-npi-lookup/";
  const spec = "specs/service-location-register/spec.md";
  const scenarios = readFileSync(directory + spec, "utf8").match(/^#### Scenario: .+/gm);
  assert.ok(scenarios?.length, "Missing SL-11 scenarios");
  const tasks = readFileSync(directory + "tasks.md", "utf8").split(/\r?\n/);
  for (const scenario of scenarios) {
    const anchor = headingId(scenario);
    const line = tasks.find(row => /^- \[[ xX]\] /.test(row) && row.includes("(" + spec + "#" + anchor + ")"));
    assert.ok(line, "Missing task for " + scenario);
    assert.match(line, /https:\/\/github\.com\/opensoft\/openPractice-code\/blob\/[a-f0-9]{40}\/src\//);
    assert.match(line, /https:\/\/github\.com\/opensoft\/openPractice(?:-spec\/pull\/\d+|-code\/blob\/[a-f0-9]{40}\/deploy\/practicelab\/onboarding_smoke\.py)/);
  }
});
