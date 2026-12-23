# Typst Print-Grade Publication Guide (Locked Monograph Library)

Load this reference whenever `explorable-report` outputs a typeset **Typst (`.typ`)** monograph or compiled vector **PDF (`.pdf`)**.

Typst excels at static archival reading: optical kerning, razor-sharp CJK + Latin mixed typography, true vector scientific plots and diagrams, Tufte marginalia, and zero browser layout drift.

## 1. Use the Locked Library `assets/monograph.typ`

Do **not** reinvent colors, page chrome, or callout boxes from scratch. Copy or import `assets/monograph.typ` directly alongside your `.typ` file (or keep a relative import to `monograph.typ`):

```typst
#import "monograph.typ": *

#show: monograph.with(
  title: "HSL 同亮度为何明暗不一：OKLCH 原理与工程边界",
  subtitle: "HSL 的 L 通道只是 RGB 极值的算术平均...",
  kicker: "ZPD BLINDSPOT MONOGRAPH · COLORIMETRY × DESIGN SYSTEMS",
  running-title: "OKLCH 与感知均匀色彩空间",
  date: "2026-12-24",
  lang: "zh",      // "zh" | "en" (auto-localizes all headers, TL;DR, Answer Key, Sources)
  theme: "paper",  // "paper" (default) | "charcoal" (minimalist matte dark)
)
```

`monograph.typ` shares the **exact same color palette and typographic hierarchy** as `assets/monograph.css` and `assets/echarts-monograph-theme.js`, so PDF and HTML outputs look like siblings from the same press.

## 2. Two-Track Register Alignment (`brief` vs `monograph`)

- **`monograph` register** (technical deep dives, scientific mechanisms, ZPD essays): Use `tldr-box`, `margin-row` Tufte marginalia, `Lilaq` / `Fletcher` / `CeTZ` vector diagrams, `booktabs-compare`, and `answer-key-box` when `quiz: on`.
- **`brief` register** (consumer/lifestyle decision memos, product comparisons, digests): Omit formula bands and `answer-key-box` (`quiz: off`), lead with `tldr-box` as the upfront verdict, use `booktabs-compare` or clean tables for matrices, and only include `kpi-card` when 2–4 real quantitative headline figures exist (never pad with static constants like `O(1)` or status codes).

## 3. Built-In Components & Typography Packages

`monograph.typ` bundles and configures four verified Typst Universe packages (`Typst >= 0.15.0`):

1. **`@preview/gentle-clues:1.3.3`** — Powers `tldr-box(...)` and editorial callout boxes cleanly with native multi-language alignment and zero heavy shadows.
2. **`@preview/lilaq:0.7.0` (`lq`)** — Pre-styled with a clean monograph grid (`monograph-lilaq-style`). Use `lq.hbar`, `lq.bar`, `lq.plot`, `lq.vlines`, `lq.hlines`, and `lq.place` for real scientific charts with labeled axes and tabular figures. Direct-label series near endpoints when `<= 3` lines and mute non-focused curves.
3. **`@preview/fletcher:0.6.0` (`diagram, node, edge`)** — Use for architecture pipelines, state machines, and protocol flows.
   - Tip: Style edge label sizes via `edge("->", text(size: 6.8pt)[label])` (do not pass a `label-size` option).
4. **`@preview/cetz:0.5.3` (`cetz`)** — Use for chronological milestone timelines, coordinate geometry, and custom vector schematics.

Ready-made helpers exported by `monograph.typ`:
- `tldr-box(body, lang: "zh", theme: "paper")`
- `kpi-card(label, value, delta, highlight: false, theme: "paper")`
- `section-head(num, title, theme: "paper")` (uses `block(sticky: true)` to prevent orphan bottom-of-page headings)
- `margin-row(main-body, note-title: ..., note-body: ..., theme: "paper")` (Tufte asymmetric body + 47mm right marginalia)
- `booktabs-compare(before-title, before-items, after-title, after-items, theme: "paper")` (three-rule Booktabs contrast table)
- `answer-key-box(items, lang: "zh", theme: "paper")` (inverted high-contrast answer key block)
- `sources-colophon(entries, lang: "zh", theme: "paper")` (clickable verified source colophon)

## 4. Font & Figure Rules

- Check locally installed fonts with `typst fonts` before compiling so there are zero missing CJK glyphs. `monograph.typ` defaults to `Noto Serif SC` / `Noto Sans SC` / `Cascadia Mono` with clean macOS/Linux/Windows fallbacks.
- Never write `"图 1:"` or `"Figure 1:"` manually inside `#figure(caption: [...])`—Typst automatically inserts localized figure numbering, and figure captions should state a concrete takeaway rather than generic labels.
- Use Typst markup syntax (`*bold*`, `` `code` ``, `+ numbered item`, `- bullet`), not Markdown `**bold**` (consecutive stars trigger Typst warnings).

## 5. Compilation & Visual QA Loop

1. Check if `typst` CLI (`>= 0.15.0`) is installed.
2. Compile both the vector PDF and 180-DPI PNG page previews:
   ```bash
   typst compile report.typ report.pdf
   typst compile report.typ page-{p}.png --ppi 180
   ```
3. Visually inspect **every** rendered PNG page to verify:
   - Zero missing glyphs or clipped chart labels (leave generous `xlim` headroom for bar value labels)
   - Zero orphan headings or half-empty trailing pages (balance page breaks deliberately if a single line spills over)
   - Zero overlapping marginalia or cramped tables
4. If `typst` CLI is unavailable in the user's environment, deliver the complete `.typ` file (plus `monograph.typ`) with exact install and compile commands.
