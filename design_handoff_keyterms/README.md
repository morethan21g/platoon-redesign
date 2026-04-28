# Handoff: Keyterms & Variants Page

Platoon 프로젝트의 **Keyterms & Variants 관리 페이지** 디자인 핸드오프 패키지.

---

## Overview

사용자(리서처)가 프로젝트 도메인 사전(keyterms)을 관리하는 화면. STT(Speech-to-Text)가 인터뷰 음성을 전사할 때 이 keyterm 목록을 참조해 오인식을 자동 교정합니다. 각 keyterm은 "정답 형태" + 여러 "변형(variants)"으로 구성됩니다.

**핵심 기능:**
- Keyterm 목록(검색/필터/정렬)
- 특정 keyterm 선택 시 우측 드로어에서 variants inline 편집 (추가/삭제)
- 신규 keyterm 추가 모달
- STT 주입 waterline (상위 50개만 실제 STT 엔진에 주입, 그 이하는 dim 처리)

---

## About the Design Files

이 번들의 파일들은 **HTML로 만든 디자인 레퍼런스**입니다 — 의도한 룩앤필과 동작을 보여주는 프로토타입이지, 그대로 복사할 프로덕션 코드가 아닙니다.

개발자의 작업은 **대상 코드베이스(React + Tailwind)의 기존 패턴·컴포넌트 라이브러리를 사용해서 이 디자인을 재구현**하는 것입니다. 인라인 style 객체, CSS variables(`--accent` 등), 커스텀 `<Btn>`/`<Icon>` primitive는 모두 참고용입니다 — 실제로는 Tailwind 클래스 + 기존 design token + 기존 Button/Icon 컴포넌트로 옮겨야 합니다.

---

## Fidelity

**High-fidelity (hifi)** — 최종 색상, 타이포그래피, 여백, 인터랙션 디테일 모두 확정된 픽셀 퍼펙트 목업입니다. 개발자는 이 디자인을 코드베이스의 기존 라이브러리와 패턴으로 **픽셀 퍼펙트하게** 재구현해야 합니다.

---

## File Map

```
design_handoff_keyterms/
├── README.md                    ← 이 문서
├── Keyterms.preview.html        ← 오프라인에서 바로 열어볼 수 있는 단일 HTML (preview용)
└── src/
    ├── index.html               ← 엔트리 (React + Babel CDN으로 JSX 로드)
    ├── keyterms-page.jsx        ← 메인 페이지 컴포넌트 (테이블 + 드로어 + 모달)
    ├── keyterms-data.jsx        ← Mock 데이터 + stats
    ├── primitives.jsx           ← <Icon>, <Btn>, <Chip>, <PlatoonMark> 등 공통 프리미티브
    └── project-home-shared.jsx  ← 좌측 Sidebar, 상단 TopBar, 테마 CSS variables
```

**Preview**: `Keyterms.preview.html`을 브라우저에서 직접 열면 전체 페이지가 그대로 동작합니다 (single-file bundle).

**정답 소스**: 실제 구현의 근거는 `src/keyterms-page.jsx` + `src/keyterms-data.jsx` + `src/primitives.jsx`. 위 4개 JSX 파일을 전부 읽어야 전체 동작을 파악할 수 있습니다.

---

## Design Tokens

### Colors (OKLCH → Tailwind 매핑 권장)

모두 `src/project-home-shared.jsx`의 `phThemeDark` 객체에 정의. **다크 테마 전용** 디자인입니다.

