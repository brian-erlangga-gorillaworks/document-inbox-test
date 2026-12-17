# Smart Document Inbox | Product requirements

**Version 1 · Owner approved 2026-12-16** · [Review package](../spec-review.md) · [Decision record](review-rules.md) · [Acceptance contract](../../.engine/golden/golden.yaml)

## Problem and outcome

An accounts payable team handles 100–500 documents daily. A wrong total, second scan or superseded export can corrupt the accounting handoff. A clerk needs to see what deserves attention, compare it with the original and deliver a verified record once. Approval certifies data review only. The business retains payment authority.

## Confirmed scope

The owner chose one shared team with seeded, authenticated reviewers (Q1–5, Q24). Everyone can ingest, verify, approve, reject and export. Personal drafts remain private. The same person may perform every step. Support invoices including zero totals and credit notes, international currencies and an English interface (Q28–30).

Use synthetic documents, deterministic extraction and persistent full-stack services. Unknown uploads allow manual entry. Exclude live OCR, real customer use, payment workflows, accounting integrations, currency conversion, automated approval, enterprise provisioning, offline synchronization and cloud deployment. No Azure services or Azure sign-in at any stage.

## User journeys

1. **Triage.** Sign in, open the prioritized inbox, filter a batch or resume a draft. See counts, next actions and review status.
2. **Ingest.** Select samples or upload up to 100 PDFs, PNGs or JPEGs. Track each independently. Split bundled PDFs by page. Retry or replace failures without resubmitting successes. Each reviewable invoice opens with its source.
3. **Verify.** Jump from an issue to the precise page and field. Correct header values, line items or source regions. Resolve uncertainty, missing essentials, arithmetic and duplicate warnings. The issue count updates.
4. **Collaborate.** Resume an autosaved draft on another device. Share changes explicitly. If someone saved first, reconcile differences without losing edits. Hold, reject or link a duplicate with a path back.
5. **Approve.** Review the final values and approve explicitly. See an immutable version and attributed history. A correction leaves the prior version current until reapproval.
6. **Find and hand off.** Search across records and lines. Export selected or filtered current versions to structured CSV and JSON. See which versions were already exported, download an earlier package or export a correction with its predecessor identified.

## Golden examples and evaluation

The [contract](../../.engine/golden/golden.yaml) defines synthetic inputs. A misread 1,850.00 becomes 1,650.00 after correction. An accurate 1,150.00 against calculated 1,130.00 keeps its printed value and requires justification. Independent evaluators compare withheld sources, provider responses, actions, history, saved values and exports. All expected values match exactly except specified geometric tolerances.

## Acceptance

- **AC01** Every valid file or split reaches its own outcome. Failures leave successful siblings intact.
- **AC02** Required fields, confidence and discrepancy gates apply on the server. Every approval has a human actor.
- **AC03** Every reviewed field and line preserves original extraction, corrected evidence and exact normalized values.
- **AC04** Concurrent edits, retries and approvals lose zero acknowledged changes and create zero duplicate approvals.
- **AC05** Exception recovery preserves history. Only one version per invoice is current.
- **AC06** Search returns the expected set. Exports preserve exact versions with zero unintended repeat exports.
- **AC07** All core tasks work on desktop and mobile, meet WCAG 2.2 AA and pass visual and timed [usability checks](acceptance.md).
- **AC08** At 100,000 records and 20 active users, search p95 is below 500 ms. Restart loses zero acknowledged saves.
- **AC09** Every critical scenario passes independently, including blind evaluation. Missing human evidence stays pending.

## Decisions and risks

**Confirmed** by the brief and Q1–34 as mapped in the decision record. High confidence can hide errors. A generated package cannot prove import.

**Approved defaults** include verification cutoffs, rounding tolerance, revision export rules, measurements and [architecture](../spec-review.md#architecture-decisions).

**Open decisions** concern blind evaluation custody and human evaluation arrangements. No acceptance claim can precede that evidence. The [review package](../spec-review.md) lists outstanding questions.
