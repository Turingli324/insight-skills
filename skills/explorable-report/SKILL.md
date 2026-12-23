---
name: explorable-report
description: Turn an existing Insight Brief (such as from zpd-scout), research notes, codebase/system findings, or a specified deep-dive topic into a publication-grade report with zero AI slop across four native outputs—Markdown, Generic Structured JSON (with 4 declarative visual primitives), Typst Print-Grade PDF (locked monograph.typ with Lilaq/CeTZ/Fletcher/gentle-clues), or Explorable Interactive HTML (locked Paper/Charcoal Monograph CSS + Webfont typography + subtractive editorial layout + declarative scrub/scrolly/focus/quiz/draw/cite runtime). Make sure to use this skill whenever the user asks for a finished deep report, technical decision memo, consumer/lifestyle comparison brief, postmortem, Typst PDF monograph, visual long-form writeup, interactive explainer webpage, or structured JSON/HTML publication—even if they don't name the format explicitly. Do not use for proactive unknown-unknowns topic scouting (when the user only wants a discovery brief for later) or quick one-paragraph everyday answers.
license: MIT
metadata:
  version: "1.1.0"
---

# Explorable Report

Turn structured briefs, research notes, or technical findings into **publication-grade, visually consistent reports**—without letting freeform CSS drift into boxed-out AI dashboards or over-engineering everyday topics.

`explorable-report` separates **content & interactive logic** from **visual craft** by bundling a locked, shared editorial design system (`assets/`) used across both Typst PDF and Explorable HTML:
1. **Unified Editorial & Subtractive Visual System**: Two locked themes—**Archival Paper** (`#fcfcfb`, default) and **Minimalist Charcoal** (`#131416`, matte dark paper, zero neon glows, zero gradients, zero box fatigue)—paired with an editorial Webfont hierarchy (`Newsreader` display, `Inter` + crisp CJK sans prose, `JetBrains Mono` tabular zero) and built-in English/Chinese i18n.
2. **Two-Track Register (`brief` vs `monograph`)**: Routes everyday consumer/lifestyle/travel/digest topics to a restrained **Brief** register (Monocle / Wirecutter feel, 0–2 visuals, no forced sliders or quizzes) and deep technical/scientific/ZPD topics to a full **Monograph** register (Distill.pub / NYT Upshot feel).
3. **Four Native Output Engines**: Consumes either a `zpd-scout` Insight Brief OR a standalone topic/notes prompt, and renders cleanly to **Markdown**, **Generic Structured JSON**, **Typst Print-Grade PDF**, or **Explorable Interactive HTML**.

## Scope Boundary

- Use `explorable-report` for substantive briefings, deep dives, consumer/lifestyle decision briefs, technical memos, postmortems, print-grade PDFs, visual long-form writeups, or interactive explainers.
- Do **not** force a multi-section report on a casual one-sentence lookup ("what does `git rebase --onto` do?") unless the user explicitly asks for a report, PDF, or visual walkthrough.

## Workflow

### Step 1: Identify Input Mode & Verify Missing Claims

- **Pipeline Mode (from `zpd-scout` Insight Brief or verified dossier)**:
  Treat the brief's `coreThesis`, `narrativeSkeleton`, `verifiedFacts`, and `verifiedSources` as your source of truth. Never invent new numbers, dates, or external URLs beyond the brief.
- **Standalone Mode (direct topic, notes, or codebase/system findings)**:
  If key quantitative figures, versions, dates, or primary links are missing, run a **lightweight verification pass** with available search or file-reading tools before drafting. State any unverified point explicitly instead of guessing.

### Step 2: Select Output Engine, Register, Theme & Adaptive Features

Choose both the **Output Engine** and the **Editorial Register** *before* writing prose:

| Output Engine | Best Used For | Reference & Locked Assets |
|---|---|---|
| **Markdown** | Chat reading, repo docs, technical decision memos, knowledge-base notes. | `references/style-and-antislop.md` |
| **Generic Structured JSON** | Automation pipelines, APIs, newsletter cards, or thin frontend adapters needing strict typed blocks. | `references/report-schema.md` |
| **Typst Print-Grade PDF** (`.typ` → `.pdf`) | Static visual monographs, shareable papers, archival reports with optical typography, Tufte marginalia, and vector charts (`Lilaq`, `Fletcher`, `CeTZ`, `gentle-clues`). | `references/typst-publication-guide.md` + `assets/monograph.typ` |
| **Explorable Interactive HTML** (`.html`) | Interactive web essays and decision briefs with mirrored `data-scrub`, `data-scrolly` + `data-focus`, floating `data-cite`, active `data-quiz` / `data-quiz-draw`, inline SVG/Canvas visuals, and direct-labeled ECharts. | `references/explorable-html-guide.md` + `assets/monograph.css`, `assets/echarts-monograph-theme.js`, `assets/monograph-interact.js`, `assets/monograph-shell.html` |

**Two-Track Register (`register: auto | brief | monograph`)**:
- **`brief`** *(Everyday Research, Lifestyle, Consumer Decisions, Travel/Budget, Product Comparisons, Quick Industry Digests)*:
  Monocle / Wirecutter feel. Set `data-register="brief"` in HTML. Put a crisp 30-second verdict upfront (`.mg-brief-verdict`), default **`quiz: off`**, **NO formula band**, **NO mandatory scrollytelling**, and **NO heavy academic colophon** (compact inline source links only). Keep **0–2 visuals max**; embed a lightweight `data-scrub` calculator *only* when tweaking 1–2 real user parameters genuinely flips the decision (never force sliders on qualitative prose).
