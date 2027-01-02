# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Extrahiert zentrale Anforderungen aus Ausschreibungs-`.docx`-Dateien: 9 Deckblattfelder, Angebotsbestandteile und Exemplarzahlen, 6 Ausschlussklausel-Familien in A/B/C-Warteschlangen sowie COV-01…COV-10-Themenabdeckung.

![dsh-tender-requirements Tool-Karte](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### Erster Prompt nach der Installation

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## Überblick

`dsh-tender-requirements` ist ein lokales, schreibgeschütztes DeepSeek-Harness-Plugin für Ausschreibungs- und Compliance-Teams. Auf Basis von `dsh-table-ingest` extrahiert es Fristen, Sicherheitsleistungen und Angebotsbestandteile mit explizitem Gefunden/Fehlend-Status.

## Schnellstart

### 1. Plugin installieren

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. Mit dem Beispiel testen

Im DeepSeek-Harness-Chat:

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

Liest `samples/quickstart/input/tender-sample.docx` und liefert 9-Felder-Checkliste, Bestandteile, A/B/C-Warteschlangen und COV-01…COV-10-Abdeckung.

![dsh-tender-requirements Schnellstart](docs/assets/quickstart.png)

## Kernfunktionen

- **9 Schlüsselfelder**: Extrahiert Fristen und Bürgschaften mit klarem Status.
- **Angebotsaufbau & Exemplare**: Listet geforderte Unterlagen und Original-/Kopienzahlen auf.
- **6 Ausschlussfamilien & A/B/C-Triage**: Klassifiziert `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, `postAward` (`deliverable = (C.length === 0)`).
- **COV-01…COV-10-Abdeckung**: Prüft 10 Standard-Prüfthemen.

## Funktionsweise

Ruft offline und schreibgeschützt `dsh-table-ingest` auf, wertet Tabellen und Absätze aus und erstellt einen strukturierten Anforderungsbericht.

![dsh-tender-requirements Ablaufdiagramm](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Befehle, Tools und UI

| Tool | Risikostufe | Zweck |
|---|---|---|
| `tender_requirements` | R0 (Schreibgeschützt) | Analysiert `.docx` und liefert Schlüsselfelder, Aufbau, A/B/C-Warteschlangen und COV-Abdeckung |

Siehe [docs/configuration.md](docs/configuration.md).

## Konfiguration

`timeoutMs` (Standard `120000` ms) in `cordis.patch.yml` konfigurieren. Details siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen und bekannte Einschränkungen

- **Schreibgeschützt & offline**: Keine Schreibzugriffe oder Netzwerkaufrufe.
- **Format**: Nur native `.docx`-Dateien.
- **Prüfhilfe**: Die finale Angebotsfreigabe liegt beim Bieterteam.

## Kompatibilität

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · Abhängig von `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## Erweiterungen und fortgeschrittene Nutzung

- `mode: "requirements"` für vollständige Triage oder `mode: "extract"` für reine Feldextraktion nutzen.
- Mit `dsh-tender-extract`, `dsh-tender-matrix` und `dsh-bid-qual-check` kombinieren.

## FAQ

**F: Warum steht „nicht gefunden“ statt eines leeren Feldes?**
A: Um stille Auslassungen zu vermeiden und manuelle Nachprüfung im Original anzustoßen.

**F: Was bedeutet `deliverable: false`?**
A: In Warteschlange C liegt mindestens eine blockierende Ausschlussklausel (`C.length > 0`).

**F: Warum ist `rules/tender-requirements.yaml` leer?**
A: Die Kernlogik ist im deterministischen Parser eingebaut; die YAML-Datei dient als Erweiterungsslot.

## Ökosystem und Interoperabilität

- **Kernabhängigkeit**: `dsh-table-ingest`.
- Katalog: [docs/family.md](docs/family.md).

## Entwicklung und Lizenz

```bash
pnpm install
pnpm run check
```

`pnpm run check` führt `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` aus.

Lizenziert unter [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
