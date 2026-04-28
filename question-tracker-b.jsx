// Variation B — Question-Centric Cards
// Each question is a vertical card. Inside: a "consensus" summary at top, then
// horizontal scrollable interview cards below. Trades horizontal scrolling for
// vertical, makes each question feel like a unit of work.

const QTVariationB = ({ onPickRefs, activeRefs }) => {
  const { useState } = React;
  const [expanded, setExpanded] = useState(new Set(QT_QUESTIONS.map(q => q.id)));
  const toggle = (id) => {
    const s = new Set(expanded);
    if (s.has(id)) s.delete(id); else s.add(id);
    setExpanded(s);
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
            <Chip tone="neutral" size="xs">{QT_QUESTIONS.length} QUESTIONS</Chip>
            <Chip tone="blue" size="xs">{QT_INTERVIEWS.length} INTERVIEWS</Chip>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3 }}>Stacked view — drill into each question separately</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ display: 'inline-flex', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 7, padding: 2 }}>
            <button style={{ padding: '4px 9px', fontSize: 11.5, border: 'none', background: 'transparent', color: 'var(--text-3)', cursor: 'pointer', borderRadius: 5, fontFamily: 'inherit', fontWeight: 550 }}>Matrix</button>
            <button style={{ padding: '4px 9px', fontSize: 11.5, border: 'none', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer', borderRadius: 5, fontFamily: 'inherit', fontWeight: 550 }}>Stacked</button>
          </div>
          <Btn size="md" variant="solid" icon="sparkles">Generate Answers</Btn>
        </div>
      </div>

      {/* Stacked question cards */}
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px 60px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1480, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {QT_QUESTIONS.map((q, qi) => {
            const isOpen = expanded.has(q.id);
            // count sentiments
            const counts = { positive: 0, negative: 0, mixed: 0, unknown: 0 };
            QT_INTERVIEWS.forEach(iv => {
              const a = q.answers[iv.id];
              if (a && a.sentiment) counts[a.sentiment] = (counts[a.sentiment] || 0) + 1;
              else counts.unknown++;
            });
            return (
              <div key={q.id} style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 12, overflow: 'hidden',
              }}>
                {/* Card header */}
                <div onClick={() => toggle(q.id)} style={{
                  padding: '14px 20px', display: 'flex', alignItems: 'flex-start', gap: 14,
                  cursor: 'pointer', borderBottom: isOpen ? '1px solid var(--border)' : 'none',
                }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 6, flexShrink: 0,
                    background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
                    color: 'var(--accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11.5, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
                    marginTop: 2,
                  }}>{qi + 1}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 550, lineHeight: 1.45, color: 'var(--text)', letterSpacing: -0.1 }}>
                      {q.text}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, fontSize: 11, color: 'var(--text-3)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <QTSentimentDot sentiment="positive"/><span>{counts.positive} positive</span>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <QTSentimentDot sentiment="mixed"/><span>{counts.mixed} mixed</span>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <QTSentimentDot sentiment="negative"/><span>{counts.negative} negative</span>
                      </span>
                      <span style={{ color: 'var(--text-3)' }}>·</span>
                      <span>{QT_INTERVIEWS.length - counts.unknown} of {QT_INTERVIEWS.length} answered</span>
                    </div>
                  </div>
                  <Btn size="sm" variant="ghost" icon={isOpen ? 'chevron-up' : 'chevron-down'}/>
                </div>

                {isOpen && (
                  <>
                    {/* Summary band */}
                    <div style={{
                      padding: '14px 20px', background: 'color-mix(in oklch, var(--accent) 4%, var(--surface))',
                      borderBottom: '1px solid var(--border)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                        <Icon name="sparkles" size={12} style={{ color: 'var(--accent)' }}/>
                        <span style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Synthesis</span>
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '4px 24px' }}>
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

                    {/* Interview cards row */}
                    <div style={{ padding: '16px 20px', overflowX: 'auto' }}>
                      <div style={{ display: 'flex', gap: 12, minWidth: 'min-content' }}>
                        {QT_INTERVIEWS.map(iv => {
                          const ans = q.answers[iv.id];
                          return (
                            <div key={iv.id} style={{
                              width: 280, flexShrink: 0,
                              background: 'var(--surface)', border: '1px solid var(--border)',
                              borderRadius: 10, padding: 14, position: 'relative',
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                                <div style={{
                                  width: 22, height: 22, borderRadius: 5, flexShrink: 0,
                                  background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  fontSize: 10, fontWeight: 600,
                                }}>{iv.name[0]}</div>
                                <div style={{ minWidth: 0, flex: 1 }}>
                                  <div style={{ fontSize: 11.5, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', letterSpacing: -0.1 }}>{iv.name}</div>
                                  <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 1 }}>{iv.expert} · {iv.role}</div>
                                </div>
                                {ans && ans.sentiment && ans.sentiment !== 'unknown' && (
                                  <QTSentimentDot sentiment={ans.sentiment} size={7}/>
                                )}
                              </div>
                              {!ans || !ans.bullets || ans.bullets.length === 0 ? (
                                <QTEmptyAnswer/>
                              ) : ans.bullets.length === 1 && (!ans.bullets[0].refs || ans.bullets[0].refs.length === 0) ? (
                                <QTEmptyAnswer label={ans.bullets[0].text}/>
                              ) : (
                                <QTAnswerBullets
                                  bullets={ans.bullets}
                                  activeRefs={activeRefs}
                                  onPickRefs={(refs) => onPickRefs(refs, iv)}
                                />
                              )}
                            </div>
                          );
                        })}
                        <button style={{
                          width: 64, flexShrink: 0,
                          border: '1px dashed var(--border-strong)', borderRadius: 10,
                          background: 'transparent', color: 'var(--text-3)', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }} title="Add interview column">
                          <Icon name="plus" size={18}/>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}

          {/* Add new question */}
          <button style={{
            padding: '16px 20px', border: '1px dashed var(--border-strong)',
            borderRadius: 12, background: 'transparent', color: 'var(--text-2)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontSize: 13, fontFamily: 'inherit', fontWeight: 500,
          }}>
            <Icon name="plus" size={14}/>
            Add new question
          </button>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { QTVariationB });
