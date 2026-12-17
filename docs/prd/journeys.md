# Independent acceptance cases

**Version 1 · Approved criteria · All results pending** · [Methods](acceptance.md) · [Machine-readable contract](../../.engine/golden/golden.yaml) · [Review package](../spec-review.md)

Each case starts from isolated synthetic data. IDs identify future tests. The first eight cases describe public input scenarios. Sealed inputs remain outside this package.

## Source documents and outcomes

### J01 · Clean invoice

*AC01, AC02, AC03, AC06*

New team. Northstar.pdf from Northstar Office Supplies Ltd. has INV-2026-00482, PO-8842, issued 2026-12-01, due 2026-12-31, CAD. Lines 4 × 250, 6 × 45 and 1 × 80.

Select sample → Inspect lines → Approve → Reopen in second session → Export.

**Pass when** — One current v1, line amounts 1000.00, 270.00 and 80.00, subtotal 1350.00, tax 175.50 and total 1525.50. Dates, references, supplier, actor and three ordered rows agree across storage, the joined CSVs and JSON.

### J02 · Confident but incorrect

*AC02, AC03*

Misread.pdf prints INV-1042 and CAD 1650.00. The provider returns INV-1O42 at 61%, 1850.00 at 99%, missing tax, subtotal 1460.18. Printed tax is 189.82.

Inspect full record → Correct number and total → Supply tax and link evidence → Approve → Reload.

**Pass when** — No automatic approval. Final INV-1042, 1650.00 and 189.82 are exact. Original errors, scores and missing observation survive beside reviewed evidence.

### J03 · Supplier arithmetic error

*AC02, AC03*

Mismatch.pdf prints and extracts 1000.00 subtotal, 130.00 tax, 1150.00 CAD total.

Attempt approval → Enter whitespace → Justify difference → Change tax and undo → Reaffirm reason → Approve.

**Pass when** — First two attempts blocked. Changed operands invalidate the reason. Approved total stays 1150.00, calculated 1130.00, difference +20.00, attributed justification retained in history and export.

### J04 · Unrecognized contractor image

*AC01, AC02, AC06*

Unknown JPEG has supplier Elm Services, date 2026-11-04, CAD 450.00, no number, tax, due date, subtotal or table.

Upload → Choose manual review → Try approval without reference → Confirm absent number → Acknowledge omissions → Save and reload → Approve.

**Pass when** — No invented extraction. One stable generated internal reference, null supplier number and omitted values, zero lines and 450.00 total. JSON null and empty CSV tax differ from explicit zero.

### J05 · One PDF, three invoices

*AC01, AC03, AC05*

Bundle.pdf has 12 pages. Page 12 supports invoice three.

Try gaps and overlaps → Assign 1–3, 4–5 and 6–12 → Confirm → Approve first → Hold second → Open third.

**Pass when** — Invalid mapping blocked. Three independently tracked children share one intact original. No parent approval. Third child page one maps to original six. Supporting page 12 remains accessible. Resplitting frozen.

### J06 · Credit and zero

*AC02, AC03, AC06*

Credit.pdf prints −250.00 CAD against an approved 1500.00 invoice. Warranty.png prints 0.00 CAD.

Classify credit → Link original → Confirm sign → Approve → Try zero invoice before and after acknowledgement → Export.

**Pass when** — Two distinct records. Credit effect exactly −250.00, original unchanged, invoice effect 0.00 only after acknowledgement. Classification and optional link survive export.

### J07 · Locale ambiguity

*AC02, AC03*

Three invoices present 1.250,50 €, ¥125,050 identified as JPY, and $1,250.50 with 04/12/2026 and no locale.

Review normalized suggestions → Attempt ambiguous approval → Explicitly select USD and 12 April → Approve separately.

**Pass when** — EUR 1250.50, JPY 125050 and USD 1250.50. Dollar sign and date require resolution. Store 2026-04-12 for the last. No combined currency total.

### J08 · Partial batch recovery

*AC01, AC04*

50 files include 43 valid, three transient first attempts, two encrypted PDFs, one corrupt PDF and one unsupported file.

Upload → Leave page → Return → Wait for retries → Replace encrypted and corrupt files with distinct valid copies → Dismiss unsupported file.

**Pass when** — Initial per-file outcomes account for all 50. After retry 46 ready. After replacements 49 ready and one unsupported outcome. No second submission or lost work for successful siblings.

## Team workflows and recovery

### J09 · Risk thresholds

*AC02, AC03, AC07*

One invoice includes confidence values 95%, 94%, 80%, 79% and unscored observations on critical and noncritical fields.

Open issues → Try grouped confirmation → Resolve remaining fields individually → Change a verified value → Approve.

**Pass when** — 95% alone requests no action. Critical 94% and 80% require individual review. Noncritical medium can group. All 79% and unscored machine values require individual action. Edited value preserves original score.

