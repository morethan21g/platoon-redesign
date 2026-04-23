// Variation B — "Editorial": Airy, content-first, iCloud-esque.
// Lighter surfaces, more whitespace, typographic hierarchy, pill-shaped active states.

const AppB = ({ theme = 'light', accent = 'blue' }) => {
  const { useState, useMemo } = React;
  const [view, setView] = useState('list');
  const [openRow, setOpenRow] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [collapsed, setCollapsed] = useState(false);
  const vars = useMemo(() => themeB(theme, accent), [theme, accent]);
  return (
    <div className="appB" style={{
      ...vars, width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Display", -apple-system, "Pretendard Variable", Pretendard, sans-serif',
      letterSpacing: -0.15,
    }}>
      <SidebarB collapsed={collapsed} onToggle={() => setCollapsed(v => !v)}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopbarB/>
        {view === 'list'
          ? <ListB onOpen={(id) => { setOpenRow(id); setView('detail'); }} selectedIds={selectedIds} setSelectedIds={setSelectedIds}/>
          : <DetailB onBack={() => setView('list')} itemId={openRow}/>}
      </div>
    </div>
  );
};

const themeB = (theme, accent) => {
  const accents = {
    blue:   { accent: 'oklch(60% 0.17 245)', accent2: 'oklch(68% 0.15 235)', accentHover: 'oklch(54% 0.18 245)' },
    indigo: { accent: 'oklch(55% 0.2 280)', accent2: 'oklch(64% 0.17 275)', accentHover: 'oklch(48% 0.2 280)' },
    graphite: { accent: 'oklch(40% 0.02 270)', accent2: 'oklch(55% 0.015 270)', accentHover: 'oklch(30% 0.02 270)' },
  };
  const a = accents[accent] || accents.blue;
  if (theme === 'light') {
    return {
      '--bg': 'oklch(99% 0.003 90)', // warm paper
      '--surface': 'oklch(100% 0 0)',
      '--surface-2': 'oklch(97% 0.004 90)',
      '--surface-3': 'oklch(94% 0.005 90)',
      '--sidebar': 'oklch(99% 0.003 90)',
      '--border': 'oklch(92% 0.005 90)',
      '--border-strong': 'oklch(85% 0.006 90)',
      '--text': 'oklch(18% 0.01 260)',
      '--text-2': 'oklch(42% 0.008 260)',
      '--text-3': 'oklch(62% 0.006 260)',
      '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
      '--chip-bg': 'oklch(95% 0.005 90)', '--chip-fg': 'oklch(32% 0.01 260)',
      '--success': 'oklch(55% 0.14 150)', '--warning': 'oklch(64% 0.16 65)', '--danger': 'oklch(55% 0.18 25)',
      '--analyst': 'oklch(55% 0.14 45)', '--expert': 'oklch(50% 0.16 250)',
    };
  }
  return {
    '--bg': 'oklch(14% 0.005 260)',
    '--surface': 'oklch(17% 0.008 260)',
    '--surface-2': 'oklch(21% 0.01 260)',
    '--surface-3': 'oklch(25% 0.012 260)',
    '--sidebar': 'oklch(14% 0.005 260)',
    '--border': 'oklch(24% 0.01 260)',
    '--border-strong': 'oklch(32% 0.012 260)',
    '--text': 'oklch(96% 0.005 260)',
    '--text-2': 'oklch(72% 0.008 260)',
    '--text-3': 'oklch(55% 0.01 260)',
    '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
    '--chip-bg': 'oklch(24% 0.01 260)', '--chip-fg': 'oklch(80% 0.01 260)',
    '--success': 'oklch(70% 0.14 150)', '--warning': 'oklch(76% 0.14 70)', '--danger': 'oklch(68% 0.18 25)',
    '--analyst': 'oklch(75% 0.14 45)', '--expert': 'oklch(70% 0.15 250)',
  };
};