| Token | Value | 용도 |
|---|---|---|
| `--bg` | `oklch(16% 0.008 260)` | 페이지 배경 |
| `--surface` | `oklch(19% 0.01 260)` | 카드/메인 영역 배경 |
| `--surface-2` | `oklch(22% 0.01 260)` | hover · 입력 필드 배경 |
| `--surface-3` | `oklch(26% 0.012 260)` | 더 깊은 hover, 진행 바 track |
| `--sidebar` | `oklch(14% 0.008 260)` | 좌측 사이드바 |
| `--border` | `oklch(26% 0.01 260)` | 기본 border |
| `--border-strong` | `oklch(34% 0.012 260)` | 강조 border |
| `--text` | `oklch(95% 0.005 260)` | primary text |
| `--text-2` | `oklch(72% 0.008 260)` | secondary text |
| `--text-3` | `oklch(55% 0.01 260)` | tertiary / meta text |
| `--accent` | `oklch(62% 0.18 250)` | brand blue (primary action, focus, active state) |
| `--accent-2` | `oklch(70% 0.16 240)` | gradient 보조 색 |
| `--accent-soft` | `color-mix(in oklch, accent 14%, transparent)` | active row 배경 |
| `--chip-bg` | `oklch(26% 0.01 260)` | variant chip 배경 |
| `--chip-fg` | `oklch(78% 0.01 260)` | variant chip 텍스트 |
| `--success` | `oklch(72% 0.14 150)` | 사용하지 않음(이 페이지에서는) |
| `--warning` | `oklch(78% 0.14 70)` | 사용하지 않음(이 페이지에서는) |
| `--danger` | `oklch(68% 0.18 25)` | 삭제 버튼 |

**AI 액센트**: "AI가 추출/생성한" 요소는 `--accent` 톤 + `✦` 글리프(U+2726)로 표시. variant chip의 AI 배지, 필터 pill의 `✦ AI 추가` 등.

### Typography

