// Shared data for all redesign artboards

const SAMPLE_INTERVIEWS = [
  {
    id: 1,
    title: 'CSO, 글로벌 물류 플랫폼 A사',
    kind: 'Expert Interview',
    case: 'Project Meridian · Market Entry',
    duration: '1h 02m',
    when: 'Today 14:30',
    participants: ['이민호 CSO', '우준희', '김주원'],
    summary: 'Korean logistics margin sits in the middle mile, not last mile; missing it risks losses within 3 years.',
    tags: ['라스트마일', '수익구조', '경쟁사'],
    status: 'Ready',
  },
  {
    id: 2,
    title: '클라이언트 Steering Committee',
    kind: 'Client Meeting',
    case: 'Project Meridian · Market Entry',
    duration: '1h 45m',
    when: 'Today 09:00',
    participants: ['CFO', 'Partner', '우준희'],
    summary: 'Phase 1 deliverables must close by Q3 to meet the October board readout.',
    tags: ['일정', 'Phase 1', 'Deliverable'],
    status: 'Ready',
  },
  {
    id: 3,
    title: 'VP of Operations, 경쟁사 B',
    kind: 'Expert Interview',
    case: 'Project Atlas · Cost Diagnostic',
    duration: '54m',
    when: 'Yesterday',
    participants: ['Former VP Ops', '김주원'],
    summary: 'Automation ROI turns positive in year 2; year 1 only increases cost base.',
    tags: ['자동화', 'ROI', 'Capex'],
    status: 'Ready',
  },
  {
    id: 4,
    title: '산업운영본부장, C그룹',
    kind: 'Expert Interview',
    case: 'Project Atlas · Cost Diagnostic',
    duration: '1h 18m',
    when: '2 days ago',
    participants: ['본부장', '우준희'],
    summary: 'Org resistance outweighed tech hurdles; change management was the binding constraint.',
    tags: ['Change Mgmt', 'Org', 'PMO'],
    status: 'Ready',
  },
  {
    id: 5,
    title: 'Partner 주간 Sync',
    kind: 'General Meeting',
    case: 'Project Meridian · Market Entry',
    duration: '35m',
    when: '3 days ago',
    participants: ['Partner', 'EM', '우준희'],
    summary: 'Team agreed to drop Hypothesis 2 after the data review; refocus on middle-mile thesis.',
    tags: ['가설', 'Workplan'],
    status: 'Ready',
  },
];

const SAMPLE_CASES = [
  { id: 'meridian', name: 'Project Meridian', client: 'Logistics Co.', stream: 'Market Entry', interviews: 12, status: 'Week 4 of 8' },
  { id: 'atlas', name: 'Project Atlas', client: 'Retail Group', stream: 'Cost Diagnostic', interviews: 7, status: 'Week 2 of 6' },
];

const COMPETITOR_LOGOS = ['McKinsey', 'BCG', 'Bain', 'Strategy&', 'Roland Berger', 'Oliver Wyman'];

window.SAMPLE_INTERVIEWS = SAMPLE_INTERVIEWS;
window.SAMPLE_CASES = SAMPLE_CASES;
window.COMPETITOR_LOGOS = COMPETITOR_LOGOS;
