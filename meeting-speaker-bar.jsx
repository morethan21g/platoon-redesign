// Variation A + B components — speaker chips, bars, drawer, transcript, menus.

// ═══════════════════════════════════════════════════════════════
// VARIATION A — SpeakerBar (top strip, chip-based, with per-chip menus)
// ═══════════════════════════════════════════════════════════════
const SpeakerBarA = (props) => {
  const { speakers, filterSet, clearFilter, speakerColor } = props;
  return (
    <div style={{
      padding: '10px 24px', borderBottom: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--surface) 70%, var(--bg) 30%)',
      display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
    }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.4, fontWeight: 550 }}>
        <Icon name="users" size={12}/> Speakers
      </div>
      <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>Click to filter · hover for actions</span>
      <div style={{ flex: 1 }}/>
      {speakers.map(sp => <SpeakerChipA key={sp.id} speaker={sp} {...props}/>)}
      {filterSet.size > 0 && (
        <button onClick={clearFilter} style={{
          padding: '3px 9px', borderRadius: 6, border: '1px solid var(--border)',
          background: 'var(--surface-2)', color: 'var(--text-2)', fontSize: 11.5,
          cursor: 'pointer', fontFamily: 'inherit',
        }}>Reset</button>
      )}
    </div>
  );
};

// Chip with hover-reveal ••• menu (Rename / Change role / Merge / Filter)
const SpeakerChipA = ({ speaker, speakerColor, filterSet, toggleFilter,
  editingSpeaker, setEditingSpeaker, renameSpeaker, setMergeMode, menuFor, setMenuFor }) => {
  const { useState, useRef, useEffect } = React;
  const color = speakerColor(speaker.id);
  const selected = filterSet.has(speaker.id);
  const editing = editingSpeaker === speaker.id;
  const menuOpen = menuFor && menuFor.id === speaker.id;
  const [hover, setHover] = useState(false);
  const [draft, setDraft] = useState(speaker.label);
  const inputRef = useRef(null);
  const menuRef = useRef(null);
  useEffect(() => { if (editing) { setDraft(speaker.label); setTimeout(() => inputRef.current?.select(), 10); } }, [editing, speaker.label]);
  useEffect(() => {
    if (!menuOpen) return;
    const h = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuFor(null); };
    setTimeout(() => document.addEventListener('mousedown', h), 0);
    return () => document.removeEventListener('mousedown', h);
  }, [menuOpen, setMenuFor]);

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={draft}
        onChange={e => setDraft(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') { e.preventDefault(); renameSpeaker(speaker.id, draft); }
          else if (e.key === 'Escape') { e.preventDefault(); setEditingSpeaker(null); }
        }}
        onBlur={() => renameSpeaker(speaker.id, draft)}
        style={{
          height: 24, padding: '0 9px', border: `1.5px solid ${color}`,
          borderRadius: 12, background: 'var(--surface)', color: 'var(--text)',
          fontSize: 11.5, fontFamily: 'inherit', outline: 'none', width: 130,
          boxShadow: `0 0 0 3px color-mix(in oklch, ${color} 20%, transparent)`,
        }}
      />
    );
  }

  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <button
        onClick={() => toggleFilter(speaker.id)}
        onDoubleClick={() => setEditingSpeaker(speaker.id)}
        title={`${speaker.label} — click: filter · dbl-click: rename`}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          height: 24, padding: '0 9px 0 9px',
          paddingRight: hover ? 26 : 9,
          fontSize: 11.5, fontWeight: 550, letterSpacing: 0.1,
          background: selected ? color : `color-mix(in oklch, ${color} 14%, transparent)`,
          color: selected ? '#fff' : color,
          border: `1px solid ${selected ? color : 'transparent'}`,
          borderRadius: 999, whiteSpace: 'nowrap', cursor: 'pointer',
          fontFamily: 'inherit',
          transition: 'padding-right 120ms',
        }}
      >
        <span style={{ width: 5, height: 5, borderRadius: 3, background: selected ? '#fff' : color }}/>
        {speaker.label}
      </button>
      {hover && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            setMenuFor({ id: speaker.id, x: rect.left, y: rect.bottom + 4 });
          }}
          style={{
            position: 'absolute', right: 2, top: '50%', transform: 'translateY(-50%)',
            width: 20, height: 20, borderRadius: 10, border: 'none',
            background: selected ? 'rgba(255,255,255,0.2)' : `color-mix(in oklch, ${color} 22%, transparent)`,
            color: selected ? '#fff' : color,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          title="More"
        >
          <Icon name="more" size={12}/>
        </button>
      )}
      {menuOpen && (
        <div ref={menuRef} style={{
          position: 'absolute', top: 30, right: 0, zIndex: 40,
          minWidth: 180, padding: 4, borderRadius: 9,
          background: 'var(--surface)', border: '1px solid var(--border-strong)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.2)',
          fontSize: 12.5,
        }}>
          <MenuItem icon="edit" onClick={() => { setEditingSpeaker(speaker.id); setMenuFor(null); }}>Rename…</MenuItem>
          <MenuItem icon="link" onClick={() => { setMergeMode({ sourceId: speaker.id }); setMenuFor(null); }}>Merge into another…</MenuItem>
          <MenuItem icon="filter" onClick={() => { toggleFilter(speaker.id); setMenuFor(null); }}>
            {selected ? 'Remove filter' : 'Filter by this speaker'}
          </MenuItem>
        </div>
      )}
    </div>
  );
};

const MenuItem = ({ icon, children, onClick, danger }) => {
  const [h, setH] = React.useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8, width: '100%',
        padding: '6px 9px', border: 'none', borderRadius: 6,
        background: h ? 'var(--surface-2)' : 'transparent',
        color: danger ? 'var(--danger)' : 'var(--text)',
        cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5, textAlign: 'left',
      }}>
      {icon && <Icon name={icon} size={13} style={{ color: 'var(--text-3)' }}/>}
      {children}
    </button>
  );
};

// Tiny filter pill row used by B when filter active
const FilterPillRow = ({ speakers, speakerMap, speakerColor, filterSet, clearFilter, toggleFilter }) => {
  const active = [...filterSet].map(id => speakerMap[id]).filter(Boolean);
  return (
    <div style={{
      padding: '8px 28px', borderBottom: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--accent) 8%, var(--surface))',
      display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 12,
    }}>
      <Icon name="filter" size={12} style={{ color: 'var(--accent)' }}/>
      <span style={{ color: 'var(--text-2)' }}>Filtering by</span>
      {active.map(sp => (
        <span key={sp.id} style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '2px 8px 2px 3px', height: 22, borderRadius: 999,
          background: speakerColor(sp.id), color: '#fff', fontSize: 11.5, fontWeight: 550,
        }}>
          <span style={{ width: 16, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.25)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700 }}>
            {sp.label.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase()}
          </span>
          {sp.label}
          <button onClick={() => toggleFilter(sp.id)} style={{
            border: 'none', background: 'transparent', color: '#fff', cursor: 'pointer',
            padding: 0, marginLeft: 2, lineHeight: 1, fontSize: 13,
          }}>×</button>
        </span>
      ))}
      <button onClick={clearFilter} style={{
        marginLeft: 'auto', padding: '3px 10px', borderRadius: 6, border: '1px solid var(--border)',
        background: 'transparent', color: 'var(--text-2)', fontSize: 11.5,
        cursor: 'pointer', fontFamily: 'inherit',
      }}>Clear all</button>
    </div>
  );
};

Object.assign(window, { SpeakerBarA, SpeakerChipA, MenuItem, FilterPillRow });
