// Drop-in replacement for SpeakerChipA in meeting-speaker-bar.jsx
// V2a — AI Suggestion integrated into the existing hover menu
//
// Required new props from parent:
//   - acceptSuggestion(id)
//   - dismissSuggestion(id)
//   - revertSuggestion(id)
// And speakers may now carry:
//   - speaker.suggestion: string | undefined  e.g. "한화토탈 에저스 김병국"
//   - speaker.suggestionAccepted: boolean
//   - speaker.suggestionDismissed: boolean
//
// The existing MenuItem component is reused as-is. Tokens used are
// already in your theme.

const SpeakerChipA = ({
  speaker, speakerColor, filterSet, toggleFilter,
  editingSpeaker, setEditingSpeaker, renameSpeaker, setMergeMode,
  menuFor, setMenuFor,
  // NEW:
  acceptSuggestion, dismissSuggestion, revertSuggestion,
}) => {
  const { useState, useRef, useEffect } = React;
  const color = speakerColor(speaker.id);
  const selected = filterSet.has(speaker.id);
  const editing = editingSpeaker === speaker.id;
  const menuOpen = menuFor && menuFor.id === speaker.id;
  const [hover, setHover] = useState(false);
  const [draft, setDraft] = useState(speaker.label);
  const inputRef = useRef(null);
  const menuRef = useRef(null);

  // Suggestion visibility:
  //   - sparkle pulses when there's a pending (un-acted-upon) suggestion
  //   - in-menu suggestion section appears when there's a pending suggestion
  //   - "Revert" appears when an accepted suggestion is currently in use
  const hasPendingSuggestion =
    !!speaker.suggestion &&
    !speaker.suggestionAccepted &&
    !speaker.suggestionDismissed;
  const isAcceptedSuggestion =
    !!speaker.suggestion && speaker.suggestionAccepted;

  useEffect(() => {
    if (editing) {
      setDraft(speaker.label);
      setTimeout(() => inputRef.current?.select(), 10);
    }
  }, [editing, speaker.label]);

  useEffect(() => {
    if (!menuOpen) return;
    const h = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuFor(null);
    };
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
    <div
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        onClick={() => toggleFilter(speaker.id)}
        onDoubleClick={() => setEditingSpeaker(speaker.id)}
        title={`${speaker.label} — click: filter · dbl-click: rename`}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          height: 24, padding: '0 9px',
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

      {/* Hover-reveal ••• button (unchanged) */}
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
            background: selected
              ? 'rgba(255,255,255,0.2)'
              : `color-mix(in oklch, ${color} 22%, transparent)`,
            color: selected ? '#fff' : color,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          title="More"
        >
          <Icon name="more" size={12}/>
        </button>
      )}

      {/* NEW: ✦ sparkle indicator for pending AI suggestion */}
      {hasPendingSuggestion && !menuOpen && (
        <span
          className="speaker-chip__sparkle"
          aria-hidden="true"
          style={{
            position: 'absolute', top: -5, right: -6,
            width: 14, height: 14, borderRadius: 7,
            background: 'color-mix(in oklch, var(--accent-2) 90%, transparent)',
            color: '#fff',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 0 2px var(--bg)', pointerEvents: 'none',
          }}
        >
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v4M12 16v4M4 12h4M16 12h4"/>
          </svg>
        </span>
      )}

      {menuOpen && (
        <div
          ref={menuRef}
          role="menu"
          style={{
            position: 'absolute', top: 30, right: 0, zIndex: 40,
            minWidth: 220, padding: 4, borderRadius: 9,
            background: 'var(--surface)', border: '1px solid var(--border-strong)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.2)',
            fontSize: 12.5,
          }}
        >
          {/* NEW: AI suggestion section — appears only when pending */}
          {hasPendingSuggestion && (
            <>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '7px 9px 4px',
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                  style={{ color: 'var(--text-3)' }}>
                  <path d="M12 4v4M12 16v4M4 12h4M16 12h4"/>
                </svg>
                <span style={{
                  fontSize: 11, color: 'var(--text-3)',
                  textTransform: 'uppercase', letterSpacing: 0.4, fontWeight: 600,
                }}>AI Suggestion</span>
              </div>
              <button
                onClick={() => { acceptSuggestion(speaker.id); setMenuFor(null); }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, width: '100%',
                  padding: '6px 9px', border: 'none', borderRadius: 6,
                  background: 'transparent', color: 'var(--text)',
                  cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5, textAlign: 'left',
                }}
              >
                <Icon name="check" size={13} style={{ color: 'var(--text-3)' }}/>
                <span style={{ flex: 1 }}>
                  Apply{' '}
                  <span style={{ color: 'var(--text-2)', fontWeight: 500 }}>
                    {speaker.suggestion}
                  </span>
                </span>
              </button>
              <MenuItem
                icon="x"
                onClick={() => { dismissSuggestion(speaker.id); setMenuFor(null); }}
              >
                Dismiss suggestion
              </MenuItem>
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 4px' }}/>
            </>
          )}

          {/* NEW: Revert row when an accepted suggestion is currently in use */}
          {isAcceptedSuggestion && (
            <>
              <MenuItem
                icon="undo"
                onClick={() => { revertSuggestion(speaker.id); setMenuFor(null); }}
              >
                Revert to {speaker.originalLabel ?? 'original name'}
              </MenuItem>
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 4px' }}/>
            </>
          )}

          {/* EXISTING: untouched menu rows */}
          <MenuItem
            icon="edit"
            onClick={() => { setEditingSpeaker(speaker.id); setMenuFor(null); }}
          >
            Rename…
          </MenuItem>
          <MenuItem
            icon="link"
            onClick={() => { setMergeMode({ sourceId: speaker.id }); setMenuFor(null); }}
          >
            Merge into another…
          </MenuItem>
          <MenuItem
            icon="filter"
            onClick={() => { toggleFilter(speaker.id); setMenuFor(null); }}
          >
            {selected ? 'Remove filter' : 'Filter by this speaker'}
          </MenuItem>
        </div>
      )}
    </div>
  );
};

// Add this once to your global stylesheet (or component-scoped CSS):
//
// @keyframes sparklePulse {
//   0%, 100% { opacity: 0.85; transform: scale(1); }
//   50%      { opacity: 1;    transform: scale(1.08); }
// }
// .speaker-chip__sparkle {
//   animation: sparklePulse 2.4s ease-in-out infinite;
// }
// @media (prefers-reduced-motion: reduce) {
//   .speaker-chip__sparkle { animation: none; }
// }

// You'll also need an "undo" icon in your Icon component:
//   case 'undo': return <svg {...p}><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10H9"/></svg>;