- **Font family**: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Pretendard Variable", Pretendard, sans-serif`
- **한글 폰트**: Pretendard Variable (CDN: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/...`). 실제 앱에서는 self-host 권장.

| 용도 | size | weight | letter-spacing | line-height |
|---|---|---|---|---|
| 페이지 제목 ("Keyterms & Variants") | 20px | 600 | -0.3 | 기본 |
| 드로어 keyterm 제목 | 22px | 600 | -0.4 | 1.2 |
| 테이블 row keyterm 이름 | 13.5px | 550 | -0.1 | 기본 |
| 컬럼 헤더 (UPPERCASE) | 10px | 600 | 0.4 | textTransform: uppercase |
| 본문/바디 | 12–13px | 400–500 | -0.1 | 1.4–1.55 |
| Meta / 보조 | 11–11.5px | 400 | 0 | 기본 |
| Numeric (frequency, rank) | 11–12px | 500–600 | 0 | `font-variant-numeric: tabular-nums` 필수 |

### Spacing / Radius

- 페이지 좌우 padding: **20px** (row 내부), **24–28px** (섹션 레벨)
- Row 세로 padding: **10px**
- Radius scale: **4, 5, 6, 7, 8, 9** (px) — 컨트롤 크기에 비례
- Filter pill: `border-radius: 5px`, height 24px, 내부 pill은 2px gap으로 그룹핑
- Card/surface radius: `8px`
- Button radius: `7–8px`

### Shadows

거의 사용 안 함(flat dark UI). 드로어는 왼쪽에 `1px solid var(--border)` 한 줄로 메인 영역과 분리.

---

## Screens / Views

이 페이지는 **단일 화면**이고, 네 개의 주요 영역으로 구성됩니다.

### 1) Global Chrome (좌측 Sidebar + 상단 TopBar)

`project-home-shared.jsx`의 `PHSidebar`, `PHTopBar`. 다른 페이지와 공유됩니다. 이 핸드오프 범위에서는 기존 shell을 그대로 유지하세요 — Keyterms 페이지는 그 안에 들어가는 콘텐츠일 뿐.

- Sidebar width: **220px**, `var(--sidebar)` 배경
- TopBar height: **52px**, blur backdrop, search input + right-side controls

### 2) Page Header (상단)

- 좌측: **h1 "Keyterms & Variants"** (20px, 600)
- 우측: meta 한 줄 — `N keyterms · N variants`
- padding: `20px 24px`, `border-bottom: 1px solid var(--border)`

### 3) Filter / Search Toolbar

`FilterBar` 컴포넌트 (keyterms-page.jsx).

한 줄에 다음이 왼쪽 → 오른쪽 순:

1. **검색 인풋** (height 28px, width ~220px, `var(--surface-2)` 배경, `border-radius: 7px`, 돋보기 아이콘, placeholder "검색...")
2. **필터 pill 그룹** — `var(--surface-2)` 배경 컨테이너(height 28px, padding 2px, gap 2px)에 3개 pill:
   - `전체` (count: 58)
   - `✦ AI 추가` (count: 48) — `✦` 글리프는 `var(--accent)` 컬러
   - `Manual` (count: 10)
   - pill 크기: height 24px, padding `0 10px`, radius 5px
   - **Active state**: 배경 `var(--surface)`, 텍스트 `var(--text)`, 1px border `var(--border)`
   - **Inactive**: transparent 배경, `var(--text-2)` 텍스트, 옆에 count는 `var(--text-3)`로 한 단계 어둡게
3. **Flex spacer**
4. **정렬 셀렉트** (Btn icon="sort", dropdown 형태 — Frequency / Recent / A→Z)
5. **"+ Keyterm 추가" 버튼** (`variant="solid"`, 28px height, `var(--accent)` 배경)

모든 컨트롤의 **세로 높이는 28px로 통일**. 그룹 컨테이너 안의 pill만 24px(패딩 2px 상하 포함해서 시각적으로 안정).

### 4) Keyterms Table

Grid-based table. 각 row는 7개 컬럼:

```
gridTemplateColumns: '28px 1fr 160px 80px 90px 24px'
```

| # | Col | Content |
|---|---|---|
| 1 | Rank | `#1`, `#2`, ... (monospace, 11px, `var(--text-3)`, right-aligned) |
| 2 | Keyterm name | 13.5px, 550 weight, `var(--text)`. Source badge 옆에 붙음 (예: `Recall.ai` + `AI` 작은 배지) |
| 3 | Frequency meter | 숫자(12px, 600) + 가로 막대(height 3px, `var(--accent)` 채움, scale은 현재 리스트의 max에 맞춤) |
| 4 | Variants count | 숫자 + `variants` 레이블 (11.5px, `var(--text-3)`) |
| 5 | Updated | 상대 시간 ("2h ago", "3d ago") |
| 6 | Spacer |  |

- Row padding: `10px 16px`
- Border between rows: `1px solid var(--border)`
- **Hover**: 배경 `var(--surface-2)`
- **Active (드로어 열린 row)**: 배경 `color-mix(in oklch, var(--accent) 10%, transparent)`
- **Waterline**: 상위 50개는 정상, **51번째부터는 전체 row `opacity: 0.62`** — "STT에 주입되지 않는" 상태를 시각화. 50↔51 사이에 얇은 구분선이나 badge를 추가 가능.

컬럼 헤더는 row와 같은 grid로 정렬, 10px UPPERCASE, `var(--text-3)`.

### 5) Right Drawer (keyterm detail)

Row 클릭 시 우측에서 **슬라이드 인**. 기본적으로 데스크탑에서는 고정 컬럼으로 표시(width ~380px, full-height).

- 배경: `var(--surface)`
- 좌측: `1px solid var(--border)` (메인 영역과 분리)

**Header (padding 20px 20px 18px, border-bottom):**
- 같은 줄: **keyterm 이름** (22px, 600, contentEditable — 클릭해서 inline 편집) + 오른쪽 끝에 **X 닫기 버튼** (ghost icon btn)
- 아래 줄 (marginTop 8px): `**54** mentions · **4** variants` + flex spacer + **Keyterm 삭제 버튼** (danger variant, 26px, icon="trash", 텍스트 없음 — 아이콘만)
  - 숫자는 `var(--text-2)` 600 weight, 단위는 `var(--text-3)` 400. Middot `·` separator는 `var(--border-strong)` 색.

**Body (padding 18px 20px):**
- **"VARIANTS"** 섹션 제목 (10.5px, 600, UPPERCASE, letter-spacing 0.4, `var(--text-3)`)
- 짧은 설명 텍스트 (12px, `var(--text-3)`, line-height 1.5):
  > "Forms this keyterm may be misheard as — automatically replaced during transcription."
- **Variant chips** (flex-wrap, gap 6px):
  - 각 chip: `var(--chip-bg)` 배경, `var(--chip-fg)` 텍스트, 10.5px, 600 weight, `padding: 4px 8px`, radius 5px
  - AI-made variant는 **앞에 `✦` 글리프** (`var(--accent)` 컬러) + 배경 tint
  - 각 chip 우측에 작은 `×` 삭제 버튼
- **VariantInput** — chips 흐름에 이어서 `+ Variant 추가…` placeholder 버튼. 클릭 시 inline input으로 전환, Enter로 추가.

**Empty state**: variants 없을 때 dashed border 박스에 "아직 variant가 없습니다."

### 6) New Keyterm Modal

`+ Keyterm 추가` 클릭 시 열림. 중앙 모달:

- 제목: "새 Keyterm 추가"
- Input 1: Keyterm (정답 형태)
- Input 2: Initial variants (comma-separated; 선택)
- Action: Cancel / Add
- Overlay: `rgba(0,0,0,0.45)` + backdrop blur

---

## Interactions & Behavior

| Trigger | Behavior |
|---|---|
| Row 클릭 | 우측 드로어 열림 (또는 이미 열려있으면 내용 교체). 클릭한 row에 active 스타일 적용. |
| 드로어 X 버튼 | 드로어 닫힘. `activeId = null`. |
| 드로어 keyterm 제목 클릭 | contentEditable → 텍스트 편집, blur 시 저장. |
| Variant chip × 버튼 | 해당 variant 즉시 제거 (optimistic). |
| Variant 추가 input Enter | 해당 keyterm의 variants 배열에 push, 입력 필드 초기화. Duplicate는 무시. |
| 필터 pill 클릭 | 리스트 필터링 (전체 / AI 추가 / Manual). state 이름: `filter`. |
| 검색 input | 실시간 필터링. keyterm name + variants 텍스트 매칭 (case-insensitive). |
| 정렬 변경 | `sort` state: `freq`(default, desc) / `recent` / `alpha`. |
| 삭제 버튼 | confirm 없이 즉시 삭제 (mockup 기준). 실제 앱에서는 confirm dialog 권장. |
| + Keyterm 추가 | 모달 오픈, submit 시 `items` 리스트 최상단에 추가. |

**Transitions**:
- 드로어 슬라이드인: `transform: translateX()` 200ms ease-out — 지금 mockup은 React 조건부 렌더링이지만 실제 구현에서는 CSS transition 넣으세요.
- Row hover: `background 120ms ease`
- Button hover: 배경 변화 120ms

---

## State Management

최소 state (mockup 기준):

```ts
items: Keyterm[]          // 전체 keyterm 리스트
query: string             // 검색어
filter: 'all' | 'ai' | 'manual'
sort: 'freq' | 'recent' | 'alpha'
activeId: string | null   // 드로어에 띄울 keyterm id
showNewModal: boolean
```

**데이터 모델:**

```ts
type Source = 'manual' | 'brief' | 'interview-ai' | 'doc-ai' | 'question-ai';

type Variant = {
  id: string;
  text: string;
  ai?: boolean;        // AI가 묶어준 variant면 true
};

type Keyterm = {
  id: string;
  keyterm: string;     // canonical form
  rank: number;        // frequency desc 기준 순위 (1-based)
  frequency: number;   // 누적 등장 횟수
  variants: Variant[];
  aiVariantCount: number;  // variants.filter(v => v.ai).length
  source: Source;
  aiCreated: boolean;  // keyterm 자체가 AI 생성인지
  injected: boolean;   // STT에 주입 중인지 (상위 50개)
  updatedAt: string;   // 상대시간 표현 ("2h ago")
};
```

전체 mock 데이터는 `src/keyterms-data.jsx`의 `KT_KEYTERMS` 배열 참고.

**API contract (개발자 재량)**:
- `GET /projects/:id/keyterms` → `Keyterm[]`
- `POST /projects/:id/keyterms` → create
- `PATCH /keyterms/:id` → update (name, variants)
- `DELETE /keyterms/:id`
- Variants 편집 시 `PATCH /keyterms/:id/variants` 또는 전체 keyterm PATCH 중 선택.

---

## Components

### 기존 컴포넌트로 대체할 것

| Mockup | Tailwind/shadcn 대체 제안 |
|---|---|
| `<Btn variant="solid">` | `<Button>` primary |
| `<Btn variant="ghost">` | `<Button variant="ghost">` |
| `<Btn variant="danger">` | `<Button variant="destructive">` |
| `<Icon name="x">` 등 | `lucide-react` (이미 쓰는 아이콘 라이브러리 있으면 그걸로) |
| Modal | 기존 Dialog 컴포넌트 |
| Drawer | 기존 Sheet/Drawer 컴포넌트 (우측 고정, 데스크탑은 persistent) |

### 새로 만들 것

- **`<VariantChip>`**: AI 뱃지 + 삭제 X. 기존 Chip/Badge 컴포넌트로 wrap 가능.
- **`<VariantInput>`**: chip 흐름에 섞이는 inline input. blur 시 placeholder 상태로, Enter 시 submit.
- **`<FreqMeter>`**: 숫자 + 가로 막대. 단순하므로 inline JSX.
- **`<SourceBadge>`**: source별 작은 pill (monochrome for manual, tinted for AI).

---

## Responsive Behavior

이 mockup은 **데스크탑 전용 (≥1240px)**으로 설계되었습니다. Mobile/태블릿 대응은 이 핸드오프 범위 밖.

좁은 폭에서는:
- 드로어를 full-screen overlay로 전환 (지금은 persistent right column)
- 필터 pill + 정렬을 wrap 또는 아이콘 버튼으로 축약
- 테이블 컬럼 중 `Updated`, `Variants count` 숨김 고려

---

## Assets

이 페이지는 **이미지/일러스트 자산 없음**. 모든 아이콘은 `primitives.jsx` 내부 inline SVG (stroke-based, 24×24 viewBox).

실제 구현에서는 `lucide-react` 등의 icon library로 치환 권장:
- `x` → `X`
- `trash` → `Trash2`
- `plus` → `Plus`
- `search` → `Search`
- `sort` → `ArrowUpDown`
- `sparkles` → `Sparkles`
- `chevron-down` → `ChevronDown`

---

## Implementation Checklist (권장 순서)

1. Design tokens를 Tailwind config에 매핑 (`colors.accent`, `colors.surface`, `colors.surface-2`, ...). OKLCH를 그대로 쓰면 Tailwind v3.3+ / v4에서 지원.
2. Page shell (sidebar + topbar) 연결 — 이미 있으면 스킵.
3. `KeytermsPage` container 스캐폴딩 (header + toolbar + table + drawer).
4. Mock data로 table row 렌더링 → Frequency meter, source badge, opacity waterline.
5. Row 클릭 → Drawer 열기 + 내용 교체.
6. Drawer의 variant chip 추가/삭제 (optimistic local state).
7. Filter / search / sort 로직.
8. "+ Keyterm 추가" 모달.
9. 실제 API 연결 + loading/error state.
10. A11y 체크: keyboard nav (row에 focus, Enter로 drawer 열기), drawer trap focus, ESC로 닫기, aria-label.

---

## Questions / Ambiguities

아래는 디자인에서 명시되지 않아 개발 시 결정 필요한 항목:

- **삭제 확인**: mockup은 즉시 삭제. 프로덕션에서는 confirm dialog 필요?
- **Drawer 상태 URL 반영**: `?keyterm=<id>` query param으로 딥링크 지원?
- **Variant 수 상한**: keyterm당 variant 개수 제한 있나?
- **동시 편집**: 여러 리서처가 같은 keyterm 편집하면? (optimistic / realtime / lock)
- **Undo**: 삭제 후 undo toast?
- **Bulk import**: 다수 keyterm을 CSV 등으로 한번에 추가?

위 항목은 디자이너/PM과 다시 확인.
