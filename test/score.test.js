import assert from "node:assert/strict";
import test from "node:test";
import { calculateScore, summarizeStatus } from "../src/core/score.js";

test("calculateScore returns weighted percentage", () => {
  const score = calculateScore([
    { weight: 30, passed: true },
    { weight: 20, passed: false },
    { weight: 50, passed: true }
  ]);

  assert.equal(score, 80);
});

test("calculateScore handles empty checks", () => {
  assert.equal(calculateScore([]), 0);
});

test("summarizeStatus maps score to readable status", () => {
  assert.equal(summarizeStatus(92), "Excellent");
  assert.equal(summarizeStatus(74), "Strong");
  assert.equal(summarizeStatus(51), "Needs work");
  assert.equal(summarizeStatus(20), "At risk");
});
