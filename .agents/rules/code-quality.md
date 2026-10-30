# Code Quality and Architecture Standards

This rule governs code structure, modularity, and cleanliness across the workspace.

## 1. Modular Architecture
- **Single Responsibility Principle**: Each module, class, or function should have one clear purpose.
- **Explicit Interfaces**: Clearly define input parameters, return types, and expected error structures.
- **Clean Naming Conventions**:
  - Functions/Methods: Verb phrases (e.g., `calculateOrderTotal`, `fetchCustomerRecord`).
  - Variables/Constants: Descriptive nouns (e.g., `activeMenuItems`, `MAX_TABLE_CAPACITY`).
  - Files: `kebab-case` or framework convention (e.g., `order-service.js`, `cafeController.ts`).

## 2. Refactoring Guidelines
- Make targeted edits instead of large blanket rewrites whenever possible.
- If introducing a new pattern or library, ensure compatibility with existing dependencies.
- Remove obsolete or dead code only when confident it is unused, and check for references across the codebase first.