const SidebarB = ({ collapsed, onToggle }) => (
  <aside style={{ width: collapsed ? 64 : 228, flexShrink: 0, background: 'var(--sidebar)', display: 'flex', flexDirection: 'column', transition: 'width 220ms' }}>
    <div style={{ height: 60, display: 'flex', alignItems: 'center', padding: '0 18px' }}>
      <PlatoonMark/>
    </div>
    <div style={{ padding: '4px 12px 10px' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8, width: '100%',
        padding: '8px 10px', borderRadius: 10, border: 'none',
        background: 'var(--surface-2)', color: 'var(--text)', fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <div style={{ width: 16, height: 16, borderRadius: 4, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))' }}/>
        {!collapsed && <><span style={{ flex: 1, textAlign: 'left', fontWeight: 500 }}>Default</span><Icon name="chevron-down" size={11}/></>}
      </button>
    </div>
    <nav style={{ flex: 1, padding: '4px 10px', overflow: 'auto' }}>
      {NAV_ITEMS.map(item => (
        <div key={item.id} style={{
          display: 'flex', alignItems: 'center', gap: 11, padding: collapsed ? '10px' : '9px 12px',
          borderRadius: 999, marginBottom: 2, cursor: 'pointer',
          background: item.active ? 'var(--text)' : 'transparent',
          color: item.active ? 'var(--bg)' : 'var(--text-2)',
          fontSize: 13, fontWeight: item.active ? 550 : 450,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
        onMouseEnter={e => { if (!item.active) e.currentTarget.style.background = 'var(--surface-2)'; }}
        onMouseLeave={e => { if (!item.active) e.currentTarget.style.background = 'transparent'; }}>
          <Icon name={item.icon} size={15} stroke={item.active ? 1.9 : 1.6}/>
          {!collapsed && (<>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 5px', borderRadius: 4, background: item.active ? 'color-mix(in oklch, var(--bg) 20%, transparent)' : 'color-mix(in oklch, var(--accent) 18%, transparent)', color: item.active ? 'var(--bg)' : 'var(--accent)' }}>{item.badge}</span>}
          </>)}
        </div>
      ))}
    </nav>
    <div style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 30, height: 30, borderRadius: 15, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 600 }}>N</div>
      {!collapsed && <><div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>junhee woo</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Platoon Work</div>
      </div>
      <button onClick={onToggle} style={{ border: 'none', background: 'transparent', color: 'var(--text-3)', cursor: 'pointer', padding: 4 }}><Icon name="sidebar" size={14}/></button></>}
    </div>
  </aside>
);

const TopbarB = () => (
  <header style={{
    height: 60, display: 'flex', alignItems: 'center', gap: 14, padding: '0 28px',
  }}>
    <div style={{
      flex: 1, maxWidth: 480, height: 34, borderRadius: 999,
      background: 'var(--surface-2)',
      display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px',
      color: 'var(--text-3)', fontSize: 13,
    }}>
      <Icon name="search" size={14}/>
      <span style={{ flex: 1 }}>Search keywords, interviews, and projects</span>
      <span style={{ fontSize: 11, fontFamily: 'ui-monospace, monospace' }}>⌘K</span>
    </div>
    <div style={{ flex: 1 }}/>
    <Btn size="md" variant="ghost" iconRight="chevron-down">Hybrid Search</Btn>
    <Btn size="md" variant="ghost">Admin</Btn>
  </header>
);

const ListB = ({ onOpen, selectedIds, setSelectedIds }) => {
  const { useState } = React;
  const [filter, setFilter] = useState('all');
  const toggle = (id) => { const s = new Set(selectedIds); s.has(id) ? s.delete(id) : s.add(id); setSelectedIds(s); };
  return (
    <main style={{ flex: 1, overflow: 'auto', padding: '8px 40px 60px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550, marginBottom: 6 }}>Workspace · Default</div>
            <h1 style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.8, margin: 0 }}>Interviews</h1>
            <p style={{ fontSize: 14, color: 'var(--text-2)', margin: '6px 0 0', maxWidth: 560 }}>
              {INTERVIEW_LIST.length} interviews across {new Set(INTERVIEW_LIST.map(i => i.company).filter(Boolean)).size} companies — {selectedIds.size > 0 ? `${selectedIds.size} selected` : 'the latest was 2 hours ago.'}
            </p>
          </div>
          <Btn variant="solid" icon="plus" size="lg">New Interview</Btn>
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 18, alignItems: 'center' }}>
          {[['all', 'All'], ['internal', 'Internal'], ['external', 'External'], ['recent', 'This week']].map(([k, lbl]) => (
            <button key={k} onClick={() => setFilter(k)} style={{
              padding: '6px 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 500,
              background: filter === k ? 'var(--text)' : 'transparent',
              color: filter === k ? 'var(--bg)' : 'var(--text-2)',
              border: '1px solid ' + (filter === k ? 'var(--text)' : 'var(--border)'),
              cursor: 'pointer', fontFamily: 'inherit',
            }}>{lbl}</button>
          ))}
          <div style={{ flex: 1 }}/>
          <Btn size="sm" variant="ghost" icon="sort">Date</Btn>
        </div>

        {/* Card-style list rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '28px minmax(240px, 2.4fr) 84px 110px 100px 82px 130px 28px',
            padding: '6px 18px', fontSize: 11, color: 'var(--text-3)',
            letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550,
          }}>
            <div></div><div>Interview</div><div>Type</div><div>Segment</div><div>Company</div><div>Network</div><div>Date</div><div></div>
          </div>
          {INTERVIEW_LIST.map(it => {
            const sel = selectedIds.has(it.id);
            return (
              <div key={it.id} onClick={() => onOpen(it.id)} style={{
                display: 'grid', gridTemplateColumns: '28px minmax(240px, 2.4fr) 84px 110px 100px 82px 130px 28px',
                padding: '14px 18px', alignItems: 'center', borderRadius: 14,
                background: sel ? 'color-mix(in oklch, var(--accent) 8%, var(--surface))' : 'var(--surface)',
                border: '1px solid ' + (sel ? 'color-mix(in oklch, var(--accent) 30%, transparent)' : 'var(--border)'),
                cursor: 'pointer', fontSize: 13.5,
                transition: 'transform 120ms, border-color 120ms, background 120ms',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = sel ? 'color-mix(in oklch, var(--accent) 30%, transparent)' : 'var(--border)'; }}
              >
                <div onClick={e => { e.stopPropagation(); toggle(it.id); }}><input type="checkbox" checked={sel} onChange={() => {}} style={{ accentColor: 'var(--accent)' }}/></div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center', minWidth: 0 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: it.status === 'reprocessing' ? 'color-mix(in oklch, var(--accent) 16%, transparent)' : 'linear-gradient(135deg, var(--surface-2), var(--surface-3))',
                    color: it.status === 'reprocessing' ? 'var(--accent)' : 'var(--text-2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {it.status === 'reprocessing'
                      ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/></svg>
                      : <Icon name="mic" size={15}/>}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 550, letterSpacing: -0.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 2 }}>{it.subtitle}</div>
                  </div>
                </div>
                <div><Chip tone="blue">{it.type}</Chip></div>
                <div style={{ color: 'var(--text-2)', fontSize: 13 }}>{it.segment}</div>
                <div style={{ color: 'var(--text-2)', fontSize: 13 }}>{it.company}</div>
                <div style={{ fontSize: 12.5, color: it.network === 'External' ? 'var(--accent)' : 'var(--text-2)' }}>{it.network}</div>
                <div style={{ color: 'var(--text-3)', fontSize: 12.5, fontVariantNumeric: 'tabular-nums' }}>{it.date}</div>
                <div style={{ color: 'var(--text-3)' }}><Icon name="chevron-right" size={14}/></div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

Object.assign(window, { AppB, SidebarB, TopbarB, ListB, themeB });
