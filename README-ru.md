# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Извлекает ключевые требования из тендерных `.docx`: 9 полей сводной таблицы, состав и число экземпляров заявки, 6 семейств оснований отклонения с распределением по очередям A/B/C и покрытие тем COV-01…COV-10.

![Карточка dsh-tender-requirements](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### Попробуйте после установки

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## Обзор

`dsh-tender-requirements` — локальный плагин только для чтения в DeepSeek Harness (DSH) для тендерных команд. Построен на `dsh-table-ingest`, извлекает сроки, обеспечение и состав заявки с явным указанием найденных и отсутствующих пунктов.

## Быстрый старт

### 1. Установите плагин

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. Запустите на встроенном примере

В чате DeepSeek Harness:

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

Разбирает `samples/quickstart/input/tender-sample.docx` и возвращает чек-лист из 9 полей, состав заявки, очереди A/B/C и покрытие COV-01…COV-10.

![Пример быстрого старта dsh-tender-requirements](docs/assets/quickstart.png)

## Основные возможности

- **9 ключевых полей**: Извлекает сроки и обеспечение с явным статусом «найдено / не найдено».
- **Состав заявки и экземпляры**: Собирает перечень требуемых документов и число оригиналов/копий.
- **6 семейств отклонения и очереди A/B/C**: Классифицирует `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, `postAward` (`deliverable = (C.length === 0)`).
- **Покрытие COV-01…COV-10**: Проверяет 10 стандартных тем анализа.

## Как это работает

В офлайн-режиме только для чтения вызывает `dsh-table-ingest` для разбора таблиц и абзацев `.docx` и формирует структурированный отчёт.

![Схема работы dsh-tender-requirements](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Команды, инструменты и интерфейс

| Инструмент | Уровень риска | Назначение |
|---|---|---|
| `tender_requirements` | R0 (Только чтение) | Разбирает `.docx` и выводит ключевые поля, состав, очереди A/B/C и покрытие COV |

Подробнее в [docs/configuration.md](docs/configuration.md).

## Конфигурация

Настройте `timeoutMs` (по умолчанию `120000` мс) в `cordis.patch.yml`. См. [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и известные ограничения

- **Только чтение и офлайн**: Нет записи на диск и сетевых запросов.
- **Формат**: Только нативные `.docx`.
- **Помощь при проверке**: Финальное решение остаётся за тендерной командой.

## Совместимость

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · Зависит от `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## Расширения и продвинутое использование

- Используйте `mode: "requirements"` для полной сортировки или `mode: "extract"` для быстрого извлечения полей.
- Сочетается с `dsh-tender-extract`, `dsh-tender-matrix` и `dsh-bid-qual-check`.

## FAQ

**В: Почему отображается «не найдено» вместо пустого значения?**
О: Чтобы явно отделить отсутствие данных от пустых строк и проверить оригинал вручную.

**В: Что означает `deliverable: false`?**
О: В очереди C есть хотя бы одно блокирующее условие отклонения (`C.length > 0`).

**В: Почему `rules/tender-requirements.yaml` пуст?**
О: Базовая логика встроена в детерминированный парсер; YAML оставлен как слот расширения.

## Экосистема и совместимость

- **Основная зависимость**: `dsh-table-ingest`.
- Каталог: [docs/family.md](docs/family.md).

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

`pnpm run check` выполняет `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Лицензия [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
