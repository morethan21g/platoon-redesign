# Handoff: Platoon — Home (Level 1)

## Overview
Platoon Home은 컨설턴트가 인터뷰 녹음/스크립트를 업로드하고, 최근 프로젝트와 인터뷰를 빠르게 탐색하는 진입 화면입니다. 이 페이지는 다음 세 가지 핵심 영역으로 구성됩니다.

1. **상단바(Top Bar)** — 로고, 글로벌 검색, Upload interview CTA, 테마 토글, 설정, 사용자 아바타
2. **Upload Zone** — 드래그 앤 드롭 + 파일 선택. 활성 시 waveform과 색상으로 강한 "drop here" 시그널
3. **Recent projects / Recent interviews** — 최근 프로젝트(2열 카드, 펼치기/접기), 최근 인터뷰 리스트(미팅 종류 배지, Share 토글, Processing 상태)

## About the Design Files
이 번들에 포함된 파일들은 **HTML로 만든 디자인 레퍼런스**입니다. React + Babel(브라우저 트랜스파일) 기반으로 빠르게 의도된 모양과 동작을 보여주기 위한 **프로토타입**이며, 그대로 프로덕션에 가져다 쓰는 코드가 아닙니다.

해야 할 일은 이 HTML 디자인을 **타깃 코드베이스의 기존 환경**(예: Next.js + TypeScript + 디자인 시스템, 또는 사용 중인 다른 React/Vue/Native 스택)에서 **그 코드베이스의 패턴/라이브러리**를 따라 다시 구현하는 것입니다. 환경이 아직 없다면, 프로젝트에 가장 적합한 프레임워크를 선택해 구현하세요. 인라인 style, 글로벌 `Object.assign(window, ...)`, `<script type="text/babel">` 같은 프로토타입용 패턴은 그대로 옮길 필요가 없습니다.

## Fidelity
**High-fidelity (hifi).** 색상, 타이포, 간격, 인터랙션이 의도한 최종값에 가깝게 잡혀 있습니다. 픽셀 수준에서 가능한 한 동일하게 재현하되, 코드베이스의 디자인 토큰/컴포넌트 시스템이 이미 있다면 그것에 매핑해 사용하세요.

## Screens / Views

### 1) Top Bar
- **위치/크기**: `height: 56px`, `padding: 0 24px`, 하단 `1px solid var(--border)`
- **레이아웃**: `display: flex; align-items: center; gap: 16px`
- **요소(왼→오)**:
  - **PlatoonMark** — 로고(아이콘 20px) + "Platoon" 워드마크. `font-size: 15px; font-weight: 600; letter-spacing: -0.2`
  - **글로벌 검색 바** — `width: 360px; height: 30px; border-radius: 8px; background: var(--surface-2); border: 1px solid var(--border); padding: 0 10px`. 좌측에 search 아이콘(13px), placeholder 텍스트 "Search interviews, projects, keywords"(`font-size: 12.5px; color: var(--text-3)`), 우측에 `⌘K` 모노스페이스(`font-size: 10.5px`)
  - `flex: 1` 스페이서
  - **Upload interview** 버튼 — `Btn` solid + sm + plus 아이콘
  - **테마 토글 버튼** — 32×32, radius 8, transparent. 다크일 때 sun, 라이트일 때 moon 아이콘(15px stroke 1.8). hover 시 `background: var(--surface-2)`
  - **설정(gear)** ghost 버튼
  - **유저 아바타** — 28×28, radius 14, 그라디언트 `linear-gradient(135deg, var(--accent), var(--accent-2))`. 이니셜 "JW", `font-size: 11px; font-weight: 600`

### 2) Greeting + Upload Zone
- **컨테이너**: `max-width: 1100px; margin: 0 auto; padding: 40px 32px 80px`
- **인사말 H1**: "Good morning, Junhee." — `font-size: 26px; font-weight: 600; letter-spacing: -0.5; margin-bottom: 8px`
- **서브카피**: "Just wrapped an interview? Drop the recording below and we'll take it from there." — `font-size: 14px; color: var(--text-2); margin-bottom: 28px`
- **Upload Zone**:
  - `border: 1.5px dashed var(--border-strong)`, drag-over 시 `var(--accent)`
  - `background`: 평소 `var(--surface)`, drag-over 시 `var(--accent-soft)`
  - `border-radius: 14px; padding: 28px; margin-bottom: 44px`
  - `display: grid; grid-template-columns: 1fr auto; gap: 28px; align-items: center`
  - 좌측: **Waveform**(36개 막대, 결정론적 sine 패턴, `height: 28px`, gap 2.5px, drag-over 시 opacity 0.9 + accent 색) + 메인 카피("Drop a recording or transcript, or choose a file" / drag-over 시 "Drop to upload", `font-size: 16px; font-weight: 600`) + 메타 라인 (Audio · MP3, M4A, WAV, MP4 · up to 3 hours / Transcript · TXT, DOCX, PDF, `font-size: 12.5px; color: var(--text-3)`)
  - 우측: `Btn` solid lg + plus 아이콘 — "Choose file"
  - `transition: all 160ms ease; cursor: pointer`

