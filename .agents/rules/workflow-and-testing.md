# Development Workflow & Testing Protocols

This rule defines the verification cycle for every feature, bug fix, or refactor.

## 1. Test-Driven Verification Loop
Before declaring any task complete:
1. **Syntax & Compilation**: Verify that code parses without syntax errors or build failures.
2. **Unit / Integration Verification**: Run test suites or targeted test scripts whenever test frameworks exist in the project.
3. **Runtime Smoke Test**: If tests are not yet written, write and run a quick verification script to exercise the modified functions or endpoints.
4. **Log Review**: Inspect stderr or command logs to guarantee that no unhandled exceptions or hidden warnings were emitted.

## 2. Debugging Protocol
- Reproduce the issue first before applying any speculative fix.
- Identify the root cause rather than patching symptoms.
- After fixing, verify that the original failure no longer occurs AND that existing features remain unbroken.

