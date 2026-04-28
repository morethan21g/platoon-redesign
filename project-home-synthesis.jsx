// Synthesis modal — shown when user clicks "답변 합성하기" on a question.
//
// The point of synthesis: take N scattered answers and turn them into a
// single paragraph ready to paste into the Executive Report. The modal
// shows both sides so the user can audit the synthesis against sources.
//
// Layout:
//   Left pane  — all answers as source material, with stance pills + toggle
//   Right pane — AI-drafted synthesis paragraph + "Add to report" action

// Fake synthesis output keyed by question id — in production this is LLM-generated.
const PH_SYNTHESIS = {
  q1: {
    headline: '수익은 미들마일에 집중, 단 D2C 비중과 지역 밀도에 따라 예외 존재',
    paragraph: `5개 인터뷰를 종합할 때, 한국 물류 시장의 수익 구간은 **미들마일에 집중**된다는 점이 일관되게 지지된다. 글로벌 플랫폼 A사 CSO와 경쟁사 B의 VP of Operations 모두 미들마일 운영 효율이 전체 마진의 주요 레버라고 증언했으며, 국내 3PL D사의 前 COO는 "미들마일을 먼저 잡고 라스트마일을 붙이는 순서"가 경영진 관점에서 필수적이라고 언급했다. 

다만 두 가지 뉘앙스가 존재한다. 첫째, C그룹 본부장은 **지역 밀도가 임계점을 넘으면 라스트마일도 수익 구간**이 될 수 있다고 보았다. 둘째, E이커머스의 Head of Strategy는 **D2C 물량 비중이 높은 플레이어의 경우 라스트마일이 핵심 전장**이라는 반대 의견을 제시했다. 

따라서 진입 전략 설계 시 "어떤 물량 믹스인가"에 따라 초기 투자 포트폴리오를 조정하는 것이 권장된다.`,
    citations: [
      { source: 'CSO, 글로벌 물류 플랫폼 A사', span: '미들마일에 집중' },
      { source: 'VP of Ops, 경쟁사 B', span: '운영 효율이 주요 레버' },
      { source: '前 COO, 국내 3PL D사', span: '미들마일을 먼저 잡고' },
      { source: '본부장, C그룹', span: '지역 밀도가 임계점' },
      { source: 'Head of Strategy, E이커머스', span: 'D2C 비중이 높은' },
    ],
    gaps: [
      '클라이언트 내부 우선순위 (매출 vs 마진) 관점의 인터뷰 없음 — Q5와 연결 필요',
      'B2B:D2C 비중 기준선이 어디인지에 대한 정량 데이터 부족',
    ],
  },
};

