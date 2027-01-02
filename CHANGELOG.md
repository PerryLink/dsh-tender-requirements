# Changelog

## [Unreleased]

## [0.2.22] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.2.21] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.2.20] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.19] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.18] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.17] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.2.16] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.15] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.2.14] - 2026-12-15

### Fixed

- Docs: the five-language README install section no longer claims `0.2.6` was published on npm; the tarball example now uses the `<version>` placeholder and the npm package link states registry latest=0.2.7 (as of 2026-12-14). The READMEs now state the npm release lag: local version 0.2.13 published as a GitHub Release, npm channel follow-up pending. No code/API change.

## [0.2.13] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool result is this plugin's genuine `tender_requirements` output on `samples/quickstart/input/tender-sample.docx` (6 requirements found, 3 missing, 6 composition items; queues A 8 / B 2 / C 1; deliverable false, C queue non-empty). `capture.json` and `screenshots.json` record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256. README version lines synced to 0.2.13 (the Spanish / Portuguese / Hindi READMEs gain their missing current-version line); `src/version.ts` and the rebuilt `lib` carry the same version (the version-sync test stays green). Generated banner/flow/demo images stay in docs/assets. No API/behaviour change.

## [0.2.12] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.11] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.2.10] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.9] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.8] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.7] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.2.6] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## 0.2.2

- Sync the `RequirementsPack` generator version with the package version: 0.2.1 packs still wrote
  `generator.version: "0.2.0"`. `tests/version-sync.test.ts` now pins `src/version.ts` to
  `package.json`, so the next release cannot drift again. No rule or report change.

## 0.2.1

- Require `dsh-table-ingest` `^0.2.1`, which adds the ZIP entry-count, per-entry and cumulative output budgets requested in the dshopen review. No rule or report change.

## 0.2.0

Adds the `RequirementsPack` and the three queues — the producer half of the tender
spec. `mode=extract` keeps the 0.1.0 behaviour.

- **Three queues, not one list.** A 交付 (verified verbatim, in a binding section,
  no hedge), B 待确认 (quoted but structurally weak), C 必须处理 (not quotable, or
  hedged, or referenced elsewhere). A single merged list is what lets a tool report
  "no findings" when it actually found nothing it could quote.
- **Queue C is a gate.** While it is non-empty the pack reports `deliverable: false`
  and the report says the check is 未完成体检 — it must not be presented as a
  delivered list.
- **Coverage net over ten topics**, each reported as hit or explicitly
  "not found — this does not mean the document omits it".
- Clause families (`refuse` / `invalid` / `reject` / `disqualify` / `deviation` /
  `postAward`) rather than one keyword table, following the spec's probe where a
  result-word-only list hit 12/24 and a trigger-word-only list hit 15/24 with over
  half being the buyer's own obligations.
- Fixes the composition reader: numbering must now run consecutively, so a section
  heading like `3.7 投标文件的递交` is no longer appended as entry 7 of the previous
  chapter's list.
- Clause titles are anchored on the clause word, not on the first comma: the old
  rule titled 「原则上，投标有效期不足的按无效投标处理」 as 「原则上」.
- 27 tests.


## 0.1.0

First release. Extraction, not adjudication: every item is reported whether or not
it was found.

- Front-appendix values (deadline, opening, deposit, validity, ceiling, copies,
  sealing) read from two-column tables; body-text hits get a lower confidence and
  say why.
- Copy counts accept Chinese numerals and the comma-separated form
  (`正本一份，副本四份`), which the obvious `\d+` regex misses.
- **Recovers a requirement that the header detector consumed as the header row.**
  When the detected header's second cell looks like a date, amount or count, the
  pair is treated as data too — otherwise a plainly stated deadline went missing.
- Composition list read from a run of numbered entries after a lead-in sentence.
- 18 tests over a generated tender document.
