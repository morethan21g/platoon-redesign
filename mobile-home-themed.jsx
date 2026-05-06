// Mobile Home — themeable variant (light + dark)
// Companion to mobile-home.jsx; receives a `theme` prop ('light' | 'dark')
// and overrides the CSS tokens defined in mobile-shared.jsx accordingly.

const MOBILE_TOKENS_DARK = {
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
  '--analyst': 'oklch(72% 0.13 45)',
  '--expert': 'oklch(72% 0.14 245)',
};

// Themed kind badge — colors swap by theme
const MKindBadgeThemed = ({ kind, dark }) => {
  const map = {
    'Expert Interview': dark
      ? { bg: 'color-mix(in oklch, oklch(65% 0.16 245) 18%, transparent)', fg: 'oklch(78% 0.12 240)', dot: 'oklch(72% 0.14 240)' }
      : { bg: 'oklch(95% 0.03 245)', fg: 'oklch(42% 0.15 245)', dot: 'oklch(55% 0.17 245)' },
    'Client Meeting': dark
      ? { bg: 'color-mix(in oklch, oklch(75% 0.14 70) 18%, transparent)', fg: 'oklch(82% 0.11 70)', dot: 'oklch(78% 0.13 70)' }
      : { bg: 'oklch(95% 0.04 75)', fg: 'oklch(48% 0.13 55)', dot: 'oklch(65% 0.14 65)' },
    'General Meeting': dark
      ? { bg: 'color-mix(in oklch, oklch(70% 0.015 260) 22%, transparent)', fg: 'oklch(78% 0.01 260)', dot: 'oklch(68% 0.015 260)' }
      : { bg: 'oklch(94% 0.006 260)', fg: 'oklch(40% 0.012 260)', dot: 'oklch(55% 0.02 260)' },
  };
  const c = map[kind] || map['General Meeting'];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      height: 20, padding: '0 8px', fontSize: 10.5, fontWeight: 500,
      background: c.bg, color: c.fg, borderRadius: 999, whiteSpace: 'nowrap', letterSpacing: 0.1,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: 3, background: c.dot }}/>
      {kind}
    </span>
  );
};

// MobileApp wrapper that accepts a theme prop
const MobileAppThemed = ({ children, theme = 'light', style = {} }) => {
  const stop = React.useCallback((e) => { e.stopPropagation(); }, []);
  const tokens = theme === 'dark' ? MOBILE_TOKENS_DARK : MOBILE_TOKENS_LIGHT;
  return (
    <div
      onWheelCapture={stop}
      onTouchMoveCapture={stop}
      style={{
        ...tokens,
        background: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: mobileFont,
        fontFeatureSettings: '"cv11", "ss01"',
        letterSpacing: -0.1,
        minHeight: '100%',
        display: 'flex', flexDirection: 'column',
        paddingTop: MOBILE_TOP_INSET,
        ...style,
      }}>
      {children}
    </div>
  );
};

