# ADR 0003 · Durable jobs and retry boundaries

**Status** Accepted · AC01, AC04, AC08

## Context

A 100-file upload may include invalid PDFs, duplicates and temporary failures. A restart can occur between file storage, a database update and a worker response.

## Decision

Give each transfer a stable submission ID. Store and validate immutable bytes, then transactionally register the source, digest, batch membership and durable job. Acknowledge server acceptance only after both storage and commit succeed. Reconcile uncertain responses by submission ID. Keep unreferenced staged objects invisible and reclaim only after confirming no durable references.

Use PostgreSQL jobs with a due time, attempt, bounded lease and fencing token. A worker may finish only for the current token, processing generation and active page selection. Publish output and event together, once per logical result. On restart reclaim expired leases. Retry transient failures with bounded backoff. A manual retry starts a fresh generation and retains prior attempts. Late callbacks after cancellation, retry or replacement cannot change records.

Store split children as references to the immutable parent and ordered original pages. Scope extraction jobs to the child range and generation. Keep shared source bytes while any child, revision or history depends on them.

## Options considered

- **Synchronous request processing** has few moving parts but ties recovery to a browser connection.
- **Database jobs** share transactional state and allow independent worker restarts. They require lease monitoring.
- **Separate message broker** increases independent throughput but adds coordination between database updates and message delivery.

## Consequences

Execution may repeat. Visible effects must be idempotent. Record attempts and failure reasons. Recover stalled jobs without silently overwriting shared edits or drafts. Store per-item outcomes separately from aggregate batch counts. A worker outage delays processing without blocking review of completed items.
