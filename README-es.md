# dsh-tender-requirements

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

Extrae requisitos clave de pliegos de licitación `.docx`: 9 campos de la hoja resumen, composición y número de copias de la oferta, 6 familias de cláusulas de descalificación clasificadas en colas A/B/C y cobertura temática COV-01…COV-10.

![dsh-tender-requirements tool card](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

## Descripción general

`dsh-tender-requirements` es un plugin local y de solo lectura para DeepSeek Harness (DSH) dirigido a equipos de licitación y cumplimiento de compras. Basado en `dsh-table-ingest`, lee pliegos `.docx`, extrae plazos clave, requisitos de garantía y listas de composición de la oferta con estado explícito encontrado/faltante por elemento, y clasifica las cláusulas de descalificación en tres colas accionables.

## Inicio rápido

### 1. Instalar el plugin

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. Ejecutar con el ejemplo incluido

Pregunta a DeepSeek Harness en el chat:

> Extrae los requisitos de licitación del ejemplo incluido e indica cuántos campos clave se encontraron frente a los faltantes, junto con el recuento de composición de la oferta.

El plugin analiza `samples/quickstart/input/tender-sample.docx` y devuelve la lista de 9 campos, los elementos de composición de oferta, las colas A/B/C y la red de cobertura COV-01…COV-10.

![dsh-tender-requirements quickstart example](docs/assets/quickstart.png)

## Capacidades principales

- **9 campos clave de hoja resumen y cuerpo**: extrae fechas clave, condiciones de garantía y campos principales de tablas de 2 columnas y párrafos del cuerpo, informando explícitamente encontrado o faltante por cada elemento.
- **Composición y número de copias de la oferta**: recopila volúmenes requeridos, originales/copias y requisitos de empaquetado.
- **6 familias de descalificación y clasificación A/B/C**: clasifica cláusulas `refuse`, `invalid`, `reject`, `disqualify`, `deviation` y `postAward` en Cola A (Entregable), Cola B (Por confirmar) y Cola C (Atención obligatoria), marcando `deliverable = (C.length === 0)`.
- **Red de cobertura COV-01…COV-10**: verifica la cobertura de 10 temas estándar de revisión de pliegos.

## Cómo funciona

Ejecutándose totalmente sin conexión, el plugin invoca `dsh-table-ingest` para analizar tablas y párrafos `.docx`, extrae campos estructurados y listas de composición, clasifica frases de descalificación en las colas A/B/C y compila un resumen de cobertura.

![dsh-tender-requirements workflow](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `tender_requirements` | R0 (Solo lectura) | Analiza un archivo `.docx` de licitación y genera campos clave, composición de oferta, colas A/B/C y cobertura COV-01…COV-10 |

Consulta [docs/configuration.md](docs/configuration.md) para los parámetros `file` y `mode` (`requirements` / `extract`) y opciones de `Config`.

## Configuración

Configura `timeoutMs` (predeterminado `120000` ms) en `cordis.patch.yml`. Las definiciones completas de parámetros y colas están en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y sin conexión**: lee únicamente archivos locales `.docx` indicados por el usuario; no escribe nada ni realiza solicitudes de red.
- **Requisito de formato**: acepta únicamente `.docx` nativos; convierte previamente archivos `.doc` o PDF escaneados.
- **Apoyo a la revisión**: diseñado para acelerar la triaje de pliegos y evitar omisiones; la aprobación final de la oferta sigue siendo responsabilidad del equipo licitador.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Depende de `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **5,820** (2026-10-23 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-tender-requirements); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Usa el modo predeterminado `mode: "requirements"` para clasificación completa y cobertura, o `mode: "extract"` cuando solo necesites campos estructurados y listas de composición.
- Encadénalo con plugins posteriores de licitación para verificación de requisitos y matrices de respuesta.

## FAQ

**P: ¿Por qué un campo aparece como «no encontrado» en lugar de vacío?**
R: El reporte explícito encontrado/faltante garantiza que el equipo verifique manualmente las cláusulas no extraídas en el pliego original.

**P: ¿Qué significa `deliverable: false`?**
R: Que la Cola C (Atención obligatoria) contiene al menos una cláusula bloqueante o de alto riesgo de descalificación (`C.length > 0`) que debe resolverse antes de presentar la oferta.

**P: ¿Por qué `rules/tender-requirements.yaml` está vacío (`rules: []`)?**
R: La extracción principal y la clasificación en 6 familias están integradas en el motor determinista; el archivo YAML se reserva como ranura de extensión.

## Ecosistema e interoperabilidad

- **Dependencia principal**: basado en [dsh-table-ingest](https://github.com/PerryLink/dsh-table-ingest) para extracción de tablas `.docx`.
- **Suite de licitaciones**: funciona junto con [dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract), [dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix) y [dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check).
- Explora los 99 plugins PerryLink DSH en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