### 3) Recent projects
- **헤더 행**: 좌 H2 "Recent projects" (`font-size: 17; font-weight: 600; letter-spacing: -0.3`). 우측에 두 개의 텍스트 버튼:
  - "+ New project" (plus 12px + 텍스트, `font-size: 12.5; color: var(--text-2)`)
  - 토글 버튼: 닫힘 시 `View all {N} active`, 열림 시 `Show fewer`. 우측에 chevron-down/up 아이콘
- **카드 그리드**: `display: grid; grid-template-columns: 1fr 1fr; gap: 14px`
- **Project Card**:
  - `background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; cursor: pointer`
  - 1행: grid 아이콘(14px) + `프로젝트명`(14px, 600) + `· {client}`(12px, var(--text-3)) ··· 우측에 status `Chip` (tone neutral, size xs)
  - 2행: stream 텍스트, `font-size: 12px; color: var(--text-2); margin-bottom: 12px`
  - 3행: `{interviews} interviews`, `font-size: 12px; color: var(--text-3)`. 숫자만 `var(--text)` 강조
- **펼침 영역**: grid-rows trick(`0fr` ↔ `1fr`, transition `320ms cubic-bezier(.2,.7,.3,1)`)으로 자연 높이 애니메이션. 펼친 뒤 우측 하단 "View archived projects →" 링크.
- 데이터: `redesign-data.jsx`의 `SAMPLE_CASES`(2개)가 기본 노출, 그 뒤로 추가 4개(`horizon`, `north`, `orbit`, `echo`). `closed`/`archived` 상태는 액티브 카운트에서 제외하고 펼침 영역에만 노출.

### 4) Recent interviews
- **헤더 행**: 좌 H2 "Recent interviews". 우측 필터 텍스트 그룹: All / My / Team / Shared with me. 활성은 `var(--text)` + `font-weight: 500`, 나머지는 `var(--text-3)`, `font-size: 12px; gap: 16px`
- **리스트 컨테이너**: `background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow: hidden`
- **리스트 행**: `padding: 16px 18px; display: grid; grid-template-columns: 1fr 260px; gap: 20px; align-items: center; border-bottom: 1px solid var(--border)` (마지막 행 제외). hover 시 `background: var(--surface-2)`(120ms ease).
- **좌측 컬럼**:
  - 1행: (Processing이면 `ProcessingDot` 7×7 accent + l1pulse 1.2s) + `iv.title`(14px, 600, letter-spacing -0.2) + `KindBadge` + `· {iv.case}`(11.5px, `var(--text-3)`)
  - 2행: `iv.summary`, `font-size: 12.5px; color: var(--text-2); line-height: 1.5`
- **우측 컬럼**: 세로 정렬, gap 8px
  - 1행: `{when} · {duration}`, `font-size: 11.5px; color: var(--text-3)`
  - 2행: `ShareToggle` (Private / Shared 토글, processing 중에도 동작)

## Components

### KindBadge
- 미팅 종류 별 색 토큰. `KIND_COLORS`에 light/dark 한 쌍씩.
  - **Expert Interview**: blue (dot/bg/fg)
  - **Client Meeting**: amber/gold
  - **General Meeting**: neutral slate
- 모양: `height: 22; padding: 0 9px; border-radius: 999; font-size: 11.5; font-weight: 500; letter-spacing: 0.1`
- 6×6 도트 + 라벨 텍스트.

### ShareToggle
- 버튼 형태(`button`). 두 가지 상태: `private` / `shared` (`processing` 상태일 때도 사용 가능).
- shared: `success` 톤 배경 + 테두리(`color-mix` 40% / 15%), share 아이콘
- private: 테두리 `var(--border-strong)`, 자물쇠 SVG, hover 시 `var(--surface-2)`
- 크기: `height: 26px; padding: 0 10px; font-size: 11.5; border-radius: 999`
- 클릭 시 `e.stopPropagation()` + 토글 콜백.

### ProcessingDot
- 7×7 원, `var(--accent)`, 애니메이션 `l1pulse` (1.2s, opacity 1↔0.35).

