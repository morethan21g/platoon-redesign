// Shared bits for Question Tracker variations:
// - Sentiment chip (replacing harsh agree/disagree language)
// - Source pill (clickable timestamp like in detail page)
// - Cell content renderers
// - Right-side transcript drawer

const QTToggle = ({ on, onChange }) => (
  <button onClick={onChange} style={{
    width: 30, height: 18, borderRadius: 9, padding: 2, border: 'none', cursor: 'pointer',
    background: on ? 'var(--accent)' : 'var(--surface-3)',
    display: 'flex', alignItems: 'center', transition: 'background 160ms',
  }}>
    <div style={{
      width: 14, height: 14, borderRadius: 7, background: '#fff',
      transform: `translateX(${on ? 12 : 0}px)`,
      transition: 'transform 160ms cubic-bezier(.2,.8,.2,1)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
    }}/>
  </button>
);

const QTSentimentDot = ({ sentiment, size = 6 }) => {
  const color = sentiment === 'positive' ? 'var(--success)'
    : sentiment === 'negative' ? 'var(--danger)'
    : sentiment === 'mixed' ? 'var(--warning)'
    : 'var(--text-3)';
  return <span style={{ width: size, height: size, borderRadius: size/2, background: color, display: 'inline-block', flexShrink: 0 }}/>;
};

const QTSourcePill = ({ refs, onClick, selected }) => {
  if (!refs || !refs.length) return null;
  const bg = selected
    ? 'var(--accent)'
    : 'color-mix(in oklch, var(--accent) 14%, transparent)';
  const fg = selected ? '#fff' : 'var(--accent)';
  return (
    <button onClick={onClick} title={`${refs.length} reference${refs.length > 1 ? 's' : ''} — click to view in transcript`} style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      padding: '1px 6px', borderRadius: 4,
      background: bg, color: fg, border: 'none', cursor: 'pointer',
      fontSize: 10, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
      fontFamily: 'ui-monospace, "SF Mono", monospace',
      verticalAlign: 'baseline', marginLeft: 4,
    }}>
      <Icon name="play" size={8}/>
      {refs.length}
    </button>
  );
};

// Re-usable content for a "bullets answer" cell
const QTAnswerBullets = ({ bullets, onPickRefs, activeRefs, dim = false }) => (
  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
    {bullets.map((b, i) => {
      const isActive = activeRefs && b.refs && b.refs.length && b.refs.every(r => activeRefs.includes(r));
      return (
        <li key={i} style={{
          position: 'relative', paddingLeft: 12, marginBottom: 8,
          fontSize: 12.5, lineHeight: 1.55,
          color: dim ? 'var(--text-3)' : (isActive ? 'var(--text)' : 'var(--text-2)'),
          background: isActive ? 'color-mix(in oklch, var(--accent) 7%, transparent)' : 'transparent',
          padding: isActive ? '4px 8px 4px 18px' : '0 0 0 12px',
          borderRadius: isActive ? 5 : 0,
          marginLeft: isActive ? -6 : 0,
          transition: 'background 120ms',
        }}>
          <span style={{
            position: 'absolute', left: isActive ? 8 : 0, top: isActive ? 12 : 8,
            width: 3, height: 3, borderRadius: 1.5,
            background: isActive ? 'var(--accent)' : 'var(--text-3)',
          }}/>
          <span>{b.text}</span>
          {b.refs && b.refs.length > 0 && (
            <QTSourcePill refs={b.refs} selected={isActive} onClick={(e) => { e.stopPropagation(); onPickRefs && onPickRefs(b.refs, { interview: null }); }}/>
          )}
        </li>
      );
    })}
  </ul>
);

// Empty / no-clear-answer placeholder — keeps row height predictable
const QTEmptyAnswer = ({ label = 'No clear answer' }) => (
  <div style={{
    fontSize: 12, color: 'var(--text-3)', fontStyle: 'italic',
    padding: '8px 0',
  }}>{label}</div>
);

