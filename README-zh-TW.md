# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

從招標文件 `.docx` 自動抽取前附表 9 項關鍵要素、投標文件組成與份數、6 類廢標條款三佇列分流以及 COV-01…COV-10 主題覆蓋報告。

![dsh-tender-requirements 工具卡片](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### 裝完後第一句試試

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## 簡介

`dsh-tender-requirements` 是面向投標團隊與招採合規審核的 DeepSeek Harness（DSH）唯讀分析外掛。基於 `dsh-table-ingest` 解析招標文件 `.docx`，結構化提取投標人須知前附表與正文段落中的關鍵時間、保證金及投標文件組成要求，將全篇廢標/否決條款分流至 A/B/C 三佇列，並逐項報告是否檢索到。

## 快速上手

### 1. 安裝外掛

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. 使用內建範例試跑

在 DeepSeek Harness 對話中輸入：

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

外掛將解析 `samples/quickstart/input/tender-sample.docx`，輸出 9 項關鍵欄位檢索狀態、投標文件組成清單、A/B/C 三佇列與主題覆蓋網。

![dsh-tender-requirements 快速上手範例](docs/assets/quickstart.png)

## 核心能力

- **9 項關鍵要素抽取**：從兩欄式前附表與正文提取開標時間、投標保證金等 9 項要素，明確標註「已檢索」或「未檢索」。
- **投標文件組成與份數識別**：自動歸集組成清單與正副本份數要求。
- **6 類廢標短語族與 A/B/C 三佇列分流**：識別 `refuse`、`invalid`、`reject`、`disqualify`、`deviation`、`postAward` 並分流至 A（可交付）、B（待確認）、C（必處理）；僅當 `C.length === 0` 時判定為 `deliverable`。
- **COV-01…COV-10 主題覆蓋網**：按 10 個核心投標審查主題校驗覆蓋情況。

## 工作原理

以純本地唯讀模式呼叫 `dsh-table-ingest` 解析 `.docx` 表格與段落，執行欄位抽取、組成清單解析、廢標短語族分類與三佇列路由，輸出結構化要件報告。

![dsh-tender-requirements 工作流程圖](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## 命令、工具與介面

| 工具名 | 風險等級 | 作用 |
|---|---|---|
| `tender_requirements` | R0（唯讀） | 讀取招標文件 `.docx`，輸出關鍵欄位、組成清單、A/B/C 三佇列與 COV-01…COV-10 覆蓋報告 |

參數與設定詳見 [docs/configuration.md](docs/configuration.md)。

## 設定

支援在 `cordis.patch.yml` 中設定 `timeoutMs`（預設 `120000` 毫秒）。詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本地唯讀零聯網**：僅讀取本地 `.docx`，不寫入磁碟、不上传敏感招投標資料。
- **輸入格式限制**：僅支援原生 `.docx`；舊版 `.doc` 或掃描 PDF 需先轉換。
- **輔助核查定位**：最終投標回應與合規責任仍由投標團隊覆核原文確認。

## 相容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · 相依 `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## 擴充與進階

- **雙模式呼叫**：預設 `mode: "requirements"` 取得完整三佇列與覆蓋網；快速抓取可使用 `mode: "extract"`。
- **招投標全鏈路協同**：搭配 `dsh-tender-extract`、`dsh-tender-matrix`、`dsh-bid-qual-check` 使用。

## FAQ

**Q：為何部分欄位顯示「未檢索」而非留空？**
A：顯式區分未檢索與空值，提醒人工回原文確認，避免遺漏。

**Q：`deliverable` 為 `false` 代表什麼？**
A：代表 C 佇列存在至少一條高危廢標或阻斷條款（`C.length > 0`），需先處理。

**Q：為何 `rules/tender-requirements.yaml` 中 `rules` 為空？**
A：核心解析與六類分流已內建於確定性引擎，YAML 檔保留作為擴充槽位。

## 生態與互通

- **上游相依**：基於 `dsh-table-ingest` 完成 `.docx` 表格解析。
- 完整外掛目錄見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

`pnpm run check` 依序執行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

採用 [Apache-2.0](LICENSE) 授權條款開源。

<!-- automd:footer -->
<!-- /automd:footer -->
