import assert from "node:assert/strict";
import test from "node:test";
import { formatMarkdownReport, formatTerminalReport } from "../src/core/report.js";

const result = {
  rootPath: "/demo",
  score: 90,
  status: "Excellent",
  passed: [{ title: "README file exists", weight: 15 }],
  warnings: [{ title: "CI workflow exists", weight: 10, recommendation: "Add CI." }]
};

test("formatTerminalReport includes score and warning sections", () => {
  const report = formatTerminalReport(result);

  assert.match(report, /Score: 90\/100/);
  assert.match(report, /Passed:/);
  assert.match(report, /Warnings:/);
  assert.match(report, /CI workflow exists/);
});

test("formatMarkdownReport includes recommendation table", () => {
  const report = formatMarkdownReport(result);

  assert.match(report, /# Repository Health Report/);
  assert.match(report, /\| Check \| Weight \| Recommendation \|/);
  assert.match(report, /Add CI\./);
});
