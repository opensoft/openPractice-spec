import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8").replaceAll("\r\n", "\n");
const feature = "specs/006-practice-web-portals/";
const evidence = "releases/v0.3.0-evidence.md";

test("each v0.3.0 acceptance case has one local result and a separate installed check", () => {
  const cases = text => text.split("\n").filter(line => line.startsWith("| 030-"))
    .map(line => line.split("|").slice(1, -1).map(field => field.trim()));
  const expected = Array.from({ length: 11 }, (_, index) => `030-${String(index + 1).padStart(2, "0")}`);
  assert.deepEqual(cases(read("releases/v0.3.0.md")).map(([id]) => id), expected);
  const results = cases(read(evidence));
  assert.deepEqual(results.map(([id]) => id), expected);
  let count = 0;
  for (const [id, passed, observation, pending] of results) {
    assert.match(passed, /^[1-9]\d*$/, id);
    assert.ok(observation && pending, id);
    count += Number(passed);
  }
  assert.ok(read(evidence).includes(`**Total** ${count} selected executions`));
});

test("portal handoff references resolve inside the assembled specification", () => {
  const docs = ["spec.md", "plan.md", "tasks.md", "quickstart.md", "release-handoff.md",
    "checklists/requirements.md", "contracts/access-v1.md", "contracts/calendar-v1.md",
    "contracts/planning-v1.md"].map(file => feature + file);
  for (const path of [...docs, evidence, "releases/v0.3.0.md"]) {
    const base = new URL(path, root);
    for (const [, href] of read(path).matchAll(/\]\(([^)\s]+)\)/g)) {
      const link = new URL(href, base);
      if (link.protocol === "https:" || link.protocol === "http:") continue;
      assert.ok(link.href.startsWith(root.href), path + " -> " + href);
      assert.ok(statSync(link).isFile(), path + " -> " + href);
    }
  }
});
