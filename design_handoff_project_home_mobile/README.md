# Project Home — Mobile (iOS) 핸드오프

이 폴더는 모바일 Project Home 화면 한 개를 실제 코드로 구현하기 위한 핸드오프 패키지입니다. Claude Code(또는 사람 개발자)에게 이 폴더를 통째로 넘기고 아래 `PROMPT.md`를 그대로 붙여넣으면 됩니다.

---

## 무엇을 만드는가

iPhone(폭 ~402px)에 들어가는 단일 화면 — **Project Home (Mobile)**.

화면 구성(위→아래):
1. **Top bar (sticky)** — 뒤로가기 / 프로젝트 스위처(드롭다운) / 검색 아이콘
2. **Briefing card** — 프로젝트 아이덴티티(이름/클라이언트/스트림) + 메타 행(인터뷰 수 / 팀 아바타)
3. **Interviews 섹션**
   - 헤더(타이틀 + 카운트 + "All ›")
   - **Upload interview** CTA(점선 카드)
   - 가로 스냅 스크롤 레일 — 최근 인터뷰 카드 3개
4. **Project key questions 섹션**
   - 헤더(타이틀 + "+ Add" 버튼)
   - 질문 카드 리스트(하나의 surface 컨테이너 안에 stacked)
     - **답변된 질문(SynthCard)** — 인라인 답변 표시, 탭하면 contributing interviews 펼침, 우측 edit 버튼으로 답변 직접 편집
     - **미답변 질문(OpenQuestionCard)** — coverage 요약(예: "2 mentioned · 1 not discussed"), 탭하면 인터뷰별 coverage 상세
   - "+ Add" 누르면 **bottom sheet**가 올라와 새 질문 추가

(하단 탭바 없음 — 의도적으로 제거됨.)

---

## 파일 안내

레퍼런스 디자인은 React + Babel을 브라우저에서 직접 트랜스파일하는 형태의 프로토타입입니다. 빌드 시스템이 없는 단일 HTML로 동작합니다.

### 핵심(반드시 읽어야 함)

| 파일 | 역할 |
|---|---|
| `Project Home Mobile.html` | 엔트리. design canvas 안에 light/dark 두 개의 iOS frame을 배치 |
| `mobile-project-home.jsx` | **메인 화면 컴포넌트** (`MobileProjectHome`) — 탑바, briefing, interviews, key questions, bottom sheet, 모든 카드 컴포넌트 |
| `mobile-shared.jsx` | 공통 토큰/유틸 — `MIcon`(SVG 아이콘 세트), `MOBILE_TOKENS_LIGHT`, `MOBILE_TOP_INSET`, `MobileApp` 래퍼 등 |
| `mobile-home-themed.jsx` | `MobileAppThemed`(테마 토글 래퍼) + `MOBILE_TOKENS_DARK` 정의 |
| `project-home-data.jsx` | 더미 데이터 — `PH_PROJECT`, `PH_RECENT_INTERVIEWS`, `PH_QUESTIONS` |

### 보조(프레이밍/캔버스만)

| 파일 | 역할 |
|---|---|
| `ios-frame.jsx` | 디자인 시연용 iPhone 베젤 — 실제 앱에는 불필요 |
| `design-canvas.jsx` | light/dark 두 옵션을 나란히 보기 위한 캔버스 — 실제 앱에는 불필요 |

---

## 디자인 토큰

`mobile-shared.jsx` 상단의 `MOBILE_TOKENS_LIGHT`와 `mobile-home-themed.jsx`의 `MOBILE_TOKENS_DARK`가 단일 진실원천(SSOT)입니다. CSS 변수로 노출되는 키들:

```
--bg, --surface, --surface-2, --surface-3
--text, --text-2, --text-3
--border, --border-strong
--accent, --accent-2, --accent-soft
--warning, --success
--chip-bg, --chip-fg
```

프로토타입은 이 변수들을 inline `style`에 `var(--...)`로 그대로 사용합니다. 실제 구현 시 동일한 토큰명으로 옮기시면 됩니다(Tailwind든, CSS Modules든, styled-components든).

---

## 인터랙션 명세

- **탑바**: sticky (`top: MOBILE_TOP_INSET`). 프로젝트명 드롭다운(클릭 시 프로젝트 전환 — 이번 스코프 밖, 정적 placeholder OK).
- **Upload interview CTA**: 탭하면 업로드 플로우 — 이번 스코프 밖.
- **Recent interviews 레일**: 가로 스냅 스크롤(`scroll-snap-type: x mandatory`), 카드 폭 260px, 갭 10px, 좌우 16px 들여쓰기.
- **SynthCard (답변됨)**:
  - 카드 영역 탭 → contributing interviews 토글 expand
  - 우측 edit 버튼 탭 → textarea 인라인 편집 모드. Save 시 manual override(`savedAnswer` state). Cancel은 draft만 폐기.
  - 첫 카드는 기본 expanded (`defaultExpanded={i === 0}`).
- **OpenQuestionCard**: coverage가 있으면 탭하여 펼침. Coverage entry는 `mentioned` 또는 `not-discussed` 상태 + 선택적 note.
- **+ Add 버튼**: bottom sheet 올라옴(`@keyframes mphSheetUp` 슬라이드). textarea 자동 포커스(80ms delay), 제출 시 새 질문이 open question 리스트 최상단에 prepend되고 2.5초간 accent 배경으로 highlight.

---

## 데이터 모델 (참고)

`project-home-data.jsx`에 정의된 형태를 그대로 사용하시면 됩니다. 핵심만 요약:

```ts
PH_PROJECT = {
  name: string;
  client: string;
  stream: string;
  interviews: { done: number };
  team: { name: string; role: string; initials: string }[];
  // weekNow / weekTotal 필드는 사용하지 않음(UI에서 제거됨)
}

PH_RECENT_INTERVIEWS: {
  id: string;
  kind: string;            // chip 라벨
  title: string;
  summary: string;
  duration: string;        // ex "32 min"
  when: string;            // ex "2h ago"
  processing?: boolean;
}[]

PH_QUESTIONS: {
  id: string;
  text: string;
  tags?: string[];
  answers: {                       // 비어있으면 'open question'
    interviewId: string;
    source: string;
    when: string;
    summary: string;
  }[];
  synthesis?: { answer: string };  // 답변된 질문에만
  coverage?: {                     // open question에만
    interviewId: string;
    status: 'mentioned' | 'not-discussed';
    note?: string;
  }[];
}[]
```

---

## 스코프 밖

- 라우팅, 인증, 실제 백엔드 연동
- 프로젝트 스위처, 검색, Upload 플로우, "All" 페이지(인터뷰 전체 목록)
- 하단 탭바(이번 디자인에서는 제거됨)
- 데스크탑 버전(별도 핸드오프 — `design_handoff_project_home/`)
