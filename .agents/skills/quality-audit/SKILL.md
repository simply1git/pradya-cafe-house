---
name: quality-audit
description: Use this skill when the user asks to run code quality checks, audit tests, check for syntax errors, or verify build readiness across the workspace.
---

# Quality Audit & Verification Runbook

This runbook guides the agent through verifying workspace health, code quality, and test stability.

## Procedure

### Step 1: Detect Workspace Tech Stack
1. Check for `package.json` (Node.js/npm) in the workspace root.
2. Check for `requirements.txt`, `pyproject.toml`, or `setup.py` (Python).
3. Check for compiler configurations (`tsconfig.json`, `webpack.config.js`, etc.).

### Step 2: Run Linters & Typecheckers
- For Node.js:
  - Run `npm run lint` or `npx eslint .` if configured.
  - Run `npx tsc --noEmit` if TypeScript is used.
- For Python:
  - Run `python -m flake8` or `python -m pylint` if available.
  - Run `python -m mypy .` if type checking is enabled.

### Step 3: Execute Test Suites
- Execute `npm test` or `python -m pytest` depending on the environment.
- Capture any failing test cases and inspect stack traces.

### Step 4: Verify Build Artifacts
- Run `npm run build` or the project build command.
- Ensure no compilation or bundling errors are present.

### Step 5: Report Findings
- If any stage fails, summarize the error output, diagnose the root cause, and implement the necessary fixes.
- If all checks pass, output a clean status summary.

