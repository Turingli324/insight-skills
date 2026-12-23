---
name: explorable-report
description: Turn an existing Insight Brief (such as from zpd-scout), research notes, codebase/system findings, or a specified deep-dive topic into a publication-grade report with zero AI slop across four native outputs—Markdown, Generic Structured JSON (with 4 declarative visual primitives), Typst Print-Grade PDF (with Lilaq/CeTZ/Fletcher vector graphics), or Explorable Interactive HTML (magazine-grade art direction with ECharts/D3/Observable Plot/KaTeX and direct-manipulation labs). Make sure to use this skill whenever the user asks for a finished deep report, technical decision memo, postmortem, Typst PDF monograph, visual long-form writeup, interactive explainer webpage, or structured JSON/HTML publication—even if they don't name the format explicitly. Do not use for proactive unknown-unknowns topic scouting (when the user only wants a discovery brief for later) or quick one-paragraph everyday explanations.
license: MIT
metadata:
  version: "1.0.0"
---

# Explorable Report

Turn structured briefs, research notes, or technical findings into **publication-grade, human-sounding reports** that match the medium to the message—whether that means crisp Markdown, lossless structured JSON, typeset Typst vector PDFs, or magazine-grade interactive web essays.

`explorable-report` plays two complementary roles:
1. **Unified Editorial & Visual Specification**: Distilled ASD-STE100 clarity, self-contained English/Chinese anti-AI-slop rules (zero external skill dependency), strict fact/URL provenance, 4 declarative visual primitives, and adaptive closed-ended comprehension checks.
2. **Four-Engine Rendering Pipeline**: Consumes either a `zpd-scout` Insight Brief OR a standalone topic/notes prompt, and renders natively to **Markdown**, **Generic Structured JSON**, **Typst PDF (`.typ` → `.pdf`)**, or **Explorable Interactive HTML (`.html`)**.

## Scope Boundary

- Use `explorable-report` for substantive briefings, deep dives, technical decision memos, postmortems, print-grade PDFs, visual long-form writeups, or interactive explainers.
- Do **not** force a multi-section report on a casual one-sentence question ("what does `git rebase --onto` do?") unless the user explicitly asks for a report, PDF, or visual walkthrough.

## Workflow

### Step 1: Identify Input Mode & Verify Missing Claims

- **Pipeline Mode (from `zpd-scout` Insight Brief or verified dossier)**:
  Treat the brief's `coreThesis`, `narrativeSkeleton`, `verifiedFacts`, and `verifiedSources` as your source of truth. Never invent new numbers, dates, or external URLs beyond the brief.
- **Standalone Mode (direct topic, notes, or codebase/system findings)**:
  If key quantitative figures, versions, dates, or primary links are missing, run a **lightweight verification pass** with available search or file-reading tools before drafting. State any unverified point explicitly instead of guessing.

### Step 2: Select Output Engine & Adaptive Features

Choose the output engine *before* writing prose:

| Output Engine | Best Used For | Reference to Read First |
|---|---|---|
| **Markdown** (default for quick chat/docs) | Everyday reading, repo docs, technical decision memos, knowledge-base notes. | `references/style-and-antislop.md` |
| **Generic Structured JSON** | Automation pipelines, APIs, newsletter cards, or thin frontend adapters needing strict typed blocks. | `references/report-schema.md` |
| **Typst Print-Grade PDF** (`.typ` → `.pdf`) | Static visual showcases, shareable monographs, archival research briefs, architecture/math papers where optical typography, Tufte marginalia, and true vector charts (`Lilaq`, `CeTZ`, `Fletcher`) shine. | `references/typst-publication-guide.md` |
| **Explorable Interactive HTML** (`.html`) | Interactive essays and live technical explainers where readers benefit from direct manipulation, synchronized charts (`ECharts`, `D3`, `Observable Plot`, `KaTeX`), scrubbing timelines, or parameter labs. | `references/explorable-html-guide.md` |

When a caller asks for multiple targets (e.g., JSON + Typst PDF, or Markdown + Explorable HTML), preserve the exact same core thesis, numbers, and verified URLs across every artifact.

