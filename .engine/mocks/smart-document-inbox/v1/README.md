# Folio · Smart Document Inbox

**GWStack /mock · v1 · Approved 2026-12-17**

[Open A · Register](register.html) · [Desktop](previews/a.png) · [Phone](previews/a-390.png)

[Compare all four](compare.html) · [Scenario library](scenarios.html) · [Approved requirements](../../../../docs/prd/smart-document-inbox.md) · [Acceptance cases](../../../../docs/prd/journeys.md)

Open **register.html** in a current desktop browser. No install, server, credentials or network connection required. The gallery switches between actual desktop and phone captures. Open a tile to use the responsive workspace. The four designs have separate local histories. Use the Folio logo or Alt + 1–4 to change designs. Alt + I jumps to an issue. Ctrl + Enter opens the approval summary. Account → Reset sample data restores the selected prototype. On phones use Menu → Compare designs.

| Direction | Best use | Trade-off |
| --- | --- | --- |
| [A · Register](register.html) | Filter a mixed batch and work from due dates | A separate step opens the editor. |
| [B · Desk](desk.html) | Repeated desktop review with queue, source and fields together | Less room for the page at narrow widths. |
| [C · Guided](guided.html) | Resolve one flagged value at a time using its printed crop | Full details require switching to Fields. |
| [D · Ledger](ledger.html) | Inspect a long table while checking invoice identity in the preview | The preview is for triage. Open the document for exact comparisons. |

## Approved design

- **Direction** — A · Register, with a table-first inbox and dedicated review workspace.
- **Version** — v1, [register.html](register.html) → [index.html?v=a](index.html?v=a), desktop and mobile.
- **Approval** — On 2026-12-17 the owner explicitly approved A as the final mockup. Use this variation as the implementation and visual review baseline.

B, C and D remain available for comparison only. The approved PRD, ADRs and acceptance criteria still govern implementation. The [evidence](proof.md) documents the limits of the simulation.

### A five-minute comparison

1. Open Alpine Supply Co. Compare INV-1O42 with the printed INV-1042. Correct the letter O to zero and change 1850.00 to 1650.00. In Guided, confirm each correction. Approve, check the receipt and use Review next.
2. Open Vale & Co. Its printed 1150.00 disagrees with the 1130.00 calculation. Explain the discrepancy. Check that the source amount stays unchanged.
3. Choose Upload → Try sample documents → 12 pages. Open the result and choose More → Split. Try an overlap, then split into 1–3, 4–5 and 6–12. On a phone switch to Document to verify page mapping.
4. In Records, select approved documents and export. Review the skipped versions and download the ZIP. Navigate to Exports to download the earlier bytes again.
5. Try [a conflict](index.html?v=b&state=conflict), [a duplicate](index.html?v=b&state=duplicate&dialog=compare) and [an interrupted export](index.html?v=a&state=exporterror). Scenario state is isolated from the normal variation. Use the account menu to reset before replay.

### Flow map

Labels refer to the [approved case catalogue](../../../../docs/prd/journeys.md). The proof column names browser checks or direct states. A simulated interaction cannot certify the corresponding production gate.

| Cases | Entry → interaction → visible result | Proof and remaining scope |
| --- | --- | --- |
| J01–03, AC02–03 | Northstar, Alpine or Vale → inspect issues → correct or justify → approval receipt | Alpine at both widths in A–D, J01 and J03. Synthetic observations only. |
| J04–05, AC01 | Samples → manual reference or split → approved manual record or separate reviews | J04 and J05 include a rejected overlap. Full resplit and transfer of prior edits are pending. |
| J06–07, AC02–03 | Credit, zero and ambiguous samples → classify or acknowledge → confirm amount and date | J06 and J07. Full currency precision matrix and optional credit links remain pending. |
| J08, AC01 | Orbit Logistics → retry → ready for review | J08 plus file validation in J14. No live queue, exact 50-file timing or automatic retry schedule. |
| J09–10, AC02–03 | Confidence case → verify risks. Choose a region → focus the field → adjust or undo | J09, J10. Numeric coordinates and drawing are available. Multiple regions, touch handles and geometric scoring remain pending. |
| J11–13, AC04 | Change reviewer after a private edit, reconcile in Conflict or open Approval race → explicit shared result or blocked overwrite | J11–13 simulate separate identities, reconciliation and stale outcomes. No genuine multi-client locking. |
| J14–16, AC04–05 | Re-upload identical image or compare scans → existing link, duplicate or acknowledged warning | J14–16. Probable matches and missing numbers are examples, without a live concurrent reservation. |
| J17–19, AC05 | Approved record → new revision → reapprove → inspect old version. Hold, reject or trash → resume, reopen or restore | J17–19. Archive also has a scenario. Follow-up scheduling, long-term retention and immutable service history are pending. |
| J20–21, AC06–07 | Search ergonomic chair → line match → save view. Approve Northstar → Review next | J20–21. No 100,000-row index, shared filter URL or live queue updates. |
| J22–24, AC06 | Records → preview → first export or opt-in repeat → ZIP and history. Interrupted or stale export → retry | J01/J22, J24 and S09. Real local ZIP bytes. J23 uses simulated failure only. No simultaneous packaging or external posting. |
| J25–27, AC07–08 | Cancel processing, reconnect after offline edits, use phone document and field controls | J25, J26, J05 and Alpine phone runs. Cross-device, restart, mobile hardware and combined J27 flow remain pending. |
| S01–05 | Upload invalid files, omit essential fields, inspect totals and bundle boundaries | S02, J03–05, J14. No complete limits, resplit or precision proof. |
| S06–11 | Resolve duplicates, switch accounts, clear filters, retry exports, open empty, loading, denied and worst-case states | J11–16, J20, S09 and scenario library. Provider substitution, parallel writes and exhaustive state coverage are pending. |
| Q01–07, AC07–09 | Inspect [layout evidence](layout.json), previews and interaction checks | Prototype checks only. Human timing, assistive technology, load, service recovery, withheld evaluation and independent readback remain pending. |

### Local behavior and proof

Only synthetic files belong here. Sample pages are drawn locally. Arbitrary PDF, PNG and JPEG uploads use manual entry. The browser keeps demo state in local storage and uploaded source blobs in IndexedDB. Reset clears the variation's working records. Use browser site-data controls to purge cached file bytes. Use a single tab per variation. No sign-in service, production storage, live OCR, cloud access or real accounting connection is present.

The validation scripts are optional. From this directory with Playwright 1.57 and Chromium available to Node, run `node verify.cjs` for interaction paths and `node layout.cjs` for width and focus inspection. Run `node capture.cjs a b c d a-390 b-390 c-390 d-390` to regenerate previews. The scripts use fresh browser contexts. The GWStack UI checker also needs axe-core and the engine bundle. [Proof summary](proof.md) lists scope and limitations.

Local assets include Inter, Lucide paths, fflate and PDF.js. Their licenses are in assets. All vendor marks and examples are synthetic.
