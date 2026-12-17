# ADR 0002 · Replaceable extraction and page evidence

**Status** Accepted · [Review rules](../prd/review-rules.md) · AC01–03, AC09

## Context

A deterministic reader must reproduce plausible mistakes. A different reader may later produce different confidence scales, delayed results or no source regions.

## Decision

Define an asynchronous provider boundary. Submit a request with request ID, document digest, scoped access to immutable bytes, media type, ordered original page IDs, schema version and optional locale hints. Support completion, polling a pending handle and cancellation. Distinguish unrecognized input, retryable failure and terminal failure. Persist provider, provider version, request ID and attempt alongside the response.

A result contains document type candidates, header fields, ordered lines with stable cell IDs and warnings. Each candidate retains raw text, optional normalized suggestion, optional confidence in [0,1] and zero or more regions. Each region references an original page and normalized top-left rectangle in its upright, unzoomed crop area. Reject invalid regions visibly and retain the editable value. Unscored machine values require verification. Provider output cannot grant approval.

Map the fixture adapter by content digest, page selection and pinned fixture version. Script transient outcomes by logical attempt. No filename-based answers or fallback invention. Unknown inputs open manual review. An independent evaluator may supply unseen provider responses through this same boundary, with no answer keys in the application.

Use PDF.js and native image rendering with one reversible transform for crop, scale, rotation, touch and keyboard editing. Retain original observations separately from human corrections. Trace every saved value and region to its source page or explicit absence.

## Options considered

- **Hard-coded document screens** are quick to demonstrate but cannot validate real files or integration.
- **Versioned provider contract** makes replay, correction history and future adapters feasible.
- **Live OCR now** introduces variable results, cost and data handling outside scope.

## Consequences

Provider adapters must translate coordinates, normalize confidence semantics and handle incomplete output. Review policy remains independent of provider choice. Measure extraction fidelity to prescribed responses separately from final record accuracy.
