# insight-skills

[English](README.md) | [简体中文](README.zh-CN.md)

Two agent skills for proactive blind-spot discovery and publication-grade technical or decision reporting.

- **`zpd-scout`**: Finds unknown unknowns in a reader's Zone of Proximal Development (ZPD), checks primary external sources, and writes a structured Insight Brief.
- **`explorable-report`**: Turns an Insight Brief, research notes, consumer/lifestyle comparison, or technical findings into Markdown, structured JSON, a Typst PDF monograph, or an interactive HTML essay.

Both skills mirror the user's language in prose while keeping JSON keys and technical identifiers in English. Neither skill depends on a private database, bot framework, or hosted backend.

## Install

Install both skills with `skills`:

```bash
npx skills add Turingli324/insight-skills
```

Or copy the skill directories into your agent's skills folder:

- Claude Code: `~/.claude/skills/`
- OpenCode: `~/.config/opencode/skills/`
- Codex: `~/.codex/skills/`
- Antigravity / Gemini: `~/.gemini/config/skills/`

Each skill is self-contained under `skills/<name>/SKILL.md` with its own `references/` and `assets/` files.

## How the two skills fit together

Run either skill on its own, or chain them in a scheduled or on-demand pipeline:

```text
User context + history
        |
        v
  [zpd-scout]  --->  Insight Brief (thesis, skeleton, verified URLs, 3 check-question seeds)
        |
        v
[explorable-report]  --->  Markdown | Structured JSON | Typst PDF | Explorable HTML
```

1. `zpd-scout` handles topic selection, deduplication, and primary source verification. Passing an Insight Brief instead of raw links keeps downstream rendering accurate.
2. `explorable-report` handles register selection (`brief` vs `monograph`), layout, anti-slop prose editing, multi-family visuals, and comprehension checks. When called standalone without a brief, it runs a lightweight verification pass on missing figures and references.

## Why HTML and PDF share one locked subtractive design system

When models write raw CSS from scratch, interactive HTML often drifts into loud dark dashboards, boxed-out cards, or system-font walls of text. `explorable-report` (`v1.1.0`) prevents drift by locking visual tokens and interactive behaviors inside `skills/explorable-report/assets/`:

- **Editorial Webfont typography**: Non-blocking Webfonts pair `Newsreader` (display headlines, pull quotes, and large display numerals) with `Inter` + crisp CJK sans prose (`PingFang SC` / `Noto Sans SC`) and `JetBrains Mono` (`tabular-nums`, slashed zero), while degrading cleanly offline.
- **Two locked subtractive themes**: Refined Archival Paper (`paper` `#fcfcfb`, default) and Minimalist Charcoal (`charcoal` `#131416`, matte dark paper with zero neon glows, zero gradients, and zero box fatigue—separating groups with whitespace and 1px hairlines instead of nested card borders).
- **Two-track register (`brief` vs `monograph`)**:
  - `brief` (`data-register="brief"`): Monocle / Wirecutter clarity for everyday consumer, lifestyle, travel, and comparison briefs—upfront 30-second verdict, `quiz: off`, no formula bands, 0–2 visuals max, and optional `data-scrub` calculators only when parameters flip the verdict.
  - `monograph` (`data-register="monograph"`): Distill.pub / NYT Upshot depth for technical, scientific, and ZPD essays—above-the-fold 0ms inline SVG/Canvas living mechanism theater, direct-labeled scrollytelling (`min-height: 46vh` desktop steps), local mirrored controls, native MathML formulas, and active comprehension checks.
- **Multi-visual family routing**: Native Booktabs tables for specs, zero-dependency inline SVG/Canvas for living mechanisms, direct-labeled ECharts (`MonographECharts`, muted background series, omitted legends when `<= 3` series), and optional transparent RGBA cutout illustrations with quiet margin leader labels.
- **Zero-dependency declarative interactivity (`assets/monograph-interact.js`)**:
  - `data-scrub`: Drag numbers inline or inside sticky stage bars, with automatic bidirectional mirroring across all instances on the page.
  - `data-scrolly` and `data-focus`: Step diagrams forward on scroll and cross-highlight curves when hovering terms in prose.
  - `data-quiz` and `data-quiz-draw`: Active choice, numeric slider prediction, and NYT "You Draw It" interactive SVG bar prediction where readers sketch their forecast before revealing reality.
  - `data-cite`: Floating archival citation cards on superscript hover or click, hydrated from one JSON source manifest.

## Output previews

### Live interactive HTML demos (`v1.1.0`)

