import { test } from "node:test";
import assert from "node:assert/strict";
import { advisoryBriefs } from "./advisory-research.mjs";

const item = { repo: "full-time", mission: "pilot-8", evidence_count: 2, question: "DO NOT FORWARD" };
test("advisory interviews stay private and exclude imported copy", () => {
  const result = advisoryBriefs({ leads: [item] });
  assert.equal(result[0].buyer, "sports producer");
  assert.match(result[0].question, /second source/);
  assert.doesNotMatch(JSON.stringify(result), /DO NOT FORWARD/);
  assert.deepEqual(advisoryBriefs({ leads: [] }), []);
});
test("missing references cannot create a brief", () => {
  for (const edit of [{ evidence_count: 0 }, { mission: null }, { repo: "other" }]) {
    assert.throws(() => advisoryBriefs({ leads: [{ ...item, ...edit }] }));
  }
});
