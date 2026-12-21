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

const ehr = "openspec/changes/define-mvp-practice-foundation/contracts";
const clinicalPath = version => join(ehr, `openpractice-ehr-clinical-facts-${version}.schema.json`);

test("EHR pins remain fixed even if the checksum manifest is regenerated", () => {
  const pins = [
    [join(ehr, "openpractice-ehr-patient-link-1.0.schema.json"), "82d87592de7101a5aa0ac4a4c926a4c5ebced906f48508ca4961685905f600a3"],
    [clinicalPath("1.0"), "9ae9648bd803f3bae6ee04fc0123409b741b8466a9a013f19d4dd91def07900d"],
    [clinicalPath("2.0"), "716d24015cb1a25455241f54681435ee1b79bad0bc028c3438e1710b4317da73"],
    [join(ehr, "openpractice-ehr-documentation-status-1.0.schema.json"), "173ae7bdb56fca3a15e9a6bf4f5807417e8071158ac8ec0ef00301d2ac1cbe6d"],
  ];
  for (const [path, digest] of pins) {
    assert.equal(createHash("sha256").update(readFileSync(path)).digest("hex"), digest, path);
  }
});

const condition = { resource_type: "Condition", id: "fixture-c", version: 1 };
const encounter = { resource_type: "Encounter", id: "fixture-e", version: 1 };

function retraction(version, payload) {
  return {
    contract: "openpractice-ehr-clinical-facts", contract_version: version,
    message_id: "12345678-1111-4444-bbbb-abcdefabcdef", issuer: "test",
    link_id: "12345678-2222-4444-bbbb-abcdefabcdef", issued_at: "2026-01-01T00:00:00Z",
    message_type: "clinical_fact.entered_in_error",
    subject: {
      openpractice_patient: { issuer: "test", namespace: "openpractice", value: "demo" },
      ehr_patient: { issuer: "test", namespace: "openchart", value: "demo" },
    },
    payload,
  };
}

const singleFact = { resource_refs: [condition], retraction_reason: "entered_in_error" };

for (const version of ["1.0", "2.0"]) {
  const validate = compile(clinicalPath(version));
  const validRetraction = payload => validate(retraction(version, payload));

  test(`EB-15 v${version} restricts entered_in_error to a single Condition or Procedure`, () => {
    for (const resource_type of ["Condition", "Procedure"]) {
      assert.ok(validRetraction({ ...singleFact, resource_refs: [{ ...condition, resource_type }] }));
    }
    for (const resource_refs of [[], [encounter], [condition, { ...condition, id: "other" }]]) {
      assert.equal(validRetraction({ ...singleFact, resource_refs }), false);
    }
  });

  test(`EB-15 v${version} enforces the retraction target list for every reason`, () => {
    const neutral = { resource_refs: [encounter, condition] };
    for (const payload of [
      singleFact,
      neutral,
      { ...neutral, retraction_reason: "withdrawn" },
      { ...neutral, retraction_reason: "future_code" },
    ]) {
      assert.ok(validRetraction(payload));
      assert.ok(validRetraction({ ...payload, supersedes: [] }));
      for (const pointer of [encounter, { ...condition, id: "other" }]) {
        // 1.0 admits these bytes. EB-15 separately restricts their application.
        assert.equal(validRetraction({ ...payload, supersedes: [pointer] }), version === "1.0",
          `${payload.retraction_reason ?? "absent"} with ${pointer.resource_type} in supersedes`);
      }
    }
  });

  test(`EB-15 v${version} preserves correction pointers without a retraction reason`, () => {
    const correction = retraction(version, { resource_refs: [{ ...condition, version: 2 }], supersedes: [condition] });
    correction.message_type = "clinical_fact.corrected";
    assert.ok(validate(correction));
    correction.payload.retraction_reason = "withdrawn";
    assert.equal(validate(correction), false);
  });

  test(`EB-10 v${version} requires an exact version and a closed envelope`, () => {
    const message = retraction(version, singleFact);
    assert.ok(validate(message));
    for (const other of [version === "1.0" ? "2.0" : "1.0", "1.1", "2.1", "3.0"]) {
      assert.equal(validate({ ...message, contract_version: other }), false);
    }
    assert.equal(validate({ ...message, supersedes: [encounter] }), false);
  });
}

const clinical2 = compile(clinicalPath("2.0"));
const corrected = {
  ...retraction("2.0", { resource_refs: [{ ...condition, version: 2 }], supersedes: [condition] }),
  message_type: "clinical_fact.corrected",
};

test("EB-15 v2.0 requires a predecessor on corrections", () => {
  assert.ok(clinical2(corrected));
  const { resource_refs } = corrected.payload;
  assert.equal(clinical2({ ...corrected, payload: { resource_refs } }), false);
  assert.equal(clinical2({ ...corrected, payload: { resource_refs, supersedes: [] } }), false);
});

test("EB-15 v2.0 rejects blank identifiers on targets and predecessors", () => {
  for (const id of ["", "   ", "\t"]) {
    const blank = { ...condition, id };
    assert.equal(clinical2(retraction("2.0", { ...singleFact, resource_refs: [blank] })), false);
    assert.equal(clinical2({ ...corrected, payload: { ...corrected.payload, supersedes: [blank] } }), false);
  }
});

test("EB-15 v2.0 refuses adjacent wire versions that would round to the same number", () => {
  const raw = JSON.stringify(retraction("2.0", singleFact));
  for (const version of ["9007199254740991", "9007199254740992", "9007199254740993"]) {
    const message = JSON.parse(raw.replace('"version":1', '"version":' + version));
    assert.equal(clinical2(message), version === "9007199254740991", version);
  }
});

test("EB-15 v2.0 read results use the same identifier and version bounds as pointers", () => {
  const fact = { id: condition.id, version: 1, code: { system: "demo", code: "test" }, encounter_ref: encounter.id };
  const payload = {
    result: "facts",
    encounter: { id: encounter.id, version: 1, status: "finished", period: { start: "2026-01-01T00:00:00Z" } },
    conditions: [{ ...fact, category: "encounter-diagnosis" }],
    procedures: [{ ...fact, id: "fixture-p" }],
  };
  const message = { ...retraction("2.0", payload), message_type: "facts.result" };
  assert.ok(clinical2(message), JSON.stringify(clinical2.errors));
  for (const item of [payload.encounter, ...payload.conditions, ...payload.procedures]) {
    for (const [key, invalid] of [["id", " "], ["version", Number.MAX_SAFE_INTEGER + 1], ["encounter_ref", ""]]) {
      if (!(key in item)) continue;
      const original = item[key];
      item[key] = invalid;
      assert.equal(clinical2(message), false, key);
      item[key] = original;
    }
  }
});

test("EB-10 historical withdrawals must remain representable after cutover", () => {
  const clinical1 = compile(clinicalPath("1.0"));
  for (const target of [condition, { ...condition, id: "" }, { ...condition, version: 2 ** 53 }]) {
    const payload = { resource_refs: [target], retraction_reason: "withdrawn" };
    assert.ok(clinical1(retraction("1.0", payload)));
    assert.equal(clinical2(retraction("2.0", payload)), target === condition);
  }
});
