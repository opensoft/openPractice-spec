import assert from "node:assert/strict";
import { globSync, readFileSync, statSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { test } from "node:test";

const changes = "openspec/changes";
const proposals = globSync(changes + "/*/proposal.md");
assert.ok(proposals.length > 0, "No OpenSpec proposals found");

function checkLocalLink(checklist, link) {
  if (link.startsWith("https://") || link.startsWith("#")) return;
  const file = resolve(dirname(checklist), decodeURIComponent(link.split("#")[0]));
  const path = relative(process.cwd(), file);
  assert.ok(!isAbsolute(path) && !path.startsWith(".." + sep) && path !== "..", "Link outside repository: " + link);
  assert.ok(statSync(file, { throwIfNoEntry: false }), checklist + " has a broken link to " + link);
}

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
    const anchor = scenario.slice(5).trim().toLowerCase().replaceAll(":", "").replaceAll(" ", "-");
    const line = tasks.find(row => /^- \[[ xX]\] /.test(row) && row.includes("(" + spec + "#" + anchor + ")"));
    assert.ok(line, "Missing task for " + scenario);
    assert.match(line, /https:\/\/github\.com\/opensoft\/openPractice-code\/blob\/[a-f0-9]{40}\/src\//);
    assert.match(line, /https:\/\/github\.com\/opensoft\/openPractice(?:-spec\/pull\/\d+|-code\/blob\/[a-f0-9]{40}\/deploy\/practicelab\/onboarding_smoke\.py)/);
  }
});
