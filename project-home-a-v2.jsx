// Variant A v2 — Question-led home.
// Default answer mode = summary. Per-card toggle + per-row " flip.

const ProjectHomeAV2 = () => {
  const answeredQs = PH_QUESTIONS.filter(q => (q.answers || []).length > 0);
  const openQs = PH_QUESTIONS.filter(q => (q.answers || []).length === 0);

  return (
    <PHShell active="home">
      <PHProjectStrip/>
      <main style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 60px', position: 'relative' }}>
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
                <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>
                  Your research questions
                </h2>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>
                  인터뷰별 한 줄 요약 · <span style={{ fontFamily: 'Georgia, serif', fontWeight: 700 }}>"</span> 로 원문 확인
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn size="sm" variant="ghost" icon="plus">질문 추가</Btn>
                <Btn size="sm" variant="subtle" iconRight="chevron-right">Open Tracker</Btn>
              </div>
            </div>

            {/* Answered questions */}
            <div>
              {answeredQs.map(q => (
                <PHQuestionCard
                  key={q.id}
                  q={q}
                  defaultMode="summary"
                  defaultExpanded={q.id === 'q1'}
                />
              ))}
            </div>

            {/* Open questions — folded into one row */}
            {openQs.length > 0 && (
              <div style={{
                padding: '14px 20px',
                background: 'var(--surface-2)',
                borderTop: '1px solid var(--border)',
              }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 8 }}>
                  아직 답변 없음 · {openQs.length}개
                </div>
                {openQs.map(q => (
                  <div key={q.id} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '9px 0',
                    borderBottom: '1px dashed var(--border)',
                  }}>
                    <Icon name="dot" size={10} style={{ color: 'var(--text-3)', flexShrink: 0 }}/>
                    <div style={{ flex: 1, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.4 }}>
                      {q.text}
                    </div>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {q.tags.map(t => (
                        <span key={t} style={{
                          fontSize: 10, color: 'var(--text-3)',
                          background: 'var(--chip-bg)',
                          padding: '2px 6px', borderRadius: 4,
                        }}>#{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ========== TWO-UP: REPORT + UPLOAD ========== */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16, marginBottom: 24 }}>

            {/* Report (no progress bar — just sections) */}
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
              padding: '16px 18px',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <Icon name="report" size={14} stroke={1.8}/>
                    <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: -0.1 }}>
                      Executive report
                    </span>
                    <span style={{
                      fontSize: 10, color: 'var(--accent)', fontWeight: 500,
                      background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                      padding: '1px 6px', borderRadius: 3, letterSpacing: 0.3,
                    }}>DRAFT v0.3</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>
                    마지막 편집 {PH_REPORT.updated}
                  </div>
                </div>
                <Btn size="sm" variant="solid" iconRight="chevron-right">Continue</Btn>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {PH_REPORT.sections.map(s => (
                  <div key={s.id} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '7px 2px', fontSize: 12.5,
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
                    <span style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.3 }}>
                      {s.status === 'drafted' ? 'Drafted' : s.status === 'drafting' ? 'Drafting' : s.status === 'outline' ? 'Outline' : '—'}
                    </span>
                  </div>
                ))}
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
                  녹음이나 스크립트를 올려주세요. 질문에 자동으로 연결합니다.
                </div>
              </div>
              <Btn variant="solid" size="md" icon="plus" style={{ alignSelf: 'flex-start' }}>
                파일 선택
              </Btn>
            </div>
          </div>

          {/* ========== RECENT INTERVIEWS ========== */}
          <PHSectionHeader
            title="Recent interviews"
            subtitle={`최근 5개 (총 ${PH_PROJECT.interviews.done}개)`}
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
                  cursor: 'pointer',
                }}>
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
                        <span style={{ color: 'var(--text-3)' }}>답변:</span>
                        {answeredQs.map(q => (
                          <span key={q.id} style={{
                            fontSize: 11.5, padding: '2px 8px', borderRadius: 999,
                            background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
                            color: 'var(--accent)', fontWeight: 500,
                          }}>{q.text.slice(0, 36)}{q.text.length > 36 ? '…' : ''}</span>
                        ))}
                      </div>
                    ) : iv.processing ? (
                      <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
                        오디오 처리 중 · 답변이 자동으로 질문에 매핑됩니다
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

window.ProjectHomeAV2 = ProjectHomeAV2;
