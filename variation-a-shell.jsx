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
  const openRowObj = INTERVIEW_LIST.find(r => r.id === openRow);
  const detailSource = (openRowObj && openRowObj.source) || 'audio';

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
          : <InterviewDetailA onBack={back} itemId={openRow} source={detailSource}/>}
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
    flexShrink: 0,
  }}>
    <div style={{
      flex: '1 1 240px', maxWidth: 560, minWidth: 160, height: 30, borderRadius: 8,
      background: 'var(--surface-2)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px',
      color: 'var(--text-3)', fontSize: 12.5, whiteSpace: 'nowrap', overflow: 'hidden',
    }}>
      <Icon name="search" size={13}/>
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>Search keywords, interviews, and projects</span>
      <span style={{ fontSize: 10.5, fontFamily: 'ui-monospace, monospace', color: 'var(--text-3)', flexShrink: 0 }}>⌘K</span>
    </div>
    <div style={{ flex: 1 }}/>
    <Btn size="sm" variant="subtle" iconRight="chevron-down">Hybrid</Btn>
    <Btn size="sm" variant="ghost" icon="gear" title="Settings"/>
    <Btn size="sm" variant="ghost">Admin</Btn>
  </header>
);

// ================= INLINE EDIT PRIMITIVES =================
// EditableCell: renders text; on dblclick swaps to an <input>.
// Hover reveals a subtle dashed underline + pencil affordance.
const EditableCell = ({ value, editing, onStart, onCommit, onCancel, placeholder = '', textStyle = {} }) => {
  const [draft, setDraft] = useState(value || '');
  const inputRef = useRef(null);
  useEffect(() => { if (editing) { setDraft(value || ''); setTimeout(() => inputRef.current?.select(), 10); } }, [editing]);

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={draft}
        onChange={e => setDraft(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') { e.preventDefault(); onCommit(draft.trim()); }
          else if (e.key === 'Escape') { e.preventDefault(); onCancel(); }
        }}
        onBlur={() => onCommit(draft.trim())}
        onClick={e => e.stopPropagation()}
        onDoubleClick={e => e.stopPropagation()}
        style={{
          width: '100%', padding: '4px 7px', border: '1.5px solid var(--accent)',
          borderRadius: 5, background: 'var(--surface)', color: 'var(--text)',
          fontSize: 13, fontFamily: 'inherit', outline: 'none',
          boxShadow: '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)',
          ...textStyle,
        }}
      />
    );
  }
  return (
    <div
      onDoubleClick={e => { e.stopPropagation(); onStart(); }}
      onMouseEnter={e => { e.currentTarget.querySelector('[data-pencil]').style.opacity = 0.5; }}
      onMouseLeave={e => { e.currentTarget.querySelector('[data-pencil]').style.opacity = 0; }}
      style={{
        display: 'flex', alignItems: 'center', gap: 6, minWidth: 0,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        cursor: 'text', borderRadius: 4, padding: '2px 4px', margin: '-2px -4px',
        ...textStyle,
      }}
      title="Double-click to edit"
    >
      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {value || <span style={{ color: 'var(--text-3)' }}>{placeholder}</span>}
      </span>
      <svg data-pencil width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0, transition: 'opacity 100ms', flexShrink: 0 }}>
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
      </svg>
    </div>
  );
};

const EditableSelect = ({ value, options, onCommit, onCancel }) => {
  const selectRef = useRef(null);
  useEffect(() => { setTimeout(() => selectRef.current?.focus(), 10); }, []);
  return (
    <select
      ref={selectRef}
      defaultValue={value}
      onChange={e => onCommit(e.target.value)}
      onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); onCancel(); } }}
      onBlur={onCancel}
      onClick={e => e.stopPropagation()}
      onDoubleClick={e => e.stopPropagation()}
      style={{
        width: '100%', padding: '3px 6px',
        border: '1.5px solid var(--accent)', borderRadius: 5,
        background: 'var(--surface)', color: 'var(--text)',
        fontSize: 12, fontFamily: 'inherit', outline: 'none',
        boxShadow: '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)',
      }}
    >
      {!value && <option value="">—</option>}
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
};

