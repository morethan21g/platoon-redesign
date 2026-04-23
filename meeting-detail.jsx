// Client Meeting Note — detail component
// Split view: left = Request Summary / Full Note tabs, right = transcript.
// Every bullet & transcript line is attributed to a speaker slot (Client N / Consultant N).
// Users can rename speaker slots inline via the top Speakers bar.
// Clicking a speaker chip filters content to that speaker; click again to clear.

const MeetingDetail = ({ onBack }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const data = MEETING_DETAIL;
  const [tab, setTab] = useState('request'); // request | fullnote
  const [speakers, setSpeakers] = useState(data.speakers);
  const [editingSpeaker, setEditingSpeaker] = useState(null); // id being renamed
  const [filterSet, setFilterSet] = useState(new Set()); // speaker ids to filter by
  const [showUnref, setShowUnref] = useState(true);
  const audio = useAudioPlayer(parseTs(data.duration));
  const transcriptRef = useRef(null);

  const speakerMap = useMemo(() => {
    const m = {};
    speakers.forEach(s => { m[s.id] = s; });
    return m;
  }, [speakers]);

  // Speaker accent color by role + slot index
  const speakerColor = (id) => {
    const s = speakerMap[id];
    if (!s) return 'var(--text-3)';
    // client = warm amber/orange family; consultant = cool blue
    const roleIdx = speakers.filter(x => x.role === s.role).findIndex(x => x.id === id);
    if (s.role === 'client') {
      const hues = [45, 32, 22]; // amber → orange
      return `oklch(72% 0.14 ${hues[roleIdx] || 40})`;
    }
    const hues = [250, 270, 220]; // blue → indigo
    return `oklch(70% 0.14 ${hues[roleIdx] || 250})`;
  };

  const toggleFilter = (id) => {
    const next = new Set(filterSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setFilterSet(next);
  };
  const clearFilter = () => setFilterSet(new Set());

  const renameSpeaker = (id, label) => {
    setSpeakers(prev => prev.map(s => s.id === id ? { ...s, label: label || s.label } : s));
    setEditingSpeaker(null);
  };

  const activeIdx = useMemo(() => {
    let f = -1;
    for (let i = 0; i < data.transcript.length; i++) {
      if (parseTs(data.transcript[i].ts) <= audio.t) f = i;
    }
    return f;
  }, [audio.t, data.transcript]);

  useEffect(() => {
    if (!transcriptRef.current || activeIdx < 0) return;
    const el = transcriptRef.current.querySelector(`[data-tidx="${activeIdx}"]`);
    if (el) {
      const c = transcriptRef.current;
      c.scrollTo({ top: el.offsetTop - c.offsetTop - 40, behavior: 'smooth' });
    }
  }, [activeIdx]);

  const jumpTo = (ts) => { audio.setT(parseTs(ts)); if (!audio.playing) audio.setPlaying(true); };

  const passesFilter = (bySpeakerIds) => {
    if (filterSet.size === 0) return true;
    return bySpeakerIds.some(id => filterSet.has(id));
  };

  const source = tab === 'request' ? data.requestSummary : data.fullNote;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Header */}
      <div style={{ padding: '18px 28px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>
          <button onClick={onBack} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Icon name="chevron-left" size={12}/> Interviews
          </button>
          <span>/</span><span>Pioneer Div</span><span>/</span>
          <span style={{ color: 'var(--text-2)' }}>{data.title}</span>
          <Chip tone="blue" size="xs" style={{ marginLeft: 6 }}>Client meeting</Chip>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 340px', minWidth: 0 }}>
            <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0, marginBottom: 6 }}>{data.title}</h1>
            <p style={{ fontSize: 13, color: 'var(--text-2)', margin: 0, lineHeight: 1.5, maxWidth: 900 }}>{data.subtitle}</p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-3)', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="clock" size={12}/>{data.duration}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="calendar" size={12}/>{data.date}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="users" size={12}/>{speakers.length} speakers</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
            <Btn variant="ghost" icon="share" size="sm">Share</Btn>
            <Btn variant="ghost" icon="edit" size="sm">Edit</Btn>
          </div>
        </div>
      </div>

      {/* Split */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(380px, 1fr)', minHeight: 0 }}>
        {/* Left pane */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, borderRight: '1px solid var(--border)' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px', height: 46, borderBottom: '1px solid var(--border)', gap: 2 }}>
            {[['request', 'Request Summary'], ['fullnote', 'Full Note']].map(([k, lbl]) => (
              <button key={k} onClick={() => setTab(k)} style={{
                position: 'relative', padding: '0 14px', height: 46, border: 'none',
                background: 'transparent', color: tab === k ? 'var(--text)' : 'var(--text-3)',
                fontSize: 13, fontWeight: tab === k ? 550 : 450, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: -0.1,
              }}>
                {lbl}
                {tab === k && <div style={{ position: 'absolute', left: 14, right: 14, bottom: -1, height: 2, background: 'var(--accent)', borderRadius: 1 }}/>}
              </button>
            ))}
            <div style={{ flex: 1 }}/>
            <Btn size="sm" variant="ghost" icon="edit" title="Edit"/>
            <Btn size="sm" variant="ghost" icon="copy" title="Copy"/>
            <Btn size="sm" variant="ghost" icon="download" title="Download"/>
          </div>

          {/* Speaker bar — filter + rename */}
          <SpeakerBar
            speakers={speakers}
            filterSet={filterSet}
            onToggleFilter={toggleFilter}
            onClearFilter={clearFilter}
            editingId={editingSpeaker}
            onStartEdit={setEditingSpeaker}
            onCommit={renameSpeaker}
            onCancel={() => setEditingSpeaker(null)}
            color={speakerColor}
          />

          {/* Content */}
          <div style={{ flex: 1, overflow: 'auto', padding: '20px 28px 140px' }}>
            {source.map(sec => {
              const visible = sec.items.filter(it => passesFilter(it.by));
              if (visible.length === 0 && filterSet.size > 0) return null;
              return (
                <section key={sec.id} style={{ marginBottom: 30 }}>
                  <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 14px', letterSpacing: -0.2 }}>{sec.title}</h2>
                  {visible.map(it => (
                    <MeetingItem
                      key={it.id}
                      item={it}
                      speakerMap={speakerMap}
                      color={speakerColor}
                      onJump={jumpTo}
                      onChipClick={toggleFilter}
                      filterSet={filterSet}
                      showUnref={showUnref}
                    />
                  ))}
                </section>
              );
            })}
            {filterSet.size > 0 && source.every(s => s.items.filter(it => passesFilter(it.by)).length === 0) && (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>
                No items match the selected speakers.
              </div>
            )}
          </div>
        </div>

        {/* Right: Transcript */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '0 14px 0 18px', height: 46, display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <span style={{ fontSize: 13, fontWeight: 550 }}>Transcript</span>
              <Chip tone="neutral">KO · {data.transcript.length} lines</Chip>
            </div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)', padding: '0 6px', cursor: 'pointer' }}>
                Show Unreferenced
                <Toggle on={showUnref} onChange={() => setShowUnref(v => !v)}/>
              </label>
              <Btn size="sm" variant="ghost" icon="search" title="Search"/>
              <Btn size="sm" variant="ghost" icon="download" title="Download"/>
              <Btn size="sm" variant="ghost" icon="more"/>
            </div>
          </div>
          <div ref={transcriptRef} style={{ flex: 1, overflow: 'auto', padding: '14px 18px 140px' }}>
            {data.transcript.map((line, i) => {
              const sp = speakerMap[line.speakerId];
              if (!sp) return null;
              const active = i === activeIdx;
              const inFilter = filterSet.size === 0 || filterSet.has(line.speakerId);
              const dim = filterSet.size > 0 && !inFilter;
              return (
                <div key={i} data-tidx={i} onClick={() => jumpTo(line.ts)} style={{
                  padding: '8px 10px', borderRadius: 7, cursor: 'pointer',
                  background: active ? 'color-mix(in oklch, var(--accent) 10%, transparent)' : 'transparent',
                  marginBottom: 2, opacity: dim ? 0.35 : 1,
                  borderLeft: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
                  transition: 'background 120ms, opacity 120ms',
                }}
                onMouseEnter={e => { if (!active && !dim) e.currentTarget.style.background = 'var(--surface-2)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <SpeakerChip speaker={sp} color={speakerColor(sp.id)} compact onClick={(e) => { e.stopPropagation(); toggleFilter(sp.id); }} selected={filterSet.has(sp.id)}/>
                    <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{line.ts}</span>
                    <Icon name="play" size={10} style={{ color: 'var(--text-3)' }}/>
                    <Icon name="copy" size={10} style={{ color: 'var(--text-3)' }}/>
                  </div>
                  {line.text && (
                    <div style={{ fontSize: 13, lineHeight: 1.65, color: active ? 'var(--text)' : 'var(--text-2)' }}>
                      {line.text}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <AudioPlayerA audio={audio}/>
    </div>
  );
};

// ─── Speaker Bar ─────────────────────────────────────────
const SpeakerBar = ({ speakers, filterSet, onToggleFilter, onClearFilter, editingId, onStartEdit, onCommit, onCancel, color }) => {
  const filtered = filterSet.size > 0;
  return (
    <div style={{
      padding: '10px 24px', borderBottom: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--surface) 70%, var(--bg) 30%)',
      display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
    }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.4, fontWeight: 550 }}>
        <Icon name="users" size={12}/>
        Speakers
      </div>
      <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>Click to filter. Double-click to rename.</span>
      <div style={{ flex: 1 }}/>
      {speakers.map(sp => (
        <SpeakerChip
          key={sp.id}
          speaker={sp}
          color={color(sp.id)}
          selected={filterSet.has(sp.id)}
          editing={editingId === sp.id}
          onClick={() => onToggleFilter(sp.id)}
          onDoubleClick={() => onStartEdit(sp.id)}
          onCommit={(v) => onCommit(sp.id, v)}
          onCancel={onCancel}
          interactive
        />
      ))}
      {filtered && (
        <button onClick={onClearFilter} style={{
          padding: '3px 9px', borderRadius: 6, border: '1px solid var(--border)',
          background: 'var(--surface-2)', color: 'var(--text-2)', fontSize: 11.5,
          cursor: 'pointer', fontFamily: 'inherit',
        }}>Reset</button>
      )}
    </div>
  );
};

// ─── Speaker Chip ────────────────────────────────────────
const SpeakerChip = ({ speaker, color, selected, editing, onClick, onDoubleClick, onCommit, onCancel, compact, interactive }) => {
  const { useState, useRef, useEffect } = React;
  const [draft, setDraft] = useState(speaker.label);
  const inputRef = useRef(null);
  useEffect(() => { if (editing) { setDraft(speaker.label); setTimeout(() => inputRef.current?.select(), 10); } }, [editing]);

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
        style={{
          height: 22, padding: '0 8px', border: `1.5px solid ${color}`,
          borderRadius: 11, background: 'var(--surface)', color: 'var(--text)',
          fontSize: 11.5, fontFamily: 'inherit', outline: 'none', width: 110,
          boxShadow: `0 0 0 3px color-mix(in oklch, ${color} 20%, transparent)`,
        }}
      />
    );
  }

  return (
    <button
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      title={interactive ? 'Click to filter · Double-click to rename' : `Click to filter by ${speaker.label}`}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 5,
        height: compact ? 18 : 22, padding: compact ? '0 7px' : '0 9px',
        fontSize: compact ? 10.5 : 11.5, fontWeight: 550, letterSpacing: 0.1,
        background: selected ? color : `color-mix(in oklch, ${color} 14%, transparent)`,
        color: selected ? '#fff' : color,
        border: `1px solid ${selected ? color : 'transparent'}`,
        borderRadius: 999, whiteSpace: 'nowrap', cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'background 120ms, color 120ms',
      }}
    >
      <span style={{ width: compact ? 4 : 5, height: compact ? 4 : 5, borderRadius: 3, background: selected ? '#fff' : color }}/>
      {speaker.label}
    </button>
  );
};

// ─── Meeting Item (one request / note entry) ─────────────
const MeetingItem = ({ item, speakerMap, color, onJump, onChipClick, filterSet, showUnref }) => {
  return (
    <div style={{ marginBottom: 14 }}>
      {/* Speaker chips + headline */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 6 }}>
        <div style={{ width: 4, alignSelf: 'stretch', background: 'var(--accent)', borderRadius: 2, marginTop: 6, marginBottom: 6, opacity: 0.8 }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, flexWrap: 'wrap' }}>
            {item.by.map(id => speakerMap[id] && (
              <SpeakerChip
                key={id}
                speaker={speakerMap[id]}
                color={color(id)}
                selected={filterSet.has(id)}
                onClick={(e) => { e.stopPropagation(); onChipClick(id); }}
              />
            ))}
            <span style={{ color: 'var(--text-3)', fontSize: 11, fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', marginLeft: 2 }}>
              <Icon name="play" size={9} style={{ verticalAlign: -1, marginRight: 3 }}/>
              {item.ts}
            </span>
            <Icon name="copy" size={10} style={{ color: 'var(--text-3)' }}/>
          </div>
          <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.55, letterSpacing: -0.1, color: 'var(--text)' }}>
            {item.headline}
          </div>
        </div>
      </div>

      {/* Sub-bullets */}
      {item.subs && item.subs.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0 30px' }}>
          {item.subs.map((s, i) => (
            <li key={i} style={{ position: 'relative', paddingLeft: 14, marginBottom: 4, fontSize: 13, lineHeight: 1.65, color: 'var(--text-2)' }}>
              <span style={{ position: 'absolute', left: 0, top: 9, width: 4, height: 4, borderRadius: 2, background: 'var(--text-3)' }}/>
              {s.text}
              {s.ts && (
                <button onClick={(e) => { e.stopPropagation(); onJump(s.ts); }} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 3, marginLeft: 6,
                  padding: '1px 6px', borderRadius: 4,
                  background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
                  color: 'var(--accent)',
                  fontSize: 10.5, fontWeight: 500, border: 'none', cursor: 'pointer',
                  fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums',
                  verticalAlign: 'middle',
                }}>
                  <Icon name="play" size={8}/> {s.ts}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

Object.assign(window, { MeetingDetail, SpeakerBar, SpeakerChip, MeetingItem });