- **`monograph`** *(Deep Technical, Scientific, Algorithmic Mechanisms, System Architecture, ZPD Learning Essays)*:
  Distill.pub / NYT Upshot feel. Set `data-register="monograph"` in HTML. Use the full interactive toolkit: an above-the-fold living mechanism visual (0ms inline SVG/Canvas), direct-labeled scrollytelling (`min-height: 46vh` on desktop for smooth `IntersectionObserver` triggers), local/sticky parameter controls inside the stage (never ask the reader to scroll back up to drag a slider), active prediction / "You Draw It" quiz (`quiz: on`), native MathML formulas, and floating `data-cite` cards.
- **`auto`**: Route to `brief` for consumer/lifestyle/travel/comparison/digest briefs, and `monograph` for deep technical/scientific/algorithmic/ZPD essays.

**Locked Theme & Full i18n**:
- **Themes**: `paper` (default crisp archival `#fcfcfb`) or `charcoal` (minimalist matte `#131416`). HTML includes a one-click theme toggle that switches both CSS tokens and ECharts themes together.
- **i18n**: Mirror the user's language across **every** surface—titles, prose, axis labels, direct series labels, figure takeaways, running headers, quiz controls, and source callouts. Set `<html lang="zh-CN">` or `<html lang="en">` (or `lang: "zh"` / `"en"` in `monograph.typ`) so built-in UI chrome localizes automatically with zero mixed-language leakage.

**Adaptive Comprehension Check (`quiz: auto | on | off`)**:
- **Default ON** in `monograph` register for cognitive-expansion dispatches, ZPD learning essays, and conceptual explainers.
- **Default OFF** in `brief` register, technical decision memos, operational audits, postmortems, and status digests.
- When ON, write **exactly 3** concrete, answerable, non-open-ended questions. In Explorable HTML, upgrade at least one quantitative check to a **"You Draw It" (`data-quiz-draw`)** or **predict-then-reveal (`data-quiz`)** card rather than passive text reveals.

### Step 3: Route Visual Families & Render Without Inventing Freeform CSS

Choose the right visual family for each piece of evidence—never force one chart library onto everything:
- **Specs & Comparison Matrices** → Native Booktabs hairline HTML/Markdown tables (`.mg-table`), never images.
- **Living Mechanisms & State Machines** → Zero-dependency **Inline SVG/Canvas** (0ms first paint, 60fps animation, 100% offline-resilient).
- **Quantitative Exploration & Sandboxes** → Direct-labeled **ECharts** (`MonographECharts`) with endpoint labels, muted non-focused series, and omitted redundant legends when `<= 3` series.
- **Physical / Hardware Cutaways, Lifestyle Objects, Biology, or Spatial Anatomy** → Optional transparent-background RGBA cutout illustrations (e.g., via `image-generator`) placed unstretched on the flat canvas with quiet hairline HTML leader labels in open margins (`.mg-cutout-figure`); never bake text labels onto opaque raster images.
- **Equations** → Prefer native **MathML** (`<math display="block">`) for short inline/block equations with zero CDN dependency; reserve KaTeX only when complex TeX alignment is required.

Locked asset rules:
- **In Explorable HTML**: Always inline (or link) `assets/monograph.css`, `assets/echarts-monograph-theme.js`, and `assets/monograph-interact.js` verbatim, plus the non-blocking Google Fonts `<link>` from `assets/monograph-shell.html`. **Do not invent custom `<style>` blocks, box borders around prose/charts, neon glow accents, or `<div>` percentage bars.**
- **In Typst PDF**: Import `assets/monograph.typ` directly and compose with its locked palette, `tldr-box`, `kpi-card` (only for real quantitative metrics), `margin-row`, `booktabs-compare`, `answer-key-box`, `sources-colophon`, plus `Lilaq` / `Fletcher` / `CeTZ` vector diagrams.
- **In JSON**: Emit the exact 4 declarative primitives (`kpis`, `metric-compare`, `timeline`, `before-after`) from `references/report-schema.md`. Never fabricate numbers just to populate a chart.

### Step 4: Mandatory Anti-Slop, Subtraction & Visual Verification Pass

Read `references/style-and-antislop.md` and run a final check before delivering:

1. **Clarity & Anti-Slop**: Short sentences, active voice, consistent naming, zero English/Chinese AI clichés, zero decorative emojis, zero chatbot openers/closers, zero textbook figure prefixes (`图 1：` / `Figure 1:`), and zero filler static KPI cards.
2. **Immutable Facts**: Confirm prose polishing never altered any number, version, date, URL, formula, or JSON key.
3. **Compile & Visual Check**:
   - **Typst**: Compile PDF + 180 DPI PNG previews (`typst compile report.typ report.pdf` & `typst compile report.typ page-{p}.png --ppi 180`) when `typst` is installed, and visually inspect every page for clipping, missing glyphs, or orphan headings.
   - **Explorable HTML**: Validate inline JS syntax (`node --check`) and verify zero console errors, zero horizontal overflow across desktop (`1440×900`) and mobile (`375×812`), and clean visual rendering in both `paper` and `charcoal` themes.

## Delivery

- When writing files (`.md`, `.json`, `.typ`, `.pdf`, `.html`), save clean UTF-8 artifacts to the requested path and report exact file paths plus a concise 2–3 line summary.
- When answering inline in Markdown mode, output the finished report directly with no chatbot padding.
