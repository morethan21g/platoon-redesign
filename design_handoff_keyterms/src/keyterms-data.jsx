// Keyterms & Variants — sample data for the Project Meridian scenario.
// Mix of Korean + English, multiple sources, varied frequency so the
// STT waterline (top 50) has something meaningful to show.

const KT_SOURCES = {
  manual:            { label: 'Manual',         short: 'Manual',  tone: 'neutral', ai: false },
  interview_title:   { label: 'Interview title',short: 'Title',   tone: 'violet',  ai: true  },
  questionnaire:     { label: 'Questionnaire',  short: 'Quest.',  tone: 'teal',    ai: true  },
  hypothesis:        { label: 'Hypothesis',     short: 'Hypo.',   tone: 'amber',   ai: true  },
  full_note:         { label: 'Full note',      short: 'Note',    tone: 'blue',    ai: true  },
};

const KT_VARIANT_SOURCES = {
  manual: { label: 'Manual', ai: false },
  llm:    { label: 'AI',     ai: true  },
};

// Helper: short id
const _kid = (n) => 'k' + String(n).padStart(3, '0');
const _vid = (n) => 'v' + String(n).padStart(3, '0');

// Ordered roughly by frequency — top ~50 get STT injection.
// We deliberately include >50 items so the waterline is visible.
const KT_KEYTERMS = [
  // ─── Top — high frequency, clearly injected
  { id: _kid(1),  keyterm: '미들마일',         source: 'hypothesis',      frequency: 84, variants: [
      { id: _vid(1),  variant: 'middle mile',     source: 'llm' },
      { id: _vid(2),  variant: '미들 마일',       source: 'manual' },
      { id: _vid(3),  variant: '미드마일',        source: 'llm' },
  ]},
  { id: _kid(2),  keyterm: '라스트마일',       source: 'hypothesis',      frequency: 71, variants: [
      { id: _vid(4),  variant: 'last mile',       source: 'llm' },
      { id: _vid(5),  variant: '라스트 마일',     source: 'manual' },
  ]},
  { id: _kid(3),  keyterm: 'Stripe Connect',   source: 'manual',          frequency: 58, variants: [
      { id: _vid(6),  variant: 'stripe connect',  source: 'manual' },
      { id: _vid(7),  variant: '스트라이프 커넥트', source: 'llm' },
      { id: _vid(8),  variant: 'strype connect',  source: 'llm' },
  ]},
  { id: _kid(4),  keyterm: 'Recall.ai',        source: 'manual',          frequency: 54, variants: [
      { id: _vid(9),  variant: 'recall AI',       source: 'manual' },
      { id: _vid(10), variant: 'recall.io',       source: 'llm' },
      { id: _vid(11), variant: 'recoil AI',       source: 'llm' },
      { id: _vid(12), variant: '리콜 AI',         source: 'manual' },
  ]},
  { id: _kid(5),  keyterm: 'ACH 정산',         source: 'questionnaire',   frequency: 49, variants: [
      { id: _vid(13), variant: 'ACH jungsan',     source: 'llm' },
      { id: _vid(14), variant: '에이씨에이치 정산', source: 'llm' },
  ]},
  { id: _kid(6),  keyterm: 'PG사',             source: 'full_note',       frequency: 47, variants: [
      { id: _vid(15), variant: 'PG사들',          source: 'llm' },
      { id: _vid(16), variant: '피지사',          source: 'llm' },
  ]},
  { id: _kid(7),  keyterm: 'Deepgram',         source: 'manual',          frequency: 44, variants: [
      { id: _vid(17), variant: 'deep gram',       source: 'llm' },
      { id: _vid(18), variant: '딥그램',          source: 'manual' },
  ]},
  { id: _kid(8),  keyterm: '미들마일 효율',    source: 'full_note',       frequency: 41, variants: [
      { id: _vid(19), variant: 'middle mile efficiency', source: 'llm' },
  ]},
  { id: _kid(9),  keyterm: 'nova-3',           source: 'manual',          frequency: 39, variants: [
      { id: _vid(20), variant: 'nova three',      source: 'llm' },
      { id: _vid(21), variant: 'Nova 3',          source: 'manual' },
  ]},
  { id: _kid(10), keyterm: 'nova-2',           source: 'manual',          frequency: 38, variants: [
      { id: _vid(22), variant: 'nova two',        source: 'llm' },
  ]},
  { id: _kid(11), keyterm: 'D2C',              source: 'hypothesis',      frequency: 36, variants: [
      { id: _vid(23), variant: 'D to C',          source: 'llm' },
      { id: _vid(24), variant: '디투씨',          source: 'llm' },
  ]},
  { id: _kid(12), keyterm: '3PL',              source: 'interview_title', frequency: 33, variants: [
      { id: _vid(25), variant: 'third PL',        source: 'llm' },
      { id: _vid(26), variant: '쓰리피엘',        source: 'manual' },
  ]},
  { id: _kid(13), keyterm: 'Capex',            source: 'questionnaire',   frequency: 31, variants: [
      { id: _vid(27), variant: 'cap ex',          source: 'llm' },
      { id: _vid(28), variant: '캐펙스',          source: 'llm' },
  ]},
  { id: _kid(14), keyterm: '수익 구조',        source: 'hypothesis',      frequency: 29, variants: [] },
  { id: _kid(15), keyterm: 'ROI 타임라인',     source: 'questionnaire',   frequency: 28, variants: [
      { id: _vid(29), variant: 'ROI timeline',    source: 'llm' },
  ]},
  { id: _kid(16), keyterm: 'Logistics Co.',    source: 'interview_title', frequency: 27, variants: [
      { id: _vid(30), variant: 'logistics company', source: 'llm' },
  ]},
  { id: _kid(17), keyterm: 'Meridian',         source: 'interview_title', frequency: 26, variants: [
      { id: _vid(31), variant: 'meridian',        source: 'llm' },
      { id: _vid(32), variant: '메리디안',        source: 'manual' },
  ]},
  { id: _kid(18), keyterm: '체인지 매니지먼트',source: 'full_note',       frequency: 24, variants: [
      { id: _vid(33), variant: 'change management', source: 'llm' },
      { id: _vid(34), variant: '체인지매니지먼트', source: 'llm' },
  ]},
  { id: _kid(19), keyterm: 'Steering Committee', source: 'interview_title', frequency: 23, variants: [
      { id: _vid(35), variant: 'steering comittee', source: 'llm' },
      { id: _vid(36), variant: '스티어링 커미티', source: 'manual' },
  ]},
  { id: _kid(20), keyterm: 'B2B SaaS',         source: 'manual',          frequency: 22, variants: [
      { id: _vid(37), variant: 'B to B SaaS',     source: 'llm' },
  ]},
  { id: _kid(21), keyterm: 'CSO',              source: 'interview_title', frequency: 21, variants: [] },
  { id: _kid(22), keyterm: 'VP of Operations', source: 'interview_title', frequency: 20, variants: [
      { id: _vid(38), variant: 'VP operations',   source: 'llm' },
  ]},
  { id: _kid(23), keyterm: '물류 플랫폼',      source: 'full_note',       frequency: 19, variants: [] },
  { id: _kid(24), keyterm: '바인딩 컨스트레인트', source: 'full_note',    frequency: 18, variants: [
      { id: _vid(39), variant: 'binding constraint', source: 'llm' },
  ]},
  { id: _kid(25), keyterm: 'Executive Report', source: 'manual',          frequency: 17, variants: [] },
  { id: _kid(26), keyterm: 'Hypothesis 2',     source: 'hypothesis',      frequency: 16, variants: [
      { id: _vid(40), variant: 'hypo 2',          source: 'llm' },
      { id: _vid(41), variant: 'H2',              source: 'manual' },
  ]},
  { id: _kid(27), keyterm: 'Q3',               source: 'full_note',       frequency: 15, variants: [] },
  { id: _kid(28), keyterm: 'Board readout',    source: 'full_note',       frequency: 15, variants: [
      { id: _vid(42), variant: 'board read-out', source: 'llm' },
  ]},
  { id: _kid(29), keyterm: '택배법',           source: 'questionnaire',   frequency: 14, variants: [
      { id: _vid(43), variant: '택배 법',         source: 'llm' },
  ]},
  { id: _kid(30), keyterm: 'Phase 2',          source: 'full_note',       frequency: 14, variants: [] },
  { id: _kid(31), keyterm: 'OKR',              source: 'manual',          frequency: 13, variants: [
      { id: _vid(44), variant: 'O K R',           source: 'llm' },
  ]},
  { id: _kid(32), keyterm: 'Go-to-market',     source: 'hypothesis',      frequency: 13, variants: [
      { id: _vid(45), variant: 'GTM',             source: 'manual' },
      { id: _vid(46), variant: 'go to market',    source: 'llm' },
  ]},
  { id: _kid(33), keyterm: 'LTV',              source: 'questionnaire',   frequency: 12, variants: [
      { id: _vid(47), variant: 'L T V',           source: 'llm' },
  ]},
  { id: _kid(34), keyterm: 'CAC',              source: 'questionnaire',   frequency: 12, variants: [] },
  { id: _kid(35), keyterm: 'Churn',            source: 'hypothesis',      frequency: 11, variants: [
      { id: _vid(48), variant: '처언',            source: 'llm' },
  ]},
  { id: _kid(36), keyterm: 'ARPU',             source: 'questionnaire',   frequency: 11, variants: [] },
  { id: _kid(37), keyterm: '손익분기',         source: 'full_note',       frequency: 10, variants: [
      { id: _vid(49), variant: 'break even',      source: 'llm' },
  ]},
  { id: _kid(38), keyterm: '라스트마일 파트너',source: 'hypothesis',      frequency: 10, variants: [] },
  { id: _kid(39), keyterm: '라스트마일 밀도',  source: 'full_note',       frequency: 9,  variants: [] },
  { id: _kid(40), keyterm: 'D사',              source: 'full_note',       frequency: 9,  variants: [
      { id: _vid(50), variant: 'D company',       source: 'llm' },
  ]},
  { id: _kid(41), keyterm: 'E이커머스',        source: 'interview_title', frequency: 8,  variants: [
      { id: _vid(51), variant: 'E ecommerce',     source: 'llm' },
      { id: _vid(52), variant: 'E-커머스',        source: 'llm' },
  ]},
  { id: _kid(42), keyterm: 'C그룹',            source: 'interview_title', frequency: 8,  variants: [] },
  { id: _kid(43), keyterm: 'B사',              source: 'interview_title', frequency: 8,  variants: [] },
  { id: _kid(44), keyterm: 'A사',              source: 'interview_title', frequency: 8,  variants: [] },
  { id: _kid(45), keyterm: 'F사',              source: 'interview_title', frequency: 7,  variants: [] },
  { id: _kid(46), keyterm: 'Automation ROI',   source: 'questionnaire',   frequency: 7,  variants: [
      { id: _vid(53), variant: '오토메이션 ROI',  source: 'llm' },
  ]},
  { id: _kid(47), keyterm: 'Operations Lead',  source: 'interview_title', frequency: 6,  variants: [] },
  { id: _kid(48), keyterm: 'Partner Sync',     source: 'full_note',       frequency: 6,  variants: [] },
  { id: _kid(49), keyterm: 'CTO Office',       source: 'full_note',       frequency: 6,  variants: [] },
  { id: _kid(50), keyterm: '로보틱스',         source: 'hypothesis',      frequency: 5,  variants: [
      { id: _vid(54), variant: 'robotics',        source: 'llm' },
  ]},

  // ─── Below waterline (not injected into STT)
  { id: _kid(51), keyterm: '자동화 투자',      source: 'hypothesis',      frequency: 5,  variants: [] },
  { id: _kid(52), keyterm: 'Warehouse Mgmt',   source: 'questionnaire',   frequency: 4,  variants: [
      { id: _vid(55), variant: 'WMS',             source: 'manual' },
  ]},
  { id: _kid(53), keyterm: 'Fleet',            source: 'full_note',       frequency: 3,  variants: [] },
  { id: _kid(54), keyterm: '지역 밀도',        source: 'full_note',       frequency: 3,  variants: [] },
  { id: _kid(55), keyterm: 'Steering',         source: 'full_note',       frequency: 2,  variants: [] },
  { id: _kid(56), keyterm: 'Logistics tech',   source: 'manual',          frequency: 2,  variants: [] },
  { id: _kid(57), keyterm: '규제 리스크',      source: 'questionnaire',   frequency: 1,  variants: [] },
  { id: _kid(58), keyterm: 'Korean STT',       source: 'manual',          frequency: 0,  variants: [] },
];

// Compute derived bits up-front so components can render without re-sorting.
KT_KEYTERMS.forEach((k, i) => {
  k.rank = i + 1;
  k.injected = i < 50;
  k.aiCreated = k.source !== 'manual';
  k.aiVariantCount = (k.variants || []).filter(v => v.source === 'llm').length;
});

const KT_STATS = {
  total: KT_KEYTERMS.length,
  injected: KT_KEYTERMS.filter(k => k.injected).length,
  injectionCap: 50,
  aiCreated: KT_KEYTERMS.filter(k => k.aiCreated).length,
  manualCreated: KT_KEYTERMS.filter(k => !k.aiCreated).length,
  totalVariants: KT_KEYTERMS.reduce((s, k) => s + (k.variants?.length || 0), 0),
  aiVariants: KT_KEYTERMS.reduce((s, k) => s + k.aiVariantCount, 0),
  zeroFreq: KT_KEYTERMS.filter(k => k.frequency === 0).length,
};

Object.assign(window, { KT_SOURCES, KT_VARIANT_SOURCES, KT_KEYTERMS, KT_STATS });
