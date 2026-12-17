# Acceptance protocol

**Version 1 · Approved** · [Case catalogue](journeys.md) · [GWStack contract](../../.engine/golden/golden.yaml)

The owner chose production-quality acceptance, blind evaluation and measured usability (Q31–34). The following protocols and numerical cutoffs are **approved**. All results are pending. This document describes evaluation, without executing or commissioning it.

## How to reach a verdict

Every case is independently selectable. Start each with isolated state, a fixed clock where relevant and only the listed synthetic prerequisites. Run every user journey in the real client against persistent services. Seed setup through independent fixtures. Check visible results, fresh-session readback, stored state, relevant events and exported bytes. Run each path in isolation and repeat automated paths in shuffled order. Q07 audits the preceding evidence. A pass requires every expected outcome. Store the revision, case ID, fixture and environment versions, timestamps, before/after counts, observations and evidence references. Never reuse evidence across revisions.

Require 100% of listed cases and later discovered reachable states to pass. Missing, blocked, flaky or unobserved evidence stays pending. Never average away a correctness failure. Human and sealed evaluations are independent gates. Before owner QA, reconcile every implemented route, dialog, state and transition with this contract and add uncovered cases without weakening existing cases.

## Deterministic and blind evaluation

Use synthetic data only. Public scenarios are design specifications for later fixtures. Freeze at least 12 unseen documents from at least four unfamiliar layouts including a multipage bundle, incorrect high-confidence value, credit, ambiguity, absent field, duplicate pair, revision and transient error. An independent custodian records answers and response sequences before exposing inputs. [ADR 0007](../adr/0007-independent-evaluation.md) governs separation and replacement.

Compare all supplied field and cell IDs, raw strings, confidence, source pages, expected issue sets and attempt outcomes exactly against the prescribed provider responses. Compare approved values, ordered rows, calendar dates, money, nulls, types and export relationships exactly against independently reviewed answers. For generated IDs require uniqueness and consistency across readbacks. Require the exact original page, normalized region edges within 0.002 of expected page dimensions and displayed overlay edges within 2 CSS pixels of the independently projected box. Check at 75%, 100% and 200% zoom and all four right-angle rotations. Human edits cannot rewrite extraction history. Score application fidelity separately from simulated reader accuracy. No live OCR accuracy claim.

## Performance, data integrity and recovery

Use a dedicated local Compose installation with 8 logical CPUs, 16 GiB available memory and SSD storage. Record versions, allocation and dataset seed. Use an independent browser driver with a 40 ms round trip and 50 Mbps per client. Seed 100,000 invoice records, five lines each on average, 50 suppliers minimum, mixed statuses and at least three currencies. Include a 500-line outlier. Run 20 authenticated sessions with staggered actions every 2–5 seconds. Include two 100-file batches during measurement. Mix searches, review, edits and exports. Count failed requests as misses.

After two minutes of warmup, measure for at least 15 minutes and until 200 observations per metric. Use nearest-rank p95. Report p50, p95, maximum, failures and raw samples. Cold-page observations use fresh browser caches. Measure wall time at the client.

| Measure | Start and finish | Gate |
|---|---|---|
| Search | Submitted query to correct first page rendered | p95 below 500 ms |
| Inbox | Authenticated navigation to usable rows and active filters | p95 ≤2 s |
| Preview | Open to readable first page with usable controls for 1–5 page files ≤5 MB | p95 ≤2 s |
| Interaction | Input to visible feedback for selection, typing, zoom or navigation | p95 ≤200 ms |
| Private save | Last keystroke to durable save acknowledgement while connected | p95 ≤2 s |

Exercise maximum-size inputs separately. They must remain responsive with progress and cancellation. Complete a valid 100-file batch of one-page ≤1 MB fixtures within 120 seconds on the reference setup with provider delay fixed at 250 ms per success. Include first-run and warm results.

Repeat each race 50 times with independent database connections, varying arrival order and forcing simultaneous commits. Stop workers before commit, after commit before acknowledgement and during export staging. Restart database and application with intact volumes. Under healthy conditions reclaim stale jobs within 60 seconds after worker recovery. Verify no lost acknowledged writes, unauthorized draft reads, stale overwrites, duplicate effects, changed package bytes or partial approvals. Restore interrupted unsaved edits in an open tab. Do not claim recovery of unacknowledged edits after device loss.

## Human usability

Recruit five independent evaluators unfamiliar with the flows. Each uses both desktop and phone, alternating order and equivalent unfamiliar fixtures. Give business goals only, no click instructions. Record first attempts, assistance, task time and errors per person and device. Require at least four of five unassisted completions within each time limit on each device. No incorrect approval, unintentional export or lost saved change is acceptable. A facilitator intervention fails that attempt.

| Task | Measurement | Target |
|---|---|---|
| Clean invoice | From ready editor with three lines to visible correct approval | ≤30 s |
| Three corrections | From ready editor to approved result after a misread reference, date and total | ≤90 s |
| Find by reference | From inbox to opening the unique target | ≤10 s |
| Start upload | From closed picker with files selected to submission | ≤3 actions |
| Review next | From decision receipt to next eligible invoice | ≤1 action |
| Locate evidence | From issue list to correct visible region and focused field | ≤1 action |
| Resume | From authenticated home to saved private draft | ≤2 actions |

Count a click, tap or keyboard activation as one action. Navigation and scrolling count when required. Typing a value is one edit. Do not time out slower participants silently. Also verify ordinary field edits require no modal confirmation.

## Visual quality and accessibility

Test desktop Chrome, Firefox, Edge and Safari, Android Chrome and iOS Safari on recorded stable versions. Cover every core journey on desktop and phone. Capture representative states at widths 320, 375, 768, 1024, 1440, 1920 and 2560 CSS pixels and phone landscape. Include loading, empty, long text, negative credits, large amounts, error, conflict, zoom, focus, active keyboards and reduced motion.

An independent reviewer inspects screenshots and recordings. Require zero clipped or overlapping labels, inaccessible actions, unintended page overflow, jumps that move active targets, displaced highlights, ambiguous status colours or misaligned numerical columns. Constrain intentional scrolling to labeled grids and document canvases. Confirm status, currency, scope and next action remain identifiable. Compare layout and typography against the approved visual direction. Record defects by screen, state and viewport.

Audit applicable WCAG 2.2 A and AA criteria with a criterion-by-criterion result. Require zero failures. Combine automated checks with keyboard-only completion, NVDA with Firefox and VoiceOver with iOS Safari. Verify announced issues, progress and save status, meaningful field and table labels, error recovery, focus order and restoration, no keyboard traps, visible unobscured focus and equivalent non-drag controls. Check normal text contrast ≥4.5:1, large text and meaningful control boundaries ≥3:1, 200% text sizing and reflow at 320 CSS pixels. Target 44 × 44 CSS pixels for primary touch controls. Provide accessible page and region descriptions plus fixture text equivalents independent of the extraction result. For unknown images disclose unavailable text and provide manual entry and accessible-source replacement. Do not imply automatic transcription.
