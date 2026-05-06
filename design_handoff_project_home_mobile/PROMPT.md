# Claude Code 프롬프트 — Project Home (Mobile) 구현

아래 프롬프트를 Claude Code 세션에 그대로 붙여넣으세요. 이 폴더(`design_handoff_project_home_mobile/`) 전체를 함께 컨텍스트로 제공해 주세요.

---

당신은 이 모바일 화면(Project Home, iOS)을 우리 실제 앱 코드베이스에 구현하는 시니어 프론트엔드 엔지니어입니다.

## 1. 먼저 할 일

1. `README.md`를 끝까지 읽어 화면 구성, 인터랙션, 데이터 모델, 디자인 토큰을 파악합니다.
2. `Project Home Mobile.html`을 브라우저에서 한 번 열어 시각적으로 확인합니다(레퍼런스 비주얼).
3. `mobile-project-home.jsx`를 정독합니다 — 이게 **유일한 진실원천**입니다. 파일 안에 모든 카드 컴포넌트, sheet, 인터랙션 로직이 들어 있습니다.
4. `mobile-shared.jsx` (특히 `MOBILE_TOKENS_LIGHT`, `MIcon`)와 `mobile-home-themed.jsx`의 `MOBILE_TOKENS_DARK`를 확인해 토큰 셋과 아이콘 셋을 파악합니다.
5. `project-home-data.jsx`로 데이터 셰이프를 확인합니다(실제 API 응답을 이 셰이프에 맞춰 어댑터하면 됩니다).

## 2. 구현 방향

이 핸드오프 파일들은 **inline-style React + Babel-in-browser** 프로토타입입니다. 그대로 옮기지 말고, 우리 코드베이스의 컨벤션에 맞춰 다음과 같이 정리하세요:

- **컴포넌트 분리**: 한 파일에 들어 있는 컴포넌트들을 의미 단위로 쪼개세요.
  - `MobileProjectHome` (페이지)
  - `Briefing` / `InterviewsSection` / `InterviewRailCard` / `KeyQuestionsSection`
  - `SynthCard` / `OpenQuestionCard`
  - `AddQuestionSheet`
  - `Avatar`(deterministic hue)
- **스타일링**: 우리 코드베이스가 쓰는 시스템(Tailwind / CSS Modules / vanilla-extract / styled-components 등)으로 옮기세요. inline style 그대로 두지 마세요. **단, 토큰 이름과 값(예: `--surface`, `--accent`)은 그대로 유지**해 디자인과 매핑이 끊어지지 않게 해주세요.
- **아이콘**: `MIcon`의 SVG 셋이 우리 앱의 아이콘 라이브러리에 이미 있으면 거기로 매핑, 없으면 `mobile-shared.jsx`의 SVG path를 그대로 컴포넌트화해 옮기세요.
- **타입**: TS 프로젝트라면 `README.md` "데이터 모델" 섹션의 타입을 그대로 정의하세요.
- **다크 모드**: 토큰만 light/dark 두 셋으로 두고 `prefers-color-scheme` 또는 앱의 기존 테마 컨텍스트에 연결하세요.

## 3. 인터랙션 — 반드시 보존

- 탑바 sticky
- 인터뷰 가로 스냅 스크롤 (snap-type x mandatory, 카드 폭 260px, 좌우 16px 들여쓰기 정렬 — 다른 섹션과 맞춤)
- SynthCard 탭 → contributing interviews expand, edit 버튼 → 인라인 textarea 편집(저장 시 manual override)
- OpenQuestionCard 탭 → 인터뷰별 coverage 펼침
- "+ Add" → bottom sheet 슬라이드업(220ms cubic-bezier(.2,.7,.2,1)), 제출 시 새 질문이 open list 상단에 prepend + 2.5초간 accent 배경 highlight

## 4. 스코프 밖(이번 PR에서 만들지 마세요)

- 프로젝트 스위처 동작, 검색 페이지, "All" 인터뷰 페이지
- Upload interview 플로우
- 실제 백엔드 호출 — 일단 `project-home-data.jsx`를 mock/fixture로 두고 hook 한 군데(`useProjectHomeData()` 등)에 격리하세요. 추후 실 API로 교체하기 쉽게.
- 하단 탭바 — 이번 화면에는 의도적으로 없음

## 5. 산출물

- 컴포넌트 파일 트리(우리 컨벤션에 맞춰)
- 토큰/스타일 통합 결과
- mock 데이터 fixture
- 화면 한 컷 스토리북(또는 동등) — light, dark 두 변형
- 변경된 파일 요약 + 다음 단계(스코프 밖 항목 중 우선순위 추천)

## 6. 의문이 생기면

추측하지 말고 질문하세요. 특히:

- 우리 앱의 디자인 토큰 시스템과 이 핸드오프 토큰의 매핑
- 라우팅/네비게이션 패턴(뒤로가기 버튼 동작 포함)
- "Edit answer"가 만드는 manual override의 영속화 위치(서버 vs 로컬)
- 실시간 재합성(re-sync) 트리거 — 새 인터뷰 업로드 시 어떤 이벤트로 questions가 갱신되는가

작업을 시작하기 전에 **위 의문 중 답이 필요한 것들을 먼저 물어주세요.**
