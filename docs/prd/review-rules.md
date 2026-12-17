# Product decisions and review rules

**Version 1 · Approved** · [PRD](smart-document-inbox.md) · [Acceptance methods](acceptance.md)

The numbered answers below record the owner's choices. The owner approved the additional rules following the table as part of Draft 1. They are distinguished here from decisions made during the interview.

## Confirmed requirements

| Source | Decision |
|---|---|
| Brief, Q1–3 | Accounts payable, verified records for accounting, one shared team with equal review rights. |
| Q4–6 | Optimistic concurrency, editable headers and lines, justified arithmetic overrides. |
| Q7–9 | Generate a distinct internal reference for absent numbers. Block exact duplicates, resolve probable matches, warn on possible matches. Preserve approved versions. |
| Q10–12 | Hold, reject, duplicate and recover. Provide samples and uploads, manual fallback and manual PDF splitting. |
| Q13–15 | Exception-first review with mandatory human approval, risk-based verification and editable two-way source evidence. Q13's final clarification selects C. |
| Q16–17 | Structured CSV and JSON. Default to unexported versions with opt-in repeats. Q17's clarification selects C. |
| Q18–21 | 25–100 files per typical batch, 5–20 active users, 100,000 records. Action-oriented queue, saved views, comprehensive record search and full mobile parity. |
| Q22–25 | Private drafts with server autosave, independent recovery, seeded real sessions, lifecycle retention. |
| Q26–27 | Self-contained local deployment ready for future hosting, financial workspace with productivity-oriented interaction. |
| Q28–30 | Essential fields only, invoices including zero and credit notes, international formats with no FX conversion. |
| Q31–32, Q34 | Withheld independent evaluation, production-quality measurable gates, human task timing and visual inspection. |
| Q33 | PDF, PNG, JPEG. At most 100 files, 25 MB each, 500 MB combined, 100 PDF pages per file and 500 lines per invoice. |
| Owner's project instructions | GitHub permitted. Do not use Azure or the owner's Azure login throughout development. Approval precedes any downstream work. |

## 1. Intake and recovery

Show the synthetic-use notice before selection. Offer about 30 downloadable samples. A sample and its uploaded bytes follow the same path. Validate actual content. Treat MB as 1,000,000 bytes. Explain per-file rejections. For excess batch count or aggregate bytes, keep the selection editable and require removal before submitting. Never silently truncate lines, files or pages.

Track transfer separately from server processing. Show queued, processing, retry scheduled, ready, failed or cancelled per file. Preserve progress when navigating. Once the server accepts bytes, closing the tab does not stop the job. Interrupted local transfers need reselection. Retry transient failures after 5 and 30 seconds, then offer Retry or manual review if readable. Unlock encrypted files outside the app. Replace invalid sources. Cancel unfinished work without creating a record. New extraction attempts cannot overwrite human edits.

For bundled PDFs, map original page numbers to ordered, nonoverlapping ranges. Account for every page, including supporting pages attached to one invoice. Show a preview before confirming. A bundle is a container, never an approvable invoice. Each child can be reviewed independently. Before any child approval, revising the split requires explicit confirmation and protection of existing edits. Preserve prior work as read-only history and offer transfer to the new ranges. Freeze boundaries on first approval. A later source correction uses a linked revision.

## 2. Work and evidence

Open the active queue with resumable personal drafts and overdue holds easy to reach. Show per-filter counts, avoiding double counting documents with several issues. Order actionable reviews by earliest due date, then oldest upload, then stable ID, with undated items last. Keep failures and duplicate decisions in Needs attention. Review next follows the active sort and skips items that ceased to qualify. Explain an exhausted queue.

A focused issue opens the correct page and zooms to evidence. Selecting a region focuses the field or line cell. Support multiple regions per value. Keep pan, zoom, rotate, reset, thumbnails, evidence adjustment, undo and original-value inspection available. Offer keyboard and numeric region controls alongside drag handles. A missing region shows “No source linked” and an optional linking action. Never invent coordinates.

Desktop uses resizable source and editor panes. Mobile uses alternating views, a magnified evidence crop, line editor, comparison tabs and adjustable touch handles. Preserve focus, zoom and draft through navigation and rotation. Use restrained accents, aligned tabular amounts, visible labels and non-colour status cues. Avoid decorative dashboard content. Keep primary actions visible without obscuring the edited field.

## 3. Approval rules

