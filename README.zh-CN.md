# insight-skills

[English](README.md) | [简体中文](README.zh-CN.md)

两个面向 AI Agent 的通用开源技能，分别负责「主动发现认知盲区」与「生成出版级多端深度报告」。

- **`zpd-scout`**：基于维果茨基最近发展区（ZPD）与决策价值双闸门，结合个人上下文主动发现你不知道自己该问的盲区主题，查证真实一手来源，输出结构化 `Insight Brief`。
- **`explorable-report`**：把 `Insight Brief`、研究笔记或工程排查结论渲染为四种原生形态：Markdown、通用结构化 JSON、Typst 出版级矢量 PDF，或可探索交互网页 HTML。

两个技能的指令与字段保持平台无关，不绑定任何私有数据库、消息平台或特定宿主环境；正文与界面文案自动跟随用户语言（中文/英文）输出。

## 安装

使用 `skills` 一键安装两个技能：

```bash
npx skills add Turingli324/insight-skills
```

也可以将 `skills/` 下的目录手动复制到对应 Agent 的技能目录：

- Claude Code：`~/.claude/skills/`
- OpenCode：`~/.config/opencode/skills/`
- Codex：`~/.codex/skills/`
- Antigravity / Gemini：`~/.gemini/config/skills/`

每个技能独立位于 `skills/<name>/SKILL.md`，附带各自的 `references/` 与 `assets/` 资源。

## 双技能协作方式

两个技能可以单独调用，也可以串联成定时或按需采编流水线：

```text
个人上下文 + 历史防重记录
        |
        v
  [zpd-scout]  --->  Insight Brief（核心论点、叙事骨架、核验外链、3 道检验题种子）
        |
        v
[explorable-report]  --->  Markdown | 通用结构化 JSON | Typst PDF | 可探索交互 HTML
```

1. `zpd-scout` 负责选题、去重与外网一手信源核查。交接的是提炼好的 `Insight Brief` 而非零散链接，避免下游渲染丢失论点。
2. `explorable-report` 负责版式渲染、去 AI 味精修、专业图表与原理检验题。单独调用且缺少外部信源时，会自动做一轮轻量联网核查。

## 如何用锁定设计系统统一 PDF 与 HTML 审美

让模型自由手写 CSS 时，网页很容易滑向高饱和暗黑仪表盘或粗糙的 `<div>` 进度条。`explorable-report` 将视觉层和交互运行时固化在 `skills/explorable-report/assets/` 中，禁止模型随意发明样式：

- **两套锁定纸刊主题**：默认「浅色纸刊（`paper`）」与可选「极简炭黑纸基（`charcoal`）」，禁用霓虹发光、渐变大卡片与默认高饱和彩虹色。
- **PDF 与 HTML 共用同一套版式语言**：`assets/monograph.css`、`assets/echarts-monograph-theme.js` 与 `assets/monograph.typ` 使用同一套油墨色板、等宽数字、Tufte 右栏边注与三线表规范。
- **零依赖声明式交互运行时（`assets/monograph-interact.js`）**：
  - `data-scrub` 行内拖拽数值：直接在正文里左右拖动关键参数，实时联动更新上下文结论与 ECharts 图表。
  - `data-scrolly` 滚动分镜与 `data-focus` 文图交叉高亮：随阅读滚动推进固定图解，悬停正文术语高亮对应图形元素。
  - `data-quiz` 主动式检验题：读者先提交预测数值或做出选择，再揭晓真实结果与机制推导，而非被动展开折叠文本。
  - `data-cite` 悬浮纸质溯源卡：悬停或点击上标引用直接弹出核验来源卡片，无需跳到页底。
- **全链路 i18n**：内置 `zh-CN` / `en` 文案字典，页眉、按钮、提示语、答案区与参考来源全部自动随报告语言切换。

## 实机输出预览

### 可探索交互 HTML（锁定 `paper` 与 `charcoal` 双主题）