const PHSynthesisModal = ({ q, onClose }) => {
  if (!q) return null;
  const syn = PH_SYNTHESIS[q.id] || PH_SYNTHESIS.q1;
  const answers = q.answers || [];

  // Render synthesized paragraph with **bold** markers converted to <strong>
  const renderParagraph = (text) => {
    const parts = text.split(/\*\*(.+?)\*\*/g);
    return parts.map((p, i) =>
      i % 2 === 1
        ? <strong key={i} style={{ color: 'var(--text)', fontWeight: 600 }}>{p}</strong>
        : <span key={i}>{p}</span>
    );
  };

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'color-mix(in oklch, var(--bg) 80%, #000 20%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 100, padding: 40,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 14, width: '100%', maxWidth: 1180, height: '100%', maxHeight: 820,
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 40px 80px -20px rgba(0,0,0,0.5)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: 'color-mix(in oklch, var(--accent) 18%, transparent)',
            color: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon name="sparkles" size={14} stroke={1.9}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 2 }}>
              답변 합성 · {answers.length}개 인터뷰 → 1개 문단
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {q.text}
            </div>
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', color: 'var(--text-3)',
            width: 28, height: 28, borderRadius: 6, cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="x" size={16}/>
          </button>
        </div>

        {/* Body — two panes */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.3fr', minHeight: 0 }}>

          {/* LEFT: sources */}
          <div style={{
            borderRight: '1px solid var(--border)', overflow: 'auto',
            padding: '16px 18px', background: 'var(--surface-2)',
          }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 10, fontWeight: 600 }}>
              Source material · {answers.length}
            </div>
            {answers.map((a, i) => {
              const stance = STANCE_STYLE[a.stance];
              return (
                <div key={a.interviewId} style={{
                  padding: '12px 0',
                  borderBottom: i < answers.length - 1 ? '1px dashed var(--border)' : 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                    <span style={{
                      fontSize: 10, fontWeight: 600, letterSpacing: 0.4,
                      color: stance.color, background: stance.bg,
                      padding: '2px 7px', borderRadius: 4, textTransform: 'uppercase',
                    }}>{stance.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{a.source}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-3)' }}>· {a.when}</span>
                  </div>
                  <div style={{
                    fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.55,
                    paddingLeft: 10, borderLeft: '2px solid var(--border-strong)',
                    fontStyle: 'italic', marginBottom: 4,
                  }}>
                    "{a.quote}"
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 4, paddingLeft: 10 }}>
                    요약: {a.summary}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: synthesis */}
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <div style={{ flex: 1, overflow: 'auto', padding: '18px 22px' }}>
              {/* Headline */}
              <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 8, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icon name="sparkles" size={10}/> 합성 결과
                <span style={{ fontSize: 10, color: 'var(--accent)', background: 'color-mix(in oklch, var(--accent) 14%, transparent)', padding: '1px 6px', borderRadius: 3, letterSpacing: 0.2, textTransform: 'uppercase' }}>Draft</span>
              </div>

              <h3 style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3, lineHeight: 1.35, margin: '0 0 14px' }}>
                {syn.headline}
              </h3>

              <div style={{
                fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
              }}>
                {renderParagraph(syn.paragraph)}
              </div>

              {/* Citations */}
              <div style={{ marginTop: 20, padding: '14px 14px', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8 }}>
                <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>
                  인용 · {syn.citations.length}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {syn.citations.map((c, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 12 }}>
                      <span style={{ color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>"{c.span}"</span>
                      <span style={{ color: 'var(--text-3)', marginLeft: 'auto', whiteSpace: 'nowrap' }}>— {c.source}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gaps */}
              {syn.gaps.length > 0 && (
                <div style={{ marginTop: 14, padding: '14px', background: 'color-mix(in oklch, var(--warning) 8%, var(--surface))', border: '1px solid color-mix(in oklch, var(--warning) 25%, var(--border))', borderRadius: 8 }}>
                  <div style={{ fontSize: 11, color: 'var(--warning)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 8, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Icon name="dot" size={10}/> Gap · 추가 인터뷰 권장
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {syn.gaps.map((g, i) => (
                      <div key={i} style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.5 }}>
                        · {g}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div style={{
              padding: '12px 22px', borderTop: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'var(--surface)',
            }}>
              <button style={{
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-2)', fontSize: 12, fontFamily: 'inherit',
                padding: '7px 12px', borderRadius: 7, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                <Icon name="edit" size={12}/> 편집
              </button>
              <button style={{
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-2)', fontSize: 12, fontFamily: 'inherit',
                padding: '7px 12px', borderRadius: 7, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                <Icon name="sparkles" size={12}/> 다시 생성
              </button>
              <div style={{ flex: 1 }}/>
              <button style={{
                background: 'transparent', border: 'none',
                color: 'var(--text-3)', fontSize: 12, fontFamily: 'inherit',
                padding: '7px 10px', borderRadius: 7, cursor: 'pointer',
              }}>
                Copy
              </button>
              <button style={{
                background: 'var(--accent)', border: 'none',
                color: '#fff', fontSize: 12, fontFamily: 'inherit', fontWeight: 600,
                padding: '7px 14px', borderRadius: 7, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                Executive Report에 추가 <Icon name="chevron-right" size={12}/>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

window.PHSynthesisModal = PHSynthesisModal;
window.PH_SYNTHESIS = PH_SYNTHESIS;
