# Typst Print-Grade Publication Guide

Load this reference when `explorable-report` outputs a typeset **Typst (`.typ`)** monograph or compiled vector **PDF (`.pdf`)**.

Typst solves what HTML struggles with for static reading: optical kerning, razor-sharp CJK + Latin mixed typography, true vector scientific plots and diagrams, running headers, Tufte-style marginalia, and zero browser layout drift.

## 1. Editorial Page Architecture (Monograph & Tufte Grid)

Avoid default blank-white academic Word templates. Build a deliberate editorial grid:

- **Page & Running Chrome**:
  - A4 portrait (`paper: "a4"`), generous margins (`top: 22mm`, `bottom: 22mm`, `left: 18mm`, `right: 18mm`) with an internal **asymmetric two-track grid** (e.g. `columns: (1fr, 50mm)`, `column-gutter: 8mm`) when using Tufte-style side notes, OR a crisp full-width editorial column with structured visual bands.
  - Restrained running header (document category on left, short title on right, `0.4pt` hairline rule below, omitted on page 1) and footer (date / provenance left, `Page X / Y` right in tabular figures).
- **Restrained Print Palette (2 inks + paper tint)**:
  - Deep ink `#16181d`, muted caption ink `#525866`, hairline border `#d8dce3`, soft callout surface `#f5f6f8`, and **one** disciplined accent ink (e.g. Editorial Vermilion `#b43620` or Prussian Blue `#1d4373`).
  - Never use neon colors, rainbow pills, or thick drop shadows in print.
- **Typographic Hierarchy & CJK Pairing**:
  - Always check locally installed fonts first (`typst fonts`) so compilation has **zero missing-glyph fallbacks**.
  - Recommended fallback chains:
    - Editorial Sans / Headings: `("Inter", "Geist", "Noto Sans SC", "Microsoft YaHei", "PingFang SC")`
    - Editorial Serif / Long-form Body: `("Source Han Serif SC", "Noto Serif CJK SC", "Georgia", "Songti SC", "SimSun")` (or crisp humanist sans for technical memos)
    - Monospace / Data & Code: `("JetBrains Mono", "Cascadia Mono", "Consolas", "Noto Sans Mono")`
  - Set `set text(lang: "zh", region: "cn", size: 9.8pt)` for Chinese reports (or `lang: "en", size: 10pt` for English), with `set par(justify: true, leading: 0.8em, spacing: 1.05em)` for airy Chinese paragraph rhythm.
  - Enable tabular numbers for KPI bands and tables (`#set text(number-width: "tabular")`).

## 2. Publication-Grade Vector Charts & Diagrams (Typst Universe)

Do **not** fake charts with nested `#rect` text boxes when real vector plotting packages exist. Pick the exact Typst package for each visual job (verified for Typst `>= 0.15.0`):

### A. Quantitative & Statistical Charts — `@preview/lilaq:0.7.0`
Import canonically as `#import "@preview/lilaq:0.7.0" as lq` (never wildcard import).
Use Lilaq for:
- Real horizontal/vertical bar comparisons (`lq.hbar` / `lq.bar`) with crisp tick labels and value annotations
- Time-series / step curves / boundary burst profiles (`lq.plot`, `lq.stem`, `lq.fill-between`) with threshold lines (`lq.hlines` / `lq.vlines`)
- Scatter & trade-off plots with direct callout labels

Keep plots clean: remove top/right chart clutter where appropriate, label units clearly, and match chart stroke colors to the document's 2-ink palette.

### B. State Machines, Architecture & Protocol Flows — `@preview/fletcher:0.6.0`
Import as `#import "@preview/fletcher:0.6.0" as fletcher: diagram, node, edge`.
Use Fletcher for:
- System architecture flows, request lifecycles, state transitions, and decision pipelines
- Crisp rounded/rect vector nodes, labeled curved or orthogonal edges, and subtle shaded boundary groups
- Note: Style edge label sizes directly via `edge("->", text(size: 7pt)[label])` (do not pass a `label-size` option), wrap section headers with `block(sticky: true, ...)` to prevent bottom-of-page orphan headings, and do not repeat `"图 1:"` / `"Figure 1:"` inside `#figure(caption: ...)` because Typst prepends localized numbering automatically.

### C. Custom Timelines, Geometry & Visual Proofs — `@preview/cetz:0.5.3`
Import as `#import "@preview/cetz:0.5.3"`.
Use CeTZ for:
- Horizontal milestone timelines with urgent callout markers and staggered captions
- Custom geometric schematics, memory layouts, window boundary illustrations, or perceptual color/coordinate diagrams

## 3. Structural Rhythm for a 2–4 Page Monograph

1. **Masthead Block** (Page 1 top): Uppercase tracked category kicker + bold display title (tight, single-focus) + concise subtitle / deck + metadata strip (date, track/type, source count) separated by a `1.5pt` ink rule.
2. **Executive Strip**: Compact `editorNote` lead-in + shaded `TL;DR` box + **KPI Strip** (only when 2–4 real numbers exist; tabular large figures + short delta labels).
3. **Body Sections with Side Marginalia**: Numbered section headers (`01`, `02`, `03`...) with crisp prose, verified bullet facts, real vector figures (`figure(caption: [...], ...)`), and right-margin definitions/caveats/citations that keep the main reading flow uncluttered.
4. **Before / After Comparison Grid**: Clean 2-column hairline table or contrasted callout pair for misconception vs. reality or architecture migration.
5. **Comprehension Check Section** (when `quiz` is ON): Clean numbered block of 3 closed-ended principle questions, followed by a compact, visually inverted or footnote-sized **Answer Key** box at the bottom (or on the final page) so readers can test themselves before peeking.
6. **Verified Sources Colophon**: Numbered primary references with titles, publication dates, and clickable `#link("https://...")` URLs.

## 4. Compilation & Visual QA Loop

1. Write the `.typ` file as clean UTF-8.
2. Check if `typst` CLI is available:
   - **If available**: Compile both the vector PDF and PNG page previews:
     ```bash
     typst compile report.typ report.pdf
     typst compile report.typ preview-page-{p}.png --ppi 180
     ```
   - Inspect EVERY rendered PNG preview visually (using your file/image reading tool!) to catch:
     - Missing CJK glyphs or tofu boxes
     - Clipped labels inside Lilaq/CeTZ/Fletcher diagrams
     - Awkward orphan headings or half-empty trailing pages
     - Overlapping marginalia or overly cramped margins
   - Fix any visual defect in `.typ` and recompile before delivering.
   - **If `typst` CLI is NOT installed**: Deliver the complete `.typ` source cleanly and give the user the exact 2-line install & compile command (`typst compile report.typ report.pdf`). Never pretend a PDF was compiled when it wasn't.
