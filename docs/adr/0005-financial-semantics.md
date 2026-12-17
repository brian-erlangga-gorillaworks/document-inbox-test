# ADR 0005 · Exact financial values and source fidelity

**Status** Accepted · AC02, AC03, AC06

## Context

A supplier may print ambiguous dates, use multiple decimal conventions, omit tax or issue a credit with a negative printed amount. Reviewers must distinguish a poor extraction from a real accounting discrepancy.

## Decision

Preserve original strings separately from typed, human-reviewed values. Store dates as calendar dates and serialize as YYYY-MM-DD. Use explicit currency codes and a versioned precision table. Use exact decimal arithmetic and storage for quantities, unit prices and amounts. Preserve additional unit-price precision until line calculation. Represent unknowns as null. Require resolution of ambiguous values and unsupported scales before approval.

Use a document direction and unsigned total magnitude. Keep signs of individual adjustments relative to document direction. Show and export economic effect using one direction multiplier. A credit printed as either 250.00 or −250.00 produces a signed total of −250.00 after explicit classification. Export signed monetary amounts consistently, retain printed evidence in JSON and never multiply a credit twice. Do not sum unrelated currencies.

Implement one versioned validation policy for review, approval and audit replay. Persist calculated differences, review actions, reasons and the values to which they apply. The approved one-minor-unit tolerance concerns validation only. Persistence and exported expected values must match exactly.

## Options considered

- **Floating point** is convenient for clients but risks incorrect money comparisons.
- **Integer minor units throughout** simplify totals but require extra conventions for fractional quantities and precision pricing.
- **Exact decimals with explicit currency scales** preserve line precision and support predictable serialization across runtimes.

## Consequences

Use decimal strings over the API, CSV and JSON. Test zero-, two- and three-decimal currencies, locale ambiguity, credits, ties, missing versus zero tax and mixed-currency views. No exchange-rate or regulatory tax calculation is implied.
