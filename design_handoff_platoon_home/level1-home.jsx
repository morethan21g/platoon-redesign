// LEVEL 1 — HOME (standalone, iteration 1)
// Changes from exploration:
// - Removed "회의 연동" button & "예정된 인터뷰 / 처리 대기" counters
// - Upload zone: stronger "drop here" signal via waveform illustration (subtle, not gimmicky)
// - "Recently visited projects" section: added "전체 프로젝트 보기" trigger
//   → two patterns to compare via Tweak: inline-expand vs. navigate-to-page
// - Recent interviews: share status badge (Private / Shared with N / Processing)

const L1_TOKENS_DARK = {
  '--bg': 'oklch(16% 0.008 260)',
  '--surface': 'oklch(19% 0.01 260)',
  '--surface-2': 'oklch(22% 0.01 260)',
  '--surface-3': 'oklch(26% 0.012 260)',
  '--border': 'oklch(26% 0.01 260)',
  '--border-strong': 'oklch(34% 0.012 260)',
  '--text': 'oklch(95% 0.005 260)',
  '--text-2': 'oklch(72% 0.008 260)',
  '--text-3': 'oklch(55% 0.01 260)',
  '--accent': 'oklch(65% 0.16 245)',
  '--accent-2': 'oklch(70% 0.14 230)',
  '--accent-hover': 'oklch(70% 0.16 245)',
  '--accent-soft': 'color-mix(in oklch, oklch(65% 0.16 245) 14%, transparent)',
  '--success': 'oklch(72% 0.14 150)',
  '--warning': 'oklch(78% 0.14 75)',
  '--danger': 'oklch(68% 0.18 25)',
  '--chip-bg': 'oklch(26% 0.012 260)',
  '--chip-fg': 'oklch(78% 0.008 260)',
};

const L1_TOKENS_LIGHT = {
  '--bg': 'oklch(98.5% 0.003 260)',
  '--surface': '#ffffff',
  '--surface-2': 'oklch(96% 0.004 260)',
  '--surface-3': 'oklch(93% 0.005 260)',
  '--border': 'oklch(91% 0.005 260)',
  '--border-strong': 'oklch(82% 0.006 260)',
  '--text': 'oklch(20% 0.01 260)',
  '--text-2': 'oklch(42% 0.008 260)',
  '--text-3': 'oklch(58% 0.008 260)',
  '--accent': 'oklch(52% 0.18 245)',
  '--accent-2': 'oklch(58% 0.15 230)',
  '--accent-hover': 'oklch(47% 0.18 245)',
  '--accent-soft': 'color-mix(in oklch, oklch(52% 0.18 245) 10%, transparent)',
  '--success': 'oklch(55% 0.14 150)',
  '--warning': 'oklch(62% 0.15 70)',
  '--danger': 'oklch(55% 0.2 25)',
  '--chip-bg': 'oklch(94% 0.005 260)',
  '--chip-fg': 'oklch(35% 0.01 260)',
};

// Default alias kept so any existing references still work
const L1_TOKENS = L1_TOKENS_DARK;

const makeL1Base = (theme) => ({
  ...(theme === 'light' ? L1_TOKENS_LIGHT : L1_TOKENS_DARK),
  background: 'var(--bg)', color: 'var(--text)',
  fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
  fontFeatureSettings: '"cv11", "ss01"',
  letterSpacing: -0.1,
  width: '100%', height: '100%', overflow: 'hidden',
  display: 'flex', flexDirection: 'column',
});

// Decorative, subtle waveform
const Waveform = ({ active }) => {
  const bars = 36;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 2.5, height: 28, opacity: active ? 0.9 : 0.35,
      transition: 'opacity 180ms ease',
    }}>
      {Array.from({ length: bars }).map((_, i) => {
        // deterministic pseudo-random height pattern
        const t = (Math.sin(i * 1.3) + Math.sin(i * 0.7 + 2)) * 0.5;
        const h = 6 + Math.abs(t) * 20;
        return (
          <div key={i} style={{
            width: 2, height: h, borderRadius: 1,
            background: active
              ? `color-mix(in oklch, var(--accent) ${60 + Math.abs(t) * 40}%, transparent)`
              : 'var(--text-3)',
          }}/>
        );
      })}
    </div>
  );
};