// Question card on the leftmost column
const QTQuestionCell = ({ q, idx, format, onChangeFormat }) => (
  <div>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
      <div style={{
        width: 20, height: 20, borderRadius: 5, flexShrink: 0,
        background: 'var(--surface-2)', color: 'var(--text-3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 10.5, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
        marginTop: 1,
      }}>{idx + 1}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 550, lineHeight: 1.45, color: 'var(--text)', letterSpacing: -0.1 }}>
          {q.text}
        </div>
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 28 }}>
      <button title="Format" style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        padding: '2px 7px', borderRadius: 5, border: '1px solid var(--border)',
        background: 'var(--surface-2)', color: 'var(--text-2)',
        fontSize: 10, fontWeight: 550, letterSpacing: 0.4, textTransform: 'uppercase',
        fontFamily: 'inherit', cursor: 'pointer',
      }}>
        <Icon name="list" size={9}/> {format || 'BULLET POINTS'}
      </button>
    </div>
  </div>
);

// ============== RIGHT-SIDE TRANSCRIPT DRAWER ==============
// Used by all variations to surface evidence when a source pill is clicked.
// Slides in from the right, overlays content. Closeable.
const QTTranscriptDrawer = ({ open, interview, refs, onClose }) => {
  if (!open) return null;
  const lines = QT_TRANSCRIPT;
  const refsSet = new Set(refs || []);
  const data = interview || { name: 'SEFAR', expert: 'Friedrich Witprächtiger', role: 'IQS - Audit Complaint', country: 'CH', date: 'Apr 22, 2026', duration: '00:28:34' };
  return (
    <div style={{
      position: 'absolute', top: 0, right: 0, bottom: 0,
      width: 420, zIndex: 30,
      borderLeft: '1px solid var(--border)', background: 'var(--surface)',
      boxShadow: '-12px 0 32px rgba(0,0,0,0.35), -2px 0 8px rgba(0,0,0,0.2)',
      display: 'flex', flexDirection: 'column', minHeight: 0,
      animation: 'qt-drawer-in 280ms cubic-bezier(.2,.8,.2,1)',
    }}>
      <style>{`@keyframes qt-drawer-in { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
      {/* Drawer header */}
      <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: -0.1, flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.name} — {data.expert}
          </span>
          <Btn size="sm" variant="ghost" icon="link" title="Open interview"/>
          <Btn size="sm" variant="ghost" icon="x" onClick={onClose} title="Close"/>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="calendar" size={10}/>{data.date}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="clock" size={10}/>{data.duration}</span>
          <span>{data.role} · {data.country}</span>
        </div>
        {refs && refs.length > 0 && (
          <div style={{
            marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 10px', borderRadius: 999,
            background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
            color: 'var(--accent)', fontSize: 11, fontWeight: 550,
          }}>
            <Icon name="play" size={10}/>
            {refs.length} reference{refs.length > 1 ? 's' : ''} highlighted
          </div>
        )}
      </div>
      {/* Transcript */}
      <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px 24px' }}>
        {lines.map((line, i) => {
          const isRef = refsSet.has(line.ts);
          const isExpert = line.speaker === 'Expert';
          const speakerColor = isExpert ? 'var(--expert)' : 'var(--analyst)';
          return (
            <div key={i} style={{
              padding: '8px 10px', borderRadius: 6, marginBottom: 4,
              background: isRef ? 'color-mix(in oklch, var(--accent) 8%, transparent)' : 'transparent',
              borderLeft: `2px solid ${isRef ? 'var(--accent)' : 'transparent'}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                <span style={{
                  fontSize: 10.5, fontWeight: 600, color: speakerColor,
                  textTransform: 'uppercase', letterSpacing: 0.5,
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                }}>
                  <span style={{ width: 4, height: 4, borderRadius: 2, background: speakerColor }}/>
                  {line.speaker}
                </span>
                <span style={{ fontSize: 10, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{line.ts}</span>
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.6, color: isRef ? 'var(--text)' : 'var(--text-2)' }}>{line.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

Object.assign(window, { QTToggle, QTSentimentDot, QTSourcePill, QTAnswerBullets, QTEmptyAnswer, QTQuestionCell, QTTranscriptDrawer });
