// Question Tracker data — reused across all variations
const QT_QUESTIONS = [
  {
    id: 'q1',
    text: 'How do customers articulate value of their current solution?',
    format: 'bullets',
    summary: [
      { text: 'Customers value integrated systems that provide superior capabilities and traceability over disconnected tools like Excel.', emphasis: true },
      { text: '8 of 14 value the connectivity between documents like FMEAs, requirements, and control plans.' },
      { text: '6 of 14 cite superior features for complex analysis like APIs, graph editor, or Isograph fault tree tools.' },
      { text: 'Strong vendor support (4 of 14) and supplier portals (3 of 14) are also key drivers.' },
    ],
    answers: {
      sefar: {
        bullets: [
          { text: 'The solution provides complete traceability, particularly within the complaint management process.', refs: ['04:57'] },
          { text: 'An orderly 8D process prevents complaints from being lost, which helps to better satisfy customers.', refs: ['05:11', '05:32'] },
          { text: 'System reminders ensure reactions and customer updates occur within a set timeframe, keeping the process on track.', refs: ['05:32'] },
        ],
        sentiment: 'positive',
      },
      dow: {
        bullets: [
          { text: 'It provides a clear structure, good flexibility, and good documentation possibilities.', refs: ['12:04'] },
          { text: 'The solution is a sophisticated tool used for complex situations that other proprietary tools cannot handle.', refs: ['14:22'] },
        ],
        sentiment: 'positive',
      },
      vitesco: {
        bullets: [
          { text: 'The solution has a very good user interface and offers the most features on the market.', refs: ['08:11'] },
          { text: 'Its graph editor is considered unbeatable and a significant advantage over Isograph-based applications.', refs: ['09:03', '10:18'] },
          { text: 'Having a database backend is a clear technical advantage for mapping complexity.', refs: ['11:42'] },
        ],
        sentiment: 'positive',
      },
      andre: {
        bullets: [
          { text: 'Excel is mostly used today; respondent has limited exposure to integrated alternatives.', refs: ['03:20'] },
          { text: 'Mentions that integration would be valuable but isn\'t the current bottleneck.', refs: ['07:45'] },
        ],
        sentiment: 'mixed',
      },
      bosch: {
        bullets: [
          { text: 'Sees integrated systems as overkill for the team\'s current scope.', refs: ['02:14'] },
          { text: 'Excel + SharePoint covers 80% of needs at lower cost.', refs: ['06:30'] },
        ],
        sentiment: 'negative',
      },
    },
  },
  {
    id: 'q2',
    text: 'How do customers articulate the benefit of their current solution?',
    format: 'bullets',
    summary: [
      { text: 'Key benefits are integration, process efficiency, and advanced capabilities.', emphasis: true },
      { text: 'Interconnectivity between modules (IQS) and other tools (APIS) is a primary benefit (4 of 9).' },
      { text: 'Solutions provide structure, efficiency gains, and time savings over tools like Excel (7 of 9).' },
      { text: 'Advanced features handle complex scenarios that basic tools cannot (5 of 9).' },
    ],
    answers: {
      sefar: {
        bullets: [
          { text: 'The solution makes the entire complaint management process traceable.', refs: ['15:02'] },
          { text: 'It provides a structured 8D process, which leads to higher customer satisfaction as complaints are not lost.', refs: ['16:41'] },
          { text: 'The ability to provide timely feedback to customers is a key benefit, supported by status tracking and system reminders.', refs: ['18:15'] },
        ],
        sentiment: 'positive',
      },
      dow: {
        bullets: [
          { text: 'The solution offers a clear structure, good flexibility and good documentation possibilities.', refs: ['18:32'] },
          { text: 'It is a sophisticated tool for handling complex situations that others cannot, which satisfies needs in 10–15% of cases.', refs: ['20:11'] },
        ],
        sentiment: 'positive',
      },
      vitesco: {
        bullets: [
          { text: 'The ability to connect with other tools is a major benefit, enabling synergies between different methods.', refs: ['22:08'] },
          { text: 'The service provided is good, very helpful and always reachable, leading to high satisfaction.', refs: ['24:51'] },
          { text: 'The integrated translation feature is considered a huge advantage.', refs: ['26:14'] },
        ],
        sentiment: 'positive',
      },
      andre: {
        bullets: [
          { text: 'Time savings only marginal; biggest benefit is in audit-ready documentation.', refs: ['12:09'] },
        ],
        sentiment: 'mixed',
      },
      bosch: {
        bullets: [
          { text: 'No clear benefit articulated — sees current setup as adequate.', refs: ['09:22'] },
        ],
        sentiment: 'negative',
      },
    },
  },
  {
    id: 'q3',
    text: 'How do customers articulate value of SaaS solutions?',
    format: 'bullets',
    summary: [
      { text: 'SaaS value is mainly reduced IT burden, though 2 of 13 cite major security and cost hurdles.', emphasis: true },
      { text: 'Customers can be satisfied more easily because complaints are handled in an orderly process and are not lost.' },
    ],
    answers: {
      sefar: {
        bullets: [
          { text: 'It provides complete traceability, particularly within complaint management.', refs: ['28:14'] },
          { text: 'Customers can be satisfied more easily because complaints are handled in an orderly process and are not lost.', refs: ['30:02'] },
        ],
        sentiment: 'positive',
      },
      dow: {
        bullets: [
          { text: 'No clear answer.', refs: [] },
        ],
        sentiment: 'unknown',
      },
      vitesco: {
        bullets: [
          { text: 'A cloud solution is valuable for its ability to handle heavy processing in the backend, solving performance issues with large file sizes.', refs: ['31:08'] },
          { text: 'The ability to dynamically synchronize data between projects across different countries is a major advantage.', refs: ['33:42'] },
        ],
        sentiment: 'positive',
      },
      andre: {
        bullets: [
          { text: 'Concerned about IP leaving the company perimeter.', refs: ['16:50'] },
        ],
        sentiment: 'negative',
      },
      bosch: {
        bullets: [
          { text: 'IT policy currently blocks new SaaS adoption — needs 12+ month review cycle.', refs: ['11:18'] },
        ],
        sentiment: 'negative',
      },
    },
  },
  {
    id: 'q4',
    text: 'What pain points or limitations exist with current tools?',
    format: 'bullets',
    summary: [
      { text: 'Manual handoffs between Excel files and lack of version control are the dominant pain.', emphasis: true },
      { text: '9 of 14 cite version control issues; 6 of 14 cite poor cross-team visibility.' },
    ],
    answers: {
      sefar: {
        bullets: [
          { text: 'Audit prep takes 2–3 weeks each cycle due to scattered evidence.', refs: ['34:11'] },
        ],
        sentiment: 'negative',
      },
      dow: {
        bullets: [
          { text: 'Performance degrades with files over 100MB.', refs: ['25:04'] },
        ],
        sentiment: 'negative',
      },
      vitesco: {
        bullets: [
          { text: 'Translation accuracy still requires human review.', refs: ['38:20'] },
        ],
        sentiment: 'mixed',
      },
      andre: {
        bullets: [
          { text: 'Excel breaks at scale; cross-references silently rot.', refs: ['19:33'] },
          { text: 'Email-based reviews lose track of decisions.', refs: ['22:08'] },
        ],
        sentiment: 'negative',
      },
      bosch: {
        bullets: [
          { text: 'Limited automation; everything depends on tribal knowledge.', refs: ['14:42'] },
        ],
        sentiment: 'negative',
      },
    },
  },
];