const MobileHomeThemed = ({ theme = 'light' }) => {
  const { useState } = React;
  const dark = theme === 'dark';

  const projects = [
    { id: 'meridian', name: 'Project Meridian', client: 'Logistics Co.', stream: 'Market Entry',     interviews: 12, status: 'Week 4 of 8' },
    { id: 'atlas',    name: 'Project Atlas',    client: 'Retail Group',  stream: 'Cost Diagnostic',  interviews: 7,  status: 'Week 2 of 6' },
    { id: 'horizon',  name: 'Project Horizon',  client: 'FinServ Co.',   stream: 'Digital Tx',       interviews: 18, status: 'Week 6 of 10' },
  ];

  const interviews = [
    { id: 1, title: 'CSO, 글로벌 물류 플랫폼 A사',     kind: 'Expert Interview', case: 'Project Meridian', duration: '1h 02m', when: 'Today 14:30', summary: 'Korean logistics margin sits in the middle mile, not last mile.', share: 'shared' },
    { id: 2, title: '클라이언트 Steering Committee', kind: 'Client Meeting',   case: 'Project Meridian', duration: '1h 45m', when: 'Today 09:00', summary: 'Phase 1 deliverables must close by Q3.', share: 'processing' },
    { id: 3, title: 'VP of Operations, 경쟁사 B',     kind: 'Expert Interview', case: 'Project Atlas',    duration: '54m',     when: 'Yesterday',    summary: 'Automation ROI turns positive in year 2.', share: 'shared' },
    { id: 4, title: '산업운영본부장, C그룹',           kind: 'Expert Interview', case: 'Project Atlas',    duration: '1h 18m', when: '2d ago',       summary: 'Org resistance outweighed tech hurdles.', share: 'private' },
  ];

  const [filter, setFilter] = useState('all');

  return (
    <MobileAppThemed theme={theme}>
      {/* Sticky top bar */}
      <div style={{
        position: 'sticky', top: MOBILE_TOP_INSET, zIndex: 5, background: 'var(--bg)',
        padding: '8px 16px 10px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <MMark size={24}/>
          <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3 }}>Platoon</span>
          <div style={{ flex: 1 }}/>
          <div style={{
            width: 28, height: 28, borderRadius: 14,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 600,
          }}>JW</div>
        </div>
        <div style={{
          height: 36, borderRadius: 10, background: 'var(--surface-2)',
          border: '1px solid var(--border)', display: 'flex', alignItems: 'center',
          gap: 8, padding: '0 12px', color: 'var(--text-3)', fontSize: 13.5,
        }}>
          <MIcon name="search" size={15}/>
          <span>Search interviews, projects…</span>
        </div>
      </div>

      <div style={{ padding: '20px 16px 120px' }}>
        {/* Greeting */}
        <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.5, margin: '0 0 6px' }}>
          Good morning, Junhee.
        </h1>
        <div style={{ fontSize: 13.5, color: 'var(--text-2)', marginBottom: 20, lineHeight: 1.5 }}>
          Just wrapped an interview? Upload it.
        </div>

        {/* Upload CTA card */}
        <div style={{
          border: '1.5px dashed var(--border-strong)',
          background: 'var(--surface)', borderRadius: 14, padding: '20px 18px',
          marginBottom: 28, display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'var(--accent-soft)', color: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <MIcon name="plus" size={22}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.1 }}>Upload an interview</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>
              Audio, video, or transcript
            </div>
          </div>
          <MIcon name="chev-r" size={18} style={{ color: 'var(--text-3)' }}/>
        </div>

        {/* Recent projects */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2, margin: 0 }}>Recent projects</h2>
          <button style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: 'var(--accent)', fontSize: 12.5, fontFamily: 'inherit', padding: 4,
            display: 'inline-flex', alignItems: 'center', gap: 2,
          }}>All <MIcon name="chev-r" size={12}/></button>
        </div>

        {/* Horizontal project cards */}
        <div style={{
          display: 'flex', gap: 10, overflowX: 'auto',
          paddingBottom: 4,
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
        }}>
          {projects.map(p => (
            <div key={p.id} style={{
              flex: '0 0 232px', scrollSnapAlign: 'start',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 12, padding: 14,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-3)' }}>
                  <MIcon name="folder" size={13}/>
                </div>
                <span style={{
                  fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 999,
                  background: 'var(--chip-bg)', color: 'var(--chip-fg)',
                  letterSpacing: 0.1,
                }}>{p.status}</span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: -0.1, marginBottom: 2 }}>{p.name}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 10 }}>{p.client} · {p.stream}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>
                <b style={{ color: 'var(--text)' }}>{p.interviews}</b> interviews
              </div>
            </div>
          ))}
          <div style={{ flex: '0 0 1px' }}/>
        </div>

        <div style={{ height: 24 }}/>

        {/* Recent interviews header */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2, margin: 0 }}>Recent interviews</h2>
        </div>

        {/* Filter tabs */}
        <div style={{ marginBottom: 12 }}>
          <MSegment value={filter} onChange={setFilter} items={[
            { id: 'all', label: 'All' }, { id: 'expert', label: 'Expert' },
            { id: 'client', label: 'Client' }, { id: 'general', label: 'General' },
          ]}/>
        </div>

        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden',
        }}>
          {interviews.map((iv, i) => {
            const processing = iv.share === 'processing';
            return (
              <div key={iv.id} style={{
                padding: '13px 14px',
                borderBottom: i < interviews.length - 1 ? '1px solid var(--border)' : 'none',
                display: 'flex', flexDirection: 'column', gap: 6,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  {processing && <span style={{ width: 6, height: 6, borderRadius: 4, background: 'var(--accent)', flexShrink: 0 }}/>}
                  <MKindBadgeThemed kind={iv.kind} dark={dark}/>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', marginLeft: 'auto' }}>{iv.when}</span>
                </div>
                <div style={{
                  fontSize: 14, fontWeight: 600, letterSpacing: -0.2, lineHeight: 1.35,
                  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                }}>{iv.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.5 }}>{iv.summary}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                  <span>{iv.case}</span><span>·</span><span>{iv.duration}</span>
                  <div style={{ flex: 1 }}/>
                  {iv.share === 'shared' && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--success)', fontWeight: 500 }}>
                      <MIcon name="share" size={11}/> Shared
                    </span>
                  )}
                  {iv.share === 'private' && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--text-3)', fontWeight: 500 }}>
                      <MIcon name="lock" size={11}/> Private
                    </span>
                  )}
                  {processing && (
                    <span style={{ color: 'var(--accent)', fontWeight: 500 }}>Processing…</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <MTabBar active="home"/>
    </MobileAppThemed>
  );
};

Object.assign(window, { MobileHomeThemed, MobileAppThemed, MOBILE_TOKENS_DARK, MKindBadgeThemed });