// ================= INTERVIEW LIST =================
const InterviewListA = ({ onOpen, selectedIds, setSelectedIds, density }) => {
  const [sort, setSort] = useState('date');
  const [filter, setFilter] = useState('all');
  const [rows, setRows] = useState(INTERVIEW_LIST);
  const [editing, setEditing] = useState(null); // { id, field }
  const rowH = density === 'compact' ? 40 : 48;

  const updateField = (id, field, value) => {
    setRows(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };
  const startEdit = (id, field) => setEditing({ id, field });
  const stopEdit = () => setEditing(null);
  const isEditing = (id, field) => editing && editing.id === id && editing.field === field;

  const toggle = (id) => {
    const s = new Set(selectedIds);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelectedIds(s);
  };
  const toggleAll = () => {
    if (selectedIds.size === rows.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(rows.map(i => i.id)));
  };
  const allSelected = selectedIds.size === rows.length;
  return (
    <main style={{ flex: 1, overflow: 'auto', padding: '24px 32px' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 2, flexWrap: 'wrap' }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0, whiteSpace: 'nowrap' }}>My Interviews</h1>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <Btn variant="subtle" icon="download" size="md">Download <span style={{ color: 'var(--text-3)', marginLeft: 2 }}>{selectedIds.size}</span></Btn>
          <Btn variant="danger" icon="trash" size="md">Delete <span style={{ marginLeft: 2, opacity: 0.7 }}>{selectedIds.size}</span></Btn>
          <Btn variant="solid" icon="plus" size="md">New Interview</Btn>
        </div>
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 18 }}>
        {rows.length} interviews · {selectedIds.size > 0 ? `${selectedIds.size} selected` : 'Tap a row to open · Double-click a cell to edit'}
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
        {[
          ['all', 'All', rows.length],
          ['internal', 'Internal', rows.filter(i => i.network === 'Internal').length],
          ['external', 'External', rows.filter(i => i.network === 'External').length],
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
        overflow: 'auto',
      }}>
        <div style={{ minWidth: 1100 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '36px minmax(260px, 2.2fr) 78px 108px 108px 108px 84px 76px 120px 140px 30px',
          gap: 0, padding: '0 14px', height: 38,
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface-2)',
          fontSize: 11.5, fontWeight: 550, color: 'var(--text-3)',
          letterSpacing: 0.3, textTransform: 'uppercase',
          alignItems: 'center',
          position: 'sticky', top: 0, zIndex: 1,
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
        {rows.map((it, i) => {
          const sel = selectedIds.has(it.id);
          return (
            <div key={it.id}
              onClick={(e) => {
                // Ignore if this is part of a double-click (editing intent).
                if (e.detail > 1) return;
                // Delay to let dblclick cancel it.
                const timer = setTimeout(() => onOpen(it.id), 180);
                e.currentTarget._clickTimer = timer;
              }}
              onDoubleClick={(e) => {
                clearTimeout(e.currentTarget._clickTimer);
              }}
              style={{
                display: 'grid',
                gridTemplateColumns: '36px minmax(260px, 2.2fr) 78px 108px 108px 108px 84px 76px 120px 140px 30px',
                padding: '0 14px', height: rowH, alignItems: 'center',
                borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none',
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
                    : it.source === 'text'
                      ? <Icon name="file-text" size={12} stroke={1.8}/>
                      : <Icon name="mic" size={12} stroke={1.8}/>}
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <EditableCell
                    value={it.name}
                    editing={isEditing(it.id, 'name')}
                    onStart={() => startEdit(it.id, 'name')}
                    onCommit={(v) => { updateField(it.id, 'name', v); stopEdit(); }}
                    onCancel={stopEdit}
                    textStyle={{ fontWeight: 500, color: 'var(--text)', fontSize: 13.5, letterSpacing: -0.1 }}
                  />
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 1 }}>{it.subtitle}</div>
                </div>
              </div>
              <div onDoubleClick={e => { e.stopPropagation(); startEdit(it.id, 'type'); }}>
                {isEditing(it.id, 'type')
                  ? <EditableSelect
                      value={it.type}
                      options={['Intro', 'Deep dive', 'Follow-up', 'Expert', 'Other']}
                      onCommit={(v) => { updateField(it.id, 'type', v); stopEdit(); }}
                      onCancel={stopEdit}
                    />
                  : <div style={{ cursor: 'text' }}><Chip tone="blue">{it.type}</Chip></div>}
              </div>
              <EditableCell
                value={it.segment}
                editing={isEditing(it.id, 'segment')}
                onStart={() => startEdit(it.id, 'segment')}
                onCommit={(v) => { updateField(it.id, 'segment', v); stopEdit(); }}
                onCancel={stopEdit}
                placeholder="—"
                textStyle={{ color: 'var(--text-2)' }}
              />
              <EditableCell
                value={it.jobTitle}
                editing={isEditing(it.id, 'jobTitle')}
                onStart={() => startEdit(it.id, 'jobTitle')}
                onCommit={(v) => { updateField(it.id, 'jobTitle', v); stopEdit(); }}
                onCancel={stopEdit}
                placeholder="—"
                textStyle={{ color: 'var(--text-2)' }}
              />
              <EditableCell
                value={it.company}
                editing={isEditing(it.id, 'company')}
                onStart={() => startEdit(it.id, 'company')}
                onCommit={(v) => { updateField(it.id, 'company', v); stopEdit(); }}
                onCancel={stopEdit}
                placeholder="—"
                textStyle={{ color: 'var(--text-2)' }}
              />
              <div onDoubleClick={e => { e.stopPropagation(); startEdit(it.id, 'network'); }}>
                {isEditing(it.id, 'network')
                  ? <EditableSelect
                      value={it.network || ''}
                      options={['Internal', 'External']}
                      onCommit={(v) => { updateField(it.id, 'network', v); stopEdit(); }}
                      onCancel={stopEdit}
                    />
                  : <span style={{ fontSize: 12, color: it.network === 'Internal' ? 'var(--text-2)' : 'var(--accent)', cursor: 'text' }}>{it.network || '—'}</span>}
              </div>
              <EditableCell
                value={it.cost}
                editing={isEditing(it.id, 'cost')}
                onStart={() => startEdit(it.id, 'cost')}
                onCommit={(v) => { updateField(it.id, 'cost', v); stopEdit(); }}
                onCancel={stopEdit}
                placeholder="—"
                textStyle={{ color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums' }}
              />
              <div style={{ color: 'var(--text-2)' }}>{it.createdBy}</div>
              <div style={{ color: 'var(--text-3)', fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>{it.date}</div>
              <div style={{ color: 'var(--text-3)' }} onClick={e => e.stopPropagation()}><Icon name="more" size={16}/></div>
            </div>
          );
        })}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, fontSize: 12, color: 'var(--text-3)' }}>
        <div>Showing 1–{rows.length} of {rows.length}</div>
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
