# insight-skills

[English](README.md) | [简体中文](README.zh-CN.md)

Two agent skills for proactive blind-spot discovery and publication-grade technical reporting.

- **`zpd-scout`**: Finds unknown unknowns in a reader's Zone of Proximal Development (ZPD), checks primary external sources, and writes a structured Insight Brief.
- **`explorable-report`**: Turns an Insight Brief, research notes, or technical findings into Markdown, structured JSON, a Typst PDF monograph, or an interactive HTML essay.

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
2. `explorable-report` handles layout, anti-slop prose editing, charts, and comprehension checks. When called standalone without a brief, it runs a lightweight verification pass on missing figures and references.

## Why HTML and PDF share one locked design system

When models write raw CSS from scratch, interactive HTML often drifts into loud dark dashboards or flat `<div>` bars. `explorable-report` prevents style drift by locking visual tokens and interactive behaviors inside `skills/explorable-report/assets/`:

- **Two locked editorial themes**: Archival Paper (`paper`, default) and Minimalist Charcoal (`charcoal`, matte dark paper with no neon glows, gradients, or saturated rainbow palettes).
- **One shared visual language across PDF and HTML**: `assets/monograph.css`, `assets/echarts-monograph-theme.js`, and `assets/monograph.typ` use the same ink palette, tabular numerals, Tufte margin grid, and Booktabs tables.
- **Zero-dependency declarative interactivity (`assets/monograph-interact.js`)**:
  - `data-scrub`: Drag numbers inline inside prose to recompute conclusions and update charts live.
  - `data-scrolly` and `data-focus`: Step diagrams forward on scroll and cross-highlight graphics when hovering terms in prose.
  - `data-quiz`: Active prediction and choice cards where readers commit an answer before seeing the mechanism.
  - `data-cite`: Floating archival citation cards on superscript hover or click, hydrated from one JSON source manifest.
- **Full i18n**: Built-in `en` and `zh-CN` dictionaries localize chrome, buttons, tooltips, running headers, and colophons automatically.

## Output previews

### Explorable HTML (locked `paper` and `charcoal` themes)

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

### `explorable-report` (v1.0.0)

Use for finished deep dives, technical decision memos, postmortems, print-grade PDFs, interactive web essays, or structured JSON dispatches. For quick one-paragraph everyday answers, use a lightweight skill such as `explain`.

| Output | Best for | Visual stack |
|---|---|---|
| Markdown | Chat reading, docs, knowledge bases | Clean tables, structured callouts, citations |
| Generic Structured JSON | Frontend adapters, APIs, newsletter pipelines | 4 declarative primitives (`kpi-strip`, `metric-compare`, `timeline`, `before-after`) |
| Typst PDF (`.typ` -> `.pdf`) | Static monographs, archival reports, print sharing | Locked `assets/monograph.typ`, `Lilaq`, `Fletcher`, `CeTZ`, `gentle-clues` |
| Explorable HTML (`.html`) | Interactive explainers, live parameter labs | Locked `assets/monograph.css`, `echarts-monograph-theme.js`, `monograph-interact.js`, `ECharts`, `KaTeX` |

Built-in editorial rules (zero external skill dependencies):
- **Clarity and anti-slop**: Short sentences, active voice, consistent naming, and built-in English and Chinese anti-AI-slop rules. Prose edits never change numbers, versions, dates, URLs, or JSON keys.
- **Adaptive comprehension checks (`quiz: auto | on | off`)**: Includes 3 concrete, answerable, non-open-ended check questions by default for cognitive-expansion and learning essays, and turns them off by default for decision memos and postmortems.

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
