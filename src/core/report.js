export function formatTerminalReport(result) {
  const lines = [
    "Repo Health Checker",
    "",
    `Path: ${result.rootPath}`,
    `Score: ${result.score}/100`,
    `Status: ${result.status}`,
    "",
    "Passed:",
    ...formatCheckList(result.passed, "No checks passed yet."),
    "",
    "Warnings:",
    ...formatCheckList(result.warnings, "No warnings.")
  ];

  return lines.join("\n");
}

export function formatMarkdownReport(result) {
  const warningRows = result.warnings
    .map((check) => `| ${check.title} | ${check.weight} | ${check.recommendation} |`)
    .join("\n");

  return `# Repository Health Report

**Path:** \`${result.rootPath}\`

**Score:** ${result.score}/100

**Status:** ${result.status}

## Passed Checks

${result.passed.map((check) => `- ${check.title}`).join("\n") || "- No checks passed yet."}

## Warnings

${warningRows ? "| Check | Weight | Recommendation |\n| --- | ---: | --- |\n" + warningRows : "No warnings."}
`;
}

function formatCheckList(checks, fallback) {
  if (checks.length === 0) {
    return [`- ${fallback}`];
  }

  return checks.map((check) => `- ${check.title}`);
}
