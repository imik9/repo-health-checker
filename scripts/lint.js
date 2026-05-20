import { readdir, readFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const checkedExtensions = new Set([".js", ".json", ".md", ".yml", ".yaml"]);
const ignoredDirectories = new Set([".git", "node_modules", "dist", "coverage"]);
const failures = [];

for (const file of await collectFiles(root)) {
  const text = await readFile(file, "utf8");

  if (/\t/.test(text)) {
    failures.push(`${file}: contains tab characters`);
  }

  if (/[ \t]$/m.test(text)) {
    failures.push(`${file}: contains trailing whitespace`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        files.push(...await collectFiles(path));
      }
    } else if (checkedExtensions.has(extname(entry.name))) {
      files.push(path);
    }
  }

  return files;
}
