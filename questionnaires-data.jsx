// Questionnaires sample data

const QUESTIONNAIRES = [
  {
    id: 'q1',
    name: '251216_MS 본부 Client interview_Transcript',
    createdAt: 'May 4, 12:03 PM',
    updatedAt: 'May 4, 12:03 PM',
    categories: 16,
    questions: 25,
    interviews: [
      { id: 'i1', name: '251216 MS 본부 Client interview_Transcript', date: 'May 4', duration: '1:42:18' },
    ],
    tree: [
      {
        id: 'c1', title: 'SoC 센터 현황에 대한 본부의 인식',
        subs: [
          { id: 's1', title: 'SoC 센터 역할 및 기능 정의', questions: [
            { id: 'qq1', text: '솔루션에서는 현재 LG전자 SoC 센터의 역할과 미션을 어떻게 정의하고 있는지' },
            { id: 'qq2', text: '현사 산업에서 자체 SoC 개발 조직을 보유하는 것이 산업의 일반적 특성이라고 생각하는지' },
          ]},
          { id: 's2', title: 'SoC 센터 매출 Breakdown', questions: [
            { id: 'qq3', text: '최근 3개년 SoC 센터의 TV 가전 SoC 등 주요 제품 매출/공급 Volume에 대략적 수치를 파악하고 있는지' },
          ]},
        ],
      },
      {
        id: 'c2', title: 'SoC 자체개발에 대한 내부 수요 확인',
        subs: [
          { id: 's3', title: '제품 차별화 및 기능 구현 관점', questions: [
            { id: 'qq4', text: 'TV 가전 제품에서 자체 SoC가 기능했다고 느끼는 기능/성능 요소는 무엇이며, 이것이 실제 완제품의 차별화 요인으로서 얼마나 유의미했던 것으로 보는지' },
            { id: 'qq5', text: '하드 기능의 구현에 있어 (HW 측면) 자체 SoC 개발이 어느 정도로 중요한 것으로 판단하고 있는지' },
          ]},
          { id: 's4', title: '외부 업체 구매 대비 경제성', questions: [
            { id: 'qq6', text: '외부 SoC 벤더 대비, SoC 센터에서 개발한 칩셋의 비용 수준은 어떻게 평가되고 있는지' },
            { id: 'qq7', text: '그러한 비용 수준의 차이가 발생하는 주된 원인은 무엇이라고 생각하는지' },
          ]},
          { id: 's5', title: '자체 SoC 개발의 전략적 역할', questions: [
            { id: 'qq8', text: '현사 차원의 시각, 제품 로드맵 관점에서, 가까이 SoC가 특정 기능이나 통제를 구현하기 위한 전략적 역할이 있다고 보는지' },
            { id: 'qq9', text: '외부 SoC를 구매하는 상황에도, 스펙 차원에서 강도 등 면지 현상의 가격 협상력 확보 차원에서나 내부 SoC 조사가 우호적인 것이 추후로 헤아려서 어디 가지를 수행할 수 있는지' },
          ]},
          { id: 's6', title: '외부 벤더 의존 리스크', questions: [
            { id: 'qq10', text: '1~2개 외부 벤더만 늘어나서만 TV SoC를 수급하는 구조가 되었을 때, 어떤 리스크가 발생할 수 있다고 보는지' },
          ]},
        ],
      },
      {
        id: 'c3', title: '본부가 인식하는 SoC 센터의 Custom SoC 개발 경쟁력',
        subs: [
          { id: 's7', title: '고객사에서 발굴 및 제안 역량', questions: [
            { id: 'qq11', text: '자체 SoC 센터의 입사 시점부터 시작된 프로젝트가 있었는지, 있다면 제안 내용의 안정도/타당성/적정 시점을 어디에 두고 봐야 어떻게 비추는지' },
            { id: 'qq12', text: '유구상한 정의식, Spec, 옵션화 수행 측면 시 결정 시간 제공 면에서 어느 정도 수준으로 보는지' },
          ]},
          { id: 's8', title: '설계/아키텍처/검증 역량', questions: [
            { id: 'qq13', text: '협업 과정에서, SoC 센터의 설계 역량 및 디자인/검증 역량 (즉 수준비)에 평가하는지 (구체적 강점 및 약점)' },
            { id: 'qq14', text: '폭기 리스폰 (대 Tape-out) 발생 빈도는 어떠하며 그 이유는 무엇으로 보는지' },
            { id: 'qq15', text: '랩터/디스플레이 코덱, UWB, NPU 등 특정 기능 IP Block에서 결정된 강점 또는 가능 과제가 있었는지' },
          ]},
          { id: 's9', title: '파운드리 협업 수준 및 관리 역량', questions: [
            { id: 'qq16', text: 'TSMC 등 파운드리와의 협업 측면에서, 사양 상의 리스크 사전 예측 및 대응 수준은 어떻다 보는지' },
          ]},
          { id: 's10', title: '평형 운수, 프로젝트 딜리버리', questions: [
            { id: 'qq17', text: '평형 운수 측면에서 SoC 프로젝트가 지연된 특정한 어려움 / 차원 요인이 있었다면 어떤 부분인지' },
            { id: 'qq18', text: '같은 프로젝트 시 PM/리더의 상위에서 조사적 역할 분배 및 의사결정 구조는 적절했다고 보는지' },
          ]},
          { id: 's11', title: '고객 커뮤니케이션/협업 발신 역량', questions: [
            { id: 'qq19', text: '협업 과정의 의사결정/진행 상황을 어떻게 공유하는지' },
            { id: 'qq20', text: '문서화의 적절성과 영업 시점은 어떠한지' },
          ]},
        ],
      },
    ],
  },
  {
    id: 'q2',
    name: 'Logistics Industry — Discovery v2',
    createdAt: 'Apr 28, 9:41 AM',
    updatedAt: 'May 1, 4:12 PM',
    categories: 8,
    questions: 14,
    interviews: [
      { id: 'i2', name: '0428 자산운영 본부장', date: 'Apr 28', duration: '1:05:30' },
      { id: 'i3', name: '0501 SCM Lead', date: 'May 1', duration: '52:14' },
    ],
    tree: [
      {
        id: 'c1', title: '자산 운영 효율화',
        subs: [
          { id: 's1', title: '현재 자산 활용 현황', questions: [
            { id: 'qq1', text: '현재 보유 자산의 가동률은 어느 정도인가요?' },
            { id: 'qq2', text: '비효율 구간이 가장 큰 영역은?' },
          ]},
          { id: 's2', title: '자산 경량화 전략', questions: [
            { id: 'qq3', text: '경량화를 위한 대안으로 검토 중인 옵션이 있나요?' },
          ]},
        ],
      },
      {
        id: 'c2', title: '운영 자동화',
        subs: [
          { id: 's3', title: '현재 자동화 수준', questions: [
            { id: 'qq4', text: '현재 도입한 자동화 도구는 어떤 것들이 있나요?' },
            { id: 'qq5', text: '도입 이후 효과는 어떠셨나요?' },
          ]},
        ],
      },
    ],
  },
  {
    id: 'q3',
    name: 'Cold Chain — Cost Structure',
    createdAt: 'Mar 14, 2:48 PM',
    updatedAt: 'Mar 18, 11:00 AM',
    categories: 5,
    questions: 9,
    interviews: [],
    tree: [
      {
        id: 'c1', title: '콜드체인 비용 구조',
        subs: [
          { id: 's1', title: '주요 비용 항목', questions: [
            { id: 'qq1', text: '냉장/냉동 운송에서 가장 큰 비용 항목은 무엇인가요?' },
            { id: 'qq2', text: '계절성에 따른 비용 변동은 어느 정도인가요?' },
          ]},
        ],
      },
    ],
  },
];

