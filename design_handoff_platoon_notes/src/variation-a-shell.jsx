// Variation A — "Refined": Closest to current structure, elevated with Apple polish.
// Familiar split view, but with proper hierarchy, spacing, and a proper audio player.

const AppA = ({ theme = 'dark', accent = 'blue', density = 'comfortable' }) => {
  const { useState, useEffect, useRef, useMemo } = React;
  const [view, setView] = useState('list'); // list | detail
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [openRow, setOpenRow] = useState(null);

  const openDetail = (id) => { setOpenRow(id); setView('detail'); };
  const back = () => setView('list');

  const themeVars = useMemo(() => themeA(theme, accent), [theme, accent]);

  return (
    <div className="appA" style={{
      ...themeVars,
      width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
      fontFeatureSettings: '"cv11", "ss01"', letterSpacing: -0.1,
    }}>
      <SidebarA collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(v => !v)} onNav={(id) => { if (id === 'interviews') setView('list'); }}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopbarA/>
        {view === 'list'
          ? <InterviewListA onOpen={openDetail} selectedIds={selectedIds} setSelectedIds={setSelectedIds} density={density}/>
          : <InterviewDetailA onBack={back} itemId={openRow}/>}
      </div>
    </div>
  );
};

const themeA = (theme, accent) => {
  const accents = {
    blue:   { accent: 'oklch(62% 0.18 250)', accent2: 'oklch(70% 0.16 240)', accentHover: 'oklch(56% 0.19 250)' },
    indigo: { accent: 'oklch(58% 0.18 280)', accent2: 'oklch(66% 0.17 275)', accentHover: 'oklch(52% 0.19 280)' },
    graphite: { accent: 'oklch(55% 0.02 270)', accent2: 'oklch(62% 0.02 270)', accentHover: 'oklch(48% 0.02 270)' },
  };
  const a = accents[accent] || accents.blue;
  if (theme === 'light') {
    return {
      '--bg': 'oklch(98.5% 0.003 260)',
      '--surface': 'oklch(100% 0 0)',
      '--surface-2': 'oklch(96% 0.004 260)',
      '--surface-3': 'oklch(93% 0.005 260)',
      '--sidebar': 'oklch(97% 0.003 260)',
      '--border': 'oklch(90% 0.005 260)',
      '--border-strong': 'oklch(82% 0.005 260)',
      '--text': 'oklch(22% 0.01 260)',
      '--text-2': 'oklch(44% 0.008 260)',
      '--text-3': 'oklch(60% 0.006 260)',
      '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
      '--chip-bg': 'oklch(94% 0.004 260)', '--chip-fg': 'oklch(35% 0.01 260)',
      '--success': 'oklch(62% 0.14 150)', '--warning': 'oklch(70% 0.14 70)', '--danger': 'oklch(58% 0.18 25)',
      '--analyst': 'oklch(62% 0.14 45)', '--expert': 'oklch(55% 0.16 250)',
    };
  }
  return {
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
    '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
    '--chip-bg': 'oklch(26% 0.01 260)', '--chip-fg': 'oklch(78% 0.01 260)',
    '--success': 'oklch(72% 0.14 150)', '--warning': 'oklch(78% 0.14 70)', '--danger': 'oklch(68% 0.18 25)',
    '--analyst': 'oklch(75% 0.14 45)', '--expert': 'oklch(70% 0.15 250)',
  };
};