### J10 · Edit source evidence

*AC03, AC07*

Two-page image PDF has the total linked to the subtotal and no purchase order region.

Select wrong box → Focus total → Rotate and zoom → Reassign to page two → Draw and resize PO region → Undo resize → Save and reopen.

**Pass when** — Both directions focus the intended field. Corrected page and geometry meet the protocol tolerance. Previous evidence remains inspectable. Keyboard controls can reproduce the result.

### J11 · Cross-device private draft

*AC04, AC05*

Two seeded reviewers and a 60-line invoice.

A edits line 60 on desktop → Wait for Saved privately → Close → B opens record → A resumes on mobile → Explicitly share → B reloads.

**Pass when** — Only A can read the draft or see its note. B initially sees old values, then sees the exact shared line and one attributed shared event.

### J12 · Colliding edits

*AC04*

A and B load the same base. A edits supplier. B edits total.

A saves → B saves stale changes → Compare original, latest and private → Reconcile → Save again.

**Pass when** — B retains edits. No automatic merge. Resolved shared revision contains both intended edits with correct actors and bases. Repeat with same-field edits and explicit selection.

### J13 · Approval race

*AC04, AC05*

A and B review the same eligible version with separate private drafts.

Synchronize approval requests → Retry the successful request after a lost response → Attempt stale shared save.

**Pass when** — One approval, current version and approval event. Winning replay returns the same identity. Losing user sees final status and retains private comparison, with no overwrite.

### J14 · Same bytes uploaded twice

*AC01, AC04*

Two browsers upload identical PDF bytes under different names concurrently.

Synchronize uploads → Follow existing-document link → Repeat upload after trash → Restore.

**Pass when** — One logical source and one active review. No extra children. Trash offers restore. A repeated upload cannot bypass exact matching.

### J15 · Different scans, same number

*AC02, AC04, AC05*

Two scans share supplier, type and invoice number. Distinct binary digests.

Open both before processing completes → Attempt simultaneous approval → Compare → Mark one duplicate → Reopen with reason.

**Pass when** — Unresolved pair cannot produce two approvals. Comparison links original evidence and status. Duplicate excluded from export. Reopening restores the duplicate gate and preserves history.

### J16 · Legitimate similar bills

*AC02, AC05*

Same supplier and total with different numbers. Another pair has no supplier number, equal dates, currencies and totals.

Review recurring invoices → Inspect missing-number warning → Distinguish two legitimate invoices → Change key fields.

**Pass when** — Recurring invoices proceed. Missing-number pair warns regardless of generated references. New keys invalidate stale dispositions. No automatic rejection.

### J17 · Correct an exported invoice

*AC04, AC05, AC06*

Approved and exported INV-1042 v1 for 1500.00. Supplier sends a corrected 1350.00 invoice.

Choose linked revision → Inspect differences → Approve v2 → Export → Redownload v1.

**Pass when** — v1 remains current until v2 approval. Only v2 is current afterward. New package marks replacement, carries 1350.00 and prior exported ID. Old package digest and v1 values unchanged.

### J18 · Recover exceptions

*AC05*

One unreadable bill with a follow-up date and one incorrectly rejected bill.

Hold first → Advance clock → Resume and replace → Reject second → Reopen with reason → Inspect team history.

**Pass when** — Due hold resurfaces. Neither excluded item can be exported. Recovery returns to review with prior reasons, timestamps, actors and source history intact.

### J19 · Archive and restore

*AC05, AC06*

Unapproved review, rejected record and exported current version.

Trash and restore review → Archive rejected and approved records → Explicitly find archived → Restore visibility.

**Pass when** — Restore retains original work. Approved version cannot be trashed. Default active views hide archived items. Export history and version identities remain unchanged.

### J20 · Find an old purchase

*AC06, AC07*

Two invoices from last month, one containing ergonomic chair only in a line. A third match is older.

Search phrase → Restrict dates → Save view → Open result → Return → Share filter URL with second user.

**Pass when** — Exactly the intended line match with explanation. Context restored. Personal view stays private. Shared URL applies authorized filters only. No private notes appear.

### J21 · Review a queue

*AC06, AC07*

Three eligible results with due dates, one unresolved hold and one rejected record.

Filter and sort → Open first → Another reviewer resolves second → Approve first → Review next → Finish.

**Pass when** — Next opens third in current sort in one action. Counts reconcile. No hold or terminal item included. Exhausted queue offers return or filter reset.

### J22 · Smart export across pages

*AC04, AC06*

65 current approved versions, 50 previously exported, 13 new and two corrections.

Select all filtered pages → Inspect preview → Export default → Inspect package → Explicitly re-export one prior version.

**Pass when** — Default package has exactly 15 unique versions including two corrections. All rows join correctly and manifest counts and hashes match. Explicit repeat is separately attributed.

