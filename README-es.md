# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Extrae requisitos clave de pliegos `.docx`: 9 campos de carátula, composición de oferta y copias, 6 familias de cláusulas de descalificación clasificadas en colas A/B/C y cobertura COV-01…COV-10.

![Tarjeta dsh-tender-requirements](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### Prueba esto primero tras instalar

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## Descripción general

`dsh-tender-requirements` es un plugin local de solo lectura para DeepSeek Harness (DSH) orientado a equipos de licitación. Basado en `dsh-table-ingest`, extrae fechas, garantías y composición de oferta informando explícitamente qué elementos se encontraron o faltan.

## Inicio rápido

### 1. Instalar el plugin

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. Probar con la muestra incluida

En el chat de DeepSeek Harness:

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

Analiza `samples/quickstart/input/tender-sample.docx` y devuelve los 9 campos, composición de oferta, colas A/B/C y cobertura COV-01…COV-10.

![Ejemplo rápido dsh-tender-requirements](docs/assets/quickstart.png)

## Capacidades principales

- **9 campos clave**: Extrae plazos y garantías con estado explícito encontrado/no encontrado.
- **Composición y copias**: Recopila documentos requeridos y número de originales/copias.
- **6 familias de descalificación y colas A/B/C**: Clasifica `refuse`, `invalid`, `reject`, `disqualify`, `deviation` y `postAward` en A/B/C (`deliverable = (C.length === 0)`).
- **Red de cobertura COV-01…COV-10**: Verifica 10 temas estándar de revisión.

## Cómo funciona

En modo offline y solo lectura, usa `dsh-table-ingest` para analizar tablas y párrafos `.docx` y compilar el informe estructurado.

![Flujo dsh-tender-requirements](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `tender_requirements` | R0 (Solo lectura) | Analiza un pliego `.docx` y devuelve campos clave, composición, colas A/B/C y cobertura COV |

Consulta [docs/configuration.md](docs/configuration.md).

## Configuración

Configura `timeoutMs` (por defecto `120000` ms) en `cordis.patch.yml`. Más detalles en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y offline**: Sin escritura en disco ni llamadas de red.
- **Formato**: Solo archivos `.docx` nativos.
- **Apoyo a la revisión**: La validación final corresponde al equipo licitador.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · Depende de `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## Extensiones y uso avanzado

- Usa `mode: "requirements"` para análisis completo o `mode: "extract"` para extracción directa.
- Combina con `dsh-tender-extract`, `dsh-tender-matrix` y `dsh-bid-qual-check`.

## FAQ

**P: ¿Por qué un campo indica "no encontrado" en lugar de quedar vacío?**
R: Para evitar omisiones silenciosas y guiar la verificación manual en el pliego original.

**P: ¿Qué significa `deliverable: false`?**
R: Que la cola C contiene al menos una cláusula bloqueante (`C.length > 0`).

**P: ¿Por qué `rules/tender-requirements.yaml` está vacío?**
R: La lógica principal está integrada en el analizador determinista y el YAML queda como ranura de extensión.

## Ecosistema e interoperabilidad

- **Dependencia principal**: `dsh-table-ingest`.
- Catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Bajo licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