// ================= SIDEBAR =================
const SidebarA = ({ collapsed, onToggle, onNav }) => {
  const w = collapsed ? 60 : 220;
  return (
    <aside style={{
      width: w, flexShrink: 0, background: 'var(--sidebar)',
      borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
      transition: 'width 240ms cubic-bezier(.2,.8,.2,1)',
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
          <Icon name="tag" size={13}/>
          {!collapsed && <><span style={{ flex: 1, textAlign: 'left' }}>Default</span><Icon name="chevron-down" size={12}/></>}
        </button>
      </div>
      <nav style={{ flex: 1, padding: 8, overflow: 'auto' }}>
        {NAV_ITEMS.map(item => (
          <div key={item.id} onClick={() => onNav && onNav(item.id)} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '8px 10px' : '7px 10px',
            borderRadius: 7, marginBottom: 2, cursor: 'pointer',
            background: item.active ? 'color-mix(in oklch, var(--accent) 18%, transparent)' : 'transparent',
            color: item.active ? 'var(--accent)' : 'var(--text-2)',
            fontSize: 13, fontWeight: item.active ? 550 : 450,
          }}
          onMouseEnter={e => { if (!item.active) e.currentTarget.style.background = 'var(--surface-2)'; }}
          onMouseLeave={e => { if (!item.active) e.currentTarget.style.background = 'transparent'; }}>
            <Icon name={item.icon} size={15} stroke={item.active ? 1.9 : 1.6}/>
            {!collapsed && (<>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--accent)', background: 'color-mix(in oklch, var(--accent) 16%, transparent)', padding: '2px 5px', borderRadius: 4, letterSpacing: 0.3 }}>{item.badge}</span>}
            </>)}
          </div>
        ))}
      </nav>
      <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 14, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11.5, fontWeight: 600 }}>N</div>
        {!collapsed && <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>junhee woo</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Work</div>
        </div>}
        <button onClick={onToggle} style={{
          width: 24, height: 24, border: 'none', background: 'transparent', color: 'var(--text-3)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4,
        }} title="Toggle sidebar">
          <Icon name="sidebar" size={14}/>
        </button>
      </div>
    </aside>
  );
};

// ================= TOPBAR =================
const TopbarA = () => (
  <header style={{
    height: 52, display: 'flex', alignItems: 'center', gap: 12,
    padding: '0 20px', borderBottom: '1px solid var(--border)',
    background: 'color-mix(in oklch, var(--bg) 80%, var(--surface) 20%)',
    backdropFilter: 'saturate(180%) blur(14px)',
  }}>
    <div style={{
      flex: 1, maxWidth: 560, height: 30, borderRadius: 8,
      background: 'var(--surface-2)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px',
      color: 'var(--text-3)', fontSize: 12.5,
    }}>
      <Icon name="search" size={13}/>
      <span style={{ flex: 1 }}>Search keywords, interviews, and projects</span>
      <span style={{ fontSize: 10.5, fontFamily: 'ui-monospace, monospace', color: 'var(--text-3)' }}>⌘K</span>
    </div>
    <div style={{ flex: 1 }}/>
    <Btn size="sm" variant="subtle" iconRight="chevron-down">Hybrid</Btn>
    <Btn size="sm" variant="ghost" icon="gear" title="Settings"/>
    <Btn size="sm" variant="ghost">Admin</Btn>
  </header>
);

