// Answer drawer + Move-to picker for questionnaire detail
const { useState: useStateDr, useEffect: useEffectDr, useMemo: useMemoDr } = React;

// =============== ANSWER DRAWER ===============
const AnswerDrawer = ({ interview, tree, onClose, onJumpToQuestion }) => {
  const ANSWERS = window.ANSWERS || {};
  const [highlightQ, setHighlightQ] = useState(null);

  // Flatten all questions in order with their cat/sub context
  const flat = useMemo(() => {
    const out = [];
    tree.forEach(c => c.subs.forEach(s => s.questions.forEach(q => {
      out.push({ q, catTitle: c.title, subTitle: s.title });
    })));
    return out;
  }, [tree]);

  const answeredCount = flat.filter(({ q }) => ANSWERS[interview.id + '|' + q.id]).length;

  // Esc to close
  useEffect(() => {
    const f = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)',
        zIndex: 50, animation: 'fadeIn 180ms ease',
      }}/>

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 'min(560px, 92vw)',
        background: 'var(--surface)', borderLeft: '1px solid var(--border-strong)',
        boxShadow: '-12px 0 40px rgba(0,0,0,0.4)', zIndex: 51,
        display: 'flex', flexDirection: 'column',
        animation: 'slideInR 220ms cubic-bezier(0.32, 0.72, 0, 1)',
      }}>
        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, flexShrink: 0,
              background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
              color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon name="mic" size={16}/></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>Answers from</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', letterSpacing: -0.1, lineHeight: 1.3 }}>{interview.name}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 4 }}>
                {interview.date} · {interview.duration} · <span style={{ color: 'var(--accent)', fontWeight: 500 }}>{answeredCount}/{flat.length}</span> answered
              </div>
            </div>
            <button onClick={onClose} style={{
              width: 28, height: 28, border: 'none', background: 'transparent',
              color: 'var(--text-3)', borderRadius: 6, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <Icon name="x" size={15}/>
            </button>
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
          {flat.map(({ q, catTitle, subTitle }, i) => {
            const ans = ANSWERS[interview.id + '|' + q.id];
            const showCat = i === 0 || flat[i-1].catTitle !== catTitle;
            return (
              <React.Fragment key={q.id}>
                {showCat && (
                  <div style={{
                    fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)',
                    textTransform: 'uppercase', letterSpacing: 0.5,
                    padding: '14px 20px 6px',
                  }}>{catTitle}</div>
                )}
                <AnswerRow q={q} subTitle={subTitle} ans={ans}
                  highlight={highlightQ === q.id}
                  onJump={() => {
                    setHighlightQ(q.id);
                    onJumpToQuestion(q.id);
                    setTimeout(() => setHighlightQ(null), 1200);
                  }}/>
              </React.Fragment>
            );
          })}
        </div>

        <div style={{
          padding: '10px 20px', borderTop: '1px solid var(--border)',
          fontSize: 11, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 6,
          background: 'var(--surface-2)',
        }}>
          <Icon name="info" size={12}/>
          Click any question to jump to it. Press Esc to close.
        </div>
      </div>

      <style>{`
        @keyframes slideInR { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </>
  );
};

const AnswerRow = ({ q, subTitle, ans, highlight, onJump }) => {
  const [hover, setHover] = useState(false);
  return (
    <div onClick={onJump}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        padding: '10px 20px', cursor: 'pointer',
        borderLeft: highlight ? '3px solid var(--accent)' : '3px solid transparent',
        background: highlight ? 'color-mix(in oklch, var(--accent) 10%, transparent)' : (hover ? 'var(--surface-2)' : 'transparent'),
        transition: 'background 120ms, border-color 120ms',
      }}>
      <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginBottom: 4 }}>{subTitle}</div>
      <div style={{ fontSize: 12.5, color: 'var(--text)', fontWeight: 500, lineHeight: 1.45, marginBottom: ans ? 8 : 0 }}>
        {q.text}
      </div>
      {ans ? (
        <div style={{
          padding: '9px 11px', borderRadius: 7, background: 'var(--surface-2)',
          border: '1px solid var(--border)', position: 'relative',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
            <span style={{
              fontSize: 10, fontWeight: 600, color: 'var(--accent)',
              fontVariantNumeric: 'tabular-nums',
            }}>{ans.ts}</span>
            <span style={{ fontSize: 10, color: 'var(--text-3)' }}>· {ans.speaker}</span>
          </div>
          <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text-2)' }}>{ans.text}</div>
        </div>
      ) : (
        <div style={{
          fontSize: 11.5, color: 'var(--text-3)', fontStyle: 'italic',
          padding: '6px 0', display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{ width: 4, height: 4, borderRadius: 2, background: 'var(--text-3)', opacity: 0.6 }}/>
          답변 없음
        </div>
      )}
    </div>
  );
};

// =============== MOVE-TO PICKER ===============
const MoveToPicker = ({ tree, from, onClose, onPick }) => {
  useEffect(() => {
    const f = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', maxWidth: 440, maxHeight: '70vh', background: 'var(--surface)',
        border: '1px solid var(--border-strong)', borderRadius: 12,
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <Icon name="folder" size={15} style={{ color: 'var(--accent)' }}/>
          <h2 style={{ flex: 1, fontSize: 13.5, fontWeight: 600, margin: 0 }}>Move question to…</h2>
          <button onClick={onClose} style={{ width: 26, height: 26, border: 'none', background: 'transparent', color: 'var(--text-3)', borderRadius: 5, cursor: 'pointer' }}>
            <Icon name="x" size={14}/>
          </button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: 8 }}>
          {tree.map(c => (
            <div key={c.id} style={{ marginBottom: 6 }}>
              <div style={{
                fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
                textTransform: 'uppercase', letterSpacing: 0.4,
                padding: '8px 10px 4px',
              }}>{c.title}</div>
              {c.subs.map(s => {
                const isCurrent = c.id === from.catId && s.id === from.subId;
                return (
                  <button key={s.id} disabled={isCurrent}
                    onClick={() => onPick(c.id, s.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      width: '100%', padding: '8px 10px', border: 'none',
                      borderRadius: 6, background: 'transparent',
                      color: isCurrent ? 'var(--text-3)' : 'var(--text)',
                      fontSize: 12.5, fontFamily: 'inherit', textAlign: 'left',
                      cursor: isCurrent ? 'default' : 'pointer',
                      opacity: isCurrent ? 0.5 : 1,
                    }}
                    onMouseEnter={e => { if (!isCurrent) e.currentTarget.style.background = 'var(--surface-2)'; }}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <Icon name="folder" size={12} style={{ color: 'var(--text-3)', flexShrink: 0 }}/>
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title}</span>
                    {isCurrent && <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontStyle: 'italic' }}>현재</span>}
                    {!isCurrent && <Icon name="arrow-right" size={12} style={{ color: 'var(--text-3)', opacity: 0.6 }}/>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

window.AnswerDrawer = AnswerDrawer;
window.MoveToPicker = MoveToPicker;
