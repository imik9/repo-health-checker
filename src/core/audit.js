import { access, readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { CHECKS } from "./checks.js";
import { calculateScore, summarizeStatus } from "./score.js";

export async function auditRepository(rootPath) {
  const context = await createContext(rootPath);
  const checks = [];

  for (const check of CHECKS) {
    checks.push(await check.run(context));
  }

  const score = calculateScore(checks);

  return {
    rootPath,
    score,
    status: summarizeStatus(score),
    checks,
    passed: checks.filter((check) => check.passed),
    warnings: checks.filter((check) => !check.passed)
  };
}

async function createContext(rootPath) {
  const rootStat = await stat(rootPath);

  if (!rootStat.isDirectory()) {
    throw new Error(`${rootPath} is not a directory`);
  }

  return {
    rootPath,
    exists: (relativePath) => exists(join(rootPath, relativePath)),
    readJson: (relativePath) => readJson(join(rootPath, relativePath)),
    list: (relativePath = ".") => list(join(rootPath, relativePath)),
    fileUrl: (relativePath) => pathToFileURL(join(rootPath, relativePath)).href
  };
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function readJson(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return null;
  }
}

async function list(path) {
  try {
    return await readdir(path, { withFileTypes: true });
  } catch {
    return [];
  }
}
