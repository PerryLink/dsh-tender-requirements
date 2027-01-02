# dsh-tender-requirements

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

从招标文件 `.docx` 自动抽取前附表 9 项关键要素、投标文件组成与份数、6 类废标条款三队列分流以及 COV-01…COV-10 主题覆盖报告。

![dsh-tender-requirements 工具卡片](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)


### 装完后第一句试试

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## 简介

`dsh-tender-requirements` 是面向投标团队与招采合规审核的 DeepSeek Harness（DSH）只读分析插件。它基于 `dsh-table-ingest` 解析招标文件 `.docx`，结构化提取投标人须知前附表与正文段落中的关键时间、保证金及投标文件组成要求，并将全篇废标/否决条款按处理优先级分流至 A/B/C 三个队列，同时逐项报告是否检索到，避免遗漏实质性响应条款。

## 快速上手

### 1. 安装插件

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. 使用自带样例试跑

在 DeepSeek Harness 对话中直接输入：

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

插件将解析自带样例 `samples/quickstart/input/tender-sample.docx`，输出 9 项关键字段检索状态、投标文件组成清单、A/B/C 三队列分流结果与主题覆盖网。

![dsh-tender-requirements 快速上手示例](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **9 项关键要素抽取**：从两列式投标人须知前附表及正文段落提取开标时间、投标保证金等 9 项核心要素，逐项明确标注“已检索”或“未检索”。
- **投标文件组成与份数识别**：自动归集投标文件组成清单与正副本份数要求，减少装订与递交疏漏。
- **6 类废标短语族与 A/B/C 三队列分流**：识别 `refuse`、`invalid`、`reject`、`disqualify`、`deviation`、`postAward` 六类关键条款，并分流为 **A（可交付）**、**B（待确认）**、**C（必处理）**三队列；仅当 `C.length === 0` 时判定为 `deliverable`。
- **COV-01…COV-10 主题覆盖网**：按 10 个核心投标审查主题校验文件覆盖情况，提供结构化核查清单。

## 工作原理

插件以纯本地只读模式运行：调用 `dsh-table-ingest` 解析 `.docx` 中的前附表表格与正文段落，执行确定性字段抽取、组成清单解析、废标短语族分类与三队列路由，最终汇总输出结构化要件报告。

![dsh-tender-requirements 工作流程图](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## 命令、工具与界面

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `tender_requirements` | R0（只读） | 读取招标文件 `.docx`，输出关键字段、组成清单、A/B/C 三队列分流与 COV-01…COV-10 覆盖报告 |

`file` 与 `mode`（`requirements` / `extract`）参数详解及 `Config` 配置项见 [docs/configuration.md](docs/configuration.md)。

## 配置

支持在 `cordis.patch.yml` 中配置 `timeoutMs`（默认 `120000` 毫秒）。完整参数表与分流队列定义请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地只读零联网**：仅读取指定的本地 `.docx` 招标文件，不写入磁盘、不上传任何招投标敏感信息。
- **输入格式限制**：仅支持原生 `.docx` 文件；若招标文件为 `.doc` 或扫描版 PDF，需先转换或整理为可解析文本的 `.docx`。
- **辅助核查定位**：规则抽取结果用于加速初审与防漏查，最终投标响应与法律合规责任仍需由投标团队结合原文复核。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 依赖 `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,820**（2026-10-23 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-tender-requirements)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- **双模式按需调用**：日常投标立项使用默认 `mode: "requirements"` 获取完整三队列与覆盖网；仅需快速抓取前附表与组成清单时可切换 `mode: "extract"`。
- **配合投标全链路插件**：先用本插件拆解招标要件，再交由资格预审、偏离矩阵等插件逐条核对投标文件。

## FAQ

**Q：为什么某项关键字段显示“未检索”而不是留空？**
A：插件显式区分“原文未检索到”与“检索为空”，提醒投标人员回到原文人工确认，避免静默遗漏。

**Q：`deliverable` 为 `false` 表示什么？**
A：表示 C 队列（Must-Handle）中存在至少一条高危废标或硬性阻塞条款（`C.length > 0`），需先逐条解决后再确认交付。

**Q：为什么 `rules/tender-requirements.yaml` 里 `rules` 为空？**
A：核心前附表解析与六类废标短语族分流已内置于确定性引擎中，规则文件保留为扩展槽位。

## 生态与互操作

- **上游依赖**：基于 [dsh-table-ingest](https://github.com/PerryLink/dsh-table-ingest) 完成 `.docx` 表格解析。
- **招投标系列协同**：可与 [dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)、[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)、[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check) 组成完整标书审查链路。
- 浏览全部 99 个 PerryLink 插件请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

`pnpm run check` 将依次执行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
