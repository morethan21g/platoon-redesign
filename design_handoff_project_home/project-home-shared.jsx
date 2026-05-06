// Shared chrome for Project Home variations
// - phThemeDark / phThemeLight: CSS vars
// - PHShell: full-height frame with sidebar + topbar + content slot
// - PHSidebar: nav that respects an "active" prop
// - PHTopbar: project-context-aware breadcrumb + search
// - PHProjectStrip: the sub-header briefing strip (name, client, phase, counts, team)

// ============ THEME ============
const phThemeDark = {
  '--bg': 'oklch(16% 0.008 260)',
  '--surface': 'oklch(19% 0.01 260)',
  '--surface-2': 'oklch(22% 0.01 260)',
  '--surface-3': 'oklch(26% 0.012 260)',
  '--sidebar': 'oklch(14% 0.008 260)',
  '--border': 'oklch(26% 0.01 260)',
  '--border-strong': 'oklch(34% 0.012 260)',
  '--text': 'oklch(95% 0.005 260)',
  '--text-2': 'oklch(72% 0.008 260)',
  '--text-3': 'oklch(55% 0.01 260)',
  '--accent': 'oklch(62% 0.18 250)',
  '--accent-2': 'oklch(70% 0.16 240)',
  '--accent-hover': 'oklch(56% 0.19 250)',
  '--accent-soft': 'color-mix(in oklch, oklch(62% 0.18 250) 14%, transparent)',
  '--chip-bg': 'oklch(26% 0.01 260)',
  '--chip-fg': 'oklch(78% 0.01 260)',
  '--success': 'oklch(72% 0.14 150)',
  '--warning': 'oklch(78% 0.14 70)',
  '--danger': 'oklch(68% 0.18 25)',
};

// Nav items — note: we override `active` at render time, so no defaults here
const PH_NAV = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'expert-sourcing', label: 'Expert Sourcing', icon: 'users' },
  { id: 'interviews', label: 'Interviews', icon: 'mic' },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'question-tracker', label: 'Question Tracker', icon: 'grid', badge: 'NEW' },
  { id: 'chat', label: 'Chat', icon: 'chat', badge: 'NEW' },
  { id: 'questionnaires', label: 'Questionnaires', icon: 'list' },
  { id: 'executive-report', label: 'Executive Report', icon: 'report', badge: 'NEW' },
  { id: 'project-settings', label: 'Project Settings', icon: 'gear' },
];

// ============ SIDEBAR ============
const PHSidebar = ({ active = 'home' }) => {
  return (
    <aside style={{
      width: 220, flexShrink: 0, background: 'var(--sidebar)',
      borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ height: 56, display: 'flex', alignItems: 'center', padding: '0 16px', borderBottom: '1px solid var(--border)' }}>
        <PlatoonMark/>
      </div>
      <div style={{ padding: '10px 8px', borderBottom: '1px solid var(--border)' }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8, width: '100%',
          padding: '7px 10px', borderRadius: 8, border: '1px solid var(--border)',
          background: 'var(--surface)', color: 'var(--text)', fontSize: 12.5, cursor: 'pointer',
          fontFamily: 'inherit',
        }}>
          <span style={{
            width: 14, height: 14, borderRadius: 3,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
            flexShrink: 0,
          }}/>
          <span style={{ flex: 1, textAlign: 'left', fontWeight: 550 }}>Meridian</span>
          <Icon name="chevron-down" size={12}/>
        </button>
      </div>
      <nav style={{ flex: 1, padding: 8, overflow: 'auto' }}>
        {PH_NAV.map(item => {
          const isActive = item.id === active;
          return (
            <div key={item.id} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px',
              borderRadius: 7, marginBottom: 2, cursor: 'pointer',
              background: isActive ? 'color-mix(in oklch, var(--accent) 18%, transparent)' : 'transparent',
              color: isActive ? 'var(--accent)' : 'var(--text-2)',
              fontSize: 13, fontWeight: isActive ? 550 : 450,
            }}>
              <Icon name={item.icon} size={15} stroke={isActive ? 1.9 : 1.6}/>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{
                fontSize: 9, fontWeight: 600, color: 'var(--accent)',
                background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                padding: '2px 5px', borderRadius: 4, letterSpacing: 0.3,
              }}>{item.badge}</span>}
            </div>
          );
        })}
      </nav>
      <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Avatar name="junhee woo" initials="JW" size={28} ring="var(--sidebar)"/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500 }}>junhee woo</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Work</div>
        </div>
      </div>
    </aside>
  );
};

