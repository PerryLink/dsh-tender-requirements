# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

입찰서 `.docx`에서 핵심 9개 항목, 입찰서류 구성 및 부수, 6개 실격 조항군의 A/B/C 큐 분류, COV-01…COV-10 주제 커버리지 보고서를 자동 추출합니다.

![dsh-tender-requirements 도구 카드](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### 설치 후 첫 질문 예시

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## 개요

`dsh-tender-requirements`는 입찰·조달 컴플라이언스 팀용 읽기 전용 DeepSeek Harness(DSH) 플러그인입니다. `dsh-table-ingest` 기반으로 `.docx`를 파싱해 마감일·보증금·서류 구성 요건을 검색 여부와 함께 추출하고 실격 조항을 A/B/C 3개 큐로 분류합니다.

## 빠른 시작

### 1. 플러그인 설치

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. 내장 샘플 실행

DeepSeek Harness 대화창에 입력:

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

`samples/quickstart/input/tender-sample.docx`를 파싱해 9개 핵심 항목, 입찰서류 구성, A/B/C 큐, COV-01…COV-10 커버리지를 출력합니다.

![dsh-tender-requirements 빠른 시작 예시](docs/assets/quickstart.png)

## 핵심 기능

- **9개 핵심 항목 추출**: 전면 요약표와 본문에서 주요 일정·보증금 등을 추출하고 검색됨/미검색을 명시합니다.
- **입찰서류 구성 및 부수**: 필수 서류 목록과 원본·사본 부수 요건을 정리합니다.
- **6개 실격 조항군 및 A/B/C 분류**: `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, `postAward`를 A(제출 가능)/B(확인 필요)/C(필수 처리)로 분류하며 `C.length === 0`일 때만 `deliverable`로 판정합니다.
- **COV-01…COV-10 커버리지 망**: 10개 표준 검토 주제의 충족 여부를 점검합니다.

## 작동 방식

오프라인 읽기 전용으로 `dsh-table-ingest`를 호출해 표와 문단을 파싱하고 구조화 요건 보고서를 생성합니다.

![dsh-tender-requirements 워크플로](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## 명령어, 도구 및 UI

| 도구명 | 위험 수준 | 역할 |
|---|---|---|
| `tender_requirements` | R0(읽기 전용) | 입찰서 `.docx`를 파싱해 핵심 항목, 구성 목록, A/B/C 큐, COV 커버리지 출력 |

매개변수와 설정은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 설정

`cordis.patch.yml`에서 `timeoutMs`(기본 `120000`ms)를 설정할 수 있습니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md).

## 보안 경계, 권한 및 알려진 제한 사항

- **로컬 읽기 전용**: 디스크 쓰기나 네트워크 전송을 하지 않습니다.
- **형식 제한**: 네이티브 `.docx`만 지원(`.doc` 및 스캔 PDF는 사전 변환 필요).
- **검토 보조 용도**: 최종 입찰 제출 및 법적 적합성 확인은 담당 팀이 원문을 기준으로 수행해야 합니다.

## 호환성

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · 의존성 `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## 확장 및 고급 사용법

- **이중 모드**: 전체 분류는 `mode: "requirements"`, 단순 추출은 `mode: "extract"`를 사용합니다.
- **입찰 파이프라인 연계**: `dsh-tender-extract`, `dsh-tender-matrix`, `dsh-bid-qual-check`와 함께 활용합니다.

## FAQ

**Q: 빈칸 대신 "미검색"으로 표시되는 이유는?**
A: 원문 누락과 빈 값을 구분해 담당자가 원문을 직접 확인하도록 돕기 위함입니다.

**Q: `deliverable: false`의 의미는?**
A: C 큐에 해결해야 할 고위험·필수 실격 조항(`C.length > 0`)이 남아 있음을 뜻합니다.

**Q: `rules/tender-requirements.yaml`의 `rules`가 비어 있는 이유는?**
A: 핵심 추출 및 6군 분류가 결정적 파서에 내장되어 있으며 YAML은 확장 슬롯으로 유지됩니다.

## 생태계 및 상호 운용성

- **핵심 의존성**: `.docx` 표 파싱에 `dsh-table-ingest`를 사용합니다.
- 전체 목록은 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

`pnpm run check`는 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`을 실행합니다.

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.

<!-- automd:footer -->
<!-- /automd:footer -->
