---
name: git-workflow
description: Use this skill when managing git branches, crafting conventional commits, reviewing diffs, or preparing releases and pull requests.
---

# Git Workflow & Commit Standards

This skill details version control best practices and branch hygiene for the project.

## Conventional Commit Standards

Format: `<type>(<optional-scope>): <short description>`

### Types:
- `feat`: A new feature or enhancement
- `fix`: A bug fix
- `refactor`: Code restructuring without behavioral changes
- `style`: Formatting, missing semi-colons, lint adjustments
- `test`: Adding or updating test cases
- `docs`: Documentation updates
- `chore`: Tooling, build config, dependency upgrades

### Guidelines:
1. Always run `git status` and `git diff` before committing to inspect changes.
2. Never commit untracked secrets, `.env` files, or build caches.
3. Keep commit messages concise, imperative, and descriptive.
4. When branching:
   - Features: `feat/<feature-name>`
   - Bugfixes: `fix/<issue-name>`

