// Variation A — "Question-led Home"
// Thesis: Home's main purpose is to keep the user's *research questions* always visible.
// Each question tracks evidence collected across interviews, so progress + gaps are
// immediately legible. This is the strongest nudge toward Question Tracker as
// the synthesis layer.

const ProjectHomeA = () => {
  return (
    <PHShell active="home">
      <PHProjectStrip/>
      <main style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 60px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>

          {/* ========== HERO: QUESTIONS ========== */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
            marginBottom: 24, overflow: 'hidden',
          }}>
            <div style={{
              padding: '18px 20px', borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>
                    Your research questions
                  </h2>
                  <span style={{
                    fontSize: 10.5, fontWeight: 600, color: 'var(--accent)',
                    background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                    padding: '2px 6px', borderRadius: 4, letterSpacing: 0.3,
                  }}>TRACKER</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>
                  {PH_QUESTIONS.filter(q => q.status === 'converging').length} converging ·{' '}
                  {PH_QUESTIONS.filter(q => q.status === 'open').length} in progress ·{' '}
                  {PH_QUESTIONS.filter(q => q.status === 'gap').length} no answer yet
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn size="sm" variant="ghost" icon="plus">New question</Btn>
                <Btn size="sm" variant="subtle" iconRight="chevron-right">Open Tracker</Btn>
              </div>
            </div>
            <div>
              {PH_QUESTIONS.map(q => <PHQuestionRow key={q.id} q={q}/>)}
            </div>
          </div>

          {/* ========== TWO-UP: REPORT STATUS + QUICK UPLOAD ========== */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16, marginBottom: 24 }}>

            {/* Report status */}
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
              padding: '16px 18px',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Icon name="report" size={14} stroke={1.8}/>
                    <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: -0.1 }}>
                      Executive report
                    </span>
                    <span style={{
                      fontSize: 10.5, color: 'var(--accent)', fontWeight: 500,
                      background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                      padding: '1px 6px', borderRadius: 3, letterSpacing: 0.2,
                    }}>DRAFT v0.3</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
                    {PH_REPORT.sections.filter(s => s.status === 'drafted').length} of {PH_REPORT.sections.length} sections drafted · Last edit {PH_REPORT.updated}
                  </div>
                </div>
                <Btn size="sm" variant="solid" iconRight="chevron-right">Continue</Btn>
              </div>

              {/* Segmented progress bar */}
              <div style={{ display: 'flex', gap: 3, marginTop: 14, marginBottom: 12 }}>
                {PH_REPORT.sections.map(s => (
                  <div key={s.id} title={`${s.title} · ${s.status}`} style={{
                    flex: 1, height: 5, borderRadius: 3,
                    background: s.status === 'drafted' ? 'var(--success)'
                      : s.status === 'drafting' ? 'var(--accent)'
                      : s.status === 'outline' ? 'var(--warning)'
                      : 'var(--surface-3)',
                    opacity: s.status === 'gap' ? 0.4 : 1,
                  }}/>
                ))}
              </div>

              {/* Section list — collapsed */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {PH_REPORT.sections.slice(0, 4).map(s => (
                  <div key={s.id} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '6px 2px', fontSize: 12.5,
                  }}>
                    <Icon
                      name={s.status === 'drafted' ? 'check' : s.status === 'gap' ? 'dot' : 'edit'}
                      size={12}
                      style={{
                        color: s.status === 'drafted' ? 'var(--success)'
                          : s.status === 'gap' ? 'var(--text-3)'
                          : 'var(--accent)',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ flex: 1, color: s.status === 'gap' ? 'var(--text-3)' : 'var(--text-2)' }}>
                      {s.title}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--text-3)' }}>
                      {s.sources} source{s.sources === 1 ? '' : 's'}
                    </span>
                  </div>
                ))}
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', paddingTop: 4 }}>
                  +{PH_REPORT.sections.length - 4} more sections
                </div>
              </div>
            </div>

            {/* Quick upload */}
            <div style={{
              background: 'var(--surface)', border: `1.5px dashed var(--border-strong)`, borderRadius: 12,
              padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: 160,
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <Icon name="mic" size={14} stroke={1.8}/>
                  <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: -0.1 }}>
                    Upload to Meridian
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5 }}>
                  Drop a recording or transcript. We'll auto-tag it to your questions.
                </div>
              </div>
              <Btn variant="solid" size="md" icon="plus" style={{ alignSelf: 'flex-start' }}>
                Choose file
              </Btn>
            </div>
          </div>

          {/* ========== RECENT INTERVIEWS (compact) ========== */}
          <PHSectionHeader
            title="Recent interviews"
            subtitle={`Latest 5 of ${PH_PROJECT.interviews.done}`}
            right={<button style={{
              background: 'transparent', border: 'none', color: 'var(--text-2)',
              fontSize: 12.5, fontFamily: 'inherit', cursor: 'pointer', display: 'inline-flex',
              alignItems: 'center', gap: 4,
            }}>View all<Icon name="chevron-right" size={12}/></button>}
          />
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden',
          }}>
            {PH_RECENT_INTERVIEWS.map((iv, i) => {
              const answeredQs = iv.answered
                .map(qid => PH_QUESTIONS.find(q => q.id === qid))
                .filter(Boolean);
              return (
                <div key={iv.id} style={{
                  padding: '13px 16px',
                  borderBottom: i < PH_RECENT_INTERVIEWS.length - 1 ? '1px solid var(--border)' : 'none',
                  display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center',
                  cursor: 'pointer', transition: 'background 120ms ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3, flexWrap: 'wrap' }}>
                      {iv.processing && (
                        <span style={{
                          width: 7, height: 7, borderRadius: 4, background: 'var(--accent)', flexShrink: 0,
                        }}/>
                      )}
                      <span style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: -0.1 }}>{iv.title}</span>
                      <span style={{
                        fontSize: 10.5, fontWeight: 500, color: 'var(--text-3)',
                        background: 'var(--chip-bg)', padding: '2px 7px', borderRadius: 999,
                        letterSpacing: 0.2,
                      }}>{iv.kind}</span>
                      <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>
                        · {iv.when} · {iv.duration}
                      </span>
                    </div>
                    {answeredQs.length > 0 ? (
                      <div style={{ fontSize: 12, color: 'var(--text-2)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                        <span style={{ color: 'var(--text-3)' }}>Answered:</span>
                        {answeredQs.map(q => (
                          <span key={q.id} style={{
                            fontSize: 11.5, padding: '2px 8px', borderRadius: 999,
                            background: 'color-mix(in oklch, var(--success) 18%, transparent)',
                            color: 'var(--success)', fontWeight: 500,
                          }}>{q.text.slice(0, 40)}{q.text.length > 40 ? '…' : ''}</span>
                        ))}
                      </div>
                    ) : iv.processing ? (
                      <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
                        Processing audio · answers will map to questions automatically
                      </div>
                    ) : (
                      <div style={{
                        fontSize: 12, color: 'var(--text-2)', marginTop: 4, lineHeight: 1.45,
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>"{iv.excerpt}"</div>
                    )}
                  </div>
                  <Icon name="chevron-right" size={14} style={{ color: 'var(--text-3)' }}/>
                </div>
              );
            })}
          </div>

        </div>
      </main>
    </PHShell>
  );
};

window.ProjectHomeA = ProjectHomeA;
