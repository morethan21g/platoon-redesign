// Variation C — "Interviews + Synthesis Rail"
// Thesis: minimal change from current mental model. Main column stays the familiar
// interviews list (what JW already uses). A right-side synthesis rail adds
// Question Tracker + Report draft as *peripheral* nudges — always visible, never
// forced. Lowest adoption friction.

const ProjectHomeC = () => {
  return (
    <PHShell active="home">
      <PHProjectStrip/>
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 320px', gap: 0,
          minHeight: '100%',
        }}>
          {/* ============ LEFT: Interviews (primary) ============ */}
          <section style={{ padding: '24px 28px 60px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4, gap: 16 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>
                Interviews
              </h2>
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn size="sm" variant="ghost" icon="filter">Filter</Btn>
                <Btn size="sm" variant="solid" icon="plus">Upload</Btn>
              </div>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginBottom: 16 }}>
              {PH_PROJECT.interviews.done} processed · {PH_PROJECT.interviews.planned} planned this week
            </div>

            {/* Drop zone — inline, compact */}
            <div style={{
              border: '1.5px dashed var(--border-strong)', borderRadius: 10,
              padding: '14px 16px', marginBottom: 16,
              display: 'flex', alignItems: 'center', gap: 12,
              background: 'var(--surface)', cursor: 'pointer',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'var(--surface-2)', color: 'var(--text-2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><Icon name="mic" size={14} stroke={1.8}/></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>Drop a new interview here</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>MP3, M4A, WAV, or TXT / DOCX / PDF</div>
              </div>
              <Btn size="sm" variant="subtle">Choose file</Btn>
            </div>

            {/* Interview cards (richer than rail variants) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {PH_RECENT_INTERVIEWS.map(iv => {
                const answeredQs = iv.answered.map(qid => PH_QUESTIONS.find(q => q.id === qid)).filter(Boolean);
                return (
                  <div key={iv.id} style={{
                    background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10,
                    padding: '14px 16px', cursor: 'pointer', transition: 'border-color 120ms, background 120ms',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.borderColor = 'var(--border)'; }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', minWidth: 0 }}>
                        {iv.processing && (
                          <span style={{
                            width: 7, height: 7, borderRadius: 4, background: 'var(--accent)', flexShrink: 0,
                          }}/>
                        )}
                        <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.15 }}>{iv.title}</span>
                        <span style={{
                          fontSize: 10.5, fontWeight: 500, color: 'var(--text-3)',
                          background: 'var(--chip-bg)', padding: '2px 7px', borderRadius: 999, letterSpacing: 0.2,
                        }}>{iv.kind}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>
                        {iv.when} · {iv.duration}
                      </div>
                    </div>
                    {!iv.processing && (
                      <div style={{
                        fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.5,
                        paddingLeft: 10, borderLeft: '2px solid var(--border-strong)',
                        fontStyle: 'italic', marginBottom: answeredQs.length > 0 ? 10 : 0,
                      }}>"{iv.excerpt}"</div>
                    )}
                    {iv.processing && (
                      <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
                        Processing audio · transcript will appear shortly
                      </div>
                    )}
                    {answeredQs.length > 0 && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 11, color: 'var(--text-3)', marginRight: 2 }}>↳ Linked to</span>
                        {answeredQs.map(q => (
                          <span key={q.id} style={{
                            fontSize: 11, padding: '2px 7px', borderRadius: 999,
                            background: 'color-mix(in oklch, var(--success) 16%, transparent)',
                            color: 'var(--success)', fontWeight: 500,
                          }}>Q: {q.text.slice(0, 36)}…</span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ============ RIGHT: Synthesis rail ============ */}
          <aside style={{
            borderLeft: '1px solid var(--border)', background: 'var(--surface)',
            padding: '24px 20px 60px', display: 'flex', flexDirection: 'column', gap: 22,
          }}>
            {/* Questions mini-tracker */}
            <section>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon name="grid" size={13} stroke={1.8}/>
                  <span style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: -0.05 }}>Open questions</span>
                </div>
                <button style={{
                  background: 'transparent', border: 'none', color: 'var(--text-3)',
                  fontSize: 11, fontFamily: 'inherit', cursor: 'pointer', padding: 0,
                }}>View all</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {PH_QUESTIONS.slice(0, 4).map(q => {
                  const pct = q.answered / q.total;
                  const tone = q.status === 'converging' ? 'var(--success)'
                    : q.status === 'open' ? 'var(--warning)' : 'var(--text-3)';
                  return (
                    <div key={q.id} style={{
                      padding: '9px 10px', borderRadius: 7,
                      background: 'var(--surface-2)', border: '1px solid var(--border)',
                      cursor: 'pointer',
                    }}>
                      <div style={{
                        fontSize: 12, fontWeight: 500, color: 'var(--text)',
                        letterSpacing: -0.05, lineHeight: 1.4, marginBottom: 6,
                      }}>{q.text}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          flex: 1, height: 3, borderRadius: 2,
                          background: 'var(--surface-3)', overflow: 'hidden',
                        }}>
                          <div style={{ width: `${pct * 100}%`, height: '100%', background: tone }}/>
                        </div>
                        <span style={{
                          fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums',
                          whiteSpace: 'nowrap',
                        }}>{q.answered}/{q.total}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button style={{
                marginTop: 8, width: '100%', padding: '6px 10px', borderRadius: 7,
                background: 'transparent', border: '1px dashed var(--border-strong)',
                color: 'var(--text-2)', fontSize: 11.5, cursor: 'pointer', fontFamily: 'inherit',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5,
              }}><Icon name="plus" size={11}/> Add question</button>
            </section>

            {/* Report draft mini */}
            <section>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon name="report" size={13} stroke={1.8}/>
                  <span style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: -0.05 }}>Executive report</span>
                </div>
                <span style={{
                  fontSize: 10, color: 'var(--accent)', fontWeight: 600,
                  background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                  padding: '2px 6px', borderRadius: 3, letterSpacing: 0.3,
                }}>v0.3</span>
              </div>
              <div style={{
                background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8,
                padding: '10px 12px',
              }}>
                <div style={{ display: 'flex', gap: 2, marginBottom: 8 }}>
                  {PH_REPORT.sections.map(s => (
                    <div key={s.id} style={{
                      flex: 1, height: 4, borderRadius: 2,
                      background: s.status === 'drafted' ? 'var(--success)'
                        : s.status === 'drafting' ? 'var(--accent)'
                        : s.status === 'outline' ? 'var(--warning)'
                        : 'var(--surface-3)',
                      opacity: s.status === 'gap' ? 0.4 : 1,
                    }}/>
                  ))}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginBottom: 8, lineHeight: 1.45 }}>
                  {PH_REPORT.sections.filter(s => s.status === 'drafted').length} of {PH_REPORT.sections.length} sections drafted · 2 gaps
                </div>
                <Btn size="sm" variant="subtle" iconRight="chevron-right" style={{ width: '100%', justifyContent: 'center' }}>
                  Continue draft
                </Btn>
              </div>
            </section>

            {/* Activity */}
            <section>
              <div style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: -0.05, marginBottom: 8 }}>
                Activity
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {PH_ACTIVITY.slice(0, 4).map(a => (
                  <div key={a.id} style={{ display: 'flex', gap: 10, fontSize: 11.5 }}>
                    <div style={{
                      width: 6, height: 6, borderRadius: 3, flexShrink: 0, marginTop: 6,
                      background: a.kind === 'upload' ? 'var(--accent)'
                        : a.kind === 'insight' ? 'var(--success)'
                        : a.kind === 'report' ? 'var(--warning)'
                        : 'var(--text-3)',
                    }}/>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ color: 'var(--text-2)', lineHeight: 1.4 }}>{a.text}</div>
                      <div style={{ color: 'var(--text-3)', fontSize: 10.5, marginTop: 1 }}>{a.when}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>
    </PHShell>
  );
};

window.ProjectHomeC = ProjectHomeC;
