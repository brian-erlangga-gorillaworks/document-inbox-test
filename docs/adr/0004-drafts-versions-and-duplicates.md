# ADR 0004 · Private drafts and serialized decisions

**Status** Accepted · AC02–05

## Context

Reviewers may edit the same document, submit a stale approval or encounter two different scans of one invoice. Losing either draft or approving twice would breach the workflow.

## Decision

Separate the logical invoice, source selection, shared review revision, per-user draft, immutable approved versions and append-only team events. Use expected revision checks for shared and private writes. A draft retains its base snapshot. On mismatch return the base, latest authorized state and the user's changes for explicit resolution. Preserve drafts through terminal conflicts.

Team mutations carry idempotency keys bound to actor, action and payload. Return the recorded result on retry of the same command. Reject reuse with different content. Every committed decision records actor, time, affected version and reasons atomically.

Reserve the source digest within the workspace to prevent duplicate ingestion. Share that source for split children and intentional revisions. Serialize matching business keys at approval, including absent-number fallback keys. Lock keys in deterministic order and re-read candidate matches, pair resolutions, current version, eligibility and financial validation before committing. If the candidate set changed, return the new comparison for review. A justified distinct occurrence applies only to the reviewed pair.

Keep a single current-version pointer and at most one open correction per invoice. Atomically append a version, advance the pointer, publish shared changes, consume the approving draft and record the event. Preserve prior versions and other users' private drafts. Archive is a visibility attribute.

## Options considered

- **Edit locks** prevent some conflicts but abandoned sessions impede a shared queue.
- **Explicit optimistic reconciliation with transactional decisions** supports parallel work while protecting irreversible outcomes.
- **Automatic merging** reduces prompts but can separate totals, evidence and justifications that must be reviewed together.

## Consequences

The UI must explain conflicts at field and line level. Exercise simultaneous operations across separate sessions and database connections. Advisory presence never grants ownership. A distinct scan with insufficient matching information still requires human judgment.