// ============ TOPBAR ============
const PHTopbar = () => (
  <header style={{
    height: 52, display: 'flex', alignItems: 'center', gap: 12,
    padding: '0 20px', borderBottom: '1px solid var(--border)',
    background: 'color-mix(in oklch, var(--bg) 80%, var(--surface) 20%)',
    backdropFilter: 'saturate(180%) blur(14px)',
    flexShrink: 0,
  }}>
    <div style={{
      flex: '1 1 240px', maxWidth: 560, minWidth: 160, height: 30, borderRadius: 8,
      background: 'var(--surface-2)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px',
      color: 'var(--text-3)', fontSize: 12.5, whiteSpace: 'nowrap', overflow: 'hidden',
    }}>
      <Icon name="search" size={13}/>
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>Search this project</span>
      <span style={{ fontSize: 10.5, fontFamily: 'ui-monospace, monospace', color: 'var(--text-3)', flexShrink: 0 }}>⌘K</span>
    </div>
    <div style={{ flex: 1 }}/>
    <Btn size="sm" variant="subtle" iconRight="chevron-down">Hybrid</Btn>
    <Btn size="sm" variant="ghost" icon="gear" title="Settings"/>
    <Btn size="sm" variant="ghost">Admin</Btn>
  </header>
);

// ============ PROJECT STRIP ============
// Thin briefing bar shown beneath the topbar on Home.
// Gives project-level orientation without dominating the page.
const PHProjectStrip = ({ variant = 'full' }) => {
  const p = PH_PROJECT;
  const hasWeek = typeof p.weekNow === 'number' && typeof p.weekTotal === 'number' && p.weekTotal > 0;
  const hasTeam = Array.isArray(p.team) && p.team.length > 0;
  const progress = hasWeek ? p.weekNow / p.weekTotal : 0;
  return (
    <div style={{
      padding: '18px 28px 16px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--surface)',
      display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: '1 1 auto', minWidth: 0 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 9,
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 15, fontWeight: 600, flexShrink: 0,
          letterSpacing: -0.3,
        }}>M</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>{p.name}</h1>
            <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{p.client} · {p.stream}</span>
          </div>
        </div>
      </div>

      {/* Week progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase' }}>Week</div>
          {hasWeek ? (
            <div style={{ fontSize: 14, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
              {p.weekNow}<span style={{ color: 'var(--text-3)', fontWeight: 400 }}> / {p.weekTotal}</span>
            </div>
          ) : (
            <button style={{
              background: 'transparent', border: '1px dashed var(--border-strong)',
              color: 'var(--text-3)', fontSize: 11.5, padding: '3px 8px',
              borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit', marginTop: 2,
            }}>+ Set timeline</button>
          )}
        </div>
        {hasWeek && (
          <div style={{
            width: 120, height: 6, borderRadius: 3,
            background: 'var(--surface-3)', overflow: 'hidden',
          }}>
            <div style={{
              width: `${progress * 100}%`, height: '100%',
              background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
              borderRadius: 3,
            }}/>
          </div>
        )}
      </div>

      {/* Interviews count */}
      <div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase' }}>Interviews</div>
        <div style={{ fontSize: 14, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
          {p.interviews.done}
        </div>
      </div>

      {/* Team */}
      {variant === 'full' && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 4 }}>Team</div>
          {hasTeam ? (
            <div style={{ display: 'flex' }}>
              {p.team.map((m, i) => (
                <Avatar key={m.name}
                  name={`${m.name} · ${m.role}`}
                  initials={m.initials}
                  size={26}
                  ring="var(--surface)"
                  style={{ marginLeft: i > 0 ? -6 : 0 }}
                />
              ))}
            </div>
          ) : (
            <button style={{
              background: 'transparent', border: '1px dashed var(--border-strong)',
              color: 'var(--text-3)', fontSize: 11.5, padding: '3px 8px',
              borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit',
              display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>
              <Icon name="plus" size={11}/> Invite team
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// ============ SECTION HEADER ============
const PHSectionHeader = ({ title, subtitle, right }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12, gap: 16 }}>
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2, margin: 0 }}>{title}</h2>
      {subtitle && <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>{subtitle}</div>}
    </div>
    {right}
  </div>
);

// ============ QUESTION ROW (shared) ============
// Used by variants A and C.
const PHQuestionRow = ({ q, compact = false }) => {
  const pct = q.total ? q.answered / q.total : 0;
  const colors = {
    converging: { bar: 'var(--success)', dot: 'var(--success)', label: 'Converging' },
    open: { bar: 'var(--warning)', dot: 'var(--warning)', label: 'In progress' },
    gap: { bar: 'var(--text-3)', dot: 'var(--danger)', label: 'No answer yet' },
  };
  const c = colors[q.status];
  return (
    <div style={{
      padding: compact ? '10px 12px' : '14px 16px',
      borderBottom: '1px solid var(--border)',
      background: 'transparent',
      cursor: 'pointer',
      transition: 'background 120ms ease',
    }}
    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{
          width: 7, height: 7, borderRadius: 4, flexShrink: 0, marginTop: 7,
          background: c.dot,
        }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: compact ? 12.5 : 13.5,
            fontWeight: 500, color: 'var(--text)',
            letterSpacing: -0.1, lineHeight: 1.4,
          }}>{q.text}</div>

          {!compact && q.lastQuote && (
            <div style={{
              fontSize: 12, color: 'var(--text-2)', marginTop: 6,
              paddingLeft: 8, borderLeft: `2px solid var(--border-strong)`,
              fontStyle: 'italic', lineHeight: 1.45,
            }}>
              {q.lastQuote}
              <span style={{ color: 'var(--text-3)', fontStyle: 'normal', marginLeft: 6 }}>
                — {q.lastQuoteFrom}
              </span>
            </div>
          )}

          {/* progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: compact ? 6 : 10 }}>
            <div style={{
              flex: 1, height: 4, borderRadius: 2,
              background: 'var(--surface-3)', overflow: 'hidden', maxWidth: 200,
            }}>
              <div style={{
                width: `${pct * 100}%`, height: '100%', background: c.bar,
                borderRadius: 2,
              }}/>
            </div>
            <div style={{
              fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums',
              letterSpacing: 0.2, whiteSpace: 'nowrap',
            }}>
              {q.answered} <span style={{ opacity: 0.6 }}>/ {q.total}</span> interviews
            </div>
            <div style={{
              fontSize: 10.5, color: c.dot, fontWeight: 500,
              letterSpacing: 0.3, textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}>{c.label}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============ SHELL ============
// Used by each variation to wrap itself.
const PHShell = ({ children, active = 'home' }) => (
  <div style={{
    ...phThemeDark,
    width: '100%', height: '100%', display: 'flex',
    background: 'var(--bg)', color: 'var(--text)',
    fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
    fontFeatureSettings: '"cv11", "ss01"', letterSpacing: -0.1,
  }}>
    <PHSidebar active={active}/>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <PHTopbar/>
      {children}
    </div>
  </div>
);

window.phThemeDark = phThemeDark;
window.PHShell = PHShell;
window.PHSidebar = PHSidebar;
window.PHTopbar = PHTopbar;
window.PHProjectStrip = PHProjectStrip;
window.PHSectionHeader = PHSectionHeader;
window.PHQuestionRow = PHQuestionRow;
