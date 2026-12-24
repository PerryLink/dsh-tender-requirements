# dsh-tender-requirements

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

Extrai requisitos-chave de editais `.docx`: 9 campos da folha resumo, composição e número de cópias da proposta, 6 famílias de cláusulas de desclassificação triadas em filas A/B/C e cobertura temática COV-01…COV-10.

![dsh-tender-requirements tool card](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

## Visão geral

`dsh-tender-requirements` é um plugin local e somente leitura para DeepSeek Harness (DSH) voltado a equipes de licitação e conformidade de compras. Baseado em `dsh-table-ingest`, lê editais `.docx`, extrai prazos-chave, garantias e listas de composição da proposta com status explícito encontrado/ausente por item, e tria cláusulas de desclassificação em três filas acionáveis.

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. Executar com o exemplo incluído

Peça ao DeepSeek Harness no chat:

> Extraia os requisitos do edital do exemplo incluído e informe quantos campos-chave foram encontrados vs. ausentes, junto com a contagem de composição da proposta.

O plugin analisa `samples/quickstart/input/tender-sample.docx` e retorna o checklist de 9 campos, itens de composição da proposta, filas A/B/C e a rede de cobertura COV-01…COV-10.

![dsh-tender-requirements quickstart example](docs/assets/quickstart.png)

## Principais recursos

- **9 campos-chave da folha resumo e corpo**: extrai datas-chave, condições de garantia e campos centrais de tabelas de 2 colunas e parágrafos, reportando explicitamente encontrado ou ausente por item.
- **Composição e número de cópias da proposta**: reúne volumes exigidos, originais/cópias e itens de empacotamento.
- **6 famílias de desclassificação e triagem A/B/C**: classifica cláusulas `refuse`, `invalid`, `reject`, `disqualify`, `deviation` e `postAward` em Fila A (Entregável), Fila B (A confirmar) e Fila C (Obrigatório tratar), marcando `deliverable = (C.length === 0)`.
- **Rede de cobertura COV-01…COV-10**: acompanha a cobertura dos 10 tópicos padrão de revisão de editais.

## Como funciona

Operando totalmente offline, o plugin aciona `dsh-table-ingest` para analisar tabelas e parágrafos `.docx`, extrai campos estruturados e listas de composição, classifica frases de desclassificação nas filas A/B/C e compila o resumo de cobertura.

![dsh-tender-requirements workflow](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `tender_requirements` | R0 (Somente leitura) | Analisa um `.docx` de edital e gera campos-chave, composição da proposta, filas A/B/C e cobertura COV-01…COV-10 |

Veja [docs/configuration.md](docs/configuration.md) para os parâmetros `file` e `mode` (`requirements` / `extract`) e opções de `Config`.

## Configuração

Configure `timeoutMs` (padrão `120000` ms) em `cordis.patch.yml`. Definições completas de parâmetros e triagem estão em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e offline**: lê apenas arquivos locais `.docx` informados pelo usuário; não grava nada nem faz chamadas de rede.
- **Requisito de formato**: aceita apenas `.docx` nativos; converta `.doc` ou PDFs digitalizados antes de executar.
- **Auxílio à revisão**: projetado para acelerar a triagem e evitar omissões; a aprovação final da proposta permanece sob responsabilidade da equipe licitante.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Depende de `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **5,820** (2026-10-23 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-tender-requirements); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Use o padrão `mode: "requirements"` para triagem completa e cobertura, ou `mode: "extract"` quando precisar apenas dos campos estruturados e da lista de composição.
- Encadeie com plugins de licitação posteriores para checagem de habilitação e geração de matriz de resposta.

## FAQ

**P: Por que um campo aparece como «não encontrado» em vez de em branco?**
R: O relato explícito encontrado/ausente garante que a equipe verifique manualmente cláusulas não extraídas no edital original.

**P: O que significa `deliverable: false`?**
R: A Fila C (Obrigatório tratar) possui ao menos uma cláusula bloqueante ou de alto risco de desclassificação (`C.length > 0`) que precisa ser resolvida antes do envio.

**P: Por que `rules/tender-requirements.yaml` está vazio (`rules: []`)?**
R: A extração central e a triagem das 6 famílias ficam embutidas no motor determinístico; o YAML é reservado como espaço de extensão.

## Ecossistema e interoperabilidade

- **Dependência principal**: baseado em [dsh-table-ingest](https://github.com/PerryLink/dsh-table-ingest) para extração de tabelas `.docx`.
- **Suíte de licitações**: trabalha junto com [dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract), [dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix) e [dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check).
- Veja todos os 99 plugins PerryLink DSH em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
