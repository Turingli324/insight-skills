# Explorable Interactive HTML Guide

Load this reference when `explorable-report` outputs an interactive web essay (`.html`).

The benchmark for this engine is **not** a generic developer blog post—it is an **Explorable Explanation** in the tradition of *Bartosz Ciechanowski*, *The Pudding*, *Observable / NYT Upshot*, and *Stripe Press*: deliberate editorial art direction, real data-visualization libraries, crisp mathematical notation, and direct-manipulation interactive canvases.

## 1. Anti-Patterns Strictly Banned

- **NO flat `<div>` progress bars masquerading as charts**: Never build a bar chart by setting `<div style="width: 71%">` when real charting libraries (`ECharts`, `Observable Plot`, `D3`) or precision annotated SVGs can render true axes, hover tooltips, reference lines, and smooth transitions.
- **NO generic 780px centered stack of identical gray rounded cards**: Vary layout width intentionally—narrow comfortable reading measure (`640–680px`) for prose, wide breakout stages (`1040–1200px`) for interactive labs and multi-series charts, and side marginalia on wide viewports.
- **NO decorative emojis in headings, badges, or buttons** (`⚡`, `🔥`, `🎯`, `🚀`). Use crisp typography, subtle geometric indicators, or clean monochrome inline SVG icons.
- **NO fake data**: Never invent benchmark numbers just to fill a chart. If a simulator models mathematical behavior (like token bucket refill or OKLCH luminance), label it clearly as an interactive model alongside real verified citations.

## 2. Choose One Deliberate Editorial Art Direction

Pick **one** visual archetype suited to the subject and commit to it completely across typography, palette, borders, and chart theme:

| Archetype | Best For | Visual Language |
|---|---|---|
| **A. Tufte Margin Essay** | Cognitive science, history of ideas, cross-disciplinary ZPD essays, color/typography/math explainers | Warm archival paper (`#faf8f5`), deep charcoal ink (`#171614`), one editorial accent (vermilion `#b43620` or forest `#1f513f`), serif display headings + clean prose + tabular monospace figures, asymmetric 2-track desktop layout (`680px` essay + `260px` right marginalia notes & inline sparklines). |
| **B. Swiss Technical Monograph** | Architecture comparisons, engineering decision memos, benchmarks, design systems | Pure gallery white (`#ffffff`), strict 12-column hairline grid (`#e2e5ea`), bold asymmetric masthead with issue metadata, International Klein Blue (`#0044cc`) + sharp ink (`#0f172a`), high-precision comparative charts and tabular data bands. |
| **C. Dark Telemetry Workbench** | Distributed systems, rate limiters, networking, queues, latency/concurrency labs | Deep slate canvas (`#0b0f17`), instrument surfaces (`#121826`), crisp hairline borders (`rgba(148,163,184,0.16)`), high-contrast telemetry ink (`#e6edf7`), semantic signal accents (`#38bdf8` cyan, `#f59e0b` amber, `#f43f5e` coral for rejections/spikes), cockpit-style interactive simulation stage. |

## 3. Visualization, Math & Interaction Stack

Use pinned, reliable CDN libraries (jsDelivr / unpkg) so charts and formulas look truly publication-grade, while keeping graceful fallbacks if opened offline:

- **Interactive Statistical & Multi-Series Charts**: **Apache ECharts (`echarts@5.5.1`)** or **Observable Plot + D3 (`d3@7`)** — gives real zoom/brush, synchronized cross-axis tooltips, markLines/markAreas (for highlighting boundary bursts or thresholds), animated transitions when sliders move, and instant visual polish.
- **Bespoke Direct-Manipulation Diagrams**: **D3 v7** or precision **HTML5 Canvas / inline SVG** when the reader should manipulate the phenomenon directly—for example:
  - Clicking directly on a timeline canvas to inject custom burst requests and watching algorithms react live
  - Scrubbing a shared time cursor across synchronized panels with real-time state readouts
  - Dragging a color/parameter point across a 2D perceptual gamut or latency curve
- **Mathematical Equations**: **KaTeX (`katex@0.16.11`)** auto-render whenever real formulas clarify the mechanism (e.g. relative luminance weights, token refill equations, queueing formulas), instead of ugly inline ASCII math.
- **Typography**: System + clean web-safe editorial font stack (or optional Google Fonts / font-display swap with rock-solid local CJK fallbacks: `"PingFang SC", "Noto Sans SC", "Microsoft YaHei"` for sans; `"Source Han Serif SC", "Noto Serif CJK SC", "Songti SC", Georgia, serif` for serif; `font-variant-numeric: tabular-nums` on every metric and axis).

## 4. Anatomy of a High-Craft Explorable Page

1. **Editorial Masthead**: Issue/category kicker, crisp single-focus display title, deck/lead paragraph, compact metadata strip, and a subtle reading-progress bar or floating section index on wide viewports.
2. **Thesis & KPI Band** (only if real numbers exist): Big tabular numerals with concise units and source references—no bloated icon boxes.
3. **Narrative + Synchronized Visualizations**: Alternate concise prose blocks (following `style-and-antislop.md`) with wide breakout charts or annotated diagrams. Use right-margin notes (in Tufte mode) or tight callout captions to explain subtle caveats without breaking sentence flow.
4. **Centerpiece Interactive Lab**:
   - Place immediately after the mechanism explanation so the reader tests the exact principle they just learned.
   - Include **3 named scenario presets** that immediately reveal dramatic contrasts in one click.
   - Pair **2–4 focused controls** (sliders/toggles) with **direct manipulation** on the canvas/chart itself (click-to-inject, scrub cursor, or hover inspection) AND a **live diagnostic verdict strip** that translates the current numbers into a 1-sentence plain-language takeaway.
5. **Before / After & Edge-Case Synthesis**: Clean structured contrast block showing common assumptions vs. real mechanisms and failure boundaries.
6. **Comprehension Check (When `quiz` is ON)**: Exactly 3 concrete, closed-ended interactive check cards—either clickable option checks with instant diagnostic explanations or clean native `<details>` reveals.
7. **Verified Sources & Print Stylesheet**: Clickable primary source list (`target="_blank" rel="noopener noreferrer"`) + `@media print` rules so the essay prints cleanly too.

## 5. Quality & Security Verification

- Escape dynamic strings with `textContent` (never inject untrusted input into `innerHTML`).
- Validate embedded JavaScript syntax cleanly (e.g. extract `<script>` and run `node --check`) and verify responsive behavior from `1440px` desktop down to `375px` mobile with zero horizontal overflow.
- If a browser tool is available, open the generated HTML and visually inspect both desktop and interactive states before delivering.
