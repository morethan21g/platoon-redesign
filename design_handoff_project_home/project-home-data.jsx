// Sample data for Project Home variations
// Scenario: the user is inside "Project Meridian · Market Entry"
// A mid-stage engagement, 8 interviews done, 4 planned, draft report in flight.

const PH_PROJECT = {
  name: 'Project Meridian',
  client: 'Logistics Co.',
  stream: 'Korea Market Entry',
  phase: 'Phase 2 of 3 · Hypothesis validation',
  weekNow: 4,
  weekTotal: 8,
  interviews: { done: 8, planned: 4 },
  lead: 'Partner · 이상훈',
  team: [
    { name: '우준희', role: 'EM', initials: 'JW' },
    { name: '김주원', role: 'Associate', initials: 'JK' },
    { name: '이상훈', role: 'Partner', initials: 'SL' },
  ],
};

// Research questions. Each has a list of answers, one per interview that touched it.
// Each answer carries BOTH a direct quote and a summarized version —
// the UI picks which to render.
// `stance`: aligns | nuances | contradicts — lets us surface convergence without a %.
const PH_QUESTIONS = [
  {
    id: 'q1',
    text: '한국 물류 시장에서 수익이 발생하는 진짜 구간은 어디인가?',
    tags: ['middle-mile', '수익구조'],
    synthesis: {
      answer: '수익의 중심은 미들마일. 라스트마일은 지역 밀도가 임계점을 넘거나 D2C 비중이 큰 경우에만 수익 구간으로 전환됨. 순서는 미들마일 먼저, 라스트마일을 붙이는 쪽이 안정적.',
      updated: '2h ago',
      version: 3,
      changelog: [
        { when: '2h ago', note: 'CSO A사 인터뷰 반영 — "3년 내 못 잡으면 손실" 근거 보강', interviewId: 'i1' },
        { when: 'Last week', note: 'E이커머스 인터뷰로 D2C 예외 조건 추가됨', interviewId: 'i7' },
        { when: '3 days ago', note: '前 COO D사 인터뷰로 "순서" 프레이밍 도입', interviewId: 'i6' },
      ],
    },
    answers: [
      {
        interviewId: 'i1',
        source: 'CSO, 글로벌 물류 플랫폼 A사',
        when: 'Today',
        stance: 'aligns',
        quote: '수익은 라스트마일이 아니라 미들마일에서 납니다. 3년 안에 못 잡으면 손실로 전환돼요.',
        summary: '수익은 미들마일 집중. 라스트마일만 파면 3년 내 손익 악화 가능성.',
      },
      {
        interviewId: 'i3',
        source: 'VP of Operations, 경쟁사 B',
        when: 'Yesterday',
        stance: 'aligns',
        quote: '미들마일 운영 효율이 20% 개선되면 전체 마진이 달라집니다. 거기가 레버리지예요.',
        summary: '미들마일 효율이 전체 마진의 주요 레버. 20% 개선 시 유의미한 변화.',
      },
      {
        interviewId: 'i4',
        source: '산업운영본부장, C그룹',
        when: '2 days ago',
        stance: 'nuances',
        quote: '라스트마일에서도 수익 나는 포지션이 있어요. 지역 밀도가 임계점 넘으면 얘기가 달라집니다.',
        summary: '지역 밀도가 임계점을 넘으면 라스트마일도 수익 구간. 케이스별 차이 존재.',
      },
      {
        interviewId: 'i6',
        source: '前 COO, 국내 3PL D사',
        when: '3 days ago',
        stance: 'aligns',
        quote: '우리는 미들마일 네트워크를 먼저 잡고 라스트마일을 붙였어요. 반대로 가면 출혈만 커집니다.',
        summary: '미들마일 먼저, 라스트마일 나중. 순서 뒤집히면 손실 누적.',
      },
      {
        interviewId: 'i7',
        source: 'Head of Strategy, E이커머스',
        when: 'Last week',
        stance: 'contradicts',
        quote: '미들마일 논리는 B2B에만 맞습니다. D2C 물량 비중이 크면 라스트마일이 진짜 싸움터예요.',
        summary: 'B2B 중심일 땐 미들마일이 맞지만 D2C 비중이 크면 라스트마일이 핵심.',
      },
    ],
  },
  {
    id: 'q2',
    text: '자동화/로보틱스 투자의 ROI 타임라인은 실제로 어떻게 되는가?',
    tags: ['자동화', 'ROI', 'Capex'],
    synthesis: {
      answer: '일반적 2년차 손익분기가 기준선. 다만 최근 설치 사례는 1.5년으로 단축되는 추세, 실제 타임라인은 기술보다 조직 수용도에 따라 ±6개월 진폭.',
      updated: '4d ago',
      version: 2,
      changelog: [
        { when: '4 days ago', note: 'F사 Director 인터뷰로 "1.5년 최신 사례" 근거 추가', interviewId: 'i8' },
        { when: '2 days ago', note: 'C그룹 인터뷰로 "조직 수용도 ±6개월" 단서 추가', interviewId: 'i4' },
      ],
    },
    answers: [
      {
        interviewId: 'i3',
        source: 'VP of Operations, 경쟁사 B',
        when: 'Yesterday',
        stance: 'aligns',
        quote: 'ROI는 2년차에 포지티브로 전환되고 1년차엔 비용만 늘어요. 경영진 커밋이 안 되면 못 버팁니다.',
        summary: '2년차 손익분기. 1년차는 비용 증가 구간이라 경영진 인내력이 전제.',
      },
      {
        interviewId: 'i4',
        source: '산업운영본부장, C그룹',
        when: '2 days ago',
        stance: 'nuances',
        quote: '기술보다 조직 저항이 훨씬 큰 변수였어요. 2년차 ROI는 현장 수용도에 따라 ±6개월.',
        summary: '조직 저항이 바인딩 컨스트레인트. 타임라인은 현장 수용도에 따라 ±6개월.',
      },
      {
        interviewId: 'i8',
        source: 'Director, 로보틱스 솔루션 F사',
        when: '4 days ago',
        stance: 'contradicts',
        quote: '요즘은 1.5년이면 ROI 나옵니다. 2년이라는 건 5년 전 데이터예요.',
        summary: '최근 설치 기준 1.5년 ROI. 2년은 구세대 사례.',
      },
    ],
  },
  {
    id: 'q3',
    text: '경쟁사가 시장 진입 시 처음 6개월에 어떤 실수를 하는가?',
    tags: ['진입전략', 'Change Mgmt'],
    synthesis: {
      answer: '공통 패턴: 기술/네트워크 확장에 과투자, 조직 관리·품질 지표에 과소투자. 조직 저항이 바인딩 컨스트레인트.',
      updated: '2d ago',
      version: 1,
      changelog: [
        { when: '2 days ago', note: 'C그룹 인터뷰로 첫 초안 작성', interviewId: 'i4' },
        { when: '3 days ago', note: 'D사 前 COO 인터뷰로 "품질 관리 누락" 패턴 보강', interviewId: 'i6' },
      ],
    },
    answers: [
      {
        interviewId: 'i4',
        source: '산업운영본부장, C그룹',
        when: '2 days ago',
        stance: 'aligns',
        quote: '조직 저항이 바인딩 컨스트레인트였지 기술이 아니었어요. 다들 기술만 보느라 사람 관리가 뒤로 밀려요.',
        summary: '기술 과투자 / 조직 관리 과소투자. 흔한 초기 실수 패턴.',
      },
      {
        interviewId: 'i6',
        source: '前 COO, 국내 3PL D사',
        when: '3 days ago',
        stance: 'aligns',
        quote: '초반 6개월은 네트워크 확장에만 몰두해서 품질 관리를 놓치는 경우가 대부분입니다.',
        summary: '네트워크 확장 우선으로 품질 지표를 놓침. 재작업 비용 누적.',
      },
    ],
  },
  {
    id: 'q4',
    text: '라스트마일 파트너 네트워크를 어떤 속도로 구축해야 하는가?',
    tags: ['파트너십', '네트워크'],
    synthesis: {
      answer: '비전속 계약으로 주요 3사와 시작 → 지역별 밀도가 차면 전속 전환. 단계적 접근이 단일 답. (근거 1건, 추가 인터뷰 필요)',
      updated: 'Last week',
      version: 1,
      changelog: [
        { when: 'Last week', note: 'E이커머스 Head of Strategy 인터뷰로 초안 작성', interviewId: 'i7' },
      ],
    },
    answers: [
      {
        interviewId: 'i7',
        source: 'Head of Strategy, E이커머스',
        when: 'Last week',
        stance: 'aligns',
        quote: '주요 3사와 비전속 계약으로 먼저 시작하고, 밀도가 찬 지역부터 전속 전환을 검토하세요.',
        summary: '비전속 → 지역별 밀도 충족 후 전속 전환. 단계적 접근.',
      },
    ],
  },
  {
    id: 'q5',
    text: '클라이언트 내부 우선순위는 매출인가, 마진인가, 점유율인가?',
    tags: ['클라이언트', '우선순위'],
    answers: [],
    coverage: [
      { interviewId: 'i2', status: 'mentioned', note: '"Q3 readout" 일정 얘기는 나왔지만 우선순위 자체는 합의 안 됨' },
      { interviewId: 'i4', status: 'mentioned', note: '클라이언트 사이드는 마진 중심으로 본다는 추정만 언급' },
      { interviewId: 'i1', status: 'not-discussed' },
      { interviewId: 'i3', status: 'not-discussed' },
      { interviewId: 'i6', status: 'not-discussed' },
      { interviewId: 'i7', status: 'not-discussed' },
      { interviewId: 'i8', status: 'not-discussed' },
    ],
  },
  {
    id: 'q6',
    text: '규제 리스크(택배법 개정 등)가 진입 타이밍에 미치는 영향은?',
    tags: ['규제', 'Timing'],
    answers: [],
    coverage: [
      { interviewId: 'i4', status: 'mentioned', note: '택배법 얘기는 짧게 나왔으나 진입 타이밍 영향까지는 언급 없음' },
      { interviewId: 'i1', status: 'not-discussed' },
      { interviewId: 'i2', status: 'not-discussed' },
      { interviewId: 'i3', status: 'not-discussed' },
      { interviewId: 'i6', status: 'not-discussed' },
      { interviewId: 'i7', status: 'not-discussed' },
      { interviewId: 'i8', status: 'not-discussed' },
    ],
  },
];

