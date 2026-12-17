# ADR 0006 · Export reservations and immutable packages

**Status** Accepted · AC04–06, AC08

## Context

Two people may request the same export while a reviewer approves a correction. A network interruption may obscure whether packaging succeeded.

## Decision

Resolve selections server-side across pages. Present an ordered list of invoice-version IDs, eligibility and exclusion counts. Bind confirmation to that snapshot, including explicit re-export choices. At confirmation revalidate current pointers and prior exports in a transaction. Reserve first exports uniquely per version. If counts or eligibility change, refresh the summary for confirmation.

A durable job builds the package from immutable versions. Stage privately, verify component hashes and package digest, then transactionally validate current versions again, publish membership, record history and mark first exports. An intervening correction invalidates an unpublished package. Release claims after terminal failure or cancellation. A worker recovering an uncertain outcome reconciles package ID and state before retry. Never release a successful first-export marker.

Store successful package bytes and digest for exact redownload. A repeat download creates no new export membership. An intentional re-export creates a distinct attributed package. If a prior version was exported, include the last exported version ID, new version ID and replacement semantics even when intermediate versions never shipped. A new version carries the full replacement amount, never an inferred adjustment.

## Options considered

- **Generate downloads on demand** reduces storage but loses the exact historical file and makes concurrent exports ambiguous.
- **Mark exported at request time** avoids some races but hides invoices when packaging fails.
- **Reserve, validate and publish immutable packages** costs storage and coordination but supports recovery and historical reconciliation.

## Consequences

Exported means a durable package was generated. The application cannot guarantee download, external import or prevention of double posting by an external system. A correction requires explicit downstream handling. Include schema version and stable identifiers and display this limitation during handoff.