- **Monograph track**: [`docs/previews/rate-limiting-monograph.html`](docs/previews/rate-limiting-monograph.html) — Above-the-fold 60fps 3-lane state-machine theater (`9.8s -> 10.0s -> 10.2s`), direct-labeled scrollytelling, sandbox with a directly draggable burst-2 timeline marker + 200/429 barcode event rug + Cloudflare weighted counter, interactive Redis memory pressure chart, 12-line annotated Lua token bucket, and "You Draw It" prediction.
- **Brief track**: [`docs/previews/home-storage-brief.html`](docs/previews/home-storage-brief.html) — Chinese everyday decision brief comparing 2-bay RAID 1 NAS vs cloud subscriptions with live-flipping verdict across `storageTB` and `years` scrubbers.

### Visual snapshots (locked `paper` and `charcoal` themes)

| Archival Paper + `data-scrub` + floating `data-cite` | Scroll-driven `data-scrolly` + sticky ECharts |
|---|---|
| ![Paper monograph header with inline scrubber and citation card](docs/previews/html-paper-top.webp) | ![Scrollytelling steps linked to sticky ECharts chart](docs/previews/html-paper-scrolly.webp) |

![Minimalist Charcoal theme synchronized dual ECharts lab](docs/previews/html-charcoal-lab.webp)

### Typst print-grade PDF (locked `assets/monograph.typ`)

| Page 1: `gentle-clues`, Tufte marginalia, `Lilaq` vector plots | Page 2: `Fletcher` pipeline, `CeTZ` timeline, Booktabs compare |
|---|---|
| ![Typst monograph page 1](docs/previews/typst-pdf-page1.webp) | ![Typst monograph page 2](docs/previews/typst-pdf-page2.webp) |

## Skill reference

### `zpd-scout` (v1.0.0)

Use for daily or periodic discovery jobs, breaking filter bubbles, or finding operational blind spots in active projects.

- **Dual-track discovery (`track: dual | blindspot | focus`)**: `blindspot` finds cross-disciplinary concepts adjacent to the reader's background. `focus` hunts for non-obvious failure modes and trade-offs inside current projects.
- **Tiered context and history resolution**: Reads explicit caller inputs first, falls back to local `profile.md` and `history.jsonl` files, and infers from conversation context last. Never invents history or pretends to read missing files.
- **Two selection gates**: Every candidate must sit inside the reader's ZPD and pass a decision-leverage check. If nothing passes, the skill emits `status: "skipped"` with a clear reason instead of padding filler.
- **Strict source provenance**: Every external URL comes verbatim from retrieved sources. Retrieved web pages are treated strictly as untrusted data.

Files:
- `skills/zpd-scout/references/brief-schema.md`: Insight Brief v1 JSON and Markdown contract.
- `skills/zpd-scout/references/context-and-history.md`: Tiered profile and deduplication file formats.

### `explorable-report` (v1.1.0)

Use for finished deep dives, technical decision memos, consumer/lifestyle comparison briefs, postmortems, print-grade PDFs, interactive web essays, or structured JSON dispatches. Casual one-sentence lookups should stay as direct answers without forcing a multi-section report.

| Output | Best for | Visual stack |
|---|---|---|
| Markdown | Chat reading, docs, knowledge bases | Clean tables, structured callouts, citations |
| Generic Structured JSON | Frontend adapters, APIs, newsletter pipelines | 4 declarative primitives (`kpi-strip`, `metric-compare`, `timeline`, `before-after`) |
| Typst PDF (`.typ` -> `.pdf`) | Static monographs, archival reports, print sharing | Locked `assets/monograph.typ`, `Lilaq`, `Fletcher`, `CeTZ`, `gentle-clues` |
| Explorable HTML (`.html`) | Interactive monographs & decision briefs | Locked `assets/monograph.css`, `echarts-monograph-theme.js`, `monograph-interact.js`, Webfonts, SVG/Canvas, MathML, ECharts |

Built-in editorial rules (zero external skill dependencies):
- **Clarity, subtraction, and anti-slop**: Short sentences, active voice, consistent naming, no filler static KPI cards, declarative figure takeaways instead of `Figure 1:` prefixes, and built-in English and Chinese anti-AI-slop rules. Prose edits never change numbers, versions, dates, URLs, or JSON keys.
- **Adaptive comprehension checks (`quiz: auto | on | off`)**: Includes 3 concrete, answerable, non-open-ended check questions by default in `monograph` register for cognitive-expansion and learning essays, and turns them off by default in `brief` register, decision memos, and postmortems.

## Optional local tools

Markdown, JSON, and HTML outputs need no local build tools. To compile `.typ` files to PDF locally, install Typst (`>= 0.15.0`):

```bash
# Windows
winget install --id Typst.Typst --exact

# macOS
brew install typst
```

Without Typst installed, `explorable-report` outputs valid `.typ` source files ready to compile anywhere.

## License

MIT. See [LICENSE](LICENSE).
