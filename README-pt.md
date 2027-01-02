# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Extrai requisitos-chave de editais `.docx`: 9 campos principais, composição da proposta e cópias, 6 famílias de cláusulas de desclassificação triadas em filas A/B/C e cobertura COV-01…COV-10.

![Cartão dsh-tender-requirements](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### Teste primeiro após instalar

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## Visão geral

`dsh-tender-requirements` é um plugin local somente leitura para DeepSeek Harness (DSH) voltado a equipes de licitação. Baseado em `dsh-table-ingest`, extrai prazos, garantias e composição da proposta indicando explicitamente o que foi encontrado ou está ausente.

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. Executar com a amostra incluída

No chat do DeepSeek Harness:

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

Analisa `samples/quickstart/input/tender-sample.docx` e retorna os 9 campos, composição, filas A/B/C e cobertura COV-01…COV-10.

![Exemplo rápido dsh-tender-requirements](docs/assets/quickstart.png)

## Recursos principais

- **9 campos-chave**: Extrai prazos e garantias com status explícito encontrado/ausente.
- **Composição e cópias**: Lista documentos exigidos e quantidades de originais/cópias.
- **6 famílias de desclassificação e filas A/B/C**: Classifica `refuse`, `invalid`, `reject`, `disqualify`, `deviation` e `postAward` (`deliverable = (C.length === 0)`).
- **Rede de cobertura COV-01…COV-10**: Verifica 10 tópicos padrão de revisão.

## Como funciona

Offline e somente leitura, aciona `dsh-table-ingest` para analisar tabelas e parágrafos `.docx` e montar o relatório estruturado.

![Fluxo dsh-tender-requirements](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Comandos, ferramentas e UI

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `tender_requirements` | R0 (Somente leitura) | Analisa edital `.docx` e retorna campos-chave, composição, filas A/B/C e cobertura COV |

Veja [docs/configuration.md](docs/configuration.md).

## Configuração

Configure `timeoutMs` (padrão `120000` ms) em `cordis.patch.yml`. Detalhes em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e offline**: Nenhuma escrita em disco ou chamada de rede.
- **Formato**: Apenas `.docx` nativo.
- **Apoio à revisão**: A conferência final permanece sob responsabilidade da equipe de licitação.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · Depende de `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## Extensões e uso avançado

- Use `mode: "requirements"` para triagem completa ou `mode: "extract"` para extração direta.
- Integre com `dsh-tender-extract`, `dsh-tender-matrix` e `dsh-bid-qual-check`.

## FAQ

**P: Por que um campo aparece como "não encontrado" em vez de em branco?**
R: Para evitar omissões silenciosas e orientar a checagem manual no original.

**P: O que significa `deliverable: false`?**
R: Há ao menos uma cláusula bloqueante na fila C (`C.length > 0`).

**P: Por que `rules/tender-requirements.yaml` está vazio?**
R: A lógica central está no parser determinístico e o YAML permanece como slot de extensão.

## Ecossistema e interoperabilidade

- **Dependência principal**: `dsh-table-ingest`.
- Catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
