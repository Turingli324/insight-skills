# Insight Brief Schema (v1)

This document defines the structured handoff contract produced by `zpd-scout` and consumed by `explorable-report` (or any downstream automation adapter).

## Design Goals

1. **Preserve intellectual fidelity**: Carry the core thesis, ZPD bridge, narrative beats, and thought-provoking angles—not just raw scraped links—so downstream rendering does not distort the insight.
2. **Deterministic source provenance**: Centralize every external URL in `verifiedSources[]` and reference them by `sourceId`, making citation audits and strict URL allowlisting trivial.
3. **Honest optionality**: Allow `status: "skipped"` when no topic clears quality gates, and allow `candidateVisuals: []` when real numbers/dates/diffs do not warrant a chart.

## JSON Schema

```json
{
  "schemaVersion": 1,
  "status": "ready",
  "skipReason": null,
  "generatedAt": "2026-12-24T08:30:00+08:00",
  "language": "zh-CN",
  "track": "blindspot",
  "verificationLevel": "source-verified",
  "contextBasis": {
    "tier": "explicit-input",
    "summary": "Brief description of the user context used to calibrate ZPD."
  },
  "topic": "Concise single-focus topic title (no multi-topic mashups)",
  "coreThesis": "One crisp sentence stating the core insight that reframes how the reader thinks or acts.",
  "zpdRationale": {
    "knownAnchor": "What the user already knows or works on that connects to this topic.",
    "blindSpot": "What is currently outside their active search radar.",
    "decisionLeverage": "How knowing this changes their questions, decisions, action paths, or evaluation criteria."
  },
  "narrativeSkeleton": [
    {
      "beat": "hook",
      "heading": "Opening concrete case or paradox",
      "keyPoint": "What draws the reader in and connects to their world.",
      "guidingQuestion": "Optional Socratic question that makes the reader pause before the reveal."
    },
    {
      "beat": "mechanism",
      "heading": "How it actually works",
      "keyPoint": "The underlying principle explained cleanly without hand-waving."
    },
    {
      "beat": "cross-bridge",
      "heading": "Cross-disciplinary transfer",
      "keyPoint": "Where else this exact mechanism appears and why that reframes the user's domain."
    },
    {
      "beat": "boundary",
      "heading": "Where the naive version fails",
      "keyPoint": "Edge cases, trade-offs, or counter-evidence."
    }
  ],
  "verifiedFacts": [
    {
      "id": "f1",
      "claim": "Specific, verifiable factual statement with exact numbers or dates where applicable.",
      "sourceId": "s1"
    }
  ],
  "candidateVisuals": [
    {
      "type": "before-after",
      "title": "Conceptual shift or mechanism contrast",
      "beforeTitle": "Common assumption",
      "beforeItems": ["Concrete item 1", "Concrete item 2"],
      "afterTitle": "Actual mechanism",
      "afterItems": ["Concrete item 1", "Concrete item 2"]
    }
  ],
  "interactivePotential": {
    "recommended": false,
    "reason": "Explain only if hands-on simulation/sliders would materially clarify the concept.",
    "conceptIdea": "Optional interactive widget idea if recommended is true."
  },
  "checkQuestionSeeds": [
    {
      "type": "scenario-prediction",
      "question": "Concrete, closed-ended question testing core mechanism grasp (not open-ended reflection).",
      "expectedAnswer": "Concise, verifiable answer grounded in the mechanism.",
      "whyItTestsCore": "Which principle this question checks."
    }
  ],
  "verifiedSources": [
    {
      "id": "s1",
      "label": "Authoritative source name",
      "url": "https://example.org/primary-source",
      "publishedAt": "2025-11-10",
      "keyExcerpt": "One-sentence factual summary of what this source actually proves."
    }
  ],
  "dedupRecord": {
    "slug": "normalized-kebab-topic-slug",
    "topic": "Short topic label",
    "track": "blindspot",
    "keywords": ["keyword-1", "keyword-2", "keyword-3"],
    "date": "2026-12-24"
  }
}
```

## Field Constraints & Semantics

- `status`: `"ready"` or `"skipped"`. When `"skipped"`, `skipReason` must be a non-empty string explaining why, and content arrays may be empty.
- `track`: `"blindspot"` (ZPD cognitive expansion) or `"focus"` (context-anchored active deep dive).
- `verificationLevel`:
  - `"source-verified"`: Every factual claim in `verifiedFacts` links to a retrieved URL in `verifiedSources`.
  - `"user-material-only"`: Grounded strictly in files/notes supplied by the user.
  - `"conceptual-unverified"`: Runtime lacked external search; conceptual/historical reasoning only, `verifiedSources` MUST be `[]` (never fabricated URLs).
- `candidateVisuals[].type`: Restricted to the 4 shared declarative visual primitives also supported by `explorable-report`:
  1. `kpi-strip`: `{ type: "kpi-strip", items: [{ label, value, delta?, tone?: "neutral"|"positive"|"warning"|"danger" }] }` (1–4 items)
  2. `metric-compare`: `{ type: "metric-compare", title, unit?, items: [{ label, value: number, display?, highlight?: boolean }] }`
  3. `timeline`: `{ type: "timeline", title, events: [{ date, label, detail?, urgent?: boolean }] }`
  4. `before-after`: `{ type: "before-after", title, beforeTitle, beforeItems: string[], afterTitle, afterItems: string[] }`
- `checkQuestionSeeds`: When `status === "ready"`, provide 3 concrete, answerable, non-open-ended items. Valid `type` values: `"scenario-prediction"`, `"diagnosis"`, `"tradeoff-choice"`, `"mechanism-check"`.
- `verifiedSources[].url`: Must be `http://` or `https://`, verbatim from tool output or user input, with no credentials/userinfo.

## Markdown Presentation (When Direct Human Reading Is Requested)

When a caller asks for a human-readable Insight Brief instead of raw JSON, render:
1. Metadata header (`Track`, `Verification Level`, `Context Basis`)
2. **Core Thesis** (1 sentence)
3. **Why This Sits in Your ZPD** (`Known Anchor` / `Blind Spot` / `Decision Leverage`)
4. **Narrative Skeleton** (numbered beats with guiding questions)
5. **Verified Facts & Sources** (bulleted facts with inline `[Source Label](url)` links)
6. **Suggested Visuals & Interactive Potential** (only if non-empty)
7. **3 Comprehension Check Seeds** (with collapsible answers)
8. Fenced `json` block containing `dedupRecord` (or the full brief JSON if handing off to `explorable-report`).
