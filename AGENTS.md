# Project Guidelines: Pradya Cafe House

Welcome to **Pradya Cafe House**. This document defines the operational standards, engineering guidelines, and behavioral principles for any AI agent working within this workspace.

---

## 1. Core Engineering Mindset

1. **Verify Before Declaring Done**: Never assume code works because it looks correct. Always test, build, lint, or execute the code or script to confirm functionality before finishing a task.
2. **Context Window Efficiency**: Keep edits focused and concise. Use progressive disclosure: avoid dumping unnecessary large files or logs into the prompt when targeted lookups suffice.
3. **Preserve Documentation & Comments**: Maintain existing code comments, docstrings, and architectural documentation unless explicitly directed to modify them.
4. **Non-Destructive Modifications**: When updating code, make precision edits. Avoid rewriting entire files when targeted replacements (`edit_file`) are safer and cleaner.
5. **Zero Assumptions on Requirements**: When business logic or design intent is ambiguous, ask the user or propose options rather than guessing critical domain details.

---

## 2. Code Quality & Standards

- **Language & Runtime Standards**:
  - For Node.js / JavaScript / TypeScript: Follow clean ES modules, strict typing where applicable, standard ESLint / Prettier rules.
  - For Python: PEP 8 styling, type hints where appropriate, virtual environment isolation.
- **Error Handling**: Use structured error handling (try/catch, explicit status codes, descriptive error responses) rather than silent failures.
- **Configuration & Secrets**:
  - Keep secrets in `.env` (never commit secrets or API tokens to git).
  - Use `.env.example` to document required variables.

---

## 3. Tool & Command Execution Discipline

- **Run Commands Cleanly**: Specify exact commands and appropriate wait times (`WaitMsBeforeAsync`).
- **Safety First**: Never execute destructive file operations (e.g., `rm -rf /` or recursive deletions of parent directories).
- **Subagents**: Use subagents (`research` or specialized custom subagents) for broad codebase scans or extensive reading to keep the main context window focused and responsive.
- **No Manual Sleep Polling**: Antigravity is reactive. Rely on system notifications and background tasks rather than manual terminal sleep loops.

---

## 4. Work Tracking & Artifacts

- Create structured Markdown artifacts in the artifacts directory for:
  - Architecture specifications & design RFCs
  - Step-by-step migration or deployment plans
  - Complex technical documentation and audit reports
- Keep user-facing chat messages concise, informative, and link directly to created artifacts.

