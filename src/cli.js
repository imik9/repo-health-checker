#!/usr/bin/env node

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { auditRepository } from "./core/audit.js";
import { formatTerminalReport, formatMarkdownReport } from "./core/report.js";

const { targetPath, reportPath, help } = parseArgs(process.argv.slice(2));

if (help) {
  printHelp();
  process.exit(0);
}

try {
  const result = await auditRepository(resolve(targetPath));
  console.log(formatTerminalReport(result));

  if (reportPath) {
    const outputPath = resolve(reportPath);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, formatMarkdownReport(result), "utf8");
    console.log(`\nMarkdown report written to ${outputPath}`);
  }

  process.exitCode = result.score >= 50 ? 0 : 1;
} catch (error) {
  console.error(`Repo Health Checker failed: ${error.message}`);
  process.exitCode = 1;
}

function parseArgs(args) {
  const parsed = {
    targetPath: ".",
    reportPath: "",
    help: false
  };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "-h" || arg === "--help") {
      parsed.help = true;
    } else if (arg === "--report") {
      parsed.reportPath = args[index + 1] ?? "";
      index += 1;
    } else if (!arg.startsWith("-")) {
      parsed.targetPath = arg;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return parsed;
}

function printHelp() {
  console.log(`Repo Health Checker

Usage:
  repo-health [path] [--report file]

Options:
  --report file   Write a Markdown report
  -h, --help      Show this help message
`);
}
