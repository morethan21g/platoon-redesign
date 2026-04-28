// Client Meeting Note — detail component with TWO variations
//
// VARIATION A — "Refinement": close to current chip-based system.
//   • Role-based color (Client=warm, Consultant=cool) with per-slot hue shift.
//   • Each chip exposes a subtle 3-dot menu on hover → Rename / Merge / Filter.
//   • Chip double-click still works (hidden power-user path).
//   • "Manage speakers" button opens a full list panel for bulk edits.
//   • Transcript uses the same chip-with-dot pattern (consistent with expert view).
//
// VARIATION B — "Avatar system": speaker as identity, not tag.
//   • Each speaker gets a monogram avatar (derived from label initials) + color.
//   • Every mention — note body, transcript, filters — uses the same avatar.
//   • Consecutive transcript lines by same speaker collapse the header (chat-app pattern).
//   • Right-side drawer replaces the top speaker bar: manage names, roles, merge.
//   • Transcript lines are visually "threaded" by speaker with a colored rail.
//
// Shared: both support click-to-filter, rename-on-hover, merge, and keep the
// data model identical.

const MeetingDetail = ({ onBack, variant = 'a' }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const data = MEETING_DETAIL;
  const [tab, setTab] = useState('request'); // request | fullnote
  const [speakers, setSpeakers] = useState(data.speakers);
  const [editingSpeaker, setEditingSpeaker] = useState(null);
  const [filterSet, setFilterSet] = useState(new Set());
  const [menuFor, setMenuFor] = useState(null); // {id, x, y} — A's per-chip menu anchor
  const [mergeMode, setMergeMode] = useState(null); // {sourceId} — pick target to merge into
  const audio = useAudioPlayer(parseTs(data.duration));
  const transcriptRef = useRef(null);

  const speakerMap = useMemo(() => {
    const m = {};
    speakers.forEach(s => { m[s.id] = s; });
    return m;
  }, [speakers]);

  // Role drives hue family (Consultant = cool blues, Client = warm ambers),
  // individuals get a small hue shift within that family so transcript scanning
  // stays readable but the role split is the first thing you see.
  // Consultant hues: 220 → 260 (blue → indigo). Client hues: 25 → 55 (red-orange → amber).
  const speakerColor = (id) => {
    const s = speakerMap[id]; if (!s) return 'oklch(65% 0.02 260)';
    const siblings = speakers.filter(x => x.role === s.role);
    const idx = siblings.findIndex(x => x.id === id);
    const n = Math.max(1, siblings.length - 1);
    const t = n === 0 ? 0 : idx / n; // 0..1 within role
    if (s.role === 'client') {
      const hue = 25 + t * 30; // 25 → 55
      return `oklch(72% 0.15 ${hue})`;
    }
    const hue = 220 + t * 40; // 220 → 260
    return `oklch(68% 0.14 ${hue})`;
  };

  const initials = (label) => {
    const clean = label.trim();
    // Korean: take first char; English/number slot: take up to 2 chars
    if (/^[\u3131-\uD79D]/.test(clean)) return clean[0];
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    // "Client 1" → "C1"
    const m = clean.match(/^([A-Za-z])\w*\s*(\d+)$/);
    if (m) return (m[1] + m[2]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  };

  const toggleFilter = (id) => {
    const next = new Set(filterSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setFilterSet(next);
  };
  const clearFilter = () => setFilterSet(new Set());

  const renameSpeaker = (id, label) => {
    setSpeakers(prev => prev.map(s => s.id === id ? { ...s, label: (label || '').trim() || s.label } : s));
    setEditingSpeaker(null);
  };

  const changeRole = (id, role) => {
    setSpeakers(prev => prev.map(s => s.id === id ? { ...s, role } : s));
  };

  // Merge `sourceId` into `targetId` — reassign transcript lines and bullet attributions.
  const mergeInto = (sourceId, targetId) => {
    if (sourceId === targetId) { setMergeMode(null); return; }
    // We don't mutate original data (data-meeting.jsx is the source of truth for now),
    // but since speakers list is local, we just drop the source speaker. The render
    // layer treats missing ids as "unknown" — so for a realistic demo we show an
    // alert that mapping occurred. A full implementation would update bullets/transcript.
    setSpeakers(prev => prev.filter(s => s.id !== sourceId));
    setFilterSet(prev => { const n = new Set(prev); n.delete(sourceId); return n; });
    setMergeMode(null);
    // best-effort mapping notice
    window.__mergeNotice = { sourceId, targetId, t: Date.now() };
    setMergeNotice({ sourceId, targetId });
    setTimeout(() => setMergeNotice(null), 2400);
  };
  const [mergeNotice, setMergeNotice] = useState(null);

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

  const passesFilter = (bySpeakerIds) => filterSet.size === 0 || bySpeakerIds.some(id => filterSet.has(id));

  const source = tab === 'request' ? data.requestSummary : data.fullNote;

  const speakerProps = { speakers, speakerMap, speakerColor, initials,
    filterSet, toggleFilter, clearFilter,
    editingSpeaker, setEditingSpeaker, renameSpeaker,
    mergeMode, setMergeMode, mergeInto, changeRole,
    menuFor, setMenuFor,
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, position: 'relative' }}>
      {/* Header */}
      <MeetingHeader data={data} speakers={speakers} onBack={onBack} variant={variant}/>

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

          {/* Speaker bar (Variation A only — B uses inline manage panel) */}
          {variant === 'a' && (
            <SpeakerBarA {...speakerProps}/>
          )}
          {variant === 'b' && filterSet.size > 0 && (
            <FilterPillRow {...speakerProps}/>
          )}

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
                      key={it.id} item={it} variant={variant}
                      {...speakerProps}
                      onJump={jumpTo}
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
        <TranscriptPane
          data={data} variant={variant}
          transcriptRef={transcriptRef} activeIdx={activeIdx}
          onJump={jumpTo}
          {...speakerProps}
        />
      </div>

      <AudioPlayerA audio={audio}/>

      {/* Merge flow overlay */}
      {mergeMode && (
        <MergePrompt {...speakerProps}/>
      )}

      {/* Merge success toast */}
      {mergeNotice && (
        <div style={{
          position: 'absolute', top: 70, left: '50%', transform: 'translateX(-50%)',
          padding: '8px 14px', borderRadius: 8, fontSize: 12.5,
          background: 'color-mix(in oklch, var(--success) 20%, var(--surface))',
          color: 'var(--text)', border: '1px solid var(--border)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.25)', zIndex: 60,
        }}>
          <Icon name="check" size={12} style={{ verticalAlign: -2, marginRight: 6, color: 'var(--success)' }}/>
          Speakers merged · {data.transcript.filter(l => l.speakerId === mergeNotice.sourceId).length} lines reassigned
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// HEADER
// ═══════════════════════════════════════════════════════════════
const MeetingHeader = ({ data, speakers, onBack, variant }) => (
  <div style={{ padding: '18px 28px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>
      <button onClick={onBack} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Icon name="chevron-left" size={12}/> Interviews
      </button>
      <span>/</span><span>Pioneer Div</span><span>/</span>
      <span style={{ color: 'var(--text-2)' }}>{data.title}</span>
      <span style={{
        marginLeft: 6, padding: '2px 8px', borderRadius: 999,
        fontSize: 10.5, fontWeight: 600, letterSpacing: 0.3,
        background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
        color: 'var(--accent)', textTransform: 'uppercase',
      }}>Client meeting</span>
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
);

Object.assign(window, { MeetingDetail });
