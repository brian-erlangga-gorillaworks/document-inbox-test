# ADR 0007 · Independent evidence and blind evaluation

**Status** Accepted · AC01–09

## Context

Predictable extraction can conceal errors when implementation data doubles as the expected answer. The owner requires independent withheld evaluation and real human usability measurements.

## Decision

Maintain publicly specified development scenarios and a separately controlled evaluation pack. Before evaluation, an independent custodian freezes the synthetic source bytes, allowed response sequences, page coordinates, scripted review actions, expected record and export values, tolerances and independent comparison logic. Record digests and version in a private manifest outside the repository and builder environment.

Evaluate the exact candidate on a fresh isolated dataset. Supply only documents and ordinary provider responses at runtime. Keep expected answers and scoring code inaccessible to the application and builders. Drive the normal UI with independent sessions. Independently read authorized persisted state, history and downloaded contents. Compare source truth, simulated extraction and results after prescribed corrections separately. Reuse no application normalization or validation functions for expected values.

Report candidate revision, environment, anonymized case IDs, evidence references, pass counts and discrepancies. If a case is disclosed for diagnosis, retain it as a regression and replace its blind counterpart independently. Preserve prior baselines and require explicit approval for changes.

## Options considered

- **Tests generated from the application fixtures** are fast but can approve duplicated mistakes.
- **Public examples plus sealed independent cases** make development reproducible and preserve a meaningful blind check.
- **Live reader benchmarking** would measure a different product and cannot substitute for workflow acceptance.

## Consequences

Blind cases cannot be embedded in this draft. A custodian and genuinely independent reviewers are required before acceptance. Human task timings, assistive-technology observations and visual reviews require direct evidence. An unexecuted, unavailable or inconclusive check remains pending.
