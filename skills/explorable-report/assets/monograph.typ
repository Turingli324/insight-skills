// ==========================================================================
// explorable-report — Locked Typst Monograph Library (v1.1.0)
// Themes: "paper" (default) | "charcoal"
// Languages: "zh" (Simplified Chinese) | "en" (English)
// Integrates: Lilaq 0.7.0, Fletcher 0.6.0, CeTZ 0.5.3, gentle-clues 1.3.3
// ==========================================================================

#import "@preview/lilaq:0.7.0" as lq
#import "@preview/fletcher:0.6.0" as fletcher: diagram, node, edge
#import "@preview/cetz:0.5.3"
#import "@preview/gentle-clues:1.3.3" as clues

#let _palettes = (
  paper: (
    page-bg: rgb("#fcfcfb"),
    ink: rgb("#141518"),
    ink-secondary: rgb("#525760"),
    ink-muted: rgb("#7a7f8a"),
    accent: rgb("#b43620"),
    accent-soft: rgb("#f9ece8"),
    secondary: rgb("#1f446e"),
    secondary-soft: rgb("#ebf1f7"),
    hairline: rgb("#e5e3dc"),
    surface: rgb("#f5f4f0"),
    invert-bg: rgb("#141518"),
    invert-ink: rgb("#fcfcfb"),
    invert-accent: rgb("#fca5a5"),
  ),
  charcoal: (
    page-bg: rgb("#131416"),
    ink: rgb("#eae8e2"),
    ink-secondary: rgb("#a6a49d"),
    ink-muted: rgb("#787771"),
    accent: rgb("#d46a4e"),
    accent-soft: rgb("#2e201e"),
    secondary: rgb("#7ea1c4"),
    secondary-soft: rgb("#1c242d"),
    hairline: rgb("#2a2d33"),
    surface: rgb("#1a1c1f"),
    invert-bg: rgb("#eae8e2"),
    invert-ink: rgb("#131416"),
    invert-accent: rgb("#b43620"),
  ),
)

#let _i18n = (
  zh: (
    tldr: "核心结论（TL;DR）",
    answer-key: "参考答案（Answer Key）",
    sources: "核验来源（Verified Primary Sources）",
    quiz-title: "三道核心原理检验题（先独立作答，再核对底部答案）",
    verified: "已核验一手来源",
  ),
  en: (
    tldr: "Core Takeaway (TL;DR)",
    answer-key: "Answer Key",
    sources: "Verified Primary Sources",
    quiz-title: "Comprehension Check (Predict First, Then Verify Below)",
    verified: "Source-Verified",
  ),
)

#let font-serif = ("Noto Serif SC", "Source Han Serif SC", "Georgia")
#let font-sans = ("Noto Sans SC", "PingFang SC", "Segoe UI")
#let font-mono = ("Cascadia Mono", "JetBrains Mono", "Consolas")

#let get-palette(theme: "paper") = _palettes.at(theme, default: _palettes.paper)
#let get-strings(lang: "zh") = _i18n.at(lang, default: _i18n.en)

// Frameless editorial Lilaq plot styling (hides top/right spines, muted grid)
#let monograph-lilaq-style(p, body) = {
  show: lq.set-diagram(
    xaxis: (stroke: 0.65pt + p.ink),
    yaxis: (stroke: 0.65pt + p.ink),
  )
  show: lq.set-grid(stroke: (paint: p.hairline, thickness: 0.45pt, dash: "dashed"))
  body
}