**Adaptive Comprehension Check (`quiz: auto | on | off`)**:
- **Default ON** for cognitive-expansion dispatches, ZPD learning essays, and conceptual explainers.
- **Default OFF** for technical decision memos, operational audits, postmortems, and status digests.
- When ON, emit **exactly 3** concrete, answerable, non-open-ended questions with concise answers (rubric in `references/style-and-antislop.md`).

### Step 3: Match Data to Visual Primitives & Native Chart Engines

All four outputs share a consistent mental model of **4 declarative visual patterns**, rendered natively at the highest craft level each medium allows (never fabricate numbers just to draw a chart!):

1. **Headline Metrics (`kpi-strip`)**: 1–4 real quantitative figures (`label`, `value`, `delta?`, `tone?`). Omit completely if no genuine numbers exist.
2. **Quantitative Comparison (`metric-compare` / statistical plots)**:
   - In **JSON**: strict `metric-compare` block for adapter compatibility.
   - In **Typst**: real vector plots with axes, gridlines, and annotations via `@preview/lilaq:0.7.0`.
   - In **Explorable HTML**: real interactive charts via **ECharts** or **Observable Plot / D3** (never flat `<div>` percentage bars!).
3. **Chronological & State Sequences (`timeline` / state diagrams)**:
   - In **JSON**: strict `timeline` block.
   - In **Typst**: annotated vector timelines or state machines via `@preview/cetz:0.5.3` or `@preview/fletcher:0.6.0`.
   - In **Explorable HTML**: scrubbable synchronized SVG/ECharts timelines or interactive state diagrams.
4. **Conceptual / Architectural Contrast (`before-after`)**:
   - Side-by-side misconception vs. mechanism, or before vs. after architecture trade-offs.

### Step 4: Draft With Language Mirroring & Editorial Discipline

- **Mirror the user's language**: Write all human-readable prose, headings, axis labels, callouts, and questions in the language of the request or Insight Brief (`zh-CN`, `en`, etc.). Keep JSON property names and code identifiers in English.
- **Lead with the thesis**: Open with a tight editorial lead-in (`editorNote`) and a one-sentence bottom line (`tldr`) before diving into mechanisms.
- **Title discipline**: State one concrete core angle (target 14–26 Chinese characters; never mash multiple stories together with semicolons or slap generic date/newsletter boilerplate prefixes on the headline).
- **Mechanisms over vibes**: Show *what happens*, *why it happens*, *where else it transfers*, and *where the naive rule breaks*.
- **Provenance**: Link every external claim to a verified primary source.

### Step 5: Mandatory Anti-Slop, Integrity & Visual Verification Pass

Read `references/style-and-antislop.md` and run a final check before delivering:

1. **Clarity & Anti-Slop**: Shorten bloated sentences, use active voice, keep terminology consistent, and strip both English and Chinese AI tells (`delve`, `crucial`, `landscape`, `leverage`, `not just X, but Y`, `值得注意的是`, `赋能`, `抓手`, `总而言之`, decorative emojis, chatbot openers/closers).
2. **Immutable Facts**: Confirm prose polishing never altered any number, version, date, URL, equation, or JSON key.
3. **Compile & Visual Check**:
   - For **Typst**: compile with `typst compile` (if installed) and render page PNG previews (`typst compile --ppi 180 ... page-{p}.png`) to verify zero missing glyphs, zero awkward page breaks, and crisp margins. If `typst` CLI is unavailable, deliver clean `.typ` source with exact install/compile instructions.
   - For **Explorable HTML**: verify JS syntax and confirm all interactive controls, charts, presets, and collapsible `<details>` answers work cleanly without console errors or horizontal overflow.

## Delivery

- When writing files (`.md`, `.json`, `.typ`, `.pdf`, `.html`), save clean UTF-8 artifacts to the requested path and report exact file paths plus a concise 2–3 line summary.
- When answering inline in Markdown mode, output the finished report directly with no chatbot padding.