// Share status pill — binary (shared / private) + processing
// Small pulsing dot shown before the title while the interview is being processed
const ProcessingDot = () => (
  <span
    title="Processing"
    style={{
      width: 7, height: 7, borderRadius: 4,
      background: 'var(--accent)',
      flexShrink: 0,
      animation: 'l1pulse 1.2s ease-in-out infinite',
    }}
  />
);

// Share control — shows current state AND toggles on click.
// Works even during processing — users can pre-share before transcription finishes.
const ShareToggle = ({ status, onToggle }) => {
  const isShared = status === 'shared';
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={e => { e.stopPropagation(); onToggle && onToggle(); }}
      title={isShared ? 'Shared · click to make private' : 'Private · click to share'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        height: 26, padding: '0 10px',
        fontSize: 11.5, fontWeight: 500, fontFamily: 'inherit',
        borderRadius: 999,
        border: `1px solid ${isShared ? 'color-mix(in oklch, var(--success) 40%, transparent)' : 'var(--border-strong)'}`,
        background: isShared
          ? 'color-mix(in oklch, var(--success) 15%, transparent)'
          : (hover ? 'var(--surface-2)' : 'transparent'),
        color: isShared ? 'var(--success)' : 'var(--text-2)',
        cursor: 'pointer',
        transition: 'background 140ms ease, border-color 140ms ease, color 140ms ease',
      }}
    >
      {isShared ? (
        <Icon name="share" size={11} stroke={1.8}/>
      ) : (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>
        </svg>
      )}
      {isShared ? 'Shared' : 'Private'}
    </button>
  );
};

// Meeting kind color tokens — work in both light and dark
// Expert Interview : blue (cool, informational)
// Client Meeting   : amber (warm, stakeholder)
// General Meeting  : neutral slate (low priority)
const KIND_COLORS = {
  'Expert Interview': {
    // blue
    dotLight: 'oklch(55% 0.17 245)',
    dotDark: 'oklch(72% 0.14 240)',
    bgLight: 'oklch(95% 0.03 245)',
    bgDark: 'color-mix(in oklch, oklch(65% 0.16 245) 18%, transparent)',
    fgLight: 'oklch(42% 0.15 245)',
    fgDark: 'oklch(78% 0.12 240)',
  },
  'Client Meeting': {
    // amber / gold
    dotLight: 'oklch(65% 0.14 65)',
    dotDark: 'oklch(78% 0.13 70)',
    bgLight: 'oklch(95% 0.04 75)',
    bgDark: 'color-mix(in oklch, oklch(75% 0.14 70) 18%, transparent)',
    fgLight: 'oklch(48% 0.13 55)',
    fgDark: 'oklch(82% 0.11 70)',
  },
  'General Meeting': {
    // neutral slate
    dotLight: 'oklch(55% 0.02 260)',
    dotDark: 'oklch(68% 0.015 260)',
    bgLight: 'oklch(94% 0.006 260)',
    bgDark: 'color-mix(in oklch, oklch(70% 0.015 260) 22%, transparent)',
    fgLight: 'oklch(40% 0.012 260)',
    fgDark: 'oklch(78% 0.01 260)',
  },
};

const KindBadge = ({ kind, dark = true }) => {
  const c = KIND_COLORS[kind] || KIND_COLORS['General Meeting'];
  const bg = dark ? c.bgDark : c.bgLight;
  const fg = dark ? c.fgDark : c.fgLight;
  const dot = dark ? c.dotDark : c.dotLight;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      height: 22, padding: '0 9px', fontSize: 11.5, fontWeight: 500,
      background: bg, color: fg, borderRadius: 999, whiteSpace: 'nowrap',
      letterSpacing: 0.1,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 3, background: dot, flexShrink: 0 }}/>
      {kind}
    </span>
  );
};

