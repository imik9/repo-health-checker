import assert from "node:assert/strict";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";
import { auditRepository } from "../src/core/audit.js";

test("auditRepository detects healthy repository basics", async () => {
  const root = await mkdtemp(join(tmpdir(), "repo-health-"));

  await mkdir(join(root, "src"));
  await mkdir(join(root, "test"));
  await mkdir(join(root, ".github", "workflows"), { recursive: true });
  await writeFile(join(root, "README.md"), "# Demo\n");
  await writeFile(join(root, "LICENSE"), "MIT\n");
  await writeFile(join(root, ".gitignore"), "node_modules/\n");
  await writeFile(join(root, ".github", "workflows", "ci.yml"), "name: CI\n");
  await writeFile(join(root, "package.json"), JSON.stringify({
    name: "demo",
    description: "Demo project",
    license: "MIT",
    scripts: {
      test: "node --test",
      lint: "eslint ."
    }
  }));

  const result = await auditRepository(root);

  assert.equal(result.score, 100);
  assert.equal(result.warnings.length, 0);
});