// Recent interviews specific to this project (subset)
const PH_RECENT_INTERVIEWS = [
  {
    id: 'i1',
    title: 'CSO, 글로벌 물류 플랫폼 A사',
    kind: 'Expert',
    when: 'Today 14:30',
    duration: '1h 02m',
    summary: '미들마일이 수익의 중심이며, 3년 내 장악하지 못하면 손실로 전환된다는 관점을 강하게 공유.',
    answered: ['q1'],
    processing: false,
  },
  {
    id: 'i2',
    title: '클라이언트 Steering Committee',
    kind: 'Client',
    when: 'Today 09:00',
    duration: '1h 45m',
    summary: 'Phase 1 deliverables를 Q3까지 마무리해 10월 Board readout에 맞춰야 한다는 일정 합의.',
    answered: [],
    processing: true,
  },
  {
    id: 'i3',
    title: 'VP of Operations, 경쟁사 B',
    kind: 'Expert',
    when: 'Yesterday',
    duration: '54m',
    summary: '자동화 ROI는 2년차에 포지티브로 전환되며, 1년차에는 비용만 증가한다는 경험 공유.',
    answered: ['q1', 'q2'],
    processing: false,
  },
  {
    id: 'i4',
    title: '산업운영본부장, C그룹',
    kind: 'Expert',
    when: '2 days ago',
    duration: '1h 18m',
    summary: '기술보다 조직 저항이 바인딩 컨스트레인트였으며, 체인지 매니지먼트가 핵심 변수였음을 강조.',
    answered: ['q1', 'q2', 'q3'],
    processing: false,
  },
  {
    id: 'i5',
    title: 'Partner 주간 Sync',
    kind: 'General',
    when: '3 days ago',
    duration: '35m',
    summary: '데이터 리뷰 이후 Hypothesis 2를 드롭하고 미들마일 논지에 집중하기로 팀 합의.',
    answered: [],
    processing: false,
  },
];

