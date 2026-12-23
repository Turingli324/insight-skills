# Generic Structured Report Schema (v1)

This schema defines `explorable-report`'s platform-agnostic JSON output. It is intentionally strict and clean so downstream renderers or thin adapters can map it losslessly into any newsletter UI, dashboard, CMS, or static site.

## Top-Level Structure

```json
{
  "schemaVersion": 1,
  "reportType": "cognitive-dispatch",
  "language": "zh-CN",
  "title": "Single-focus crisp title without semicolons or date prefixes",
  "editorNote": "Short editorial lead-in framing why this matters right now (<= 360 chars recommended).",
  "tldr": "One-sentence takeaway summarizing the core insight (<= 160 chars recommended).",
  "kpis": [
    {
      "label": "Metric name",
      "value": "42%",
      "delta": "-18% vs baseline",
      "tone": "positive"
    }
  ],
  "sections": [
    {
      "title": "Section title",
      "verdict": "action",
      "sourceLabel": "Primary source name",
      "sourceUrl": "https://example.org/source",
      "takeaway": "One-sentence sharp conclusion for this section (<= 120 chars recommended).",
      "facts": [
        "Atomic verified fact 1 (<= 110 chars recommended).",
        "Atomic verified fact 2 (<= 110 chars recommended)."
      ],
      "deepDive": "Multi-paragraph mechanism walkthrough, cross-disciplinary bridge, and edge cases (<= 500 chars per paragraph block, use blank lines between paragraphs).",
      "impact": "Concrete decision, workflow, or mental-model implication for the reader.",
      "visual": {
        "type": "metric-compare",
        "title": "Latency comparison",
        "unit": "ms",
        "items": [
          { "label": "Approach A", "value": 42, "display": "42 ms", "highlight": true },
          { "label": "Approach B", "value": 180, "display": "180 ms" }
        ]
      }
    }
  ],
  "quickHits": [
    {
      "title": "Secondary noteworthy item",
      "url": "https://example.org/quick-hit",
      "tag": "Reference",
      "summary": "One crisp factual sentence (<= 100 chars recommended).",
      "metric": "Optional concrete figure"
    }
  ],
  "checkQuestions": [
    {
      "type": "scenario-prediction",
      "question": "Specific, answerable, non-open-ended question testing core principle grasp.",
      "answer": "Concise, concrete answer explaining why.",
      "testsConcept": "Name of the mechanism tested"
    }
  ],
  "sources": [
    {
      "label": "Primary source name",
      "url": "https://example.org/source",
      "publishedAt": "2026-10-12"
    }
  ]
}
```

## Field Rules & Soft Budgets

- `schemaVersion`: Literal `1`.
- `reportType`: `"cognitive-dispatch"` (ZPD blind-spot / learning essay), `"deep-dive"` (topic/concept analysis), `"decision-memo"` (engineering/product trade-off report), or `"digest"` (multi-item briefing).
- `kpis`: Optional, **0–4 items**. Omit or leave `[]` when no real quantitative headline figures exist. `tone` enum: `"neutral" | "positive" | "warning" | "danger"`.
- `sections`: Required, **1+ items**.
  - `verdict`: `"action" | "watch" | "fyi"`.
  - `facts`: **2–5 atomic, checkable bullets**.
  - `sourceUrl` (and every URL in `quickHits` / `sources`): Must be a real `http://` or `https://` URL retrieved or provided in the run. Omit `sourceUrl` if `verificationLevel === "conceptual-unverified"` rather than fabricating a link.
  - `visual`: Optional. Must be one of the 3 section-level declarative primitives below (while `kpis` handles the 4th primitive at the top level):
    1. `metric-compare`:
       `{ "type": "metric-compare", "title": string, "unit"?: string, "items": [{ "label": string, "value": number, "display"?: string, "highlight"?: boolean }] }` (`items.length >= 1`, finite numeric `value`)
    2. `timeline`:
       `{ "type": "timeline", "title": string, "events": [{ "date": string, "label": string, "detail"?: string, "urgent"?: boolean }] }` (`events.length >= 1`)
    3. `before-after`:
       `{ "type": "before-after", "title": string, "beforeTitle": string, "beforeItems": string[], "afterTitle": string, "afterItems": string[] }` (at least one non-empty side)
- `quickHits`: Optional compact list of related links or secondary notes.
- `checkQuestions`: Optional array of **3** closed-ended questions. Include by default when `reportType` is `"cognitive-dispatch"` or learning-focused `"deep-dive"`; omit by default for `"decision-memo"` or `"digest"` unless explicitly enabled.

## Integrity Rules

- **Strict key discipline**: Do not invent undocumented top-level or nested keys when a caller expects schema conformance.
- **No chart padding**: Never manufacture numeric scores (e.g., arbitrary "90/100" ratings) just to populate `metric-compare` or `kpis`. If comparisons are qualitative, use `before-after` or prose.
- **Adapter friendliness**: Keeping `editorNote`, `tldr`, `kpis`, `sections[].takeaway/facts/deepDive/impact/visual`, and `quickHits` within the recommended character budgets makes downstream adaptation to tight card/newsletter UIs seamless without truncation.
