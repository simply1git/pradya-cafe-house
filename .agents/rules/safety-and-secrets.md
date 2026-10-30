# Security, Secrets, and Safety Protocols

This rule enforces data integrity, access control, and environment security.

## 1. Secrets and Sensitive Data
- **Never Commit Credentials**: API keys, database connection strings, JWT secrets, payment gateway keys, or private certificates must never be hardcoded or committed to git.
- **Environment Isolation**: Always use `.env` files for secrets, with a sanitized `.env.example` checked into source control.
- **Log Sanitation**: Ensure server logs never print passwords, authentication tokens, or personal customer data (PII).

## 2. Command Safety
- Never run commands that wipe the root filesystem, terminate critical OS processes, or perform unversioned irreversible bulk deletions.
- Ensure all automated scripts operate strictly within the repository boundaries.

