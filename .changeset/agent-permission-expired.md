---
'@viz-cx/core': minor
---

Add `isAgentPermissionExpired(permission, headTime)` — derives the `expired` flag of an `AgentPermission` row against the current head-block time. The node keeps expired rows in `get_agent_permissions` responses and reports a cached boolean that can be stale; the new pure helper compares `expiration` against the passed head timestamp, treating `'1970-01-01T00:00:00'` as the perpetual marker (never expired). Exported from the package root for consumer use.
