# Explorable Interactive HTML Guide (Locked Monograph System v1.1.0)

Load this reference whenever `explorable-report` outputs an interactive web essay or decision brief (`.html`).

The goal is **Distill.pub / NYT Upshot** depth for technical monographs and **Monocle / Wirecutter** clarity for everyday briefs—with **zero visual drift and zero box fatigue**. To prevent models from writing generic dark-mode dashboards, boxed-in cards, or system-font prose, this engine locks the entire visual and interactive layer inside `assets/`.

## 1. Hard Lock Rules (Never Violate)

1. **Include the non-blocking Webfont stack & inline locked assets verbatim**:
   - Truly non-blocking Google Fonts `<link rel="preload" as="style" ... onload="this.onload=null;this.rel='stylesheet'">` + `<noscript>` fallback from `assets/monograph-shell.html` (`Newsreader` display, `Inter` UI/prose, `JetBrains Mono` code/numbers, chunked `Noto Serif SC` for display headings). Offline or blocked networks never delay first paint.
   - `assets/monograph.css` — editorial font hierarchy, refined archival palettes (`paper` `#fcfcfb`, `charcoal` `#131416`), subtractive de-boxed layout, `brief` & `monograph` register rules, Booktabs hairline tables, and interactive primitive styles.
   - `assets/echarts-monograph-theme.js` — registers `monograph-paper` and `monograph-charcoal` ECharts themes plus `paletteFor()`, `mutedColor()`, and `directEndLabel()` helpers.
   - `assets/monograph-interact.js` — zero-dependency runtime for mirrored `data-scrub`, `data-scrolly` + `data-focus`, active `data-quiz` + `data-quiz-draw` ("You Draw It"), floating `data-cite`, `showOfflineNote()`, theme toggle, reading progress, and `en` / `zh-CN` i18n.
2. **Zero freeform CSS overrides & zero box fatigue**:
   - Do NOT write custom `<style>` blocks overriding `--bg-*`, `--ink-*`, `--accent`, or `--font-*`.
   - Do NOT wrap prose, charts, formulas, or quiz items inside bordered rectangular cards or gray tinted boxes; `monograph.css` uses whitespace, 1px hairline dividers, and typographic contrast instead.
3. **Eliminate textbook prefixes & filler KPIs**:
   - Never write `图 1：` / `Figure 1:` or all-caps dashboard kickers inside stages; replace with a concise **declarative takeaway heading** (`.mg-stage-title`, e.g., *"Boundary bursts double downstream load to 20 req"*).
   - Never invent filler static KPI cards (e.g. `O(1)`, `HTTP 429`). Omit `.mg-kpi-strip` unless you have 2–4 genuinely quantitative headline measurements.
4. **Full i18n parity**:
   - Set `<html lang="zh-CN" data-theme="paper" data-register="monograph">` (or `lang="en"`, `data-register="brief"`). Every heading, button, direct label, axis tick, sidenote, and quiz prompt must match the document language with zero mixed-language leakage or stacked English all-caps kickers on Chinese pages.

## 2. Two-Track Register (`brief` vs `monograph`)

Set `data-register` on `<html>` to match the topic's weight:

| Register | Topics | Structure & Visual Budget |
|---|---|---|
| `data-register="brief"` | Consumer decisions, lifestyle, travel/budget, product comparisons, quick digests | Single-column editorial measure (`780px`), `.mg-brief-verdict` lead verdict upfront, `quiz: off`, NO formula band, NO scrollytelling, compact inline `.mg-sources`, **0–2 visuals max**. Add `.mg-brief-strip` + `data-scrub` *only* if 1–2 real user parameters genuinely flip the verdict. |
| `data-register="monograph"` | Deep technical, scientific, algorithmic mechanisms, architecture, ZPD essays | Full Tufte asymmetric grid (`.mg-row`), above-the-fold 0ms inline SVG/Canvas living mechanism theater, direct-labeled `data-scrolly` (`min-height: 46vh` desktop), local/sticky parameter controls in stage headers, native MathML formulas, `data-quiz` + `data-quiz-draw`, and floating `data-cite` cards. |

## 3. Multi-Visual Family Routing, Equations & Subtraction Pass

Pick the right visual medium for each claim instead of defaulting to one library:

1. **Native HTML Tables (`.mg-table`)**: Use for specs, feature matrices, and scenario comparisons. Wrap in `.mg-table-wrap` so mobile (`375px`) scrolls cleanly horizontally without crushing column 1. Never render tables as images.
2. **Inline SVG / Canvas Living Diagrams**: Use for state machines, packet flows, timing diagrams, and above-the-fold mechanism theaters. Renders in 0ms on first paint and stays 100% functional offline.
3. **Direct-Labeled ECharts (`MonographECharts`)**: Use for quantitative trajectories, breakeven curves, and interactive parameter sandboxes:
   - **Direct labeling**: Label series right at line endpoints or inflection points (`MonographECharts.directEndLabel(...)` or `markPoint`). Omit redundant legends when `<= 3` series.
   - **Subtraction pass**: Mute non-focused background series to neutral gray (`MonographECharts.mutedColor(theme)` — `#cfd3d9` in paper, `#3e4249` in charcoal) so the focal series pops immediately.