// ====================================================================
// HOME
// ====================================================================
const L1Home = () => {
  const [dragOver, setDragOver] = React.useState(false);
  const [projectsMode, setProjectsMode] = React.useState('recent'); // 'recent' | 'expanded'
  const [allProjectsOpen, setAllProjectsOpen] = React.useState(false);
  const [theme, setTheme] = React.useState('dark'); // 'dark' | 'light'
  const isDark = theme === 'dark';

  // Dummy project list — in real product would be paginated
  const recentProjects = SAMPLE_CASES;
  const allProjects = [
    ...SAMPLE_CASES,
    { id: 'horizon', name: 'Project Horizon', client: 'FinServ Co.', stream: 'Digital Transformation', interviews: 18, status: 'Week 6 of 10' },
    { id: 'north', name: 'Project North Star', client: 'Healthcare Group', stream: 'M&A Diligence', interviews: 9, status: 'Week 3 of 4' },
    { id: 'orbit', name: 'Project Orbit', client: 'Telecom A', stream: 'Growth Strategy', interviews: 22, status: 'Closed · Archived' },
    { id: 'echo', name: 'Project Echo', client: 'Consumer Brand', stream: 'Brand Refresh', interviews: 6, status: 'Closed · Archived' },
  ];

  // share state per interview (binary: private / shared / processing)
  const interviewStates = [
    { status: 'shared' },
    { status: 'processing' },
    { status: 'shared' },
    { status: 'private' },
    { status: 'shared' },
  ];

  return (
    <div style={makeL1Base(theme)}>
      <style>{`
        @keyframes l1pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>

      {/* Top bar */}
      <header style={{
        height: 56, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 16,
        borderBottom: '1px solid var(--border)', flexShrink: 0,
      }}>
        <PlatoonMark size={20}/>
        <div style={{
          width: 360, height: 30, borderRadius: 8, background: 'var(--surface-2)',
          border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8,
          padding: '0 10px', color: 'var(--text-3)', fontSize: 12.5,
        }}>
          <Icon name="search" size={13}/>
          <span style={{ flex: 1 }}>Search interviews, projects, keywords</span>
          <span style={{ fontSize: 10.5, fontFamily: 'ui-monospace, monospace' }}>⌘K</span>
        </div>
        <div style={{ flex: 1 }}/>
        <Btn variant="solid" size="sm" icon="plus">Upload interview</Btn>
        <button
          type="button"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-2)',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          {isDark ? (
            // sun
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
            </svg>
          ) : (
            // moon
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>
        <Btn variant="ghost" size="md" icon="gear"/>
        <div style={{
          width: 28, height: 28, borderRadius: 14,
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 600,
        }}>JW</div>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', padding: '40px 32px 80px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>

          {/* Greeting — simpler, no stats */}
          <h1 style={{
            fontSize: 26, fontWeight: 600, letterSpacing: -0.5, margin: 0, marginBottom: 8,
          }}>
            Good morning, Junhee.
          </h1>
          <div style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 28 }}>
            Just wrapped an interview? Drop the recording below and we'll take it from there.
          </div>

          {/* Upload zone — waveform + clearer drop signal without being gimmicky */}
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); }}
            style={{
              position: 'relative',
              border: `1.5px dashed ${dragOver ? 'var(--accent)' : 'var(--border-strong)'}`,
              background: dragOver ? 'var(--accent-soft)' : 'var(--surface)',
              borderRadius: 14, padding: '28px 28px', marginBottom: 44,
              display: 'grid', gridTemplateColumns: '1fr auto', gap: 28, alignItems: 'center',
              transition: 'all 160ms ease',
              cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
                <Waveform active={dragOver}/>
                <span style={{
                  fontSize: 16, fontWeight: 600, letterSpacing: -0.3,
                  color: dragOver ? 'var(--accent)' : 'var(--text)',
                  transition: 'color 160ms ease',
                }}>
                  {dragOver ? 'Drop to upload' : 'Drop a recording or transcript, or choose a file'}
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <span><span style={{ color: 'var(--text-2)', fontWeight: 500 }}>Audio</span> · MP3, M4A, WAV, MP4 · up to 3 hours</span>
                <span style={{ opacity: 0.5 }}>—</span>
                <span><span style={{ color: 'var(--text-2)', fontWeight: 500 }}>Transcript</span> · TXT, DOCX, PDF</span>
              </div>
            </div>
            <Btn variant="solid" size="lg" icon="plus">Choose file</Btn>
          </div>

          {/* Recently visited projects */}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
            <h2 style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>
              Recent projects
            </h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              <button
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'var(--text-2)', fontSize: 12.5, fontFamily: 'inherit', padding: 4,
                }}
              >
                <Icon name="plus" size={12}/>
                New project
              </button>
              <button
                onClick={() => setAllProjectsOpen(v => !v)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'var(--text-2)', fontSize: 12.5, fontFamily: 'inherit', padding: 4,
                }}
              >
                {allProjectsOpen ? 'Show fewer' : `View all ${allProjects.filter(p => !p.status.toLowerCase().includes('closed')).length} active`}
                <Icon name={allProjectsOpen ? 'chevron-up' : 'chevron-down'} size={12}/>
              </button>
            </div>
          </div>

          {(() => {
            const activeProjects = allProjects.filter(p => !p.status.toLowerCase().includes('closed'));
            const COLLAPSED_COUNT = recentProjects.length;
            const baseProjects = activeProjects.slice(0, COLLAPSED_COUNT);
            const extraProjects = activeProjects.slice(COLLAPSED_COUNT);
            const ProjectCard = (c) => (
              <div
                key={c.id}
                style={{
                  background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
                  padding: 16, cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <Icon name="grid" size={14}/>
                    <span style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>· {c.client}</span>
                  </div>
                  <Chip tone="neutral" size="xs">{c.status}</Chip>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-2)', marginBottom: 12 }}>{c.stream}</div>
                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-3)' }}>
                  <span><b style={{ color: 'var(--text)' }}>{c.interviews}</b> interviews</span>
                </div>
              </div>
            );
            return (
              <div style={{ marginBottom: 44 }}>
                {/* Always-visible first row of cards */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  {baseProjects.map(ProjectCard)}
                </div>
                {/* Collapsible region: uses grid-rows 0fr/1fr trick for natural-height animation */}
                <div style={{
                  display: 'grid',
                  gridTemplateRows: allProjectsOpen ? '1fr' : '0fr',
                  transition: 'grid-template-rows 320ms cubic-bezier(.2,.7,.3,1)',
                }}>
                  <div style={{ overflow: 'hidden', minHeight: 0 }}>
                    <div style={{ height: 14 }}/>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      {extraProjects.map(ProjectCard)}
                    </div>
                    <div style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
                      fontSize: 12.5, color: 'var(--text-3)', paddingRight: 4, marginTop: 16,
                    }}>
                      <a href="#" style={{ color: 'var(--text-2)', textDecoration: 'none', cursor: 'pointer' }}>
                        View archived projects →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Recent interviews */}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
            <h2 style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>Recent interviews</h2>
            <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-3)' }}>
              <span style={{ color: 'var(--text)', fontWeight: 500 }}>All</span>
              <span style={{ cursor: 'pointer' }}>My</span>
              <span style={{ cursor: 'pointer' }}>Team</span>
              <span style={{ cursor: 'pointer' }}>Shared with me</span>
            </div>
          </div>

          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden',
          }}>
            {SAMPLE_INTERVIEWS.map((iv, i) => {
              const state = interviewStates[i] || { status: 'private' };
              const isProcessing = state.status === 'processing';
              return (
                <div
                  key={iv.id}
                  onClick={() => { /* open interview (works even during processing) */ }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                  style={{
                    padding: '16px 18px',
                    borderBottom: i < SAMPLE_INTERVIEWS.length - 1 ? '1px solid var(--border)' : 'none',
                    display: 'grid', gridTemplateColumns: '1fr 260px', gap: 20, alignItems: 'center',
                    cursor: 'pointer',
                    background: 'transparent', transition: 'background 120ms ease',
                  }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                      {isProcessing && <ProcessingDot/>}
                      <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2 }}>{iv.title}</span>
                      <KindBadge kind={iv.kind} dark={isDark}/>
                      <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>· {iv.case}</span>
                    </div>
                    <div style={{
                      fontSize: 12.5, color: 'var(--text-2)',
                      lineHeight: 1.5,
                    }}>{iv.summary}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, justifyContent: 'center' }}>
                    <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>
                      {iv.when} · {iv.duration}
                    </div>
                    <ShareToggle status={state.status}/>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};

Object.assign(window, { L1Home, L1_TOKENS_LIGHT, L1_TOKENS_DARK });
