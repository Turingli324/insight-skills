---
name: explorable-report
description: Turn an existing Insight Brief (such as from zpd-scout), research notes, codebase/system findings, or a specified deep-dive topic into a publication-grade report with zero AI slop across four native outputs—Markdown, Generic Structured JSON (with 4 declarative visual primitives), Typst Print-Grade PDF (locked monograph.typ with Lilaq/CeTZ/Fletcher/gentle-clues), or Explorable Interactive HTML (locked Paper/Charcoal Monograph CSS + ECharts/KaTeX + declarative scrub/scrolly/focus/quiz/cite runtime). Make sure to use this skill whenever the user asks for a finished deep report, technical decision memo, postmortem, Typst PDF monograph, visual long-form writeup, interactive explainer webpage, or structured JSON/HTML publication—even if they don't name the format explicitly. Do not use for proactive unknown-unknowns topic scouting (when the user only wants a discovery brief for later) or quick one-paragraph everyday explanations.
license: MIT
metadata:
  version: "1.0.0"
---

# Explorable Report

Turn structured briefs, research notes, or technical findings into **publication-grade, visually consistent reports**—without letting freeform CSS drift into generic AI dashboards.

`explorable-report` separates **content & interactive logic** from **visual craft** by bundling a locked, shared editorial design system (`assets/`) used across both Typst PDF and Explorable HTML:
1. **Unified Editorial & Visual System**: Two locked themes—**Archival Paper** (default) and **Minimalist Charcoal** (matte dark paper, zero neon glows, zero high-saturation rainbow palettes, zero bloated rounded cards)—plus built-in English/Chinese i18n and anti-AI-slop discipline.
2. **Four Native Output Engines**: Consumes either a `zpd-scout` Insight Brief OR a standalone topic/notes prompt, and renders cleanly to **Markdown**, **Generic Structured JSON**, **Typst Print-Grade PDF**, or **Explorable Interactive HTML**.

## Scope Boundary

- Use `explorable-report` for substantive briefings, deep dives, technical decision memos, postmortems, print-grade PDFs, visual long-form writeups, or interactive explainers.
- Do **not** force a multi-section report on a casual one-sentence question ("what does `git rebase --onto` do?") unless the user explicitly asks for a report, PDF, or visual walkthrough.

## Workflow

### Step 1: Identify Input Mode & Verify Missing Claims

- **Pipeline Mode (from `zpd-scout` Insight Brief or verified dossier)**:
  Treat the brief's `coreThesis`, `narrativeSkeleton`, `verifiedFacts`, and `verifiedSources` as your source of truth. Never invent new numbers, dates, or external URLs beyond the brief.
- **Standalone Mode (direct topic, notes, or codebase/system findings)**:
  If key quantitative figures, versions, dates, or primary links are missing, run a **lightweight verification pass** with available search or file-reading tools before drafting. State any unverified point explicitly instead of guessing.

### Step 2: Select Output Engine, Theme & Adaptive Features

Choose the output engine *before* writing prose:

| Output Engine | Best Used For | Reference & Locked Assets |
|---|---|---|
| **Markdown** | Chat reading, repo docs, technical decision memos, knowledge-base notes. | `references/style-and-antislop.md` |
| **Generic Structured JSON** | Automation pipelines, APIs, newsletter cards, or thin frontend adapters needing strict typed blocks. | `references/report-schema.md` |
| **Typst Print-Grade PDF** (`.typ` → `.pdf`) | Static visual monographs, shareable papers, archival reports with optical typography, Tufte marginalia, and vector charts (`Lilaq`, `Fletcher`, `CeTZ`, `gentle-clues`). | `references/typst-publication-guide.md` + `assets/monograph.typ` |
| **Explorable Interactive HTML** (`.html`) | Distill/NYT-style interactive web essays with inline scrubbable numerals, scroll-driven diagrams, prose-graphic cross-highlighting, floating citation cards, active prediction quizzes, and ECharts/KaTeX. | `references/explorable-html-guide.md` + `assets/monograph.css`, `assets/echarts-monograph-theme.js`, `assets/monograph-interact.js`, `assets/monograph-shell.html` |

**Locked Theme & Full i18n**:
- **Themes**: `paper` (default warm archival paper) or `charcoal` (minimalist matte charcoal paper). HTML includes a one-click theme toggle that switches both CSS tokens and ECharts themes together.
- **i18n**: Mirror the user's language across **every** surface—titles, prose, axis labels, chart legends, figure captions, running headers, quiz controls, and source callouts. Set `<html lang="zh-CN">` or `<html lang="en">` (or `lang: "zh"` / `"en"` in `monograph.typ`) so built-in UI chrome localizes automatically with zero mixed-language leakage.

**Adaptive Comprehension Check (`quiz: auto | on | off`)**:
- **Default ON** for cognitive-expansion dispatches, ZPD learning essays, and conceptual explainers.
- **Default OFF** for technical decision memos, operational audits, postmortems, and status digests.
- When ON, write **exactly 3** concrete, answerable, non-open-ended questions. In Explorable HTML, upgrade them to **active predict/choose-then-reveal** cards (`data-quiz`) rather than passive text reveals.

### Step 3: Render Visually Without Inventing Freeform CSS

- **In Explorable HTML**: Always inline (or link) `assets/monograph.css`, `assets/echarts-monograph-theme.js`, and `assets/monograph-interact.js` verbatim. **Do not invent custom `<style>` blocks, neon glow accents, or `<div>` percentage bars.** Focus your effort on content clarity, real `ECharts` / `KaTeX` data visuals, and wiring the 4 declarative primitives (`data-scrub`, `data-scrolly` + `data-focus`, active `data-quiz`, `data-cite`).
- **In Typst PDF**: Import `assets/monograph.typ` directly and compose with its locked palette, `tldr-box`, `kpi-card`, `margin-row`, `booktabs-compare`, `answer-key-box`, `sources-colophon`, plus `Lilaq` / `Fletcher` / `CeTZ` vector diagrams.
- **In JSON**: Emit the exact 4 declarative primitives (`kpis`, `metric-compare`, `timeline`, `before-after`) from `references/report-schema.md`. Never fabricate numbers just to populate a chart.

### Step 4: Mandatory Anti-Slop, Integrity & Visual Verification Pass

Read `references/style-and-antislop.md` and run a final check before delivering:

1. **Clarity & Anti-Slop**: Short sentences, active voice, consistent naming, zero English/Chinese AI clichés, zero decorative emojis, zero chatbot openers/closers.
2. **Immutable Facts**: Confirm prose polishing never altered any number, version, date, URL, formula, or JSON key.
3. **Compile & Visual Check**:
   - **Typst**: Compile PDF + 180 DPI PNG previews (`typst compile report.typ report.pdf` & `typst compile report.typ page-{p}.png --ppi 180`) when `typst` is installed, and visually inspect every page for clipping, missing glyphs, or orphan headings.
   - **Explorable HTML**: Validate inline JS syntax (`node --check`) and verify zero horizontal overflow and clean visual rendering in both `paper` and `charcoal` themes.

## Delivery

- When writing files (`.md`, `.json`, `.typ`, `.pdf`, `.html`), save clean UTF-8 artifacts to the requested path and report exact file paths plus a concise 2–3 line summary.
- When answering inline in Markdown mode, output the finished report directly with no chatbot padding.