| Condition | Approved decision and visible consequence |
|---|---|
| Required data | Require document type, nonblank supplier, supplier number or confirmed absent number with generated reference, unambiguous valid invoice date, supported currency and total. Missing or invalid essentials block approval. |
| Missing number | Require “Absent on source” before issuing one stable internal reference. Preserve a null supplier number. A failed read alone does not establish absence. |
| Other fields | Edit due date, payment terms, purchase order, subtotal, tax, discount, supplier address and tax ID. Each line supports description, quantity, unit price and amount. Add, remove and reorder lines. Warn on absent due date, subtotal, tax or lines. Allow an acknowledgement group. Remaining omissions stay empty. |
| Confidence | High at 95% or more, medium from 80% to below 95%, low below 80%. Low values always need individual action. Medium critical fields need individual action. Group medium noncritical values only after listing them. |
| Critical fields | Type, supplier, reference, invoice date, currency and all monetary amounts including line prices and amounts. Ambiguous dates or currencies require explicit selection at any confidence. A human correction counts as verification. Preserve the original score. |
| Arithmetic | Check quantity × price against line amount, complete line sums against subtotal, and subtotal − header discount + tax against total when components are known. Represent delivery as a line. Skip incomplete checks visibly. An absent discount means no stated reduction for this calculation. Never fill absent tax or subtotal with zero. |
| Discrepancy | Round once per comparison to the currency scale, ties away from zero. Differences up to one minor unit pass. Larger differences require explicit acknowledgement and a nonblank reason tied to the exact operands. Never silently rebalance values. |
| Financial direction | Invoice totals must be nonnegative. Require acknowledgement of zero. Credit notes require positive magnitude and explicit credit type, with optional invoice link. Preserve printed signs, display the effect and export credits as negative exactly once. Reject unsupported types from approval. |
| Final gate | Show all blockers, residual warnings, duplicate dispositions and intended version. An explicit approval submits the reviewed values atomically. Changed values or source invalidate affected acknowledgements. No bulk approval. |

## 4. Collaboration and decisions

Show advisory reviewer presence. Mark Saving, Saved privately, Unsaved or Save failed accurately. A private draft is bound to a user, shared version and draft revision. Explicit shared save publishes values and shared notes. Discard requires confirmation. Resume only under the same identity. Connection loss preserves current edits in the open editor and offers retry. Cross-device recovery covers acknowledged saves. Do not promise offline recovery after closing an unsaved tab.

On conflict show original, latest and personal differences, including lines and evidence. Require explicit reconciliation even for disjoint edits. A stale terminal action cannot silently reopen a record. Preserve stale drafts privately for comparison and allow deliberate transfer to a permissible revision.

| Match at ingest, edit or approval | Action |
|---|---|
| Same file bytes, regardless of name | Link to the existing upload or restore it from trash. Show all existing children. No second active copy. A same-source correction starts on the record. |
| Same normalized supplier, type and supplier number, different bytes | Compare sources, differences, status and export history. Require duplicate, linked correction, or justified distinct occurrence. Recheck the exact pair before approval. |
| Missing number with same supplier, date, currency and total | Warn and link for inspection. Internal references never act as supplier numbers. |
| Similar supplier names, or recurring amounts with different numbers | Show context if useful. No automatic duplicate block. |

Normalize comparison keys with Unicode normalization, case folding and trimmed, collapsed whitespace. Preserve significant punctuation and leading zeroes. Apply decisions to the matched pair and current identifying values only. Changed identifiers trigger a fresh check.

Hold requires a reason and optional follow-up date. Resume returns to review. Reject and reopen require reasons. A duplicate links to the original and can be unlinked with justification. All three dispositions exclude approval until resolved. Archive hides terminal items from active views. Restore visibility without changing approval status. Trash unapproved work only. Restore with duplicate checks. **Defer irreversible purge** until a retention window and shared-source deletion policy are approved. Never hide an active child by trashing its container.

A correction can use the same source or a new file. Allow one active revision per invoice. Until approved, the existing version remains current. Rejecting a revision leaves the current version intact. Approval supersedes the predecessor atomically. History identifies actor, time, event, versions, reasons, shared differences, source and export links. Private content never appears in team search or history.

## 5. Finding and exporting records

Search filenames, supplier, header values, references, purchase orders, line descriptions and shared notes. Match case-insensitive substrings, show the matched field, and search current records by default. Include historical and archived results explicitly. Combine filters with AND across categories, OR within one. Support status, issue, type, uploader, date ranges, currency and amount. Require one currency for amount ranges or financial sorting. Sort also by supplier, status, upload, invoice and due dates. Restore filters, sort, scroll and selection on return. Personal saved views retain criteria. Shared URLs carry filter context only.

Offer one, selected rows or the entire filtered set across pages. Freeze the reviewed version list at confirmation and show included, skipped, correction and previously exported counts by currency. Require refreshed confirmation if eligibility changes. Exclude archived records by default and show unexported counts before archiving. Archived current versions may be explicitly selected.

Export only approved current versions. Generate a ZIP with invoices.csv, line_items.csv, invoices.json and manifest.json. Link lines by invoice and version IDs. Preserve record type, normalized dates, currency, exact decimal strings, source reference, verification and override reasons, and predecessor IDs. Include a correction indicator and last exported predecessor when applicable. Missing CSV values are empty, JSON values null. Include schema version, counts, timestamp, package ID and content hashes for data files in the manifest. Offer byte-identical historical downloads. Report package generation separately from any external import.
