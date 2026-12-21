import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

const dir = new URL("../specs/003-patient-portal/", import.meta.url);
const read = name => readFileSync(new URL(name, dir), "utf8").replaceAll("\r\n", "\n");
const doc = read("t028-evidence-addendum.md");
const original = read("t028-alternative-evidence.json");
const index = JSON.parse(original);
const sources = JSON.parse(read("t028-evidence-sources.json"));

function table(text, heading, width) {
  const lines = text.split("\n");
  const start = lines.findIndex(line => line.startsWith("| " + heading + " |"));
  assert.ok(start >= 0, "Missing table " + heading);
  const rows = [];
  for (const line of lines.slice(start)) {
    if (!line.startsWith("|")) break;
    assert.ok(line.endsWith("|"));
    const cells = line.slice(1, -1).split("|").map(cell => cell.trim());
    assert.equal(cells.length, width, "Wrong number of columns in " + heading);
    rows.push(cells);
  }
  assert.ok(rows[1].every(cell => /^:?-{3,}:?$/.test(cell)));
  return rows.slice(2);
}

test("The historical table renders all 15 recorded files with five columns", () => {
  const rows = table(doc, "Round", 5);
  assert.equal(rows.length, 15);
  assert.equal(rows.length, index.historical_pairs.length);
  for (const [i, {round, test, test_sha256}] of index.historical_pairs.entries()) {
    assert.equal(rows[i][0], String(round));
    assert.ok(rows[i][1].includes(test) && rows[i][1].includes(test_sha256.slice(0, 12)));
  }
  assert.throws(() => table("| Round | Test |\n| --- |", "Round", 2), /Wrong number/);
});

function checkFirstLink(cell, item) {
  const mapped = index.case_mapping[item.pp].find(entry => entry.case === item.method);
  assert.ok(mapped, "Missing mapped method for " + item.pp);
  const url = "https://github.com/opensoft/openPractice-code/blob/" + index.code
    + "/" + mapped.path + "#L" + mapped.line;
  assert.ok(cell.startsWith("[`" + item.method + "`](" + url + ")"), "Wrong first link for " + item.pp);
}

const checklist = read("../../openspec/changes/add-mvp-patient-portal/tasks.md");
const runUrl = "https://github.com/opensoft/openPractice-code/actions/runs/" + index.approvals.run;
const receiptName = "t028-gate22-github.json";

function checkDecision(text, refs) {
  assert.match(refs.checklist_commit, /^[a-f0-9]{40}$/);
  assert.match(refs.reviewed_addendum, /^[a-f0-9]{40}$/);
  assert.notEqual(refs.checklist_commit, refs.reviewed_addendum);
  assert.ok(text.includes("The checklist at `" + refs.checklist_commit + "`"), "Wrong checklist revision");
  assert.ok(text.includes("original decision at `" + refs.reviewed_addendum + "`"), "Wrong addendum revision");
  assert.ok(checklist.includes("`" + refs.reviewed_addendum + "`"), "Checklist cites a different addendum");
  assert.ok(text.includes("[protected run](" + runUrl + ")"), "Wrong protected run");
  assert.ok(text.includes("[protected job](" + index.approvals.job_url + ")"), "Wrong protected job");
  assert.equal(refs.receipts[receiptName], index.source_digests.github.receipt, "Wrong run receipt");
}

test("The reviewed addendum, subsequent checklist and protected run retain distinct references", () => {
  checkDecision(doc, sources);
  const invalid = "0".repeat(40);
  assert.throws(() => checkDecision(doc.replace(sources.reviewed_addendum, invalid), sources),
    /Wrong addendum revision/);
  assert.throws(() => checkDecision(doc, {...sources, checklist_commit: invalid}), /Wrong checklist revision/);
  assert.throws(() => checkDecision(doc.replace(runUrl + ")", runUrl + "0)"), sources), /Wrong protected run/);
  assert.throws(() => checkDecision(doc.replace(index.approvals.job_url, runUrl), sources),
    /Wrong protected job/);
  const receipts = {...sources.receipts, [receiptName]: "0".repeat(64)};
  assert.throws(() => checkDecision(doc, {...sources, receipts}), /Wrong run receipt/);
});

test("The addendum binds the original index, retrieval digest and eight observed contrasts", () => {
  const digest = createHash("sha256").update(original).digest("hex");
  assert.equal(sources.index_sha256, digest);
  assert.equal(sources.code, index.code);
  assert.equal(sources.spec, index.spec);
  for (const hash of [digest, sources.archive.sha256, sources.ratification]) {
    assert.match(hash, /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/);
    assert.ok(doc.includes(hash), "Missing reference " + hash);
  }
  const rows = table(doc, "Requirement", 4);
  assert.equal(rows.length, 8);
  assert.equal(sources.contrasts.length, 8);
  for (const [i, item] of sources.contrasts.entries()) {
    const [label, pair, observation, passing] = rows[i];
    assert.equal(item.pp, "PP-0" + (i + 1));
    assert.ok(label.includes(item.pp));
    assert.ok(pair.includes("/commit/" + item.earlier + ") → "));
    assert.ok(pair.endsWith("/commit/" + item.fixed + ")"));
    checkFirstLink(passing, item);
    assert.equal(item.corrected_pass, true);
    const trial = index.python_trials.find(t => t.parent === item.earlier && t.commit === item.fixed);
    const before = trial.before[item.path];
    assert.equal(trial.after[item.path].passed, true);
    if (item.pp === "PP-07") {
      assert.equal(before.import_failure, true);
      assert.deepEqual(item.earlier_lines, []);
      assert.match(observation, /import/i);
    } else {
      assert.ok(before.failures.some(f => f.split(".").at(-1) === item.method));
      assert.deepEqual(item.earlier_types, ["AssertionError"]);
      assert.equal(item.earlier_lines.length, 1);
      assert.ok(observation.includes(item.fixed + "/" + item.path + "#L" + item.earlier_lines[0]));
    }
  }
});

test("Swapping two valid PP-02 links cannot change which method demonstrates the failure", () => {
  const item = sources.contrasts.find(c => c.pp === "PP-02");
  const cell = table(doc, "Requirement", 4)[1][3];
  const [first, second] = cell.split(" · ");
  assert.ok(first && second);
  assert.throws(() => checkFirstLink(second + " · " + first, item), /Wrong first link/);
});