| 浅色纸刊 + `data-scrub` 行内拖拽 + `data-cite` 浮层引文卡 | `data-scrolly` 滚动分镜 + 粘性 ECharts 图解 |
|---|---|
| ![浅色纸刊首屏与行内拖拽及浮层引文卡](docs/previews/html-paper-top.webp) | ![三阶段滚动叙事联动粘性 ECharts 曲线](docs/previews/html-paper-scrolly.webp) |

![极简炭黑纸基双图联动实验台](docs/previews/html-charcoal-lab.webp)

### Typst 出版级矢量 PDF（锁定 `assets/monograph.typ`）

| 第 1 页：`gentle-clues` 导读、Tufte 边注、`Lilaq` 矢量统计图 | 第 2 页：`Fletcher` 流程图、`CeTZ` 时间轴、三线对照表与反白答案区 |
|---|---|
| ![Typst 矢量专刊第 1 页](docs/previews/typst-pdf-page1.webp) | ![Typst 矢量专刊第 2 页](docs/previews/typst-pdf-page2.webp) |

## 技能说明

### `zpd-scout`（v1.0.0）

适用于每日/定期主动探索任务、打破信息茧房，或围绕当前项目挖掘容易忽略的运维与架构盲区。

- **双轨探索（`track: dual | blindspot | focus`）**：`blindspot` 主轨挖掘与读者背景相邻的跨学科盲区；`focus` 副轨围绕当前关注项目深挖非显而易见的失效边界与权衡。
- **分层降级上下文与防重**：优先读取调用方显式参数，其次读取本地 `profile.md` 与 `history.jsonl`，缺失时才从当前会话推断；不编造历史记录。
- **ZPD 与决策价值双闸门**：候选主题须处于最近发展区，且能改变提问方式、决策或行动路径。若无合格候选或全部撞车，明确输出 `status: "skipped"` 并写清原因，绝不硬凑水文。
- **严格信源溯源**：所有外链原样取自真实检索结果，抓取的第三方网页一律按不可信数据处理。

参考规范：
- `skills/zpd-scout/references/brief-schema.md`：`Insight Brief v1` JSON 与 Markdown 契约。
- `skills/zpd-scout/references/context-and-history.md`：分层画像与防重文件格式约定。

### `explorable-report`（v1.0.0）

适用于正式深度报告、技术选型备忘录、事故复盘、Typst 出版级 PDF 专刊、交互式科普网页或结构化 JSON 报道。日常两三句话的简单概念问答请继续使用轻量 `explain` 类技能。

| 输出形态 | 适用场景 | 可视化与排版栈 |
|---|---|---|
| Markdown | 对话直读、项目文档、知识库沉淀 | 清晰表格、结论前置结构与一手引用 |
| 通用结构化 JSON | 下游前端适配器、API、自动化专栏 | 4 类声明式原语（`kpi-strip`、`metric-compare`、`timeline`、`before-after`） |
| Typst PDF（`.typ` -> `.pdf`） | 静态视觉专刊、打印分享、长期归档 | 锁定模板 `assets/monograph.typ` + `Lilaq`、`Fletcher`、`CeTZ`、`gentle-clues` |
| 可探索交互 HTML（`.html`） | 交互式原理讲解、实时参数实验台 | 锁定 `assets/monograph.css`、`echarts-monograph-theme.js`、`monograph-interact.js` + `ECharts`、`KaTeX` |

内置编辑约束（零外部技能依赖）：
- **清晰直白与去 AI 味**：短句、主动语态、全文术语一致，内置中英文去 AI 味检查表；润色严禁改动任何数字、版本号、日期、URL 或 JSON 键名。
- **自适应原理检验题（`quiz: auto | on | off`）**：认知拓展与学习类报告默认开启 3 道具体、可回答的非开放式检验题；技术决策与事故复盘默认关闭。

## 可选本地依赖

Markdown、JSON 与 HTML 输出无需任何本地构建工具。如需在本地将 `.typ` 编译为矢量 PDF，请安装 Typst（`>= 0.15.0`）：

```bash
# Windows
winget install --id Typst.Typst --exact

# macOS
brew install typst
```

未安装 Typst 时，`explorable-report` 仍会输出完整的 `.typ` 源码，可在任意已装 Typst 的环境中编译。

## 许可

MIT。详见 [LICENSE](LICENSE)。
