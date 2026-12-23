# Explorable Interactive HTML Guide (Locked Monograph System)

Load this reference whenever `explorable-report` outputs an interactive web essay (`.html`).

The goal is **Distill.pub / NYT Upshot / Bartosz Ciechanowski** craft with **zero visual drift across models**. Freeform CSS written from scratch almost always degrades into generic neon-dark dashboards or flat `<div>` bars. To eliminate that failure mode, this engine locks the entire visual layer inside bundled assets and focuses the author solely on **data, prose, and declarative interactivity**.

## 1. Hard Lock Rules (Never Violate)

1. **Inline or link the locked assets verbatim** from `assets/`:
   - `assets/monograph.css` — full typography, Tufte margin grid, Booktabs tables, two locked themes (`paper` default, `charcoal` matte dark), and component styles.
   - `assets/echarts-monograph-theme.js` — registers `monograph-paper` and `monograph-charcoal` ECharts themes matching the CSS and Typst palette.
   - `assets/monograph-interact.js` — zero-dependency runtime for all 4 declarative interactive primitives, theme toggle, reading progress, and `en` / `zh-CN` i18n.
2. **Zero freeform CSS overrides**: Do NOT write custom page themes, neon box-shadows, gradient headers, rounded rainbow cards, or custom `<style>` blocks overriding `--bg-*` / `--ink-*` / `--accent`. At most, tiny SVG utility classes for bespoke diagram geometry may be added if needed.
3. **Zero `<div>` bar charts & zero decorative emojis**: Use real **Apache ECharts (`echarts@5.5.1`)** registered with `MonographECharts.themeFor(theme)` for quantitative charts, **KaTeX (`katex@0.16.11`)** for mathematical equations, and crisp text/geometric marks instead of emojis (`⚡`, `🔥`, `🎯`).
4. **Full i18n parity**: Set `<html lang="zh-CN" data-theme="paper">` (or `lang="en"`). Every heading, button, chart legend, axis label, sidenote, quiz prompt, and offline notice must match the document language with zero accidental mixed-language UI.

## 2. Two Locked Themes (`paper` & `charcoal`)

- **`paper` (Default)**: Warm archival paper `#fbfaf7`, deep ink `#18191d`, editorial vermilion `#b43620`, Prussian blue `#1f446e`, hairline rules `#ddd9d0`.
- **`charcoal` (Minimalist Dark)**: Matte charcoal paper `#141517`, warm bone ink `#e8e6e0`, muted terracotta `#d46a4e`, slate blue `#7ea1c4`. Strictly zero neon glows, zero pure black `#000`, zero saturated cyan/magenta dashboard clutter.
- Include `<button type="button" class="mg-btn" data-theme-toggle></button>` in `.mg-topbar-actions`. Listen to `monograph:theme` in your page script to re-initialize or re-theme ECharts instances seamlessly when the reader switches modes.

## 3. Four Declarative Interactive Primitives (`monograph-interact.js`)

Use these built-in HTML attributes instead of sprawling form controls:

### Primitive A: `data-scrub` — Inline Draggable Numerals in Prose
Embed live adjustable parameters directly inside explanatory sentences (Bret Victor / Tangle style) rather than isolating every control in a bulky form sidebar:
```html
When a window allows
<span data-scrub="capacity" data-min="4" data-max="30" data-step="1" data-value="10" data-unit=" req">10 req</span>
per 10 seconds, a boundary burst admits up to <span data-bind="peakBurst" data-unit=" req">20 req</span>.
```
- Dragging left/right (or pressing ArrowLeft/ArrowRight) updates every `[data-scrub="key"]` and `[data-bind="key"]` and dispatches `document` event `monograph:state` (`{ key, value, state }`).
- Listen to `monograph:state` to recompute derived prose bindings (`MonographInteract.setState(...)`) and update ECharts smoothly.

### Primitive B: `data-scrolly` + `data-focus` — Scrollytelling & Prose-Graphic Cross-Highlighting
- Wrap narrative beats in `<div class="mg-scrolly" data-scrolly="story">` containing `.mg-scrolly-steps` (each `.mg-scrolly-step` with `data-scrolly-step="step-id"`) alongside a sticky `.mg-scrolly-graphic` holding your ECharts/SVG canvas.
- Scrolling or clicking a step dispatches `monograph:step` (`{ group, step }`) so the sticky visual smoothly transitions to highlight the exact state described by that paragraph.
- Tag key concepts in prose with `<span data-focus="fixed-window">Fixed Window</span>`. Hovering/focusing highlights matching `[data-focus-target="fixed-window"]` elements and emits `monograph:focus` (`{ target }`) so ECharts can dispatch `highlight` / `downplay` on the corresponding series!

### Primitive C: Active Predict / Choose-Then-Reveal Comprehension Checks (`data-quiz`)
When `quiz` is ON, write **exactly 3** closed-ended checks inside `.mg-quiz-list` using `.mg-quiz-card[data-quiz="q1"]` so the reader commits an answer *before* seeing the mechanism:
- **Numeric Prediction Mode** (`[data-quiz-predict]`): Put a range input + `.mg-quiz-guess-readout` + `<button class="mg-btn mg-btn-primary" data-quiz-submit></button>` with `data-target`, `data-tolerance`, and `data-unit`. Locking the guess compares it against the verified ground truth and opens `.mg-quiz-reveal`.
- **Active Choice Mode** (`[data-quiz-option]`): 3–4 concrete mechanism choices with `data-correct="true"` on the right option. Clicking locks the selection, marks correct/wrong cleanly, and opens `.mg-quiz-reveal`.

### Primitive D: `data-cite` — Floating Archival Citation Cards
- Put all verified primary sources in a single JSON block `<script type="application/json" id="monograph-sources">[...]</script>` (each with `id`, `label`, `url`, `publishedAt`, `keyExcerpt`), and also render the same list inside `<footer class="mg-sources">`.
- Inline in prose, place `<a href="#src-s1" data-cite="s1">[1]</a>`. Hovering or clicking opens an anchored archival paper card right beside the sentence with the verified excerpt and direct external link—no jumping to the bottom of the page.

## 4. Offline Fallback & QA Checklist

- Always check `typeof window.echarts !== "undefined"` before initializing charts, and `typeof window.katex !== "undefined"` before rendering formulas; if CDN fails offline, reveal `#mg-offline-note` and keep plain monospace equations + live diagnostic summary intact.
- Escape all dynamic text via `textContent` (never inject untrusted strings into `innerHTML`).
- Validate embedded JS with `node --check` and inspect screenshots in both `paper` and `charcoal` modes when a browser tool is available.
