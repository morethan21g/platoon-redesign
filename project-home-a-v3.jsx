// Project Home A v3 — Dashboard style.
// - Interviews 섹션(업로드 + 최근 3개)이 상단
// - Key questions dashboard (synthesized answers)이 그 아래
// - 인터뷰가 추가될 때마다 key question 답이 자동 업데이트됨

const ProjectHomeAV3 = () => {
  return (
    <PHShell active="home">
      <PHProjectStrip/>
      <main style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 60px', position: 'relative' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>

          {/* ========== INTERVIEWS: UPLOAD + RECENT (merged) ========== */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
            marginBottom: 20, overflow: 'hidden',
          }}>
            {/* Header + drop zone (upload is the primary row) */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
            }}>
              <div style={{ flex: '1 1 auto', minWidth: 0 }}>
                <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>
                  Interviews
                </h2>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>
                  전체 {PH_PROJECT.interviews.done}개 · 녹음 또는 스크립트 업로드 시 질문에 자동 연결됩니다
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <Btn size="sm" variant="ghost" iconRight="chevron-right">View all</Btn>
                <Btn size="sm" variant="solid" icon="plus">인터뷰 업로드</Btn>
              </div>
            </div>

            {/* Recent rows */}
            <div>
              {PH_RECENT_INTERVIEWS.slice(0, 3).map((iv, i, arr) => (
                <div key={iv.id} style={{
                  padding: '13px 20px',
                  borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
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
                    <div style={{
                      fontSize: 12.5, color: 'var(--text-2)', marginTop: 4, lineHeight: 1.45,
                    }}>
                      {iv.summary}
                    </div>
                  </div>
                  <Icon name="chevron-right" size={14} style={{ color: 'var(--text-3)' }}/>
                </div>
              ))}
            </div>
          </div>

          {/* ========== KEY QUESTIONS DASHBOARD ========== */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
            marginBottom: 20, overflow: 'hidden',
          }}>
            <div style={{
              padding: '16px 20px', borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
            }}>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>
                  Key questions
                </h2>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>
                  인터뷰가 추가될 때마다 각 질문의 답이 자동으로 합성·업데이트됩니다
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn size="sm" variant="ghost" icon="plus">질문 추가</Btn>
                <Btn size="sm" variant="subtle" iconRight="chevron-right">Open Tracker</Btn>
              </div>
            </div>

            {/* Answered questions with synthesis */}
            <div>
              {PH_QUESTIONS.filter(q => (q.answers || []).length > 0).map((q, i) => (
                <PHSynthCard key={q.id} q={q} defaultExpanded={i === 0}/>
              ))}
            </div>

            {/* Open questions */}
            {(() => {
              const openQs = PH_QUESTIONS.filter(q => (q.answers || []).length === 0);
              if (openQs.length === 0) return null;
              return (
                <div style={{
                  padding: '14px 20px',
                  background: 'var(--surface-2)',
                  borderTop: '1px solid var(--border)',
                }}>
                  <div style={{
                    fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
                    letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 8,
                  }}>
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
              );
            })()}
          </div>

        </div>
      </main>
    </PHShell>
  );
};

window.ProjectHomeAV3 = ProjectHomeAV3;