// ================= INTERVIEW LIST =================
const InterviewListA = ({ onOpen, selectedIds, setSelectedIds, density }) => {
  const [sort, setSort] = useState('date');
  const [filter, setFilter] = useState('all');
  const rowH = density === 'compact' ? 40 : 48;
  const toggle = (id) => {
    const s = new Set(selectedIds);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelectedIds(s);
  };
  const toggleAll = () => {
    if (selectedIds.size === INTERVIEW_LIST.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(INTERVIEW_LIST.map(i => i.id)));
  };
  const allSelected = selectedIds.size === INTERVIEW_LIST.length;
  return (
    <main style={{ flex: 1, overflow: 'auto', padding: '24px 32px' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 2 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0 }}>My Interviews</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn variant="subtle" icon="download" size="md">Download <span style={{ color: 'var(--text-3)', marginLeft: 2 }}>{selectedIds.size}</span></Btn>
          <Btn variant="danger" icon="trash" size="md">Delete <span style={{ marginLeft: 2, opacity: 0.7 }}>{selectedIds.size}</span></Btn>
          <Btn variant="solid" icon="plus" size="md">New Interview</Btn>
        </div>
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 18 }}>
        {INTERVIEW_LIST.length} interviews · {selectedIds.size > 0 ? `${selectedIds.size} selected` : 'Tap a row to open'}
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
        {[
          ['all', 'All', INTERVIEW_LIST.length],
          ['internal', 'Internal', INTERVIEW_LIST.filter(i => i.network === 'Internal').length],
          ['external', 'External', INTERVIEW_LIST.filter(i => i.network === 'External').length],
          ['recent', 'Last 7 days', 4],
        ].map(([k, lbl, n]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            padding: '5px 11px', borderRadius: 7, fontSize: 12, fontWeight: 500,
            background: filter === k ? 'var(--surface-3)' : 'transparent',
            color: filter === k ? 'var(--text)' : 'var(--text-2)',
            border: '1px solid ' + (filter === k ? 'var(--border-strong)' : 'transparent'),
            cursor: 'pointer', fontFamily: 'inherit',
          }}>{lbl} <span style={{ color: 'var(--text-3)', marginLeft: 4 }}>{n}</span></button>
        ))}
        <div style={{ flex: 1 }}/>
        <Btn size="sm" variant="ghost" icon="filter">Filter</Btn>
        <Btn size="sm" variant="ghost" icon="sort">Sort: Date</Btn>
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--surface)', borderRadius: 12, border: '1px solid var(--border)',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '36px minmax(260px, 2.2fr) 78px 108px 108px 108px 84px 76px 120px 140px 30px',
          gap: 0, padding: '0 14px', height: 38,
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface-2)',
          fontSize: 11.5, fontWeight: 550, color: 'var(--text-3)',
          letterSpacing: 0.3, textTransform: 'uppercase',
          alignItems: 'center',
        }}>
          <div><input type="checkbox" checked={allSelected} onChange={toggleAll} style={{ accentColor: 'var(--accent)' }}/></div>
          <div>Name</div>
          <div>Type</div>
          <div>Segment</div>
          <div>Job Title</div>
          <div>Company</div>
          <div>Network</div>
          <div>Cost</div>
          <div>Created By</div>
          <div>Date</div>
          <div></div>
        </div>
        {INTERVIEW_LIST.map((it, i) => {
          const sel = selectedIds.has(it.id);
          return (
            <div key={it.id}
              onClick={() => onOpen(it.id)}
              style={{
                display: 'grid',
                gridTemplateColumns: '36px minmax(260px, 2.2fr) 78px 108px 108px 108px 84px 76px 120px 140px 30px',
                padding: '0 14px', height: rowH, alignItems: 'center',
                borderBottom: i < INTERVIEW_LIST.length - 1 ? '1px solid var(--border)' : 'none',
                background: sel ? 'color-mix(in oklch, var(--accent) 8%, transparent)' : 'transparent',
                cursor: 'pointer', fontSize: 13,
                transition: 'background 80ms ease',
              }}
              onMouseEnter={e => { if (!sel) e.currentTarget.style.background = 'var(--surface-2)'; }}
              onMouseLeave={e => { if (!sel) e.currentTarget.style.background = 'transparent'; }}
            >
              <div onClick={e => { e.stopPropagation(); toggle(it.id); }}>
                <input type="checkbox" checked={sel} onChange={() => {}} style={{ accentColor: 'var(--accent)' }}/>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: it.status === 'reprocessing' ? 'color-mix(in oklch, var(--accent) 20%, transparent)' : 'var(--surface-2)',
                  color: it.status === 'reprocessing' ? 'var(--accent)' : 'var(--text-2)',
                }}>
                  {it.status === 'reprocessing'
                    ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/></svg>
                    : <Icon name="mic" size={12} stroke={1.8}/>}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 500, color: 'var(--text)', fontSize: 13.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', letterSpacing: -0.1 }}>{it.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 1 }}>{it.subtitle}</div>
                </div>
              </div>
              <div><Chip tone="blue">{it.type}</Chip></div>
              <div style={{ color: 'var(--text-2)' }}>{it.segment || '—'}</div>
              <div style={{ color: 'var(--text-2)' }}>{it.jobTitle || '—'}</div>
              <div style={{ color: 'var(--text-2)' }}>{it.company || '—'}</div>
              <div><span style={{ fontSize: 12, color: it.network === 'Internal' ? 'var(--text-2)' : 'var(--accent)' }}>{it.network || '—'}</span></div>
              <div style={{ color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums' }}>{it.cost}</div>
              <div style={{ color: 'var(--text-2)' }}>{it.createdBy}</div>
              <div style={{ color: 'var(--text-3)', fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>{it.date}</div>
              <div style={{ color: 'var(--text-3)' }} onClick={e => e.stopPropagation()}><Icon name="more" size={16}/></div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, fontSize: 12, color: 'var(--text-3)' }}>
        <div>Showing 1–{INTERVIEW_LIST.length} of {INTERVIEW_LIST.length}</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span>Rows per page: 20</span>
          <Btn size="sm" variant="ghost" icon="chevron-left" disabled/>
          <Btn size="sm" variant="ghost" icon="chevron-right" disabled/>
        </div>
      </div>
    </main>
  );
};

Object.assign(window, { AppA, SidebarA, TopbarA, InterviewListA, themeA });