### Waveform
- 36개 막대, 결정론적 `Math.sin(i*1.3) + Math.sin(i*0.7+2)` 패턴 → 6~26px 높이.
- 막대: width 2px, gap 2.5px, radius 1px.
- active=true: accent 색상 + opacity 0.9 / false: `var(--text-3)` + opacity 0.35. transition 180ms.

### Btn (primitives.jsx)
- variants: `ghost | subtle | solid | outline | danger`
- sizes: `sm(h26)`, `md(h30)`, `lg(h36)` — 각각 padding/font-size/gap/radius 매핑 표 있음(소스 참조)
- icon / iconRight 슬롯, hover/active/disabled 상태.

### Chip (primitives.jsx)
- tones: `neutral | blue | green | amber`
- sizes: `xs(h18, fs10.5)`, `sm(h22, fs11.5)`. radius 999.

### Icon (primitives.jsx)
- 인라인 SVG 라이브러리. `home, users, mic, search, grid, chat, list, report, gear, download, edit, copy, share, plus, trash, clock, calendar, chevron-{right,left,down,up}, play, pause, skip-back, skip-fwd, volume, check, sidebar, sun, moon, kbd-cmd, tag, speaker, dot, more, link, mail, file-text, file-audio, x, sparkles, filter, sort, platoon` — 모두 24×24 viewBox, currentColor stroke.
- 코드베이스에 Lucide 등 아이콘 시스템이 있으면 그쪽에 매핑하세요.

### PlatoonMark
- 28×28 라운드 사각형(`rx: 6`)에 그라디언트(`var(--accent)` → `var(--accent-2)`) + 백색 "P" 글리프 + accent 컬러 도트.
- 워드마크 텍스트와 같이 노출.

## Interactions & Behavior
- **Upload zone**:
  - `dragover` → `dragOver=true` (테두리/배경 accent), `dragleave`/`drop` → false
  - 클릭 시 file picker 열기(현재 프로토타입은 미연결, 실제 구현에선 hidden `<input type="file" multiple accept="...">` 트리거)
  - 허용 포맷: 오디오 MP3/M4A/WAV/MP4 (≤3h), 텍스트 TXT/DOCX/PDF
- **Recent projects 펼치기**: `allProjectsOpen` 토글. closed/archived 항목은 펼친 뒤 보이는 영역의 하단 "View archived projects →" 링크로 이동.
- **Recent interviews 행 클릭**: 인터뷰 상세 페이지로 이동(processing 중에도 클릭 허용).
- **ShareToggle**: 행 클릭과 분리(`stopPropagation`). Private↔Shared 즉시 토글.
- **테마 토글**: 다크 ↔ 라이트. 토큰 전체 교체(`L1_TOKENS_DARK` / `L1_TOKENS_LIGHT`).
- **트랜지션**: 카드 hover/배경 120ms, 펼침 320ms cubic-bezier(.2,.7,.3,1), 업로드존 160ms, waveform 180ms.

## State Management
- `dragOver: boolean`
- `allProjectsOpen: boolean`
- `theme: 'dark' | 'light'`
- 인터뷰별 `status: 'private' | 'shared' | 'processing'` (서버에서 가져오는 항목)
- 데이터 페칭(실서비스):
  - `GET /me` → 사용자(인사말, 아바타 이니셜)
  - `GET /projects?recent=true&limit=N`
  - `GET /interviews?recent=true&limit=5`
  - `POST /interviews/upload` (multipart) → 업로드 후 행에 `processing` 상태로 추가
  - `PATCH /interviews/:id/share` → 토글

## Design Tokens

### Dark (`L1_TOKENS_DARK`)
| Token | Value |
|---|---|
| `--bg` | `oklch(16% 0.008 260)` |
| `--surface` | `oklch(19% 0.01 260)` |
| `--surface-2` | `oklch(22% 0.01 260)` |
| `--surface-3` | `oklch(26% 0.012 260)` |
| `--border` | `oklch(26% 0.01 260)` |
| `--border-strong` | `oklch(34% 0.012 260)` |
| `--text` | `oklch(95% 0.005 260)` |
| `--text-2` | `oklch(72% 0.008 260)` |
| `--text-3` | `oklch(55% 0.01 260)` |
| `--accent` | `oklch(65% 0.16 245)` |
| `--accent-2` | `oklch(70% 0.14 230)` |
| `--accent-hover` | `oklch(70% 0.16 245)` |
| `--accent-soft` | `color-mix(in oklch, var(--accent) 14%, transparent)` |
| `--success` | `oklch(72% 0.14 150)` |
| `--warning` | `oklch(78% 0.14 75)` |
| `--danger` | `oklch(68% 0.18 25)` |
| `--chip-bg` | `oklch(26% 0.012 260)` |
| `--chip-fg` | `oklch(78% 0.008 260)` |

