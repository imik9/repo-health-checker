# Repo Health Checker

Repo Health Checker is a small CLI tool that audits a local GitHub repository and produces a practical quality report. It checks project hygiene, documentation, test setup, CI, package scripts, and common open-source metadata.

## Features

- Repository score from 0 to 100.
- Checks for README, license, `.gitignore`, tests, CI workflows, package scripts, and source structure.
- Human-readable terminal output.
- Optional Markdown report generation.
- Zero runtime dependencies.
- Node test suite for scoring and report behavior.

## Usage

```bash
npm start -- .
```

Generate a Markdown report:

```bash
npm start -- . --report health-report.md
```

Audit another folder:

```bash
npm start -- ../my-project
```

## Example Output

```text
Repo Health Checker

Score: 82/100
Status: Strong

Passed:
- README file exists
- License file exists
- Ignore file exists

Warnings:
- No CI workflow found
- No test directory found
```

## Development

```bash
npm test
npm run lint
npm run check
```

## Why This Project Is Useful

This project is intentionally portfolio-friendly: it has a clear CLI interface, separated core logic, filesystem analysis, scoring rules, tests, and documentation. It is small enough to understand quickly but structured like a maintainable tool.

## Motivation

I built this project to practice creating a real developer tool, not just a small demo app. The idea is simple: many repositories miss basic things like a README, tests, license, or CI, and this CLI helps notice those gaps quickly.

This project also helped me practice Node.js, working with the file system, writing tests, separating logic into modules, and preparing a repository so it looks clean on GitHub.

## About The Development

This is one of my learning projects, so I tried to keep the code readable and organized. I am still improving my development skills, and I plan to add more checks and better reports over time.

If you find mistakes, bugs, or strange behavior, sorry about that. Feedback and suggestions are welcome.

## License

MIT
