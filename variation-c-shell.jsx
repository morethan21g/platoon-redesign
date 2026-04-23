// Variation C — "Pro": macOS Mail / Finder dense. Three-pane feel on detail, tight rows.

const AppC = ({ theme = 'dark', accent = 'blue' }) => {
  const { useState, useMemo } = React;
  const [view, setView] = useState('list');
  const [openRow, setOpenRow] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [collapsed, setCollapsed] = useState(false);
  const vars = useMemo(() => themeC(theme, accent), [theme, accent]);
  return (
    <div className="appC" style={{
      ...vars, width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Text", -apple-system, "Pretendard Variable", Pretendard, sans-serif',
      letterSpacing: -0.1,
    }}>
      <SidebarC collapsed={collapsed} onToggle={() => setCollapsed(v => !v)}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, borderLeft: '1px solid var(--border)' }}>
        <TopbarC/>
        {view === 'list'
          ? <ListC onOpen={(id) => { setOpenRow(id); setView('detail'); }} selectedIds={selectedIds} setSelectedIds={setSelectedIds}/>
          : <DetailC onBack={() => setView('list')} itemId={openRow}/>}
      </div>
    </div>
  );
};

const themeC = (theme, accent) => {
  const accents = {
    blue:   { accent: 'oklch(65% 0.17 240)', accent2: 'oklch(72% 0.14 235)', accentHover: 'oklch(58% 0.18 240)' },
    indigo: { accent: 'oklch(60% 0.2 280)', accent2: 'oklch(68% 0.17 275)', accentHover: 'oklch(54% 0.2 280)' },
    graphite: { accent: 'oklch(60% 0.02 270)', accent2: 'oklch(68% 0.02 270)', accentHover: 'oklch(52% 0.02 270)' },
  };
  const a = accents[accent] || accents.blue;
  if (theme === 'light') {
    return {
      '--bg': 'oklch(99% 0 0)',
      '--surface': 'oklch(98% 0.002 260)',
      '--surface-2': 'oklch(95% 0.004 260)',
      '--surface-3': 'oklch(91% 0.005 260)',
      '--sidebar': 'oklch(93.5% 0.004 260)',
      '--border': 'oklch(88% 0.005 260)',
      '--border-strong': 'oklch(78% 0.006 260)',
      '--text': 'oklch(18% 0.008 260)',
      '--text-2': 'oklch(42% 0.008 260)',
      '--text-3': 'oklch(60% 0.006 260)',
      '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
      '--chip-bg': 'oklch(93% 0.004 260)', '--chip-fg': 'oklch(34% 0.01 260)',
      '--success': 'oklch(55% 0.14 150)', '--warning': 'oklch(64% 0.16 65)', '--danger': 'oklch(58% 0.18 25)',
      '--analyst': 'oklch(55% 0.14 45)', '--expert': 'oklch(50% 0.16 250)',
      '--row-alt': 'oklch(97% 0.003 260)',
    };
  }
  return {
    '--bg': 'oklch(13% 0.006 260)',
    '--surface': 'oklch(16% 0.008 260)',
    '--surface-2': 'oklch(20% 0.01 260)',
    '--surface-3': 'oklch(24% 0.012 260)',
    '--sidebar': 'oklch(11% 0.006 260)',
    '--border': 'oklch(22% 0.01 260)',
    '--border-strong': 'oklch(32% 0.012 260)',
    '--text': 'oklch(95% 0.005 260)',
    '--text-2': 'oklch(72% 0.008 260)',
    '--text-3': 'oklch(52% 0.01 260)',
    '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
    '--chip-bg': 'oklch(24% 0.01 260)', '--chip-fg': 'oklch(78% 0.01 260)',
    '--success': 'oklch(72% 0.14 150)', '--warning': 'oklch(78% 0.14 70)', '--danger': 'oklch(68% 0.18 25)',
    '--analyst': 'oklch(75% 0.14 45)', '--expert': 'oklch(70% 0.15 250)',
    '--row-alt': 'oklch(15% 0.007 260)',
  };
};

