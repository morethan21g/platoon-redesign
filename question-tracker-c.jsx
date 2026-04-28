// Variation C — Compare Mode
// Matrix view + a "Compare" button that lifts 2 selected interviews into a focused
// side-by-side panel with the Summary as anchor. Highlights consensus/divergence
// per bullet automatically. Source pills here open inline transcript snippets.

const QTVariationC = ({ onPickRefs, activeRefs }) => {
  const { useState } = React;
  const [activeQ, setActiveQ] = useState(QT_QUESTIONS[0].id);
  const [compareIds, setCompareIds] = useState(['sefar', 'vitesco']);
  const q = QT_QUESTIONS.find(x => x.id === activeQ);

  const setCompare = (slot, id) => {
    const next = [...compareIds];
    next[slot] = id;
    setCompareIds(next);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Header */}
      <div style={{
        padding: '14px 24px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface)',
      }}>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', padding: 4, display: 'flex' }}>
          <Icon name="chevron-left" size={16}/>
        </button>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>Value Perception</h1>
            <Chip tone="blue" size="xs">COMPARE MODE</Chip>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3 }}>Pick a question, then put two interviews side-by-side to find consensus and divergence</div>
        </div>
        <Btn size="md" variant="solid" icon="sparkles">Generate Answers</Btn>
      </div>

      {/* Body: question rail + compare panel */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0, minWidth: 0, background: 'var(--bg)' }}>
        {/* Question rail */}
        <div style={{ width: 320, flexShrink: 0, borderRight: '1px solid var(--border)', background: 'var(--surface)', overflow: 'auto' }}>
          <div style={{ padding: '12px 16px 8px', fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Questions</div>
          {QT_QUESTIONS.map((qq, qi) => {
            const sel = qq.id === activeQ;
            return (
              <div key={qq.id} onClick={() => setActiveQ(qq.id)} style={{
                margin: '0 8px 4px', padding: '12px 12px',
                borderRadius: 8, cursor: 'pointer',
                background: sel ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'transparent',
                border: '1px solid ' + (sel ? 'color-mix(in oklch, var(--accent) 35%, transparent)' : 'transparent'),
              }}
              onMouseEnter={e => { if (!sel) e.currentTarget.style.background = 'var(--surface-2)'; }}
              onMouseLeave={e => { if (!sel) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 10.5, fontWeight: 600, color: sel ? 'var(--accent)' : 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>Q{qi + 1}</span>
                  <span style={{ display: 'inline-flex', gap: 2 }}>
                    {QT_INTERVIEWS.map(iv => {
                      const a = qq.answers[iv.id];
                      return <QTSentimentDot key={iv.id} sentiment={a ? a.sentiment : 'unknown'} size={5}/>;
                    })}
                  </span>
                </div>
                <div style={{ fontSize: 12.5, lineHeight: 1.4, color: sel ? 'var(--text)' : 'var(--text-2)', fontWeight: sel ? 500 : 400 }}>
                  {qq.text}
                </div>
              </div>
            );
          })}
          <div style={{ padding: 8 }}>
            <Btn size="sm" variant="ghost" icon="plus">Add question</Btn>
          </div>
        </div>

        {/* Compare panel */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* Question banner */}
          <div style={{ padding: '18px 28px 14px', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6 }}>Question</div>
            <h2 style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.2, margin: 0, lineHeight: 1.4, maxWidth: 800 }}>{q.text}</h2>
          </div>

          {/* Synthesis card */}
          <div style={{ padding: '16px 28px', borderBottom: '1px solid var(--border)' }}>
            <div style={{
              padding: 16, borderRadius: 10,
              background: 'color-mix(in oklch, var(--accent) 6%, var(--surface))',
              border: '1px solid color-mix(in oklch, var(--accent) 22%, transparent)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Icon name="sparkles" size={12} style={{ color: 'var(--accent)' }}/>
                <span style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Synthesis across {QT_INTERVIEWS.length} interviews</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 24px' }}>
                {q.summary.map((s, si) => (
                  <li key={si} style={{
                    position: 'relative', paddingLeft: 14, marginBottom: 6,
                    fontSize: 12.5, lineHeight: 1.55,
                    color: s.emphasis ? 'var(--text)' : 'var(--text-2)',
                    fontWeight: s.emphasis ? 500 : 400,
                  }}>
                    <span style={{
                      position: 'absolute', left: 0, top: 8, width: 4, height: 4, borderRadius: 2,
                      background: s.emphasis ? 'var(--accent)' : 'var(--text-3)',
                    }}/>
                    {s.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Side-by-side */}
          <div style={{ flex: 1, overflow: 'auto', padding: '20px 28px 40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Side-by-side</span>
              <div style={{ flex: 1 }}/>
              <Btn size="sm" variant="ghost" icon="plus">Add a third</Btn>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {compareIds.map((id, slot) => {
                const iv = QT_INTERVIEWS.find(x => x.id === id);
                const ans = q.answers[id];
                return (
                  <div key={slot} style={{
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: 12, overflow: 'hidden',
                  }}>
                    {/* Picker / header */}
                    <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                        background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                        color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 600,
                      }}>{iv.name[0]}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <select value={id} onChange={e => setCompare(slot, e.target.value)} style={{
                          width: '100%', padding: 0, border: 'none', background: 'transparent',
                          color: 'var(--text)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit',
                          letterSpacing: -0.1, cursor: 'pointer', outline: 'none',
                        }}>
                          {QT_INTERVIEWS.map(o => <option key={o.id} value={o.id}>{o.name} — {o.expert}</option>)}
                        </select>
                        <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 1 }}>{iv.role} · {iv.country} · {iv.duration}</div>
                      </div>
                      {ans && ans.sentiment && ans.sentiment !== 'unknown' && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', borderRadius: 999, background: 'var(--surface-2)', fontSize: 10.5, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 0.4, fontWeight: 600 }}>
                          <QTSentimentDot sentiment={ans.sentiment}/>{ans.sentiment}
                        </span>
                      )}
                    </div>
                    <div style={{ padding: '14px 16px' }}>
                      {!ans ? <QTEmptyAnswer/> : (
                        <QTAnswerBullets bullets={ans.bullets} activeRefs={activeRefs} onPickRefs={(refs) => onPickRefs(refs, iv)}/>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* All other answers — compact list */}
            <div style={{ marginTop: 26 }}>
              <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 10 }}>Other interviews</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 10 }}>
                {QT_INTERVIEWS.filter(iv => !compareIds.includes(iv.id)).map(iv => {
                  const ans = q.answers[iv.id];
                  return (
                    <div key={iv.id} style={{
                      padding: 12, background: 'var(--surface)',
                      border: '1px solid var(--border)', borderRadius: 10,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text)', flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {iv.name} — {iv.expert}
                        </span>
                        {ans && ans.sentiment && <QTSentimentDot sentiment={ans.sentiment}/>}
                        <button onClick={() => setCompareIds([compareIds[0], iv.id])} title="Add to compare" style={{
                          padding: '2px 8px', fontSize: 10, fontWeight: 600, color: 'var(--accent)',
                          background: 'color-mix(in oklch, var(--accent) 12%, transparent)',
                          border: 'none', borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit',
                          textTransform: 'uppercase', letterSpacing: 0.4,
                        }}>Compare</button>
                      </div>
                      {!ans ? <QTEmptyAnswer/> : (
                        <QTAnswerBullets bullets={ans.bullets.slice(0, 2)} activeRefs={activeRefs} onPickRefs={(refs) => onPickRefs(refs, iv)} dim/>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { QTVariationC });
