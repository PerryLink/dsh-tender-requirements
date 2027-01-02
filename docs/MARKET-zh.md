# 招标文件抽取（dsh-tender-requirements）

面向投标团队与招采合规审核的只读分析插件：基于 `dsh-table-ingest` 解析招标文件 `.docx`，自动抽取前附表 9 项关键要素、投标文件组成与份数、6 类废标条款 A/B/C 三队列分流以及 COV-01…COV-10 主题覆盖报告。

## 解决什么问题

- **9 项关键要素防漏查**：逐项显式报告“已检索”或“未检索”，避免遗漏开标时间、保证金等核心条款。
- **投标文件组成与份数归集**：自动整理投标文件目录与正副本份数要求。
- **6 类废标条款三队列分流**：识别 `refuse`/`invalid`/`reject`/`disqualify`/`deviation`/`postAward` 并路由至 A（可交付）/ B（待确认）/ C（必处理）；仅 `C.length === 0` 时判定 `deliverable`。
- **COV-01…COV-10 覆盖网**：核验 10 大标准投标审查主题覆盖情况。

## 快速上手

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

装完后第一句试试：

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

（自带样例：`samples/quickstart/input/tender-sample.docx`）

## 核心工具与配置

- 工具：`tender_requirements`（R0 只读，支持 `mode: "requirements"` / `"extract"`）。
- 配置项：`timeoutMs`（默认 `120000` 毫秒）。

## 隐私与边界

- 纯本地只读零联网，不写入磁盘、不上传敏感招投标文件。
- 仅支持原生 `.docx`；依赖 `dsh-table-ingest`（`^0.2.1`）。
