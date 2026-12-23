# 更新日志

本文件遵循 [Keep a Changelog 1.1.0](https://keepachangelog.com/zh-CN/1.1.0/) 与 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/) 规范。

## [1.0.0] - 2026-12-24

### 新增
- 发布 **`zpd-scout`**（v1.0.0）：基于维果茨基最近发展区（ZPD）与决策价值双闸门的主动探索 Skill，支持双轨探索（跨学科认知盲区 + 个人上下文主动深挖）、分层降级上下文与历史防重契约、一手信源核查与诚实跳过机制，产出结构化 `Insight Brief v1`。
- 发布 **`explorable-report`**（v1.0.0）：多端高阶报告生成 Skill，支持 4 种原生输出引擎：
  - **Markdown**：适合对话与知识库的清晰技术/研究长文；
  - **Generic Structured JSON**：带 4 类声明式可视化原语（`kpi-strip`、`metric-compare`、`timeline`、`before-after`）的平台无关契约；
  - **Typst 出版级精排（`.typ` → 矢量 `.pdf`）**：Tufte 边注/期刊排版，原生集成 `Lilaq`、`CeTZ`、`Fletcher` 矢量图表生态；
  - **Explorable Interactive HTML**：3 套明确视觉流派（Tufte 边注长文 / 瑞士技术专刊 / 暗色遥测实验台），支持 `ECharts`、`D3` / `Observable Plot`、`KaTeX` 与直接操纵式交互实验画布。
- 内嵌中英文去 AI 味规范与自适应 3 道非开放式原理检验题策略（学习/认知拓展默认开启，技术决策默认关闭）。
- 兼容 `npx skills add Turingli324/insight-skills` 多 Skill 仓库目录结构。