### J23 · Concurrent packaging

*AC04, AC06, AC08*

Two sessions confirm overlapping first exports.

Race confirmations → Fail worker after staging → Resume or retry → Redownload after simulated lost response.

**Pass when** — Overlaps refresh before confirmation. Staged bytes are inaccessible. No failed package consumes eligibility. Exactly one first-export membership per version and stable bytes on recovery.

### J24 · Correction during packaging

*AC04, AC05, AC06*

A has staged an export containing v1. B has a valid v2 ready.

Pause before publication → Approve v2 → Resume export → Refresh selection.

**Pass when** — Unpublished stale package cannot complete. Reservation released. v2 eligible. No incorrect claim that v1 was delivered.

### J25 · Interrupted work

*AC01, AC04, AC08*

A batch is processing while a separate invoice has a saved private draft.

Restart worker and database around commit → Retry timed-out submission → Deliver stale result after cancellation → Reopen.

**Pass when** — One outcome per active generation. No late resurrection. Stored source and draft unchanged. Stalled work reclaimed within 60 seconds once healthy.

### J26 · Session expiry and connection loss

*AC02, AC04, AC07*

A is editing on a phone with an acknowledged draft.

Lose connection → Edit → Retry → Expire session → Sign back in as A → Resume → Sign out and open as B.

**Pass when** — Open tab retains pending work and never reports false success. Reauthentication permits reconciliation. B cannot retrieve A’s draft from UI, prior navigation or server.

### J27 · Full phone workflow

*AC01, AC02, AC03, AC06, AC07*

A phone user receives a two-invoice PDF and a second scan of one bill.

Upload → Split → Edit lines and regions → Compare duplicate → Resolve → Approve → Export and reopen history.

**Pass when** — Tasks complete without a desktop. Keyboard, orientation changes and touch selection preserve work. Persisted evidence and package match desktop expectations.

## Boundary and exception cases

### S01 · Input limits

*AC01*

Valid synthetic files at, below and above each boundary.

Test 99, 100 and 101 files → Vary individual and total bytes by one → Test 99, 100 and 101 PDF pages → Test 499, 500 and 501 lines.

**Pass when** — Accept inclusive limits of 100 files, 25 MB each, 500 MB total, 100 pages and 500 lines. Identify overages with removal, replacement or split actions. No silent truncation.

### S02 · Invalid files and exhausted retries

*AC01, AC08*

Empty, mislabeled, corrupted and encrypted files, valid PNG, JPEG and PDF, interrupted upload, permanently stalled reader and unknown digest.

Submit mixed files → Cancel or reselect transfer → Retry stalled reader after 5 s and 30 s → Exhaust → Choose manual entry or replacement.

**Pass when** — Specific explanation and recovery per outcome. No automatic loop. Invalid content cannot enter review. A valid unknown file bypasses retries. Successful files stay available.

### S03 · Approval guard matrix

*AC02, AC03*

Valid invoice with one changed input per trial.

Remove each essential → Try invalid date, missing type, unsupported type, negative invoice, zero credit and unsupported precision → Try UI and server approval → Correct.

**Pass when** — Each invalid submission leaves no approved version or approval event. Each blocker identifies the field and resolution. Absence declaration alone can replace a missing supplier number.

### S04 · Money precision boundaries

*AC02, AC03*

Independent JPY, CAD and KWD cases, decimal quantity 1.5 and price 2.35 in CAD.

Compare exact subtotal → Try one and two minor units difference → Remove tax → Override then export.

**Pass when** — Rounded CAD line is 3.53. One minor unit passes, two require a reason for every currency. Missing tax yields incomplete arithmetic. Signed exported values and decimal precision match exactly.

### S05 · Resplit and failed revision

*AC03, AC04, AC05*

Unapproved bundle with shared edits, plus a current approved invoice.

Attempt resplit → Cancel → Confirm revised selection → Inspect prior work → Initiate same-source correction → Reject it → Request another correction.

**Pass when** — Cancel loses nothing. Revised selection retains original pages and prior edits for deliberate transfer. Rejected correction leaves prior authority intact. Concurrent second open correction blocked with a link.

### S06 · Distinct occurrence and shared transitions

*AC04, AC05*

Probable pair confirmed as separate by independent expected answers, and a stale review tab.

Attempt distinct without reason → Justify pair → Approve both → Race hold, rejection, trash and approval on another record.

**Pass when** — Only the justified pair can coexist. Every race has one valid transition from the contested revision. Losing tab shows latest state with recoverable draft and unchanged audit trail.

### S07 · Private draft conflict

*AC04, AC07*

Same user opens two devices. A second user owns a separate saved view.

Write drafts against same base → Retry after timeout → Select latest or personal changes → Discard after confirmation → Switch identities.