// Sample answers indexed by interview id + question id
// Generates a plausible-looking answer for any (interview, question) pair
const SAMPLE_ANSWER_TEMPLATES = [
  { ts: '12:34', speaker: '본부장', text: '네, 그 부분은 저희가 작년부터 핵심 지표로 보고 있는데요. 현재까지의 추이를 보면 대체로 안정적으로 가고 있습니다. 다만 일부 카테고리에서 변동성이 있어서 그 부분에 대해서는 추가적인 모니터링이 필요한 상황이에요.' },
  { ts: '24:08', speaker: '본부장', text: '솔직히 말씀드리면 그 영역은 아직 정량적으로 측정하기 어려운 부분이 있어서, 현재로서는 정성적 판단에 의존하고 있는 게 사실입니다. 향후에 좀 더 체계적인 평가 프레임워크를 만들 필요가 있다고 보고 있어요.' },
  { ts: '38:52', speaker: '본부장', text: '저희 입장에서는 그게 단기적으로는 비용 부담이 될 수 있겠지만, 장기적으로 봤을 때는 분명히 투자할 가치가 있는 영역이라고 판단하고 있습니다. 다만 우선순위 측면에서 조정이 필요할 수는 있을 것 같아요.' },
  { ts: '47:21', speaker: '본부장', text: '그건 케이스 바이 케이스로 봐야 할 것 같습니다. 제품군이나 시점에 따라서 차이가 나기 때문에, 일률적으로 답변드리기는 어려운 부분이 있어요. 다만 평균적으로는 업계 평균 정도의 수준이라고 보시면 됩니다.' },
  { ts: '56:14', speaker: '본부장', text: '이 부분에 대해서는 저희 내부적으로도 의견이 좀 갈리는 편입니다. 어떤 분들은 보수적으로 접근해야 한다고 보시고, 어떤 분들은 좀 더 공격적으로 가야 한다는 입장이세요. 저는 중간 정도 입장입니다.' },
  { ts: '01:08:45', speaker: '본부장', text: '경쟁사 대비해서는 분명히 강점이 있다고 보는데요, 그 강점을 어떻게 더 확대할 것인가가 관건인 것 같습니다. 단순히 유지하는 것만으로는 부족하고, 차별화 요인을 더 강화할 필요가 있다고 봅니다.' },
];

const ANSWERS = {};
QUESTIONNAIRES.forEach(qn => {
  qn.interviews.forEach(iv => {
    qn.tree.forEach(cat => {
      cat.subs.forEach(sub => {
        sub.questions.forEach((q, qi) => {
          // ~70% of questions have answers
          if ((qi + iv.id.charCodeAt(0)) % 10 < 7) {
            const tpl = SAMPLE_ANSWER_TEMPLATES[(qi + cat.id.charCodeAt(0)) % SAMPLE_ANSWER_TEMPLATES.length];
            ANSWERS[iv.id + '|' + q.id] = tpl;
          }
        });
      });
    });
  });
});

window.QUESTIONNAIRES = QUESTIONNAIRES;
window.ANSWERS = ANSWERS;
