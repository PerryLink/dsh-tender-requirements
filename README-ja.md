# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

入札説明書 `.docx` から主要 9 項目、提出書類構成・部数、6 種類の失格条項ファミリーの A/B/C キュー振り分け、および COV-01…COV-10 トピック網羅レポートを自動抽出します。

![dsh-tender-requirements ツールカード](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### インストール後の最初のプロンプト

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## 概要

`dsh-tender-requirements` は入札・調達コンプライアンス向けの読み取り専用 DeepSeek Harness（DSH）プラグインです。`dsh-table-ingest` 上で `.docx` を解析し、主要日程・保証金・提出書類構成を「検出済み／未検出」付きで抽出し、失格条項を A/B/C の 3 キューへ分類します。

## クイックスタート

### 1. プラグインをインストール

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. 同梱サンプルで実行

DeepSeek Harness のチャットで実行：

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

`samples/quickstart/input/tender-sample.docx` を解析し、9 項目チェックリスト、提出書類一覧、A/B/C キュー、COV-01…COV-10 網羅表を返します。

![dsh-tender-requirements クイックスタート例](docs/assets/quickstart.png)

## 主な機能

- **主要 9 項目抽出**：前付表と本文から締切・保証金等を抽出し、項目ごとに検出有無を明示します。
- **提出書類構成と部数**：必要書類リストと正本・副本部数を収集します。
- **6 種の失格条項と A/B/C 分類**：`refuse`・`invalid`・`reject`・`disqualify`・`deviation`・`postAward` を A（提出可）／B（要確認）／C（必須対応）へ分類し、`C.length === 0` の場合のみ `deliverable` と判定します。
- **COV-01…COV-10 カバレッジ網**：10 の標準審査トピックの網羅状況を検証します。

## 動作の仕組み

完全オフライン・読み取り専用で `dsh-table-ingest` を呼び出し、表と段落を解析して構造化要件レポートを生成します。

![dsh-tender-requirements ワークフロー図](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## コマンド・ツール・UI

| ツール名 | リスクレベル | 用途 |
|---|---|---|
| `tender_requirements` | R0（読み取り専用） | 入札説明書 `.docx` を解析し、主要項目・提出構成・A/B/C キュー・COV 網羅報告を出力 |

詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

`cordis.patch.yml` で `timeoutMs`（既定 `120000` ミリ秒）を設定できます。詳細は [docs/configuration.md](docs/configuration.md)。

## セキュリティ境界・権限・既知の制限

- **ローカル読み取り専用**：書き込み・ネットワーク送信は一切行いません。
- **形式制限**：ネイティブ `.docx` のみ対応（`.doc` やスキャン PDF は事前変換が必要）。
- **レビュー支援位置付け**：最終的な応札判断と法令適合の確認はチームが原文で行ってください。

## 互換性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · 依存 `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## 拡張と応用

- **2 モード切替**：既定の `mode: "requirements"` で完全分析、項目抽出のみなら `mode: "extract"` を使用します。
- **周辺プラグイン連携**：`dsh-tender-extract`、`dsh-tender-matrix`、`dsh-bid-qual-check` と組み合わせ可能です。

## FAQ

**Q：空欄ではなく「未検出」と表示される理由は？**
A：抽出漏れと原文欠落を区別し、人手確認を促すためです。

**Q：`deliverable: false` は何を意味しますか？**
A：C キューに高リスクまたは必須対応の失格条項（`C.length > 0`）が残っている状態です。

**Q：`rules/tender-requirements.yaml` の `rules` が空なのはなぜですか？**
A：中核ロジックは決定的パーサーに内蔵されており、YAML は拡張スロットとして用意されています。

## エコシステムと相互運用

- **依存関係**：`.docx` 表解析に `dsh-table-ingest` を使用します。
- 全カタログは [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

`pnpm run check` は `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` を実行します。

[Apache-2.0](LICENSE) ライセンスで公開されています。

<!-- automd:footer -->
<!-- /automd:footer -->