### Light (`L1_TOKENS_LIGHT`)
| Token | Value |
|---|---|
| `--bg` | `oklch(98.5% 0.003 260)` |
| `--surface` | `#ffffff` |
| `--surface-2` | `oklch(96% 0.004 260)` |
| `--surface-3` | `oklch(93% 0.005 260)` |
| `--border` | `oklch(91% 0.005 260)` |
| `--border-strong` | `oklch(82% 0.006 260)` |
| `--text` | `oklch(20% 0.01 260)` |
| `--text-2` | `oklch(42% 0.008 260)` |
| `--text-3` | `oklch(58% 0.008 260)` |
| `--accent` | `oklch(52% 0.18 245)` |
| `--accent-2` | `oklch(58% 0.15 230)` |
| `--accent-hover` | `oklch(47% 0.18 245)` |
| `--accent-soft` | `color-mix(in oklch, var(--accent) 10%, transparent)` |
| `--success` | `oklch(55% 0.14 150)` |
| `--warning` | `oklch(62% 0.15 70)` |
| `--danger` | `oklch(55% 0.2 25)` |
| `--chip-bg` | `oklch(94% 0.005 260)` |
| `--chip-fg` | `oklch(35% 0.01 260)` |

### Typography
- Family stack: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif`
- Feature settings: `"cv11", "ss01"`, base `letter-spacing: -0.1`
- Scale 사용:
  - H1 26 / 600 / -0.5
  - H2 17 / 600 / -0.3
  - 카드 타이틀 14 / 600 / -0.2
  - 본문 14
  - 보조 12.5 / 12 / 11.5 / 11
  - 단축키 모노 10.5 (`ui-monospace, monospace`)

### Spacing / Radius / Other
- Radius: 7 / 8 / 9 / 12 / 14 / 999(pill)
- Container: `max-width: 1100; padding-block: 40 / 80; padding-inline: 32`
- Top bar height: 56
- Card padding: 16
- Upload zone padding: 28
- 트랜지션 듀레이션: 120 / 140 / 160 / 180 / 320 ms

## Assets
- 아이콘: 모두 인라인 SVG (`primitives.jsx > Icon`)
- 로고: 인라인 SVG (`PlatoonMark`)
- 외부 폰트/이미지 의존성 없음. (실제 구현 시 Pretendard / SF Pro Text는 OS/제품 환경에 맞게)

## Files
번들에 포함된 파일:

| File | Role |
|---|---|
| `Platoon Home.html` | Entry HTML — React + Babel 부트스트랩, 위 3개 jsx 파일 로드 후 `<L1Home/>` 렌더 |
| `level1-home.jsx` | Home 화면 본체. `L1Home` 컴포넌트 + `L1_TOKENS_*`, `Waveform`, `ProcessingDot`, `ShareToggle`, `KindBadge`, `KIND_COLORS` |
| `primitives.jsx` | 공유 토큰/아이콘/공통 컴포넌트 — `Icon`, `PlatoonMark`, `Btn`, `Chip`, `fmtTime`, `parseTs`, `useAudioPlayer` |
| `redesign-data.jsx` | 더미 데이터 — `SAMPLE_INTERVIEWS`, `SAMPLE_CASES`, `COMPETITOR_LOGOS` |

## Implementation Notes (권장)
- 인라인 `style={{ ... }}`은 데모용. 실제 구현 시에는 코드베이스의 styling 방식(CSS Modules / Tailwind / styled-components 등)으로 옮기고, 위의 토큰 표를 디자인 시스템 토큰에 매핑.
- `Object.assign(window, ...)` 패턴은 Babel-in-browser 환경의 멀티 스크립트 스코프 우회용. 실제 코드베이스에서는 ES module import/export로 대체.
- 미팅 종류는 string union type으로 정의 권장: `type MeetingKind = 'Expert Interview' | 'Client Meeting' | 'General Meeting'`.
- 인터뷰 status enum: `'private' | 'shared' | 'processing'`.
- 접근성: ShareToggle은 `aria-pressed`, 테마 버튼은 `aria-label`, KindBadge는 의미 있는 텍스트 그대로 노출되도록 권장. 키보드로 카드 행 클릭 가능하게 (`role="button" tabIndex={0}` + Enter/Space).
