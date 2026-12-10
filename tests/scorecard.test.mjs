import test from "node:test";
import assert from "node:assert/strict";
import { DIMENSIONS, evaluateScorecard, interpret } from "../lib/scorecard.mjs";
import example from "../examples/scorecard.json" with { type: "json" };

test("contains nine weighted review dimensions totalling 100", () => {
  assert.equal(Object.keys(DIMENSIONS).length, 9);
  assert.equal(Object.values(DIMENSIONS).reduce((sum, item) => sum + item.weight, 0), 100);
});

test("evaluates the example scorecard and returns evidence rows", () => {
  const result = evaluateScorecard(example);
  assert.equal(result.rows.length, 9);
  assert.ok(result.average >= 1 && result.average <= 5);
  assert.equal(typeof result.rows[0].evidence, "string");
});

test("rejects ratings outside the 1–5 scale", () => {
  const invalid = structuredClone(example);
  invalid.ratings.clarity.score = 6;
  assert.throws(() => evaluateScorecard(invalid), /between 1 and 5/);
});

test("requires evidence for every rating", () => {
  const invalid = structuredClone(example);
  invalid.ratings.craftsmanship.evidence = " ";
  assert.throws(() => evaluateScorecard(invalid), /Evidence is required/);
});

test("returns a plain-language interpretation", () => {
  assert.match(interpret(4.7), /Exceptionally resolved/);
  assert.match(interpret(2.5), /Significant experience problems/);
});
