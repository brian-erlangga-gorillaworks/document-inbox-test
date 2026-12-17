# Review evidence · Folio v1

**A · Register v1 approved as the final mockup on 2026-12-17.** Run on Windows with Chromium, Playwright 1.57.0 and axe-core 4.14.1. All files and reviewer identities used in these checks are synthetic.

- [Interaction results](verification.txt) cover 34 passing browser simulations in [verify.cjs](verify.cjs). This includes correcting and approving Alpine in every variation at 390 and 1440 CSS pixels. The handoff check opens a ZIP and compares its contents and bytes with the historical redownload. Test count and production contract count are independent.
- [Layout results](layout.json) cover 32 initial layouts across eight widths from 320 to 2560 CSS pixels. The extra focus inspection checked 308 visible controls across A and B review screens at two widths. Each had a focus indication in computed styles.
- [GWStack UI results](ui-report.json) list 49 selected entries and states in English at 390 and 1440 pixels. The latest checks recorded zero red findings and 359 inconclusive screenshot comparisons for focus. Results use the latest inspection for each target and width during design, including focused reruns. The [rerun script](ui-check.cjs) accepts the engine checker path. The screen list is representative. It does not cover every combination of state, variation, viewport and form data.
- [Keyboard check](keyboard.cjs) covers a shortcut-assisted correction of two values in B, approval summary and explicit confirmation. After the main interaction run, this dedicated check verified the added shortcuts. Run with Node and Playwright. Use Alt + I to select the next issue, Ctrl + Enter to review the decision and Tab to reach the final confirmation. These shortcuts supplement standard controls.
- Visual inspection covered the [comparison page](previews/comparison.png), [desktop Desk](previews/b.png), [phone Desk](previews/b-390.png), [desktop Guided](previews/c.png), [phone Guided](previews/c-390.png), Register and Ledger. This is a design review, with independent usability, assistive technology and physical-device inspection pending.

## Design observations

| Observed friction | Adjustment or remaining cost |
| --- | --- |
| The first phone filter strip cut through a label. The row action extended 8 px outside its column. | Shortened labels and reserved 44 px for row actions. Additional status filters remain available through Filters. |
| A near-identical zero and letter O can escape review. | Guided includes an enlarged source crop next to the active field. Other designs let the reviewer select the confidence indicator to inspect evidence. |
| A full keyboard pass through the queue and evidence could take 112 Tab presses. | Two next-issue shortcuts and the approval shortcut reduced the same correction journey to two Tab presses plus value entry, shortcuts and confirmation. |
| An exact substring search missed “ergonomic office chair” for “ergonomic chair.” | Require all query terms and identify matching line items. |
| A possible duplicate could be obscured by a misread number. | Preserve a fixture-provided duplicate link until a reviewer resolves the match. |
| Detected accessible-name mismatches, small evidence targets, date-field keyboard stops and a read-only scroll region. | Matched visible text to names, enlarged evidence targets, made date entry explicit and provided keyboard access to the scroll region. |
| The screenshot-based keyboard walk could not compare every focus stop reliably. | Computed-style checks and a separate keyboard-only approval passed. Manual focus inspection remains pending. |

## Design judgment

These are designer estimates on a 0–4 scale, not participant results. Columns follow GWStack’s craft heuristics in order.

| Journey | Feedback | Language | Exit | Consistency | Prevention | Recognition | Speed | Focus | Recovery | Guidance |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Triage | 4 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 3 | 3 |
| Ingest | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 3 | 3 | 4 |
| Verify | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 3 | 3 | 4 |
| Collaborate | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| Approve | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 3 | 4 |
| Export | 4 | 4 | 4 | 4 | 3 | 4 | 3 | 3 | 3 | 4 |

A exposes several competing queue actions. B asks reviewers to scan three areas, with no need to remember the previous page. C narrows attention to a single decision, at the cost of another tab for surrounding data. D retains the selected row while offering a small preview, with an extra action for full review.

The simulation cannot establish server enforcement, true concurrent writes, durable cross-device storage, throughput or blind evaluation. See [the flow map](README.md) for additional boundaries.
