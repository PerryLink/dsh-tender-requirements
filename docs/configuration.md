# dsh-tender-requirements 配置与工具参考

## 插件配置项（Schemastery `Config`）

在 `cordis.patch.yml` 或宿主插件配置中可调整以下参数（定义于 `src/config.ts`）：

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `timeoutMs` | `number` | `120000` | 单次招标文件解析与要件抽取的超时上限（毫秒） |

## 工具与参数清单

| 工具 | 风险等级 | 参数 | 说明 |
|---|---|---|---|
| `tender_requirements` | R0（只读） | `file`（必填）、`mode`（可选，默认 `requirements`） | 解析招标文件 `.docx`，抽取前附表 9 项关键字段、投标文件组成清单与份数、6 类废标/实质性响应条款分流队列及 COV-01…COV-10 主题覆盖网 |

### 参数说明

| 参数 | 必填 | 可选值 / 说明 |
|---|---|---|
| `file` | 是 | 本地招标文件 `.docx` 路径（底层通过 `dsh-table-ingest` 读取表格与段落） |
| `mode` | 否 | `requirements`（默认，输出完整 3 队列分流与覆盖率）或 `extract`（仅抽取结构化关键字段与组成清单） |

## 抽取维度与队列分流规则

- **9 项关键字段**：从两列式投标人须知前附表与正文段落抽取时间节点、投标保证金等核心要素，并逐项标明是否检索到。
- **6 类废标短语族**：`refuse`（拒收）、`invalid`（无效）、`reject`（否决）、`disqualify`（取消资格）、`deviation`（实质性偏离）、`postAward`（中标后条件）。
- **三队列分流**：
  - **A 队列（Deliverable）**：已明确且可直接交付响应的条款；
  - **B 队列（To-Confirm）**：需人工进一步核实或澄清的条款；
  - **C 队列（Must-Handle）**：存在硬性阻塞或高危废标风险的必处理条款；整份文件的 `deliverable` 判定规则为 `C.length === 0`。
- **主题覆盖网**：按 `COV-01` 至 `COV-10` 核查招标常见必审主题的覆盖情况。

## 规则文件说明

- `rules/tender-requirements.yaml` 默认保留空列表（`rules: []`），核心抽取与分类由内置确定性解析引擎执行。