const QT_INTERVIEWS = [
  { id: 'sefar', name: 'SEFAR', expert: 'Friedrich Witpr.', role: 'IQS Audit Complaint', country: 'CH', date: 'Apr 22', duration: '00:28:34' },
  { id: 'dow', name: 'DOW Chemicals', expert: 'Christian Gemski', role: 'Quality Lead', country: 'DE', date: 'Apr 21', duration: '00:35:12' },
  { id: 'vitesco', name: 'Vitesco Tech', expert: 'Andre Mueller', role: 'Senior PM', country: 'DE', date: 'Apr 18', duration: '00:42:08' },
  { id: 'andre', name: 'Andre AG', expert: 'Klaus Weber', role: 'Eng Director', country: 'DE', date: 'Apr 16', duration: '00:31:45' },
  { id: 'bosch', name: 'Bosch GmbH', expert: 'Maria Schulz', role: 'QA Manager', country: 'DE', date: 'Apr 14', duration: '00:25:18' },
];

// Mock transcript for the right panel (Sefar interview)
const QT_TRANSCRIPT = [
  { speaker: 'Analyst', ts: '04:30', text: 'Können Sie uns erzählen, was Sie an der aktuellen Lösung am meisten schätzen?' },
  { speaker: 'Expert',  ts: '04:57', text: 'Also, was uns wirklich hilft, ist die komplette Nachverfolgbarkeit. Wir können bei jeder Reklamation sehen, was passiert ist und wer was gemacht hat. Das ist Gold wert für uns.' },
  { speaker: 'Expert',  ts: '05:11', text: 'Wir haben endlich das ganze geordnet in einem Prozess abläuft, so dass Kunden die wir zufriedenstellen können weil die Reklamation nicht irgendwo in einem Mail verschwindet oder so.' },
  { speaker: 'Expert',  ts: '05:32', text: 'Es wird also wirklich erinnern, app von der gewissen Frist sachen abgelegt sind und man muss in dieser zeitraum man eigentlich immer so man sieht und kann bei eingeben von Kunden kann man ihm auch eine Rückmeldung geben.' },
  { speaker: 'Analyst', ts: '06:18', text: 'Das ist super und benutzen sie irgendwelche KPIs das zu messen wie sie gerade beschrieben das diese Nachhaltigkeit sind?' },
  { speaker: 'Expert',  ts: '06:52', text: 'Ja wir messen genauer wir haben natürlich auch Kundenzufriedenheitsumfragen die wir machen die werden jährlich die werden die werden gemacht und dann nicht in einem speziellen Punkt.' },
  { speaker: 'Expert',  ts: '08:37', text: 'Die wir auch für die erinnerungen dann in einem gewissen Zeitraum überhaupt reagieren müssen den Kunden interviewen müssen das alles sollte zu so so da unten so der wir.' },
];

Object.assign(window, { QT_QUESTIONS, QT_INTERVIEWS, QT_TRANSCRIPT });
