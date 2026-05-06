// ===================================================================
// Mobile (web) — Interviews list, Variation B "Editorial" tone
// Adapted from variation-b-shell.jsx ListB for iPhone Safari.
//   • Editorial typography: oversized title, generous breathing room
//   • Pill filter row (dark active state)
//   • Card-style rows: avatar / title / subtitle / chip + meta row
//   • Sticky search row at top, "New" FAB at bottom-right
// ===================================================================

const MobileInterviewsB = ({ dark = false }) => {
  const { useState, useMemo } = React;
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('date');

  const rows = useMemo(() => {
    const list = (window.INTERVIEW_LIST || []);
    let r = list;
    if (filter === 'internal') r = r.filter(it => it.network === 'Internal');
    if (filter === 'external') r = r.filter(it => it.network === 'External');
    if (filter === 'recent')   r = r.slice(0, 5);
    if (query.trim()) {
      const q = query.toLowerCase();
      r = r.filter(it =>
        (it.name || '').toLowerCase().includes(q) ||
        (it.subtitle || '').toLowerCase().includes(q) ||
        (it.company || '').toLowerCase().includes(q)
      );
    }
    return r;
  }, [filter, query]);

  const totalCount = (window.INTERVIEW_LIST || []).length;
  const companyCount = new Set((window.INTERVIEW_LIST || []).map(i => i.company).filter(Boolean)).size;

  // ── Editorial token overrides — light keeps warm paper feel,
  // dark mirrors variation-b-shell.jsx's dark theme exactly.
  const editorial = dark ? {
    '--bg':           'oklch(14% 0.005 260)',
    '--surface':      'oklch(17% 0.008 260)',
    '--surface-2':    'oklch(21% 0.01 260)',
    '--surface-3':    'oklch(25% 0.012 260)',
    '--border':       'oklch(24% 0.01 260)',
    '--border-strong':'oklch(32% 0.012 260)',
    '--text':         'oklch(96% 0.005 260)',
    '--text-2':       'oklch(72% 0.008 260)',
    '--text-3':       'oklch(55% 0.01 260)',
    '--accent':       'oklch(60% 0.17 245)',
    '--accent-2':     'oklch(68% 0.15 235)',
    '--accent-soft':  'color-mix(in oklch, oklch(60% 0.17 245) 18%, transparent)',
    '--chip-bg':      'oklch(24% 0.01 260)',
    '--chip-fg':      'oklch(80% 0.01 260)',
    '--success':      'oklch(70% 0.14 150)',
    '--warning':      'oklch(76% 0.14 70)',
    '--danger':       'oklch(68% 0.18 25)',
  } : {
    '--bg':           'oklch(99% 0.003 90)',
    '--surface':      'oklch(100% 0 0)',
    '--surface-2':    'oklch(97% 0.004 90)',
    '--surface-3':    'oklch(94% 0.005 90)',
    '--border':       'oklch(92% 0.005 90)',
    '--border-strong':'oklch(85% 0.006 90)',
    '--chip-bg':      'oklch(95% 0.005 90)',
  };

  // ── Filter pill row ──
  const FilterPills = () => {
    const pills = [
      { k: 'all',      label: 'All' },
      { k: 'internal', label: 'Internal' },
      { k: 'external', label: 'External' },
      { k: 'recent',   label: 'This week' },
    ];
    return (
      <div className="mib-pill-rail" style={{
        display: 'flex', gap: 6, overflowX: 'auto',
        padding: '2px 16px', // matches header / search row inset exactly
        scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch',
      }}>
        {pills.map(p => {
          const on = filter === p.k;
          return (
            <button key={p.k} onClick={() => setFilter(p.k)}
              style={{
                flexShrink: 0,
                padding: '7px 14px', borderRadius: 999,
                fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
                background: on ? 'var(--text)' : 'transparent',
                color: on ? 'var(--bg)' : 'var(--text-2)',
                border: '1px solid ' + (on ? 'var(--text)' : 'var(--border)'),
                cursor: 'pointer', whiteSpace: 'nowrap',
                letterSpacing: -0.1,
              }}>{p.label}</button>
          );
        })}
      </div>
    );
  };

  // ── Single interview card ──
  const InterviewCard = ({ it }) => {
    const isReproc = it.status === 'reprocessing';
    return (
      <div style={{
        padding: 14, borderRadius: 14,
        background: 'var(--surface)', border: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', gap: 10,
        cursor: 'pointer',
      }}>
        {/* Top row: avatar + title block + chevron */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10, flexShrink: 0,
            background: isReproc
              ? 'color-mix(in oklch, var(--accent) 16%, transparent)'
              : 'linear-gradient(135deg, var(--surface-2), var(--surface-3))',
            color: isReproc ? 'var(--accent)' : 'var(--text-2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {isReproc ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
                style={{ animation: 'mibspin 1.4s linear infinite' }}>
                <path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/>
              </svg>
            ) : (
              <MIcon name="mic" size={17}/>
            )}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 15, fontWeight: 600, letterSpacing: -0.25,
              lineHeight: 1.3,
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>{it.name}</div>
            <div style={{
              fontSize: 12.5, color: 'var(--text-3)', marginTop: 3,
              lineHeight: 1.45,
              display: '-webkit-box', WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}>{it.subtitle}</div>
          </div>

          <MIcon name="chev-r" size={15} style={{ color: 'var(--text-3)', flexShrink: 0, marginTop: 4 }}/>
        </div>

        {/* Bottom row: chips + meta */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
          fontSize: 11.5,
        }}>
          {/* Type chip — blue tint */}
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            height: 20, padding: '0 8px',
            background: 'color-mix(in oklch, var(--accent) 12%, transparent)',
            color: 'var(--accent)', borderRadius: 999,
            fontSize: 10.5, fontWeight: 600, letterSpacing: 0.2,
          }}>{it.type}</span>

          {/* Network chip */}
          <span style={{
            color: it.network === 'External' ? 'var(--accent)' : 'var(--text-2)',
            fontWeight: 500,
          }}>{it.network}</span>

          <span style={{ width: 3, height: 3, borderRadius: 2, background: 'var(--border-strong)' }}/>
          <span style={{ color: 'var(--text-2)' }}>{it.company}</span>
          <span style={{ width: 3, height: 3, borderRadius: 2, background: 'var(--border-strong)' }}/>
          <span style={{ color: 'var(--text-2)' }}>{it.segment}</span>

          <span style={{ flex: 1 }}/>

          <span style={{
            fontSize: 11, color: 'var(--text-3)',
            fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap',
          }}>{it.date}</span>
        </div>
      </div>
    );
  };

  return (
    <MobileWebApp style={editorial}>
      <style>{`
        @keyframes mibspin { to { transform: rotate(360deg); } }
        .mib-pill-rail::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Editorial header — full bleed, generous space */}
      <div style={{ padding: '20px 16px 16px' }}>
        <div style={{
          fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.5,
          textTransform: 'uppercase', fontWeight: 600, marginBottom: 6,
        }}>
          Workspace · Default
        </div>
        <h1 style={{
          fontSize: 30, fontWeight: 600, letterSpacing: -0.7,
          margin: 0, lineHeight: 1.1,
        }}>Interviews</h1>
        <p style={{
          fontSize: 13.5, color: 'var(--text-2)', margin: '8px 0 0',
          lineHeight: 1.5,
        }}>
          {totalCount} interviews across {companyCount} companies.
        </p>
      </div>

      {/* Search row — pill */}
      <div style={{ padding: '0 16px 12px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          height: 38, padding: '0 14px', borderRadius: 999,
          background: 'var(--surface-2)',
          color: 'var(--text-3)', fontSize: 14,
        }}>
          <MIcon name="search" size={15}/>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search interviews"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              fontFamily: 'inherit', fontSize: 14, color: 'var(--text)',
            }}/>
          {query && (
            <button onClick={() => setQuery('')} style={{
              border: 'none', background: 'transparent', color: 'var(--text-3)',
              padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center',
            }}>
              <MIcon name="close" size={14}/>
            </button>
          )}
        </div>
      </div>

      {/* Filter pills — same inset as header & search */}
      <div style={{ paddingBottom: 12 }}>
        <FilterPills/>
      </div>

      {/* Sort + count */}
      <div style={{
        padding: '0 16px 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        fontSize: 12, color: 'var(--text-3)',
      }}>
        <span>{rows.length} {rows.length === 1 ? 'result' : 'results'}</span>
        <button style={{
          border: 'none', background: 'transparent', color: 'var(--text-2)',
          fontSize: 12.5, fontWeight: 500, fontFamily: 'inherit',
          display: 'inline-flex', alignItems: 'center', gap: 4, padding: 0, cursor: 'pointer',
        }}>
          Date
          <MIcon name="chev-d" size={12}/>
        </button>
      </div>

      {/* List */}
      <div style={{
        padding: '0 16px 96px',
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        {rows.map(it => <InterviewCard key={it.id} it={it}/>)}
        {rows.length === 0 && (
          <div style={{
            padding: '40px 20px', textAlign: 'center',
            color: 'var(--text-3)',
          }}>
            <div style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 6 }}>
              No interviews match your filters
            </div>
            <button onClick={() => { setFilter('all'); setQuery(''); }} style={{
              marginTop: 4, padding: '7px 14px', borderRadius: 999,
              border: '1px solid var(--border)', background: 'var(--surface)',
              color: 'var(--text)', fontSize: 12.5, fontFamily: 'inherit',
              cursor: 'pointer',
            }}>Clear filters</button>
          </div>
        )}
      </div>

      {/* Floating "New" — rendered into SafariChrome's overlay slot from the host
          so it sits OUTSIDE this scroll container and stays pinned. (Kept here
          inline as well for layout-flow padding via the bottom 96px on List.) */}
    </MobileWebApp>
  );
};

// Extract the FAB so it can be rendered into SafariChrome's `overlay` slot
// (which is pinned to the viewport, NOT inside the scroll container).
const InterviewsBFab = ({ dark }) => (
  <div style={{
    position: 'absolute', right: 16, bottom: 20,
    pointerEvents: 'auto',
  }}>
    <button style={{
      height: 48, padding: '0 18px', borderRadius: 24,
      border: 'none',
      background: dark ? 'oklch(96% 0.005 260)' : 'oklch(18% 0.01 260)',
      color: dark ? 'oklch(14% 0.005 260)' : 'oklch(99% 0.003 90)',
      fontFamily: '-apple-system, "Pretendard Variable", system-ui, sans-serif',
      fontSize: 14, fontWeight: 600, letterSpacing: -0.1,
      display: 'inline-flex', alignItems: 'center', gap: 7,
      boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.1)',
      cursor: 'pointer',
    }}>
      <MIcon name="plus" size={16} stroke={2.2}/>
      New
    </button>
  </div>
);

Object.assign(window, { MobileInterviewsB, InterviewsBFab });
