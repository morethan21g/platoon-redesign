// Shared data for all variations
const INTERVIEW_LIST = [
  { id: 'i1', name: '0416 자산운영본부장', subtitle: '자산 경량화 및 운영 효율화에 대한...', type: 'Expert', segment: '자산운용', jobTitle: '본부장', company: '삼성SRA', network: 'Internal', cost: '—', createdBy: 'junhee woo', date: 'Apr 22, 11:28 AM', duration: '1:05:30', status: 'processed' },
  { id: 'i2', name: '0416 자산운영본부장', subtitle: '자산 경량화 및 운영 효율화에 대한...', type: 'Expert', segment: '자산운용', jobTitle: '본부장', company: '삼성SRA', network: 'Internal', cost: '—', createdBy: 'junhee woo', date: 'Apr 22, 11:03 AM', duration: '0:58:12', status: 'reprocessing' },
  { id: 'i3', name: '정민경1', subtitle: '2단계 가설 검증 프레임워크 논의', type: 'Expert', segment: '컨설팅', jobTitle: '시니어', company: 'BCG', network: 'External', cost: '$450', createdBy: 'junhee woo', date: 'Apr 22, 10:54 AM', duration: '0:42:08', status: 'processed', source: 'text' },
  { id: 'i4', name: '몽골_trimmed_2m6s', subtitle: '몽골 POS 인프라 현황 및 경쟁 구도', type: 'Expert', segment: '리테일', jobTitle: 'VP', company: 'MobiCom', network: 'External', cost: '$300', createdBy: 'junhee woo', date: 'Apr 20, 05:59 PM', duration: '0:02:06', status: 'processed' },
  { id: 'i5', name: 'trimmed_최승리님_5...', subtitle: 'BCG 컨설턴트의 전략 수립 경험과 인사이트', type: 'Expert', segment: '컨설팅', jobTitle: 'Principal', company: 'BCG', network: 'External', cost: '$520', createdBy: 'junhee woo', date: 'Apr 20, 05:47 PM', duration: '1:12:44', status: 'processed' },
  { id: 'i6', name: '0414 물류운영팀장', subtitle: '콜드체인 운영 효율화 방안 및 파트너사 관리', type: 'Expert', segment: '물류', jobTitle: '팀장', company: 'CJ대한통운', network: 'Internal', cost: '—', createdBy: 'junhee woo', date: 'Apr 14, 03:22 PM', duration: '0:48:30', status: 'processed', source: 'text' },
  { id: 'i7', name: '0412 리테일 CEO 인터뷰', subtitle: '오프라인 매장 디지털 전환 전략 논의', type: 'Expert', segment: '리테일', jobTitle: 'CEO', company: 'GS리테일', network: 'External', cost: '$680', createdBy: 'junhee woo', date: 'Apr 12, 09:15 AM', duration: '1:28:05', status: 'processed' },
];

