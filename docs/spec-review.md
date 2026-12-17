# Smart Document Inbox · Specification for approval

**Version 1 · GWStack /spec · Owner approved 2026-12-16**

The team should be able to answer three questions for any exported invoice. What did the supplier send? What did a reviewer change and why? Exactly which version left the inbox?

## Specification documents

| Document | What to review |
|---|---|
| [Product requirements](prd/smart-document-inbox.md) | Scope, six user journeys and nine acceptance criteria |
| [Decision record and business rules](prd/review-rules.md) | Confirmed choices from the 34 interview topics, followed by approved defaults |
| [Acceptance cases](prd/journeys.md) | 27 independent journeys, 11 boundary and recovery cases and seven quality gates |
| [Measurement protocol](prd/acceptance.md) | Reproducible conditions, pass thresholds and human evidence requirements |
| [GWStack done contract](../.engine/golden/golden.yaml) | The same 45 cases in machine-readable form, ready for later test design |

## What a day in the inbox looks like

A clerk uploads a batch and goes back to the queue. A temporary failure retries independently. A bundled PDF becomes three reviews sharing one original. The clerk opens an uncertain value, checks the printed region, fixes the amount and saves privately. A teammate can see a shared correction only after it is published or approved.

A printed total of 1,150.00 against a calculated 1,130.00 is a different problem. The reviewer keeps the printed total and records why it can be accepted. Approval verifies the data for accounting. It never authorizes payment.

If two people select 65 approved records with 50 previously exported, each preview initially offers 15. The first confirmed export reserves those versions. The other reviewer must refresh before proceeding. A later correction preserves the old package and identifies the replacement version. External import remains outside the system.

## Approved defaults that affect behavior

The owner approved these recommendations with Draft 1.

| Proposal | Consequence |
|---|---|
| Use 80% and 95% confidence cutoffs and one minor currency unit of arithmetic tolerance. | Reduce low-value prompts while retaining exact saved amounts. A high-confidence mistake can still require human discovery. |
| Make every PDF page belong to exactly one child and freeze the split after first approval. | Prevent orphan pages and preserve evidence. Later boundary mistakes need a linked correction. |
| Allow justified distinct occurrences for probable duplicates. | Legitimate reused numbers can proceed. Exact file duplicates remain blocked. |
| Keep trashed sources recoverable throughout v1. | Avoid deleting a shared original before a retention period and deletion policy exist. Storage grows. |
| Export a complete replacement version with its predecessor ID. | Downstream staff must account for the earlier export. Package generation cannot establish external import. |
| Test five independent users on both device classes and at least 12 sealed sources. | Automated checks alone cannot establish release readiness. |

## Architecture decisions

All seven records are **accepted**. Each describes alternatives and consequences.

1. [Portable runtime and persistent storage](adr/0001-runtime-and-storage.md) — local Compose, TypeScript, PostgreSQL and S3-compatible storage, with no Azure dependency or login.
2. [Provider contract and evidence](adr/0002-extraction-and-evidence.md) — deterministic extraction today, replaceable reader later.
3. [Durable processing and recovery](adr/0003-processing-and-recovery.md) — replay without duplicate effects.
4. [Private drafts, approvals and duplicate checks](adr/0004-drafts-versions-and-duplicates.md) — explicit reconciliation before shared changes.
5. [Financial semantics](adr/0005-financial-semantics.md) — exact decimals, missing values, currency precision and credit direction.
6. [Export snapshots](adr/0006-export-snapshots.md) — recoverable reservations and immutable downloads.
7. [Independent evaluation](adr/0007-independent-evaluation.md) — separate answers, scoring and human evidence.

## Open decisions and exclusions

| Unresolved question | Agreed disposition and impact |
|---|---|
| Who controls the blind pack and comparison logic? | Appoint an independent custodian before preparing sealed inputs. Until then the blind gate remains pending. |
| Who conducts human acceptance and on which exact device versions? | Assign a facilitator, evaluators and accessibility reviewer before acceptance. Record the test matrix. Human checks remain pending without evidence. |
| What retention interval would permit permanent deletion? | Defer purge entirely from v1. Keep restore and archive available. |
| Which accounting system consumes corrections? | Defer connectors and external reconciliation. Deliver documented CSV and JSON with stable lineage. |

No real customer processing, live OCR, cloud provisioning, automatic approval, payment authorization or external accounting writes are included. No application, mockup, tickets, test implementation or withheld answers are part of this draft.

## Approval record

On 2026-12-16 the owner approved Draft 1 as the version 1 baseline, including the PRD, decision record and defaults, seven ADRs, acceptance protocol and 45-case contract, with the stated deferrals. Implementation, mockups, ticket creation and acceptance execution remain separate steps.