const SidebarC = ({ collapsed, onToggle }) => (
  <aside style={{ width: collapsed ? 56 : 204, flexShrink: 0, background: 'var(--sidebar)', display: 'flex', flexDirection: 'column', transition: 'width 200ms' }}>
    <div style={{ height: 44, display: 'flex', alignItems: 'center', padding: '0 14px', WebkitAppRegion: 'drag' }}>
      <PlatoonMark size={18}/>
    </div>
    <div style={{ padding: '2px 8px 8px' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 6, width: '100%',
        padding: '5px 8px', borderRadius: 6, border: 'none',
        background: 'transparent', color: 'var(--text-2)', fontSize: 11.5,
        cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <span style={{ fontSize: 10, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.4 }}>Workspace</span>
        {!collapsed && <><span style={{ flex: 1, textAlign: 'left', fontWeight: 500, fontSize: 12 }}>Default</span><Icon name="chevron-down" size={10}/></>}
      </button>
    </div>
    <nav style={{ flex: 1, padding: '0 6px', overflow: 'auto' }}>
      {NAV_ITEMS.map(item => (
        <div key={item.id} style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: collapsed ? '6px 8px' : '5px 8px',
          borderRadius: 5, marginBottom: 1, cursor: 'pointer',
          background: item.active ? 'var(--accent)' : 'transparent',
          color: item.active ? '#fff' : 'var(--text-2)',
          fontSize: 12.5, fontWeight: item.active ? 500 : 450,
        }}
        onMouseEnter={e => { if (!item.active) e.currentTarget.style.background = 'var(--surface-2)'; }}
        onMouseLeave={e => { if (!item.active) e.currentTarget.style.background = 'transparent'; }}>
          <Icon name={item.icon} size={13} stroke={1.6}/>
          {!collapsed && <>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && <span style={{ fontSize: 8.5, fontWeight: 600, color: item.active ? '#fff' : 'var(--accent)', background: item.active ? 'color-mix(in oklch, #fff 25%, transparent)' : 'color-mix(in oklch, var(--accent) 20%, transparent)', padding: '1.5px 4px', borderRadius: 3, letterSpacing: 0.3 }}>{item.badge}</span>}
          </>}
        </div>
      ))}
    </nav>
    <div style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 8, borderTop: '1px solid var(--border)' }}>
      <div style={{ width: 22, height: 22, borderRadius: 11, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 600 }}>N</div>
      {!collapsed && <>
        <div style={{ flex: 1, fontSize: 11.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>junhee woo</div>
        <button onClick={onToggle} style={{ border: 'none', background: 'transparent', color: 'var(--text-3)', cursor: 'pointer', padding: 2 }}><Icon name="sidebar" size={13}/></button>
      </>}
    </div>
  </aside>
);

const TopbarC = () => (
  <header style={{
    height: 44, display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px',
    borderBottom: '1px solid var(--border)',
    background: 'color-mix(in oklch, var(--surface) 80%, var(--bg))',
  }}>
    <Btn size="sm" variant="ghost" icon="chevron-left"/>
    <Btn size="sm" variant="ghost" icon="chevron-right" disabled/>
    <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 4px' }}/>
    <Btn size="sm" variant="ghost" icon="sort">Group</Btn>
    <Btn size="sm" variant="ghost" icon="filter">Filter</Btn>
    <div style={{ flex: 1 }}/>
    <div style={{
      width: 300, height: 26, borderRadius: 6,
      background: 'var(--surface-2)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px',
      color: 'var(--text-3)', fontSize: 12,
    }}>
      <Icon name="search" size={12}/>
      <span style={{ flex: 1 }}>Search</span>
      <span style={{ fontSize: 10, fontFamily: 'ui-monospace, monospace' }}>⌘K</span>
    </div>
  </header>
);

const ListC = ({ onOpen, selectedIds, setSelectedIds }) => {
  const [sortCol, setSortCol] = React.useState('date');
  const [sortDir, setSortDir] = React.useState('desc');
  const toggle = (id) => { const s = new Set(selectedIds); s.has(id) ? s.delete(id) : s.add(id); setSelectedIds(s); };
  const toggleAll = () => selectedIds.size === INTERVIEW_LIST.length ? setSelectedIds(new Set()) : setSelectedIds(new Set(INTERVIEW_LIST.map(i => i.id)));

  const headerCell = (col, label, width) => (
    <div style={{ width, padding: '0 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}
      onClick={() => { sortCol === col ? setSortDir(sortDir === 'asc' ? 'desc' : 'asc') : setSortCol(col); }}>
      <span>{label}</span>
      {sortCol === col && <Icon name={sortDir === 'desc' ? 'chevron-down' : 'chevron-up'} size={10}/>}
    </div>
  );

  return (
    <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Page header */}
      <div style={{ padding: '14px 18px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <h1 style={{ fontSize: 16, fontWeight: 600, margin: 0, letterSpacing: -0.2 }}>My Interviews</h1>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{INTERVIEW_LIST.length} items{selectedIds.size > 0 ? ` · ${selectedIds.size} selected` : ''}</span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <Btn size="sm" variant="subtle" icon="download">Export</Btn>
          <Btn size="sm" variant="solid" icon="plus">New Interview</Btn>
        </div>
      </div>

      {/* Table header */}
      <div style={{
        display: 'flex', alignItems: 'center', height: 28,
        fontSize: 11, fontWeight: 550, color: 'var(--text-3)',
        letterSpacing: 0.3, textTransform: 'uppercase',
        background: 'var(--surface)', borderBottom: '1px solid var(--border)',
        paddingLeft: 14,
      }}>
        <div style={{ width: 28 }}><input type="checkbox" checked={selectedIds.size === INTERVIEW_LIST.length} onChange={toggleAll} style={{ accentColor: 'var(--accent)' }}/></div>
        {headerCell('name', 'Name', 340)}
        {headerCell('type', 'Type', 68)}
        {headerCell('duration', 'Duration', 80)}
        {headerCell('segment', 'Segment', 100)}
        {headerCell('company', 'Company', 112)}
        {headerCell('network', 'Network', 82)}
        {headerCell('createdBy', 'Created by', 108)}
        {headerCell('date', 'Date', 120)}
      </div>

      {/* Rows */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {INTERVIEW_LIST.map((it, i) => {
          const sel = selectedIds.has(it.id);
          return (
            <div key={it.id} onClick={() => onOpen(it.id)} style={{
              display: 'flex', alignItems: 'center', height: 30,
              paddingLeft: 14, fontSize: 12.5,
              background: sel ? 'var(--accent)' : (i % 2 === 1 ? 'var(--row-alt)' : 'transparent'),
              color: sel ? '#fff' : 'var(--text)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { if (!sel) e.currentTarget.style.background = 'var(--surface-2)'; }}
            onMouseLeave={e => { if (!sel) e.currentTarget.style.background = i % 2 === 1 ? 'var(--row-alt)' : 'transparent'; }}>
              <div style={{ width: 28 }} onClick={e => { e.stopPropagation(); toggle(it.id); }}><input type="checkbox" checked={sel} onChange={() => {}} style={{ accentColor: sel ? '#fff' : 'var(--accent)' }}/></div>
              <div style={{ width: 340, padding: '0 8px', display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                {it.status === 'reprocessing'
                  ? <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: sel ? '#fff' : 'var(--accent)', flexShrink: 0 }}><path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/></svg>
                  : <Icon name="mic" size={11} style={{ color: sel ? '#fff' : 'var(--text-3)', flexShrink: 0 }}/>}
                <span style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.name}</span>
                <span style={{ color: sel ? 'color-mix(in oklch, #fff 75%, transparent)' : 'var(--text-3)', fontSize: 11.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>— {it.subtitle}</span>
              </div>
              <div style={{ width: 68, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.type}</div>
              <div style={{ width: 80, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', fontSize: 11.5 }}>{it.duration}</div>
              <div style={{ width: 100, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.segment}</div>
              <div style={{ width: 112, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.company}</div>
              <div style={{ width: 82, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : (it.network === 'External' ? 'var(--accent)' : 'var(--text-2)') }}>{it.network}</div>
              <div style={{ width: 108, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.createdBy}</div>
              <div style={{ width: 120, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 75%, transparent)' : 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontSize: 11.5 }}>{it.date}</div>
            </div>
          );
        })}
      </div>

      {/* Status bar */}
      <div style={{ height: 24, display: 'flex', alignItems: 'center', padding: '0 14px', borderTop: '1px solid var(--border)', background: 'var(--sidebar)', fontSize: 11, color: 'var(--text-3)' }}>
        <span>{INTERVIEW_LIST.length} interviews</span>
        <span style={{ margin: '0 8px', color: 'var(--border-strong)' }}>·</span>
        <span>{INTERVIEW_LIST.filter(i => i.network === 'External').length} external</span>
        <div style={{ flex: 1 }}/>
        <span>Last sync 2m ago</span>
      </div>
    </main>
  );
};

Object.assign(window, { AppC, SidebarC, TopbarC, ListC, themeC });