4. **Transparent RGBA Cutout Illustrations (`.mg-cutout-figure`)**: Optional for hardware cutaways, physical objects, biology, or spatial anatomy. Place unstretched transparent cutouts directly on the flat canvas with quiet hairline HTML leader labels (`.mg-cutout-label`) in open margins—never bake labels onto opaque raster images.
5. **Equations (Native MathML Default + Optional KaTeX)**:
   - Prefer native `<math display="block">` inside `.mg-formula-math` for short inline/block equations (zero CDN dependency, instant paint).
   - When complex TeX alignment is required (or for `v1.0` pages guarding `window.katex`), include the optional non-blocking KaTeX snippet:
     ```html
     <link rel="preload" as="style" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" onload="this.onload=null;this.rel='stylesheet'" />
     <noscript><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" /></noscript>
     <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
     ```

## 4. Declarative Interactive Primitives (`monograph-interact.js`)

### Primitive A: `data-scrub` — Inline & Mirrored Draggable Numerals
Embed adjustable parameters directly inside prose *and* inside sticky stage control bars (`.mg-stage-controls-bar` or `.mg-brief-strip`):
```html
When a window allows
<span data-scrub="capacity" data-min="4" data-max="30" data-step="1" data-value="10" data-unit=" req">10 req</span>
per 10 seconds, a boundary burst admits up to <span data-bind="peakBurst" data-unit=" req">20 req</span>.
```
- **In-place / sticky mirroring**: Multiple `[data-scrub="key"]` instances across prose and stage bars stay bidirectionally synchronized automatically via `monograph:state`. All mirrored `[data-scrub="key"]` instances sharing the same `key` **MUST share identical `data-min`, `data-max`, and `data-step`** attributes so keyboard/pointer step clamping behaves consistently everywhere.
- Never ask the reader to scroll back up to another section to drag a slider.

### Primitive B: `data-scrolly` + `data-focus` — Scrollytelling & Cross-Highlighting
- Wrap narrative beats in `<div class="mg-scrolly" data-scrolly="story">` with `.mg-scrolly-steps` (`data-scrolly-step="step-id"`) beside a sticky `.mg-scrolly-graphic`. Desktop steps enforce `min-height: 46vh` so `IntersectionObserver` triggers smoothly as the user scrolls.
- Tag concepts with `<span data-focus="token-bucket">Token Bucket</span>`. Hovering/focusing highlights matching `[data-focus-target="token-bucket"]` elements and emits `monograph:focus` (`{ target }`) so ECharts or SVG diagrams highlight that series while muting others.

### Primitive C: Active Choice, Numeric Predict & "You Draw It" (`data-quiz` / `data-quiz-draw`)
When `quiz` is ON, write **exactly 3** closed-ended checks inside `.mg-quiz-list`:
- **"You Draw It" Visual Prediction (`[data-quiz-draw]`)**: Renders an interactive scaled SVG bar chart where the reader drags or clicks their predicted height directly on the dashed bar, clicks lock, and watches the true result bar animate alongside their guess:
  ```html
  <div class="mg-quiz-draw-wrap" data-quiz-draw
       data-min="0" data-max="25" data-step="1" data-initial="10"
       data-target="20" data-tolerance="2" data-unit=" req"
       data-baseline="10" data-baseline-label="Quota C=10"
       data-context-bars='[{"label":"9.0s","value":4},{"label":"9.8s","value":10}]'
       data-predict-label="0.4s burst" data-actual-label="Actual peak: 20 req">
  </div>
  ```
- **Numeric Slider Prediction (`[data-quiz-predict]`)**: Range input + `.mg-quiz-guess-readout` + `[data-quiz-submit]`.
- **Active Choice (`[data-quiz-option]`)**: 3–4 concrete mechanism options with `data-correct="true"`.

### Primitive D: `data-cite` — Floating Archival Citation Cards
- Store verified sources in `<script type="application/json" id="monograph-sources">[...]</script>` and render the matching `<footer class="mg-sources">` list (compact in `brief`, full colophon in `monograph`).
- Place `<a href="#src-s1" data-cite="s1">[1]</a>` inline in prose for hover/click archival popovers.

## 5. Offline Resilience & QA Checklist

- Ensure the primary above-the-fold mechanism visual uses zero-dependency Inline SVG/Canvas + native MathML so the essay works immediately even offline.
- When optional `defer` ECharts or KaTeX CDNs are used, guard `typeof window.echarts === "undefined"` (and `typeof window.katex === "undefined"`) **inside `DOMContentLoaded`** (so `defer` scripts finish executing first without false offline triggers online) and call `window.MonographInteract.showOfflineNote()` so `#mg-offline-note` hydrates in the document's locale (`zh-CN` / `en`) and reveals `.is-visible` cleanly.
- Escape dynamic text via `textContent` (never inject untrusted strings into `innerHTML`).
- Run `node --check` on all scripts and verify zero console errors, zero horizontal overflow, and clean visual polish in both `paper` and `charcoal` themes at `1440×900` and `375×812`.