**Pass when** — No private lost update. First conflicting draft remains recoverable until resolved. No repeated shared event and no cross-user private data or saved view.

### S08 · Search boundaries and empty screens

*AC06, AC07*

Records with matching supplier, PO, reference, shared note, header, filename and lines, equal dates, nulls and mixed currencies.

Search each location → Combine filters → Page through ties → Sort by amount → Clear empty results → Remove a saved view.

**Pass when** — Exact independently seeded result IDs. No missing or repeated rows across stable pages. Currency selection required for amount comparison. Clear filters restores results. Empty inbox offers samples or upload.

### S09 · Export failure and historical access

*AC06, AC08*

No eligible versions, then a version with commas, quotes, line breaks and international characters in its data.

Open empty preview → Include eligible row → Force object write failure → Retry → Parse independently → Temporarily interrupt download.

**Pass when** — Explain exclusions. Failed run consumes no version. CSV and JSON round-trip strings and ordered IDs. Retry succeeds once. Download interruption preserves completed history with a retry action.

### S10 · Reachable state inventory

*AC01, AC02, AC03, AC04, AC05, AC06, AC07, AC08, AC09*

Every implemented route, dialog, control and transition.

Inventory empty, loading, partial, stale, error, offline, timeout, success, denied, unavailable preview and cancelled states → Exercise each recovery.

**Pass when** — Every reachable state shows truthful status and an accessible next action. No dead end, false success or data loss. Attach coverage map and add missing cases before sign-off.

### S11 · Provider interchange

*AC01, AC03*

The same known document under two names, plus a new digest under the original name and an independent alternate adapter.

Replay by digest and pages → Substitute pending and terminal responses → Cancel → Supply invalid box and unscored value.

**Pass when** — Renaming leaves observations unchanged. Unknown bytes never receive the old answer. Alternate adapter requires no review logic change. Malformed evidence opens manual linking. No invented confidence.

## Quality and independent evidence

### Q01 · Timed usability

*AC07*

Five independent evaluators on desktop and phone using unfamiliar inputs.

Run the first-attempt protocol in acceptance.md → Record errors and assistance.

**Pass when** — At least four of five per device per task within 30 s clean, 90 s three corrections and 10 s reference search. No critical error. Action budgets 3, 1, 1 and 2 for upload, next, evidence and resume.

### Q02 · Visual review

*AC07*

All specified widths, browsers, long-content and error states.

Inspect captured states and transitions → Rotate phone → Open keyboard → Test zoom and reduced motion.

**Pass when** — No unintended page overflow, clipping, overlap, hidden action, shifting target, misaligned financial column or displaced evidence. Independent visual report required.

### Q03 · Accessible completion

*AC07*

All core tasks in recorded browser and assistive-technology matrix.

Audit applicable WCAG 2.2 A and AA criteria → Complete keyboard review, split, region edits, conflict recovery and export → Conduct screen-reader passes.

**Pass when** — Zero applicable failures. Results include manual evidence for focus, keyboard, contrast, reflow, live announcements, labels and non-drag alternatives.

### Q04 · Performance and contention

*AC01, AC04, AC06, AC08*

Reference load from acceptance.md with 100,000 records and 20 concurrent reviewers.

Measure 200 or more samples per metric → Run two batches → Repeat each race 50 times.

**Pass when** — Search p95 below 500 ms. Inbox, preview and durable autosave p95 at most 2 s. Feedback p95 at most 200 ms. Valid batch meets 120 s budget. Zero integrity violations.

### Q05 · Sealed evaluation

*AC01, AC02, AC03, AC04, AC05, AC06, AC09*

Independent custodian freezes 12 or more unseen synthetic sources and hidden expected results before evaluation.

Record candidate and manifest digests → Run ordinary UI and provider boundary → Independently inspect observations, persistence, history and downloads.

**Pass when** — All withheld cases pass under acceptance.md. Exact answers and ordered rows, normalized edges within 0.002 and overlays within 2 CSS px. No hidden answers or scoring logic exposed to the builder. Missing custody or evidence stays pending.

### Q06 · Portable persistence

*AC01, AC04, AC08*

Fresh local environment with no cloud accounts or external services.

Initialize local services → Create shared edits, draft, approval and export → Restart with persistent volumes → Sign in from another client.

**Pass when** — All committed state, source digests, audit identities, draft isolation and prior package bytes survive. Recovery requires no Azure service, account or login.

### Q07 · Independent final readback

*AC09*

Frozen candidate, completed case reports and the route inventory.

Verify isolated results for J01 through Q06 → Inspect shuffled automated reruns → Reconcile route inventory and human evidence with the exact candidate.

**Pass when** — All preceding cases including blind and human gates pass. Incomplete or mismatched evidence remains pending. No earlier or partial pass is substituted.
