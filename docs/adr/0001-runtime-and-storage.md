# ADR 0001 · Portable full-stack runtime

**Status** Accepted · [PRD](../prd/smart-document-inbox.md) · AC01, AC04, AC08

## Context

Twenty reviewers share persistent records. Browser restarts cannot interrupt accepted work. Local startup must require no paid services or Azure login. The owner excluded Azure throughout development.

## Decision

Run a TypeScript modular application under Docker Compose. Serve a React and Next.js client with server API routes and a separate worker process built from the same domain modules. Keep one authoritative PostgreSQL database for records, sessions, permissions, revisions, drafts, job leases, search and events. Store original documents and completed packages in private S3-compatible object storage with persistent local volumes. Store immutable object identifiers and digests in PostgreSQL. No external service is required.

Seed one workspace with independent demo accounts. Server sessions determine the actor and workspace for each request. Scope all document reads and mutations to membership. Restrict drafts and saved views to the owner. Recheck permissions for originals and export downloads. End sessions on logout. Expiry returns to sign-in with a path back to the same user's work. Restrict the environment to synthetic data.

Use indexed metadata and PostgreSQL substring search across a maintained search projection in the same transaction as shared saves. Use stable sorting and paginated queries. Keep drafts out of the projection.

## Options considered

- **Browser storage and simulated identities** simplify startup but cannot demonstrate multi-user isolation and cross-device recovery.
- **Shared application and database with separate workers** support transactions and realistic background recovery with a small operating footprint.
- **Independent services and a search cluster** support separate scaling but introduce consistency and operational costs before the workload justifies them.

## Consequences

Pin runtime and dependency versions during implementation. Document migrations, health checks, volumes and environment settings. Use synthetic seed data only. Cloud provisioning, production identity and public hosting remain excluded. Portability still requires deployment-specific operational review.
