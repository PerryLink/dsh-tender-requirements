# Tender requirements (dsh-tender-requirements)

Read-only DeepSeek Harness plugin for bidding and procurement compliance teams: built on `dsh-table-ingest`, it parses tender `.docx` files to extract 9 front-sheet fields, bid composition and copy counts, 6 disqualification clause families triaged into A/B/C queues, and COV-01…COV-10 topic coverage.

## What It Solves

- **Explicit found/missing 9-field checklist**: Surfaces deadlines, bid bond terms, and missing fields without silent omissions.
- **Bid composition & copy counts**: Lists required bid volumes and original/copy counts.
- **6 disqualification families & A/B/C triage**: Classifies `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, and `postAward` into Queue A (Deliverable), Queue B (To-Confirm), and Queue C (Must-Handle), marking `deliverable = (C.length === 0)`.
- **COV-01…COV-10 coverage net**: Verifies coverage across 10 standard review topics.

## Quick Start

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

First prompt to try:

> Extract tender requirements from the bundled sample and report how many key fields were found vs. missing, along with the bid composition count.

(Bundled sample: `samples/quickstart/input/tender-sample.docx`)

## Core Tool & Configuration

- Tool: `tender_requirements` (R0 read-only, supports `mode: "requirements"` / `"extract"`).
- Config option: `timeoutMs` (default `120000` ms).

## Privacy & Boundaries

- Local read-only execution with zero network calls; accepts native `.docx` files only.
- Runtime dependency: `dsh-table-ingest` (`^0.2.1`).
