# ASSET_MANIFEST v1.0.0

## 0. 개요
- **프로젝트:** map-demo
- **버전:** v1.0.0
- **목적:** 디자인·개발·마케팅이 사용하는 **비주얼·아이콘·모션 자산**의 출처, 경로, 용도, 상태를 한 곳에서 추적합니다.
- **파일명 규칙:** 저장소 내 `assets/`는 아래 kebab-case 규칙을 따릅니다.

### 공통
- 전부 **kebab-case**, 의미 기반 이름.
- **brand:** `logo-primary.svg`, `logo-mark.svg`, `app-icon-ios-1024.png`, `app-icon-android-512.png`, `og-image-default.png`
- **icon:** `icon-nav-{역할}.svg`, `icon-action-{의미}.svg`, `icon-status-{상태}.svg`
- **illustration:** `ill-empty-{맥락}.png`, `ill-error-network.png`, `ill-onboarding-{단계}.png`
- **component/decorative:** `badge-{이름}.svg`, `decorative-{이름}.svg`
- **motion:** `lottie-loading-spinner.json`, `lottie-success-celebration.json`, `spr-{이름}.json`
- **marketing:** `screenshot-{화면}-{테마}.png`, `landing-hero-main.png`

## 1. 분류 체계

- **Type:** brand | icon | illustration | component | motion | marketing
- **Channel:** app | web | marketing | shared
- **Status:** planned | designing | ready | deprecated
- **생성/관리 태그 (Notes):** `internal-llm` | `external-figma` | `external-ai` | `designer-handoff` 등을 병기

## 2. 자산 목록

| ID | Name | Type | Channel | File Path | Used In Screens | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| — | (서비스 개요 기반 행 없음) | — | — | — | — | planned | brief 없음 또는 pages 비어 있음 |

## 3. 화면별 필요 자산 매트릭스

| Screen ID | Description | Required Assets (IDs) | Notes |
| --- | --- | --- | --- |
| — | — | — | 서비스 개요 `pages[]`로 매트릭스를 채웁니다. |

## 4. 생성/관리 방식

- **brand:** Figma/Illustrator 수작업; AI 초안 → 브랜드 가이드에 맞게 보정
- **icon:** 디자인 시스템 세트(Lucide 등) 기반 커스텀
- **illustration:** AI/외부 시안 → Art direction 후 정리
- **motion:** Lottie/AE → `assets/motion/lottie/*.json`
- **변경 규칙:** 신규 자산은 **반드시** 본 매니페스트에 ID·경로·용도 추가. 폐기 시 Status=`deprecated` + 정리 일정

## 5. 미정/추가 필요 자산

- 온보딩·에러·권한 거부 등 **시나리오별** 일러스트 추가
- 스토어·랜딩용 **마케팅 스크린샷** (다크/라이트)
