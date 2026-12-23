# Changelog

All notable changes to this project will be documented in this file.
The format follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-24

### Added
- **出版级 Webfont 排版层级**：在 `assets/monograph-shell.html` 与 `assets/monograph.css` 中采用 `preload + onload` 非阻塞方式加载 Google Fonts（`Newsreader` 显示标题/引语/大号数字、`Inter` + 中文无衬线正文、`JetBrains Mono` 等宽斜线零），离线自动降级本地字体；保留可选 KaTeX (`katex@0.16.11`) 注释加载模板并同步更新 `assets/echarts-monograph-theme.js` 字体栈。
- **双档位内容规制（`register: auto | brief | monograph`）**：新增 `brief` 轻简报模式（`data-register="brief"`），面向消费决策、生活与产品对比，首屏直给结论且默认关闭公式带、滚动分镜与检验题；保留 `monograph` 深度专刊模式全套交互能力。
- **多视觉家族路由规范**：在 `SKILL.md` 与 `references/explorable-html-guide.md` 中明确按内容选择原生三线表、0ms 零依赖内联 SVG/Canvas 活体机制图、直标曲线 ECharts、透明底抠图+留白引导线标签与原生 MathML 公式。
- **交互运行时升级（`assets/monograph-interact.js` v1.1.0）**：修复多处同名 `[data-scrub]` 初始化赋值与绑定同步、`aria-valuenow` 初始属性与边界校验，支持键盘 `Home`/`End` 与双击重置；新增声明式 **`data-quiz-draw`**（“由你绘制”交互式 SVG 柱高预测，含参数防御守卫）及 `MonographInteract.showOfflineNote()` 多语言离线提示接口。
- **双示范 HTML 实机预览**：重构 `docs/previews/rate-limiting-monograph.html`（含 60fps 三通道限流状态机、可拖拽 `t₂` 突发标记与 `200/429` 事件条码带、Cloudflare 加权滑动窗口、Redis 内存膨胀对比与 12 行 Lua `HSET` 令牌桶），新增 `docs/previews/home-storage-brief.html`（家庭 NAS vs 云盘成本拐点简报）。

### Changed
- **减法去框排版与跨端色板同步**：`paper` 调整为 `#fcfcfb` 纸白、`charcoal` 调整为 `#131416` 炭黑，同步更新 `assets/monograph.css`、`assets/echarts-monograph-theme.js` 与 `assets/monograph.typ`（v1.1.0）；剥离 `.mg-tldr`、`.mg-kpi`、`.mg-formula-card`、`.mg-stage`、`.mg-scrolly-graphic`、`.mg-scrolly-step`、`.mg-compare-col` 与 `.mg-quiz-card` 的冗余矩形框线与灰底套盒，桌面端 `.mg-scrolly-step` 高度提升至 `min-height: 46vh`，移动端 `table.mg-table` 在 `.mg-table-wrap` 内保持横向平滑滚动而不挤压首列。
- **去 AI 味与图表约束强化**：禁止在 KPI 卡填充 `O(1)` / `429` 等静态常量，禁止 `图 1：` / `Figure 1:` 教材前缀与跨区块重复引言，要求曲线直接端点标注并在 `<= 3` 条线时省略图例。
- **文档清理**：同步更新 `README.md` 与 `README.zh-CN.md`，移除已下线的 `explain` 技能引用。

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
