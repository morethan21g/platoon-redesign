// Meeting detail — body components: MeetingItem, TranscriptPane, SpeakerDrawer, MergePrompt

// ═══════════════════════════════════════════════════════════════
// MEETING ITEM (a single note/request bullet)
// ═══════════════════════════════════════════════════════════════
// Speaker chip — inline; shared by note items & sub-items so everything reads
// like "[who] said [what] [when]".
const SpeakerChip = ({ id, variant, speakerMap, speakerColor, initials,
  filterSet, toggleFilter, setEditingSpeaker, size = 'md' }) => {
  const sp = speakerMap[id]; if (!sp) return null;
  const c = speakerColor(id);
  const sel = filterSet.has(id);
  const h = size === 'sm' ? 19 : 21;
  const fs = size === 'sm' ? 11 : 11.5;
  if (variant === 'b') {
    const dotS = size === 'sm' ? 14 : 15;
    return (
      <button onClick={(e) => { e.stopPropagation(); toggleFilter(id); }}
        onDoubleClick={(e) => { e.stopPropagation(); setEditingSpeaker(id); }}
        title={`${sp.label} · click: filter · dbl-click: rename`}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          height: h, padding: '0 8px 0 3px',
          background: sel ? c : `color-mix(in oklch, ${c} 13%, transparent)`,
          color: sel ? '#fff' : c,
          border: `1px solid ${sel ? c : 'transparent'}`,
          borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
          fontSize: fs, fontWeight: 550, verticalAlign: 'middle',
        }}>
        <span style={{
          width: dotS, height: dotS, borderRadius: dotS / 2,
          background: sel ? 'rgba(255,255,255,0.25)' : c,
          color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 8.5, fontWeight: 700,
        }}>{initials(sp.label)}</span>
        {sp.label}
      </button>
    );
  }
  return (
    <button onClick={(e) => { e.stopPropagation(); toggleFilter(id); }}
      onDoubleClick={(e) => { e.stopPropagation(); setEditingSpeaker(id); }}
      title={`${sp.label} · click: filter · dbl-click: rename`}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 5,
        height: h, padding: '0 8px', fontSize: fs, fontWeight: 550,
        background: sel ? c : `color-mix(in oklch, ${c} 13%, transparent)`,
        color: sel ? '#fff' : c,
        border: `1px solid ${sel ? c : 'transparent'}`,
        borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
        verticalAlign: 'middle',
      }}>
      <span style={{ width: 5, height: 5, borderRadius: 3, background: sel ? '#fff' : c }}/>
      {sp.label}
    </button>
  );
};

const TsPill = ({ ts, onJump }) => (
  <button onClick={(e) => { e.stopPropagation(); onJump(ts); }} style={{
    display: 'inline-flex', alignItems: 'center', gap: 3, marginLeft: 8,
    padding: '0 6px', height: 18, borderRadius: 4, border: 'none',
    background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
    color: 'var(--accent)', fontSize: 10.5, fontWeight: 500, cursor: 'pointer',
    fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums',
    verticalAlign: 'middle',
  }}>
    <Icon name="play" size={8}/> {ts}
  </button>
);

