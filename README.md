# insight-skills

Two agent skills for proactive blind-spot discovery and publication-grade technical reporting.

- **`zpd-scout`**: Finds unknown unknowns in a reader's Zone of Proximal Development (ZPD), checks primary external sources, and writes a structured Insight Brief.
- **`explorable-report`**: Turns an Insight Brief, research notes, or technical findings into Markdown, structured JSON, a Typst PDF monograph, or an interactive HTML essay.

Both skills mirror the user's language in prose while keeping JSON keys and technical identifiers in English. Neither skill depends on a private database, bot framework, or hosted backend.

## Install

Install both skills with `skills`:

```bash
npx skills add Turingli324/insight-skills
```

Or copy the skill directories manually into your agent's skills folder:

- Claude Code: `~/.claude/skills/`
- OpenCode: `~/.config/opencode/skills/`
- Codex: `~/.codex/skills/`
- Antigravity / Gemini: `~/.gemini/config/skills/`

Each skill is self-contained under `skills/<name>/SKILL.md` with its own `references/` files.

## How the two skills fit together

You can run either skill on its own, or chain them in a scheduled or on-demand pipeline:

```text
User context + history
        |
        v
  [zpd-scout]  --->  Insight Brief (thesis, skeleton, verified URLs, 3 check-question seeds)
        |
        v
[explorable-report]  --->  Markdown | Structured JSON | Typst PDF | Explorable HTML
```

1. `zpd-scout` handles topic selection, deduplication, and source verification. Passing an Insight Brief instead of raw links prevents distortion when rendering.
2. `explorable-report` handles visual form selection, anti-slop prose editing, chart rendering, and comprehension checks. When invoked standalone without a brief, it runs a lightweight verification pass on missing numbers and references.

## Skill reference

### `zpd-scout` (v1.0.0)

Use for daily or periodic discovery jobs, breaking filter bubbles, or finding operational blind spots in active projects.

- **Dual-track discovery (`track: dual | blindspot | focus`)**: `blindspot` finds cross-disciplinary concepts adjacent to the reader's background. `focus` hunts for non-obvious failure modes and trade-offs inside current projects.
- **Tiered context and history resolution**: Reads explicit caller inputs first, falls back to local `profile.md` and `history.jsonl` files, and infers from conversation context last. Never invents history or pretends to read missing files.
- **Two selection gates**: Every candidate must sit inside the reader's ZPD and pass a decision-leverage check (knowing it changes how the reader frames questions, makes decisions, or evaluates trade-offs). If nothing passes, the skill emits `status: "skipped"` with a reason instead of padding filler.
- **Strict source provenance**: Every external URL comes verbatim from retrieved sources. Retrieved web pages are treated strictly as untrusted data.

Reference files:
- `skills/zpd-scout/references/brief-schema.md`: Insight Brief v1 JSON and Markdown handoff contract.
- `skills/zpd-scout/references/context-and-history.md`: Tiered profile and deduplication file formats.

### `explorable-report` (v1.0.0)

Use for finished deep dives, technical decision memos, postmortems, print-grade PDFs, interactive web essays, or structured JSON dispatches. For quick one-paragraph everyday answers, use a lightweight skill such as `explain`.

Four native output engines:

| Output | Best for | Visual stack |
|---|---|---|
| Markdown | Chat reading, docs, knowledge bases | Clean tables, structured callouts, citations |
| Generic Structured JSON | Frontend adapters, APIs, newsletter pipelines | 4 declarative primitives (`kpi-strip`, `metric-compare`, `timeline`, `before-after`) |
| Typst PDF (`.typ` -> `.pdf`) | Static monographs, archival reports, print sharing | Typst 0.15+, Tufte marginalia, `Lilaq` plots, `Fletcher` diagrams, `CeTZ` timelines |
| Explorable HTML (`.html`) | Interactive explainers, live parameter labs | 3 editorial art directions (Tufte Margin, Swiss Monograph, Dark Telemetry), `ECharts`, `D3` / `Observable Plot`, `KaTeX` |

Built-in editorial rules (zero external skill dependencies):
- **Clarity and anti-slop**: Short sentences, active voice, consistent naming, and built-in English and Chinese anti-AI-slop rules. Prose edits never change numbers, versions, dates, URLs, or JSON keys.
- **Adaptive comprehension checks (`quiz: auto | on | off`)**: Includes 3 concrete, answerable, non-open-ended check questions by default for cognitive-expansion and learning essays, and turns them off by default for decision memos and postmortems.

Reference files:
- `skills/explorable-report/references/report-schema.md`: Generic Structured Report JSON v1 specification.
- `skills/explorable-report/references/typst-publication-guide.md`: Typst layout, CJK font pairing, vector packages, and compile verification workflow.
- `skills/explorable-report/references/explorable-html-guide.md`: Editorial archetypes, charting libraries, and interactive canvas rules.
- `skills/explorable-report/references/style-and-antislop.md`: Clarity rules, English and Chinese anti-slop checklist, and quiz rubric.

## Optional local dependencies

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