// Executive report draft — section-by-section state
const PH_REPORT = {
  title: 'Market Entry Thesis — v0.3 Draft',
  updated: '2 hours ago',
  completeness: 0.55,
  sections: [
    { id: 'r1', title: 'Executive summary', status: 'drafted', sources: 2 },
    { id: 'r2', title: 'Where the margin actually sits', status: 'drafted', sources: 3 },
    { id: 'r3', title: 'Automation ROI timeline', status: 'drafting', sources: 2 },
    { id: 'r4', title: 'Competitive entry playbook', status: 'outline', sources: 1 },
    { id: 'r5', title: 'Client internal priorities', status: 'gap', sources: 0 },
    { id: 'r6', title: 'Regulatory risk', status: 'gap', sources: 0 },
  ],
};

// Activity feed (lightweight, single-user focus)
const PH_ACTIVITY = [
  { id: 'a1', kind: 'upload', text: 'CSO, 글로벌 물류 플랫폼 A사 업로드됨', when: '2h ago' },
  { id: 'a2', kind: 'insight', text: '"Middle-mile margin" 인용이 Executive Report에 추가됨', when: '2h ago' },
  { id: 'a3', kind: 'question', text: '질문 추가: "규제 리스크가 진입 타이밍에…"', when: '5h ago' },
  { id: 'a4', kind: 'report', text: 'Section 2 초안 작성 완료', when: 'Yesterday' },
  { id: 'a5', kind: 'upload', text: 'VP of Operations, 경쟁사 B 업로드됨', when: 'Yesterday' },
];

window.PH_PROJECT = PH_PROJECT;
window.PH_QUESTIONS = PH_QUESTIONS;
window.PH_RECENT_INTERVIEWS = PH_RECENT_INTERVIEWS;
window.PH_REPORT = PH_REPORT;
window.PH_ACTIVITY = PH_ACTIVITY;
