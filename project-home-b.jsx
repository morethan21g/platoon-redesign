// Variation B — "Report-led Home"
// Thesis: the goal of a project is the deliverable. Home shows the live
// Executive Report draft as the hero — always in front of the user. Sources
// (interviews) flow into it visually. Open gaps are surfaced so the user
// knows what to attack next.

const ProjectHomeB = () => {
  const statusColor = {
    drafted: 'var(--success)',
    drafting: 'var(--accent)',
    outline: 'var(--warning)',
    gap: 'var(--text-3)',
  };
  const statusLabel = {
    drafted: 'Drafted',
    drafting: 'Writing',
    outline: 'Outlined',
    gap: 'Gap — no evidence',
  };

  const gapSections = PH_REPORT.sections.filter(s => s.status === 'gap' || s.status === 'outline');
  const openQuestions = PH_QUESTIONS.filter(q => q.status === 'gap' || q.status === 'open');

  return (
    <PHShell active="home">
      <PHProjectStrip/>
      <main style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 60px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>

          {/* ========== TWO-UP HERO: REPORT (left) + SOURCES (right) ========== */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 18, marginBottom: 26 }}>

            {/* LEFT — Report draft */}
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
              overflow: 'hidden',
            }}>
              {/* Doc header */}
              <div style={{
                padding: '18px 22px', borderBottom: '1px solid var(--border)',
                display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16,
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <Icon name="report" size={14} stroke={1.8}/>
                    <span style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 500 }}>
                      Executive Report · Live draft
                    </span>
                  </div>
                  <h2 style={{ fontSize: 19, fontWeight: 600, letterSpacing: -0.4, margin: 0 }}>
                    {PH_REPORT.title}
                  </h2>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 5 }}>
                    Updated {PH_REPORT.updated} · {Math.round(PH_REPORT.completeness * 100)}% complete
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn size="sm" variant="ghost" icon="share">Share</Btn>
                  <Btn size="sm" variant="solid" iconRight="chevron-right">Open editor</Btn>
                </div>
              </div>

              {/* Progress bar */}
              <div style={{ padding: '14px 22px 0' }}>
                <div style={{ display: 'flex', gap: 3 }}>
                  {PH_REPORT.sections.map(s => (
                    <div key={s.id} title={`${s.title} · ${statusLabel[s.status]}`} style={{
                      flex: 1, height: 6, borderRadius: 3,
                      background: statusColor[s.status],
                      opacity: s.status === 'gap' ? 0.35 : 1,
                    }}/>
                  ))}
                </div>
              </div>

              {/* Document-feel section list */}
              <div style={{ padding: '18px 22px 22px' }}>
                {PH_REPORT.sections.map((s, i) => (
                  <div key={s.id} style={{
                    padding: '14px 0',
                    borderBottom: i < PH_REPORT.sections.length - 1 ? '1px solid var(--border)' : 'none',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <div style={{
                        fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace',
                        fontVariantNumeric: 'tabular-nums', width: 24, paddingTop: 2, flexShrink: 0,
                      }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: s.preview ? 6 : 0, flexWrap: 'wrap' }}>
                          <span style={{
                            fontSize: 14, fontWeight: 600, letterSpacing: -0.2,
                            color: s.status === 'gap' ? 'var(--text-3)' : 'var(--text)',
                          }}>{s.title}</span>
                          <span style={{
                            fontSize: 10.5, fontWeight: 500, letterSpacing: 0.3,
                            textTransform: 'uppercase', padding: '2px 7px', borderRadius: 4,
                            background: `color-mix(in oklch, ${statusColor[s.status]} 16%, transparent)`,
                            color: statusColor[s.status],
                          }}>{statusLabel[s.status]}</span>
                          <span style={{ fontSize: 11, color: 'var(--text-3)', marginLeft: 'auto' }}>
                            {s.sources} source{s.sources === 1 ? '' : 's'}
                          </span>
                        </div>
                        {s.preview ? (
                          <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55, letterSpacing: -0.05 }}>
                            {s.preview}
                          </div>
                        ) : s.status === 'outline' ? (
                          <div style={{ fontSize: 12, color: 'var(--text-3)', fontStyle: 'italic' }}>
                            Outline ready · drafting pending
                          </div>
                        ) : (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ fontSize: 12, color: 'var(--text-3)', fontStyle: 'italic' }}>
                              No evidence yet — schedule an interview or add notes
                            </div>
                            <Btn size="sm" variant="ghost" icon="plus" style={{ fontSize: 11, height: 22, padding: '0 8px' }}>
                              Find source
                            </Btn>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Sources feeding in */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>

              {/* Sources card */}
              <div style={{
                background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
                overflow: 'hidden',
              }}>
                <div style={{
                  padding: '14px 16px', borderBottom: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: -0.1 }}>Sources feeding this report</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>
                      {PH_RECENT_INTERVIEWS.filter(iv => !iv.processing).length} interviews indexed
                    </div>
                  </div>
                </div>
                <div>
                  {PH_RECENT_INTERVIEWS.slice(0, 4).map((iv, i) => (
                    <div key={iv.id} style={{
                      padding: '12px 16px',
                      borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
                      cursor: 'pointer', transition: 'background 120ms',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                        {iv.processing && <span style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--accent)' }}/>}
                        <span style={{
                          fontSize: 12.5, fontWeight: 500, letterSpacing: -0.05,
                          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                          flex: 1,
                        }}>{iv.title}</span>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>
                        {iv.when} · {iv.duration}
                      </div>
                      {iv.answered.length > 0 && (
                        <div style={{ fontSize: 11, color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Icon name="check" size={10}/> Contributed to {iv.answered.length} section{iv.answered.length === 1 ? '' : 's'}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface-2)' }}>
                  <Btn size="sm" variant="ghost" icon="plus" style={{ width: '100%', justifyContent: 'center' }}>
                    Upload interview
                  </Btn>
                </div>
              </div>

              {/* Gaps to fill */}
              <div style={{
                background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
                padding: '14px 16px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                  <span style={{ width: 7, height: 7, borderRadius: 4, background: 'var(--warning)' }}/>
                  <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: -0.1 }}>Gaps to fill</span>
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 10 }}>
                  To complete the thesis, you still need evidence for:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {openQuestions.slice(0, 3).map(q => (
                    <div key={q.id} style={{
                      padding: '9px 10px', borderRadius: 7, background: 'var(--surface-2)',
                      border: '1px solid var(--border)', fontSize: 12, lineHeight: 1.4,
                    }}>
                      <div style={{ color: 'var(--text)', fontWeight: 500, marginBottom: 3 }}>
                        {q.text}
                      </div>
                      <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>
                        {q.answered} of {q.total} interviews touch this
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </PHShell>
  );
};

window.ProjectHomeB = ProjectHomeB;
