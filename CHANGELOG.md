# Changelog

All notable changes to this project will be documented in this file.
The format follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-24

### Added
- **`zpd-scout` (`v1.0.0`)**: Proactive blind-spot and context-anchored discovery skill using Vygotsky's Zone of Proximal Development (ZPD) and decision-leverage selection gates, tiered context/dedup resolution, primary-source verification, honest skip handling, and structured `Insight Brief v1` output.
- **`explorable-report` (`v1.0.0`)**: Publication-grade multi-target report skill with four native output engines:
  - **Markdown** for chat, docs, and knowledge bases;
  - **Generic Structured JSON** with 4 declarative visual primitives (`kpi-strip`, `metric-compare`, `timeline`, `before-after`);
  - **Typst Print-Grade PDF** powered by locked `assets/monograph.typ` (`Lilaq`, `Fletcher`, `CeTZ`, `gentle-clues`) with `paper` / `charcoal` themes and `en` / `zh` i18n;
  - **Explorable Interactive HTML** powered by locked `assets/monograph.css`, `assets/echarts-monograph-theme.js`, and zero-dependency `assets/monograph-interact.js` (`data-scrub`, `data-scrolly` + `data-focus`, active prediction/choice `data-quiz`, floating `data-cite`, and Paper/Charcoal theme toggle).
- Built-in English and Chinese anti-AI-slop rules and adaptive 3-question closed-ended comprehension checks.
- Bilingual documentation (`README.md` and `README.zh-CN.md`) and `npx skills add Turingli324/insight-skills` multi-skill layout.
