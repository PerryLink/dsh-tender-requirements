# dsh-tender-requirements

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Extract key requirements from tender `.docx` documents: 9 front-sheet fields, bid composition and copy counts, 6 disqualification clause families triaged into A/B/C queues, and COV-01…COV-10 topic coverage.

![dsh-tender-requirements tool card](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

## Overview

`dsh-tender-requirements` is a local, read-only DeepSeek Harness (DSH) plugin for bidding and procurement compliance teams. Built on `dsh-table-ingest`, it reads `.docx` tender specifications, extracts key deadlines, bid bond requirements, and bid document composition lists with explicit found/missing status per item, and triages disqualification clauses into three actionable queues.

## Quick Start

### 1. Install the plugin

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### Try this first after install

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

*(Bundled sample: `samples/quickstart/input/tender-sample.docx`)*


### 2. Run with the bundled sample

Ask DeepSeek Harness in chat:

> Extract tender requirements from the bundled sample and report how many key fields were found vs. missing, along with the bid composition count.

The plugin parses `samples/quickstart/input/tender-sample.docx` and returns the 9-field checklist, bid composition items, A/B/C triage queues, and COV-01…COV-10 coverage net.

![dsh-tender-requirements quickstart example](docs/assets/quickstart.png)

## Core Capabilities

- **9 key front-sheet & body fields**: Extracts key dates, bid bond terms, and core tender fields from 2-column front-sheet tables and body paragraphs, explicitly reporting found vs. missing per item.
- **Bid composition & copy counts**: Collects required bid volumes, originals/copies counts, and submission packaging items.
- **6 disqualification families & A/B/C triage**: Classifies `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, and `postAward` clauses into Queue A (Deliverable), Queue B (To-Confirm), and Queue C (Must-Handle), marking `deliverable = (C.length === 0)`.
- **COV-01…COV-10 coverage net**: Tracks coverage across 10 standard tender review topics.

## How It Works

Running fully offline, the plugin invokes `dsh-table-ingest` to parse `.docx` tables and paragraphs, extracts structured fields and composition lists, classifies disqualification phrases into queues A/B/C, and compiles a coverage summary.

![dsh-tender-requirements workflow](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Commands, Tools & UI

| Tool | Risk Level | Purpose |
|---|---|---|
| `tender_requirements` | R0 (Read-only) | Parses a tender `.docx` file and outputs key fields, bid composition, A/B/C triage queues, and COV-01…COV-10 coverage |

See [docs/configuration.md](docs/configuration.md) for `file` and `mode` (`requirements` / `extract`) parameters and `Config` options.

## Configuration

Configure `timeoutMs` (default `120000` ms) in `cordis.patch.yml`. Full parameter and triage definitions are in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only & offline**: Reads user-specified local `.docx` files only; writes nothing and makes zero network requests.
- **Format requirement**: Accepts native `.docx` files only; convert `.doc` or scanned PDFs before running.
- **Review aid**: Designed to accelerate tender triage and prevent missed clauses; final bid sign-off remains the bidding team's responsibility.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · Depends on `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **5,820** (2026-10-23 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-tender-requirements); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Use default `mode: "requirements"` for full triage and coverage checks, or `mode: "extract"` when you only need raw structured fields and composition lists.
- Chain with downstream bidding plugins for qualification checks and response matrix generation.

## FAQ

**Q: Why does a field show as "not found" instead of blank?**
A: Explicit found/missing reporting ensures bidding teams manually verify unextracted clauses in the original tender document.

**Q: What does `deliverable: false` mean?**
A: Queue C (Must-Handle) has at least one blocking or high-risk disqualification clause (`C.length > 0`) that must be resolved before submission.

**Q: Why is `rules/tender-requirements.yaml` empty (`rules: []`)?**
A: Core extraction and 6-family triage are built directly into the deterministic parser; the YAML file is reserved as an extension slot.

## Ecosystem & Interoperability

- **Core dependency**: Built on [dsh-table-ingest](https://github.com/PerryLink/dsh-table-ingest) for `.docx` table extraction.
- **Bidding suite**: Works alongside [dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract), [dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix), and [dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check).
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

`pnpm run check` executes `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