// MEETING ITEM — chip leads text, timestamp trails. Inline layout.
const MeetingItem = ({ item, variant, speakerMap, speakerColor, initials,
  filterSet, toggleFilter, onJump, setEditingSpeaker }) => {
  const chipProps = { variant, speakerMap, speakerColor, initials,
    filterSet, toggleFilter, setEditingSpeaker };
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ width: 3, alignSelf: 'stretch', background: 'var(--accent)', borderRadius: 2, marginTop: 5, marginBottom: 5, opacity: 0.75, flexShrink: 0 }}/>
        <div style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: 1.65, letterSpacing: -0.1, color: 'var(--text)' }}>
          {item.by.map(id => (
            <React.Fragment key={id}>
              <SpeakerChip id={id} {...chipProps}/>
              {' '}
            </React.Fragment>
          ))}
          <span style={{ fontWeight: 500 }}>{item.headline}</span>
          <TsPill ts={item.ts} onJump={onJump}/>
        </div>
      </div>

      {item.subs && item.subs.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '4px 0 0 28px' }}>
          {item.subs.map((s, i) => (
            <li key={i} style={{ position: 'relative', paddingLeft: 14, marginBottom: 3, fontSize: 13, lineHeight: 1.7, color: 'var(--text-2)' }}>
              <span style={{ position: 'absolute', left: 0, top: 10, width: 4, height: 4, borderRadius: 2, background: 'var(--text-3)' }}/>
              {s.by && s.by.map(id => (
                <React.Fragment key={id}>
                  <SpeakerChip id={id} {...chipProps} size="sm"/>{' '}
                </React.Fragment>
              ))}
              {s.text}
              {s.ts && <TsPill ts={s.ts} onJump={onJump}/>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// TRANSCRIPT PANE — grouped by speaker in variant B
// ═══════════════════════════════════════════════════════════════
const TranscriptPane = ({ data, variant, transcriptRef, activeIdx, onJump,
  speakerMap, speakerColor, initials, filterSet, toggleFilter }) => {
  const groups = React.useMemo(() => {
    if (variant !== 'b') return null;
    const out = [];
    let cur = null;
    data.transcript.forEach((line, i) => {
      if (!cur || cur.speakerId !== line.speakerId) {
        cur = { speakerId: line.speakerId, lines: [] };
        out.push(cur);
      }
      cur.lines.push({ ...line, i });
    });
    return out;
  }, [variant, data.transcript]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div style={{ padding: '0 14px 0 18px', height: 46, display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 550 }}>Transcript</span>
          <Chip tone="neutral">KO · {data.transcript.length} lines</Chip>
        </div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <Btn size="sm" variant="ghost" icon="search" title="Search"/>
          <Btn size="sm" variant="ghost" icon="download" title="Download"/>
          <Btn size="sm" variant="ghost" icon="more"/>
        </div>
      </div>
      <div ref={transcriptRef} style={{ flex: 1, overflow: 'auto', padding: '14px 18px 140px' }}>
        {variant === 'a'
          ? data.transcript.map((line, i) => {
              const sp = speakerMap[line.speakerId]; if (!sp) return null;
              const active = i === activeIdx;
              const inFilter = filterSet.size === 0 || filterSet.has(line.speakerId);
              const dim = filterSet.size > 0 && !inFilter;
              const c = speakerColor(sp.id);
              return (
                <div key={i} data-tidx={i} onClick={() => onJump(line.ts)} style={{
                  padding: '8px 10px', borderRadius: 7, cursor: 'pointer',
                  background: active ? 'color-mix(in oklch, var(--accent) 10%, transparent)' : 'transparent',
                  marginBottom: 2, opacity: dim ? 0.35 : 1,
                  borderLeft: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
                }}
                onMouseEnter={e => { if (!active && !dim) e.currentTarget.style.background = 'var(--surface-2)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span style={{
                      fontSize: 11, fontWeight: 600, color: c,
                      textTransform: 'uppercase', letterSpacing: 0.4,
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: 3, background: c }}/>
                      {sp.label}
                    </span>
                    <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{line.ts}</span>
                    {active && <Icon name="play" size={10} style={{ color: 'var(--accent)' }}/>}
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.65, color: active ? 'var(--text)' : 'var(--text-2)' }}>{line.text}</div>
                </div>
              );
            })
          : groups.map((g, gi) => {
              const sp = speakerMap[g.speakerId]; if (!sp) return null;
              const c = speakerColor(sp.id);
              const inFilter = filterSet.size === 0 || filterSet.has(g.speakerId);
              const dim = filterSet.size > 0 && !inFilter;
              return (
                <div key={gi} style={{
                  display: 'grid', gridTemplateColumns: '30px 1fr', gap: 10,
                  marginBottom: 16, opacity: dim ? 0.3 : 1, transition: 'opacity 120ms',
                }}>
                  <div style={{ paddingTop: 2 }}>
                    <button
                      onClick={() => toggleFilter(sp.id)}
                      title={`${sp.label} — click to filter`}
                      style={{
                        width: 28, height: 28, borderRadius: 14, border: 'none',
                        background: c, color: '#fff', fontSize: 10.5, fontWeight: 700,
                        cursor: 'pointer', fontFamily: 'inherit',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: filterSet.has(sp.id) ? `0 0 0 2px var(--surface), 0 0 0 4px ${c}` : 'none',
                      }}>
                      {initials(sp.label)}
                    </button>
                    {/* thread rail */}
                    {g.lines.length > 1 && <div style={{ width: 2, flex: 1, background: `color-mix(in oklch, ${c} 30%, transparent)`, marginLeft: 13, marginTop: 4, borderRadius: 1 }}/>}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4,
                    }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: c }}>{sp.label}</span>
                      <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{g.lines[0].ts}</span>
                    </div>
                    {g.lines.map((line, li) => {
                      const active = line.i === activeIdx;
                      return (
                        <div key={li} data-tidx={line.i} onClick={() => onJump(line.ts)} style={{
                          padding: '6px 10px', borderRadius: 6, cursor: 'pointer',
                          background: active ? `color-mix(in oklch, ${c} 16%, transparent)` : 'transparent',
                          marginBottom: 2, fontSize: 13, lineHeight: 1.6,
                          color: active ? 'var(--text)' : 'var(--text-2)',
                          borderLeft: `2px solid ${active ? c : 'transparent'}`,
                          position: 'relative',
                        }}
                        onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface-2)'; }}
                        onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
                          {line.text}
                          {li > 0 && <span style={{ position: 'absolute', top: 8, right: 8, fontSize: 10, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', opacity: active ? 1 : 0 }}>{line.ts}</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
        }
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SPEAKER DRAWER — right side panel for bulk management
// ═══════════════════════════════════════════════════════════════
// Inline panel (replaces drawer) — shown below tabs when "N speakers" toggled on.
const SpeakerDrawer = ({ onClose, variant, speakers, speakerColor, initials,
  renameSpeaker, setEditingSpeaker, editingSpeaker, setMergeMode, changeRole,
  filterSet, toggleFilter }) => {
  const consultants = speakers.filter(s => s.role === 'consultant');
  const clients = speakers.filter(s => s.role === 'client');
  return (
    <div style={{
      borderBottom: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--surface) 70%, var(--bg) 30%)',
      padding: '12px 24px 14px',
      animation: 'spExpand 180ms ease-out',
    }}>
      <style>{`@keyframes spExpand { from { opacity: 0; transform: translateY(-4px) } to { opacity: 1; transform: none } }`}</style>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <Icon name="users" size={13} style={{ color: 'var(--text-3)' }}/>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: -0.1 }}>Manage speakers</span>
        <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>
          · Rename or merge STT duplicates. Hover a row for actions.
        </span>
        <div style={{ flex: 1 }}/>
        <button onClick={onClose} title="Close" style={{
          width: 22, height: 22, border: 'none', background: 'transparent',
          color: 'var(--text-3)', cursor: 'pointer', borderRadius: 4,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="x" size={12}/></button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {[['consultant', 'Consultant side', consultants], ['client', 'Client side', clients]].map(([role, label, list]) => (
          <div key={role}>
            <div style={{
              padding: '2px 4px 6px', fontSize: 10, color: 'var(--text-3)',
              textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: 3, background: role === 'client' ? 'oklch(72% 0.15 40)' : 'oklch(68% 0.14 245)' }}/>
              {label} <span style={{ color: 'var(--text-3)', opacity: 0.7 }}>· {list.length}</span>
            </div>
            <div style={{ display: 'grid', gap: 2 }}>
              {list.map(sp => (
                <DrawerRow key={sp.id} sp={sp} color={speakerColor(sp.id)} initial={initials(sp.label)}
                  editing={editingSpeaker === sp.id}
                  onStartEdit={() => setEditingSpeaker(sp.id)}
                  onRename={(v) => renameSpeaker(sp.id, v)}
                  onCancelEdit={() => setEditingSpeaker(null)}
                  onMerge={() => setMergeMode({ sourceId: sp.id })}
                  filtered={filterSet.has(sp.id)}
                  onToggleFilter={() => toggleFilter(sp.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px dashed var(--border)', fontSize: 11, color: 'var(--text-3)', lineHeight: 1.5 }}>
        <Icon name="sparkles" size={10} style={{ verticalAlign: -1, marginRight: 4 }}/>
        STT often mislabels the same person as two speakers. Use <b style={{ color: 'var(--text-2)' }}>Merge</b> to combine them.
      </div>
    </div>
  );
};

const DrawerRow = ({ sp, color, initial, editing, onStartEdit, onRename, onCancelEdit,
  onMerge, filtered, onToggleFilter }) => {
  const [hover, setHover] = React.useState(false);
  const [draft, setDraft] = React.useState(sp.label);
  const inputRef = React.useRef(null);
  React.useEffect(() => { if (editing) { setDraft(sp.label); setTimeout(() => inputRef.current?.select(), 10); } }, [editing, sp.label]);

  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid', gridTemplateColumns: '34px 1fr auto', gap: 10,
        padding: '8px 10px', borderRadius: 8, alignItems: 'center',
        background: filtered ? `color-mix(in oklch, ${color} 10%, transparent)` : hover ? 'var(--surface-2)' : 'transparent',
      }}>
      <div style={{
        width: 32, height: 32, borderRadius: 16, background: color, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11.5, fontWeight: 700,
      }}>{initial}</div>
      <div style={{ minWidth: 0 }}>
        {editing ? (
          <input ref={inputRef} value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') onRename(draft);
              else if (e.key === 'Escape') onCancelEdit();
            }}
            onBlur={() => onRename(draft)}
            style={{
              width: '100%', padding: '4px 7px', border: `1.5px solid ${color}`,
              borderRadius: 5, background: 'var(--surface)', color: 'var(--text)',
              fontSize: 13, fontFamily: 'inherit', outline: 'none',
              boxShadow: `0 0 0 3px color-mix(in oklch, ${color} 20%, transparent)`,
            }}/>
        ) : (
          <>
            <div style={{ fontSize: 13, fontWeight: 550, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {sp.label}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'capitalize' }}>{sp.role}</div>
          </>
        )}
      </div>
      {!editing && (
        <div style={{ display: 'flex', gap: 2, opacity: hover ? 1 : 0.4, transition: 'opacity 100ms' }}>
          <button onClick={onStartEdit} title="Rename" style={iconBtn}><Icon name="edit" size={13}/></button>
          <button onClick={onMerge} title="Merge into…" style={iconBtn}><Icon name="link" size={13}/></button>
          <button onClick={onToggleFilter} title={filtered ? 'Clear filter' : 'Filter by'} style={{ ...iconBtn, color: filtered ? 'var(--accent)' : 'var(--text-3)' }}>
            <Icon name="filter" size={13}/>
          </button>
        </div>
      )}
    </div>
  );
};

const iconBtn = {
  width: 26, height: 26, border: 'none', borderRadius: 5,
  background: 'transparent', color: 'var(--text-3)', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
};

// ═══════════════════════════════════════════════════════════════
// MERGE PROMPT — pick a target speaker
// ═══════════════════════════════════════════════════════════════
const MergePrompt = ({ mergeMode, setMergeMode, speakers, speakerMap, speakerColor, initials, mergeInto }) => {
  const source = speakerMap[mergeMode.sourceId];
  if (!source) return null;
  const candidates = speakers.filter(s => s.id !== mergeMode.sourceId);
  return (
    <>
      <div onClick={() => setMergeMode(null)} style={{
        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 55,
      }}/>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 440, maxWidth: '90%', zIndex: 56,
        background: 'var(--surface)', border: '1px solid var(--border-strong)',
        borderRadius: 14, boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
        padding: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: speakerColor(source.id), color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>
            {initials(source.label)}
          </div>
          <Icon name="chevron-right" size={14} style={{ color: 'var(--text-3)' }}/>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--surface-2)', color: 'var(--text-3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>?</div>
          <div style={{ flex: 1 }}/>
          <button onClick={() => setMergeMode(null)} style={iconBtn}><Icon name="x" size={14}/></button>
        </div>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: '8px 0 4px', letterSpacing: -0.2 }}>
          Merge "{source.label}" into…
        </h2>
        <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 14px', lineHeight: 1.5 }}>
          All lines and bullets attributed to <b style={{ color: 'var(--text-2)' }}>{source.label}</b> will be reassigned. This is useful when STT split one person into two speakers.
        </p>
        <div style={{ display: 'grid', gap: 4, maxHeight: 260, overflow: 'auto' }}>
          {candidates.map(sp => {
            const c = speakerColor(sp.id);
            return (
              <button key={sp.id} onClick={() => mergeInto(source.id, sp.id)} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: 10, borderRadius: 8,
                border: '1px solid var(--border)', background: 'var(--surface-2)', cursor: 'pointer',
                fontFamily: 'inherit', textAlign: 'left', color: 'var(--text)',
              }} onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-3)'; e.currentTarget.style.borderColor = c; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.borderColor = 'var(--border)'; }}>
                <div style={{ width: 30, height: 30, borderRadius: 15, background: c, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>
                  {initials(sp.label)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 550 }}>{sp.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'capitalize' }}>{sp.role}</div>
                </div>
                <Icon name="chevron-right" size={13} style={{ color: 'var(--text-3)' }}/>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

Object.assign(window, { MeetingItem, TranscriptPane, SpeakerDrawer, DrawerRow, MergePrompt });
