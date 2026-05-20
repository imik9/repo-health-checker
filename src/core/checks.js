export const CHECKS = [
  {
    id: "readme",
    title: "README file exists",
    weight: 15,
    run: async (context) => result("readme", "README file exists", 15, await hasAny(context, [
      "README.md",
      "readme.md",
      "README"
    ]), "Add a README with setup, usage, and project purpose.")
  },
  {
    id: "license",
    title: "License file exists",
    weight: 10,
    run: async (context) => result("license", "License file exists", 10, await hasAny(context, [
      "LICENSE",
      "LICENSE.md",
      "license.md"
    ]), "Add a LICENSE file so other developers know how they can use the code.")
  },
  {
    id: "gitignore",
    title: "Ignore file exists",
    weight: 10,
    run: async (context) => result("gitignore", "Ignore file exists", 10, await context.exists(".gitignore"), "Add a .gitignore for build output, dependencies, logs, and editor files.")
  },
  {
    id: "package-json",
    title: "package.json exists",
    weight: 10,
    run: async (context) => result("package-json", "package.json exists", 10, await context.exists("package.json"), "Add package.json with project metadata and scripts.")
  },
  {
    id: "test-script",
    title: "Test script is configured",
    weight: 12,
    run: async (context) => {
      const packageJson = await context.readJson("package.json");
      const passed = Boolean(packageJson?.scripts?.test && !packageJson.scripts.test.includes("no test specified"));
      return result("test-script", "Test script is configured", 12, passed, "Add a real test script to package.json.");
    }
  },
  {
    id: "lint-script",
    title: "Lint script is configured",
    weight: 8,
    run: async (context) => {
      const packageJson = await context.readJson("package.json");
      return result("lint-script", "Lint script is configured", 8, Boolean(packageJson?.scripts?.lint), "Add a lint script to catch basic quality issues.");
    }
  },
  {
    id: "tests",
    title: "Test directory exists",
    weight: 12,
    run: async (context) => result("tests", "Test directory exists", 12, await hasAny(context, [
      "test",
      "tests",
      "__tests__"
    ]), "Add focused tests for core behavior.")
  },
  {
    id: "source",
    title: "Source directory exists",
    weight: 8,
    run: async (context) => result("source", "Source directory exists", 8, await hasAny(context, [
      "src",
      "lib",
      "app"
    ]), "Keep application code in a clear source directory.")
  },
  {
    id: "ci",
    title: "CI workflow exists",
    weight: 10,
    run: async (context) => {
      const workflows = await context.list(".github/workflows");
      const passed = workflows.some((entry) => entry.isFile() && /\.(ya?ml)$/i.test(entry.name));
      return result("ci", "CI workflow exists", 10, passed, "Add a GitHub Actions workflow that runs tests on pull requests.");
    }
  },
  {
    id: "metadata",
    title: "Project metadata is complete",
    weight: 5,
    run: async (context) => {
      const packageJson = await context.readJson("package.json");
      const passed = Boolean(packageJson?.name && packageJson?.description && packageJson?.license);
      return result("metadata", "Project metadata is complete", 5, passed, "Fill package name, description, and license metadata.")
    }
  }
];

async function hasAny(context, paths) {
  const checks = await Promise.all(paths.map((path) => context.exists(path)));
  return checks.some(Boolean);
}

function result(id, title, weight, passed, recommendation) {
  return {
    id,
    title,
    weight,
    passed,
    recommendation
  };
}