#let monograph(
  title: "",
  subtitle: "",
  kicker: "",
  running-title: "",
  date: "",
  lang: "zh",
  theme: "paper",
  body,
) = {
  let p = get-palette(theme: theme)
  let s = get-strings(lang: lang)
  let r-title = if running-title != "" { running-title } else { title }

  set page(
    paper: "a4",
    fill: p.page-bg,
    margin: (top: 19mm, bottom: 18.5mm, left: 17mm, right: 17mm),
    header: context {
      if counter(page).get().first() > 1 {
        set text(font: font-sans, size: 7.6pt, fill: p.ink-muted)
        grid(
          columns: (1fr, auto),
          align: (left, right),
          [#kicker],
          [#r-title],
        )
        v(-4pt)
        line(length: 100%, stroke: 0.45pt + p.hairline)
      }
    },
    footer: context {
      set text(font: font-mono, size: 7.6pt, fill: p.ink-muted, number-width: "tabular")
      line(length: 100%, stroke: 0.45pt + p.hairline)
      v(-3pt)
      grid(
        columns: (1fr, auto),
        align: (left, right),
        [#date · #s.verified · explorable-report],
        [#counter(page).display("1 / 1", both: true)],
      )
    },
  )

  set text(
    font: font-serif,
    size: 9.5pt,
    fill: p.ink,
    lang: if lang == "zh" { "zh" } else { "en" },
    region: if lang == "zh" { "cn" } else { "us" },
    number-width: "tabular",
  )
  set par(justify: true, leading: 0.82em, spacing: 0.92em)
  show: monograph-lilaq-style.with(p)

  // Masthead
  text(font: font-mono, size: 7.8pt, weight: "bold", fill: p.accent, tracking: 0.08em)[#kicker]
  v(3pt)
  text(font: font-sans, size: 19.5pt, weight: "bold", fill: p.ink)[#title]
  if subtitle != "" {
    v(3pt)
    text(font: font-serif, size: 10.2pt, fill: p.ink-secondary)[#subtitle]
  }
  v(6pt)
  line(length: 100%, stroke: 1.4pt + p.ink)
  v(7pt)

  body
}

#let tldr-box(body, lang: "zh", theme: "paper") = {
  let p = get-palette(theme: theme)
  let s = get-strings(lang: lang)
  clues.clue(
    title: text(font: font-sans, size: 8.2pt, weight: "bold", fill: p.accent)[#s.tldr],
    accent-color: p.accent,
    header-color: p.surface,
    body-color: p.surface,
    border-color: p.hairline,
    border-width: 0.5pt,
    radius: 1.5pt,
    icon: none,
    {
      set text(font: font-serif, size: 9.3pt, fill: p.ink)
      body
    },
  )
}

#let kpi-card(label, value, delta, highlight: false, theme: "paper") = {
  let p = get-palette(theme: theme)
  block(
    width: 100%,
    inset: (x: 9pt, y: 8pt),
    fill: if highlight { p.accent-soft } else { p.surface },
    stroke: (top: 1.6pt + if highlight { p.accent } else { p.ink }, rest: 0.45pt + p.hairline),
    radius: 1.5pt,
    {
      text(font: font-sans, size: 7.5pt, fill: p.ink-secondary)[#label]
      v(2pt)
      text(font: font-mono, size: 15pt, weight: "bold", fill: if highlight { p.accent } else { p.ink })[#value]
      v(1pt)
      text(font: font-sans, size: 7.3pt, fill: p.ink-muted)[#delta]
    },
  )
}

#let section-head(num, title, theme: "paper") = {
  let p = get-palette(theme: theme)
  v(6pt)
  block(sticky: true, {
    grid(
      columns: (auto, 1fr),
      column-gutter: 8pt,
      align: (bottom, bottom),
      text(font: font-mono, size: 10pt, weight: "bold", fill: p.accent)[#num],
      text(font: font-sans, size: 11.8pt, weight: "bold", fill: p.ink)[#title],
    )
    v(-4pt)
    line(length: 100%, stroke: 0.6pt + p.hairline)
    v(3pt)
  })
}

#let margin-row(main-body, note-title: none, note-body: none, theme: "paper") = {
  let p = get-palette(theme: theme)
  grid(
    columns: (1fr, 47mm),
    column-gutter: 8mm,
    align: (top, top),
    main-body,
    if note-body != none {
      block(
        inset: (left: 7pt, top: 2pt, bottom: 2pt),
        stroke: (left: 1.2pt + p.hairline),
        {
          if note-title != none {
            text(font: font-sans, size: 7.6pt, weight: "bold", fill: p.accent)[#note-title]
            linebreak()
          }
          set text(font: font-sans, size: 7.7pt, fill: p.ink-secondary)
          set par(leading: 0.68em, justify: false)
          note-body
        },
      )
    } else [],
  )
}

#let booktabs-compare(before-title, before-items, after-title, after-items, theme: "paper") = {
  let p = get-palette(theme: theme)
  table(
    columns: (1fr, 1fr),
    inset: 8pt,
    stroke: (x, y) => (
      top: if y == 0 { 1.4pt + p.ink } else if y == 1 { 0.65pt + p.ink } else { none },
      bottom: if y == 1 { 1.2pt + p.ink } else { none },
      left: none,
      right: none,
    ),
    fill: (col, row) => if row == 0 { if col == 0 { p.surface } else { p.accent-soft } } else { none },
    text(font: font-sans, size: 8.3pt, weight: "bold", fill: p.ink-secondary)[#before-title],
    text(font: font-sans, size: 8.3pt, weight: "bold", fill: p.accent)[#after-title],
    {
      set text(font: font-sans, size: 8.2pt, fill: p.ink-secondary)
      set par(leading: 0.72em)
      for item in before-items { [- #item] }
    },
    {
      set text(font: font-sans, size: 8.2pt, fill: p.ink)
      set par(leading: 0.72em)
      for item in after-items { [- #item] }
    },
  )
}

#let answer-key-box(items, lang: "zh", theme: "paper") = {
  let p = get-palette(theme: theme)
  let s = get-strings(lang: lang)
  block(
    width: 100%,
    fill: p.invert-bg,
    inset: (x: 11pt, y: 8pt),
    radius: 1.5pt,
    {
      set text(font: font-sans, size: 7.8pt, fill: p.invert-ink)
      set par(leading: 0.72em, spacing: 0.42em)
      text(weight: "bold", fill: p.invert-accent)[#s.answer-key]
      v(2pt)
      for (i, ans) in items.enumerate() {
        [*#(i + 1).* #ans]
        linebreak()
      }
    },
  )
}

#let sources-colophon(entries, lang: "zh", theme: "paper") = {
  let p = get-palette(theme: theme)
  let s = get-strings(lang: lang)
  v(6pt)
  line(length: 100%, stroke: 0.6pt + p.ink)
  v(3pt)
  text(font: font-sans, size: 7.8pt, weight: "bold", fill: p.ink)[#s.sources]
  v(2pt)
  set text(font: font-sans, size: 7.5pt, fill: p.ink-secondary)
  set par(leading: 0.65em, spacing: 0.3em)
  for (i, e) in entries.enumerate() {
    [#(i + 1). #e.label — #link(e.url)[#e.url] (#e.date)]
    linebreak()
  }
}
