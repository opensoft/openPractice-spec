import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { globSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

function compile(path) {
  const schema = JSON.parse(readFileSync(path, "utf8"));
  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  // Published contracts share types and required properties across allOf branches.
  const ajv = addFormats(new Ajv2020({ strict: true, strictTypes: false, strictRequired: false }));
  return ajv.compile(schema);
}

// Discovery alone cannot detect a deleted directory or a schema removed with its checksum.
const published = {
  "define-actors-agents-and-work-inbox": ["agent-operations"],
  "define-mvp-practice-foundation": ["accounting-integration", "ehr-clinical-facts", "ehr-patient-link"],
  "define-patient-gateway-and-escalation": ["clinical-handoff", "patient-gateway"],
};
test("Keep the published 1.0 contracts in the validation inventory", () => {
  for (const [change, names] of Object.entries(published)) {
    const directory = join("openspec/changes", change, "contracts");
    const entries = readdirSync(directory);
    for (const name of names) {
      const schema = "openpractice-" + name + "-1.0.schema.json";
      assert.ok(entries.includes(schema), "Missing published schema: " + join(directory, schema));
    }
  }
});

const directories = globSync("openspec/changes/*/contracts");
for (const directory of directories) {
  const schemas = readdirSync(directory).filter(name => name.endsWith(".schema.json")).sort();
  test("Contract checksums in " + directory, () => {
    const lines = readFileSync(join(directory, "SHA256SUMS"), "utf8").trimEnd().split(/\r?\n/);
    const actual = schemas.map(name => {
      const hash = createHash("sha256").update(readFileSync(join(directory, name))).digest("hex");
      return hash + "  " + name;
    });
    assert.deepEqual(lines.sort(), actual.sort(), "Checksum or schema inventory mismatch in " + directory);
  });
  for (const file of schemas) {
    test("Compile " + file, () => { compile(join(directory, file)); });
  }
}

for (const file of globSync("contracts/**/schema.json")) {
  test("Compile " + file, () => { compile(file); });
}

test("A staffing message must include the scheduling interval", () => {
  const validate = compile("contracts/staff-schedule-provider/1.0/schema.json");
  const data = { location: "demo", starts_at: "2026-01-01T00:00:00Z", ends_at: "2026-01-02T00:00:00Z", records: [] };
  const message = { contract: "openpractice-staff-schedule-provider/1.0", kind: "workers", data };
  assert.ok(validate(message), JSON.stringify(validate.errors));
  delete data.ends_at;
  assert.equal(validate(message), false);
});

const clinical = compile("openspec/changes/define-mvp-practice-foundation/contracts/openpractice-ehr-clinical-facts-1.0.schema.json");
const condition = { resource_type: "Condition", id: "fixture-c", version: 1 };
const encounter = { resource_type: "Encounter", id: "fixture-e", version: 1 };

function retraction(payload) {
  return {
    contract: "openpractice-ehr-clinical-facts", contract_version: "1.0",
    message_id: "12345678-1111-4444-bbbb-abcdefabcdef", issuer: "test",
    link_id: "12345678-2222-4444-bbbb-abcdefabcdef", issued_at: "2026-01-01T00:00:00Z",
    message_type: "clinical_fact.entered_in_error",
    subject: {
      openpractice_patient: { issuer: "test", namespace: "openpractice", value: "demo" },
      ehr_patient: { issuer: "test", namespace: "openchart", value: "demo" },
    },
    payload: { retraction_reason: "entered_in_error", ...payload },
  };
}

test("EB-15 restricts entered_in_error to a single Condition or Procedure", () => {
  for (const resource_type of ["Condition", "Procedure"]) {
    assert.ok(clinical(retraction({ resource_refs: [{ ...condition, resource_type }] })));
  }
  for (const resource_refs of [[], [encounter], [condition, { ...condition, id: "other" }]]) {
    assert.equal(clinical(retraction({ resource_refs })), false);
  }
  assert.ok(clinical(retraction({ resource_refs: [encounter], retraction_reason: "withdrawn" })));
});

// Do not count this known 1.0 discrepancy as passing conformance.
if (clinical(retraction({ resource_refs: [condition], supersedes: [encounter] }))) {
  const warning = "EB-15: clinical facts 1.0 still accepts an Encounter via supersedes. See README.md.";
  console.warn(process.env.GITHUB_ACTIONS === "true" ? "::warning::" + warning : warning);
}
