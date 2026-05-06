// Mobile interview note — realistic sample matching the screenshots.

const MOBILE_NOTE = {
  breadcrumb: ['Submarine Drug', '260428_Takeda_Andrei Tadique_인터뷰'],
  title: '260428_Takeda_Andrei Tadique_인터뷰',
  subtitle: '50ml PFS 생산의 핵심인 기포 제어와 수율 확보를 위한 기술적 제약 분석 및 공정 최적화 방안 검토',
  duration: '00:55:54',
  durationSec: 3354,
  date: 'Apr 28, 2026',

  speakers: [
    { id: 'expert',  label: 'Expert',  role: 'expert' },
    { id: 'analyst', label: 'Analyst', role: 'analyst' },
  ],

  // Q&A scratchpad — interviewer questions + expert answers grouped
  qa: [
    {
      id: 'qa1',
      ts: '00:07',
      q: 'Could you walk us through the critical bottleneck in 50ml PFS filling?',
      bullets: [
        { text: 'Bubble entrapment during high-speed filling is the dominant yield killer — viscosity and surface tension push it past the threshold the standard nozzle was designed for', ts: '00:18' },
        { text: 'Yield drops 4–6% on average compared to 1ml/2.25ml lines, with a long tail of batch-level losses up to 12%', ts: '01:02' },
      ],
    },
    {
      id: 'qa2',
      ts: '02:20',
      q: 'How are competitors approaching this — is there a converged solution in the field?',
      bullets: [
        { text: 'No converged answer. BD and Gerresheimer are exploring vacuum-assisted filling; SCHOTT favors a slower fill profile with longer settling', ts: '02:38' },
        { text: 'Each tradeoff is throughput vs. yield — vacuum hardware is capex-heavy; slow fill caps line speed', ts: '03:12' },
      ],
    },
  ],

  // Key summary — 3-4 takeaway cards
  keySummary: [
    { title: 'Primary bottleneck', text: '50ml PFS line yield is bubble-limited; 4–6% baseline gap vs. smaller volumes, with batch tails to 12%.' },
    { title: 'Industry posture',   text: 'No converged technical solution. Vacuum-assist (BD/Gerresheimer) and slow-fill (SCHOTT) sit on opposite throughput/yield tradeoffs.' },
    { title: 'Recommended path',   text: 'Pilot a hybrid nozzle geometry + adaptive fill profile before committing to vacuum hardware capex.' },
  ],

  // Full Note — Korean discussion-oriented prose, mirroring the screenshot
  fullNote: [
    {
      id: 'fn-sec-1',
      title: '인터뷰 주제 조율 및 범위 확정',
      items: [
        {
          id: 'fn1',
          by: ['analyst'],
          headline: '인터뷰어가 계획한 두 가지 주제(E-beam, 50ml PFS)와 달리, 인터뷰이는 50ml PFS 주제만 준비하여 논의 범위 재조정이 필요했음',
          ts: '00:07',
          subs: [
            { text: '인터뷰어는 RTU 핸들링을 위한 E-beam과 50ml PFS, 두 가지 주제에 대해 모두 논의하고자 했음', ts: '00:07', by: ['analyst'] },
            { text: '반면 인터뷰이는 \'260428 interview\' 문서를 기반으로 50ml PFS 주제만 준비했으며, E-beam에 대해서는 사전 준비가 되지 않았다고 밝힘', ts: '01:34', by: ['expert'] },
            { text: '이러한 불일치는 인터뷰 주관사가 인터뷰어 측이 전달한 두 개의 개별 주제 파일을 제대로 전달하지 않았기 때문으로 파악됨', ts: '02:38', by: ['analyst'] },
          ],
        },
        {
          id: 'fn2',
          by: ['analyst', 'expert'],
          headline: '양측 합의 하에 금번 인터뷰는 50ml PFS 주제에 집중하고, E-beam은 추후 별도로 논의하기로 결정함',
          ts: '02:20',
          subs: [
            { text: '즉각적인 논의가 가능한 50ml PFS 주제를 우선적으로 다루기로 함', ts: '02:20', by: ['analyst'] },
            { text: 'E-beam 주제는 인터뷰이 측 사전 준비를 거친 후 별도 세션을 갖기로 합의함', ts: '03:05', by: ['expert'] },
          ],
        },
      ],
    },
    {
      id: 'fn-sec-2',
      title: '50ml PFS 공정의 핵심 제약 분석',
      items: [
        {
          id: 'fn3',
          by: ['expert'],
          headline: '고속 충전 시 발생하는 기포 혼입이 수율을 결정짓는 가장 큰 변수로 지목됨',
          ts: '06:22',
          subs: [
            { text: '점도와 표면장력이 기존 1ml/2.25ml 라인 대비 임계점을 상회하여 표준 노즐 설계로는 한계가 명확함', ts: '06:55', by: ['expert'] },
            { text: '기포로 인한 평균 수율 격차는 4–6%이며, 배치 단위로는 최대 12%까지 손실이 관측됨', ts: '08:14', by: ['expert'] },
          ],
        },
      ],
    },
  ],

  // Transcript — alternating expert/analyst lines (English to match screenshot)
  transcript: [
    { speakerId: 'expert',  ts: '00:00', text: 'i can hear you' },
    { speakerId: 'analyst', ts: '00:01', text: 'alright nice to meet you and thank you for sparing your time for today\'s interview' },
    { speakerId: 'expert',  ts: '00:06', text: 'yep' },
    { speakerId: 'analyst', ts: '00:07', text: 'we\'re currently studying on the scig market especially for the dp drug product procedures so we\'re gonna talk about two topics first one would be the e beam or ebam method for rtu handling and another one would be the large volume pfs especially for the fifty milliliter dosage alright so let\'s get started with the e beam method for rtu henle' },
    { speakerId: 'analyst', ts: '00:45', text: 'so we believe that when compared to the traditional decontamination method the e beam shows a significant lead time reduction and we\'d like to get your view on which segments are most receptive' },
    { speakerId: 'expert',  ts: '01:34', text: 'i actually only prepared for the 50ml pfs topic today based on the document you shared earlier — the 260428 interview file. e-beam wasn\'t in that brief so i don\'t have specific data points ready' },
    { speakerId: 'analyst', ts: '02:20', text: 'no problem at all, let\'s focus on 50ml pfs for today and we can schedule a follow-up for the e-beam topic once you\'ve had time to prepare' },
    { speakerId: 'expert',  ts: '02:38', text: 'sounds good. for 50ml pfs the dominant constraint we keep running into is bubble entrapment during high-speed fill — the viscosity and surface tension behave very differently from the smaller dosage formats' },
    { speakerId: 'analyst', ts: '03:05', text: 'understood. and how does that translate quantitatively in your experience' },
    { speakerId: 'expert',  ts: '03:12', text: 'on average we see about a 4 to 6 percent yield gap versus our 1ml and 2.25ml lines. on a bad batch it can stretch to 12 percent which is obviously a problem at scale' },
  ],
};

Object.assign(window, { MOBILE_NOTE });