// Interview detail data (the 0416 자산운영본부장 interview)
const INTERVIEW_DETAIL = {
  id: 'i1',
  title: '0416 자산운영본부장',
  subtitle: '자산 경량화 및 운영 효율화 중심의 성장 전략 수립을 위한 자산운영본부장의 주요 자산 현안 점검 및 신사업 제안',
  duration: '1:05:30',
  date: 'Apr 22, 2026',
  expert: { name: '김영수', role: '자산운영본부장', company: '삼성SRA' },
  breadcrumb: ['Default', '0416 자산운영본부장'],
  sections: [
    {
      id: 's1',
      title: '본부장 업무 범위',
      questions: [
        {
          q: '본부장님이 현재 총괄하시는 업무의 범위가 어떤 부분인가요?',
          ts: '00:30',
          bullets: [
            { text: '임대 공간의 매출 및 수익 관리: 신규 매출 파트인 임대 공간(별관, 지하 1–3층, 지하 씨씨 매장 포함)을 총괄하며, 고정적인 임대 매출과 수익을 발생시키고 관리함', ts: '00:57' },
            { text: '시설 관리 총괄 및 현업: 호텔과 임대 매장을 포함한 대규모 시설관리 사업장의 시설 관리를 담당하며, 소유한 건축물 전체를 관리함. 외부 N개 프로퍼티의 시설업도 합업을 진행함', ts: '00:57', refs: ['00:57', '02:51'] },
            { text: '기술 서비스 및 투자 계획 관리: 건축팀을 통해 캐펙스(CAPEX) 및 시설 투자 계획을 수립하고 내부 의사결정을 받아 집행하는 등 기술 서비스 업무를 관장함', ts: '02:02' },
          ],
        },
      ],
    },
    {
      id: 's2',
      title: '회사 성장 전략',
      questions: [
        {
          q: '회사가 앞으로 지금보다 2배 혹은 2.5배 이상의 크기로 성장해야 한다면, 그 속도감과 무게감을 고려할 때 어떤 방식으로 성장하는 것이 적절한가요?',
          ts: '03:53',
          bullets: [
            { text: '자산 가치 상승을 통한 장기 성장 추구: 호텔업은 단기 수익률이 낮으므로, 장기적으로는 지가 및 자산 가치 상승을 통한 캐피털 게인(Capital Gain)으로 성장하는 방향을 고려해야 함', ts: '04:34' },
            { text: '마이트 자산 중심의 네트워크 확장: 현재는 검증된 운영 역량을 바탕으로 마이트형 성격의 프로퍼티를 확장해 나가는 것이 바람직하며, 이는 본진(삼성동 OPCC)가 2040년 이후 미래가 불확실한 상황을 고려한 전략임', ts: '05:38', refs: ['05:38', '04:34', '00:57'] },
            { text: '거점 프로퍼티 중심의 단계적 성장: 핵심 거점 프로퍼티를 중심으로 네트워크처럼 연결된 라이트 자산을 계속 확장하여 규모를 키우다가, 2035년 이후 본진의 미래가 결정되면 추가적인 대규모 투자를 결정하는 단계적 성장 경로가 예상됨', ts: '05:38' },
          ],
        },
      ],
    },
    {
      id: 's3',
      title: '기존 자산 운영 및 개선',
      questions: [
        {
          q: '현재 보유한 세 가지 자산의 시설 관리, 임대 관리, 투자 관점에서 회사의 자산 가치, 수익성, 운영 용이성을 높이기 위해 개선이 필요하다고 생각하는 과제가 무엇인가요?',
          ts: '06:12',
          bullets: [
            { text: '내부 프로세스 및 R&R 정립: 조직 개편을 포함한 명확한 역할과 책임(R&R) 정립이 필요하며, 특히 투자 및 개선 활동에 대한 명확한 프로토콜이 부족하여 연내 수립을 목표로 하고 있음', ts: '07:45' },
            { text: '생산성 및 효율 개선: 시설 노후화와 비효율적인 공간 사용 형태로 인해 생산성이 낮지 않은 점이 문제로, 투자 금액을 고려하여 지속적인 내부 스터디를 통해 개선 방안을 모색 중임', ts: '08:53', refs: ['08:53', '02:02'] },
          ],
        },
        {
          q: '언급하신 생산성이 어떤 것을 의미하는지 구체적으로 설명해 줄 수 있을까요?',
          ts: '09:51',
          bullets: [
            { text: '생산성의 정의: 생산성이란 유사한 면적을 가진 경쟁 호텔(그랜드 인터, 웨스틴 등)과 비교했을 때의 단위 면적당 매출과 이익을 의미함', ts: '09:56' },
            { text: '생산성 향상 방안: 비용이 비교적 고정적이므로 매출 증대를 통한 생산성 향상이 핵심 과제이며, 이를 위해 객실 사이즈를 줄여 객실 수를 늘리는 방안이 검토되었음', ts: '10:56' },
          ],
        },
      ],
    },
  ],
  keySummary: [
    { title: '자산 포트폴리오 전략', text: '본진(삼성동 OPCC)의 2040년 이후 미래가 불확실한 상황에서, 검증된 운영 역량을 바탕으로 마이트형 성격의 프로퍼티를 네트워크처럼 확장해 나가는 단계적 성장 경로가 예상됨.' },
    { title: '성장 철학', text: '호텔업 단기 수익률의 한계를 인정하고, 지가 상승과 자산 가치 상승을 통한 캐피털 게인을 중심에 둔 장기 성장 전략이 제시됨.' },
    { title: '시급 과제', text: 'R&R 정립과 투자 프로토콜 부재가 가장 시급한 내부 과제로 꼽혔으며, 연내 수립을 목표로 하고 있음.' },
    { title: '생산성 벤치마크', text: '그랜드 인터콘티넨탈, 웨스틴 등 유사 면적 호텔 대비 단위 면적당 매출/이익을 지표로 삼고 있으며, 객실 다운사이징을 통한 객실 수 확대가 검토됨.' },
  ],
  transcript: [
    { speaker: 'Analyst', ts: '00:00', text: '진행 방향에 대해서 설명드린 것 같은데 개략적인 거는 전달드린 것 같고요. 그래서 사실 저희가 이번 주에 이에 인터뷰하고 그 논의드렸으니 들을 수 있는 거는 그냥 솔직히 말씀하셔도 되지 않을까 싶은 겁니다. 그래서 저희가 성장이라는 테마는 있는데 그 관점에서 그냥 본부장님 보시기에 중요하다 싶은 거 말씀해 주시면 될 것 같습니다.' },
    { speaker: 'Analyst', ts: '00:30', text: '추가적으로 어떻게 하면 좋을까라든가 바탕 라운지의 효과성을 찾을 수 있는 레버들 찾고 있는 게 두 번째입니다. 그래서 제가 좀 더 이렇게 논의를 드려내 질문을 확장하면 될 것 같습니다. 그런데 제가 좀 걱정 되지않게 하는 질문은 드리면 저희 본부장님 기억에서 게시는 답이 꼭 된 부분의 업무들을 총괄하고 계신다고 하셨는데 이해가 돼서 제기 이해하고 계시면 좋을 것 같습니다.' },
    { speaker: 'Expert', ts: '00:57', text: '일단 저희는 매출의 큰 파트를 처음 만들고 있는 임대 공간에 대한 스킬을 커버하고 있고 그 임대 공간 말씀 드리는 세트에 키지 이제 별관을 비롯해서 지하 3층 2층 그리고 이제 지하 씨씨 매장까지 그 부분에 대한 임대 고정적인 매출과 수익을 매년 내고 도입에 그 부분에 대한 매출을 수익이 발생하는 데 일단 관리를 하고 있고요.' },
    { speaker: 'Expert', ts: '02:02', text: '하는 이제 공간에 대한 전체적인 요 건축물은 저희가 소유이기 때문에 여기에 있는 시설들의 인원이 조금 더 많이 관리하고 있는 범위도 조금 더 크고요. 그래서 그 시설 관리에 대한 전체적인 업무 그리고 다른 두 개 프로젝트에 있는 시설이 설립되고 해당 합업을 같이 하고 있습니다.' },
    { speaker: 'Expert', ts: '02:51', text: '그래서 이제 거기는 임대 공간을 이제 수익과 매출 수익을 원 파트를 담당하고 있고 나머지 시설과 터비니 서비스를 관장하는 그 부분은 주로 비용을 집행하는 쪽에서 업무를 하고 있는 것 같습니다.' },
    { speaker: 'Analyst', ts: '03:09', text: '네 완전 잘 이해했습니다. 좀 더 질문을 드리자면 이제 질문이 이제 확장될 수 있으니까 편하게 좀 질문드리면 일단 저희가 이번에 과제하면 다니고 이제 앞으로도 회사가 5년 뒤에 성장을 해야 한다 확신을 해야 한다는 모토는 정해진 것 같은데.' },
    { speaker: 'Expert', ts: '03:53', text: '네 그 관점에서 우리가 그걸 어떻게 볼 것이냐 특히 이제 앞뒤로 이제 분 하시는 중이실 텐데 그거에 대해서 어떻게 저희가 자산에 대한 뷰를 가져가야 하는지 부여 점검할 수 있는 관점을 좀 저희 공략을 해서 포트폴리오를 함께 디벨롭하고.' },
    { speaker: 'Expert', ts: '04:34', text: '그러니까 호텔업은 단기적으로 봤을 때 수익률이 낮은 사업이라서 장기적으로는 지가 상승이나 자산 가치 상승을 통한 캐피털 게인으로 성장해야 한다고 생각합니다. 그런 관점에서 보면 지금 보유한 자산들을 그 자체로 수익화하려고 하기보다는 장기 보유 관점에서 가치를 키우는 쪽이 맞다고 봐요.' },
    { speaker: 'Analyst', ts: '05:38', text: '그러면 본부장님께서 생각하시는 마이트형 프로퍼티라는 건 구체적으로 어떤 성격을 가진 자산을 말씀하시는 건가요?' },
    { speaker: 'Expert', ts: '05:38', text: '저희가 지금 운영 중인 자산들처럼 본격적인 대형 호텔이나 복합시설이 아니라, 검증된 운영 모델을 좀 더 가볍게 적용할 수 있는 형태의 자산들이에요. 규모는 작지만 수익률이 비교적 안정적이고, 네트워크처럼 여러 개를 연결해서 관리할 수 있는 그런 포트폴리오를 생각하고 있습니다.' },
  ],
};

// Nav items
const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'expert-sourcing', label: 'Expert Sourcing', icon: 'users' },
  { id: 'interviews', label: 'Interviews', icon: 'mic', active: true },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'question-tracker', label: 'Question Tracker', icon: 'grid', badge: 'NEW' },
  { id: 'chat', label: 'Chat', icon: 'chat', badge: 'NEW' },
  { id: 'questionnaires', label: 'Questionnaires', icon: 'list' },
  { id: 'executive-report', label: 'Executive Report', icon: 'report', badge: 'NEW' },
  { id: 'project-settings', label: 'Project Settings', icon: 'gear' },
];

Object.assign(window, { INTERVIEW_LIST, INTERVIEW_DETAIL, NAV_ITEMS });
