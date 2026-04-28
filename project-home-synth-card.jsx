// Question Card v3 — Dashboard style.
// - 합성된 Working Answer가 카드의 주연
// - 카드 클릭 시 change log + contributing interviews 펼침
// - 수동 edit 가능 (약한 action)

const PHSynthCard = ({ q, defaultExpanded = false }) => {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const [sourceMode, setSourceMode] = React.useState('summary'); // summary | quote

  const answers = q.answers || [];
  const hasAnswers = answers.length > 0;
  const syn = q.synthesis;

  return (
    <div style={{
      borderBottom: '1px solid var(--border)',
      background: 'transparent',
    }}>
      {/* Top: question + working answer */}
      <div style={{
        padding: '16px 20px',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: 20,
        alignItems: 'flex-start',
        cursor: hasAnswers ? 'pointer' : 'default',
      }} onClick={() => hasAnswers && setExpanded(!expanded)}>

        <div style={{ minWidth: 0 }}>
          <div style={{
            fontSize: 14, fontWeight: 500, color: 'var(--text-2)',
            letterSpacing: -0.1, lineHeight: 1.45, marginBottom: 10,
          }}>{q.text}</div>

          {/* Working answer — the hero */}
          {hasAnswers && syn ? (
            <div style={{
              fontSize: 15, color: 'var(--text)', lineHeight: 1.55,
              letterSpacing: -0.2, fontWeight: 450,
            }}>
              {syn.answer}
              <span style={{
                fontSize: 11, color: 'var(--text-3)', fontWeight: 400,
                marginLeft: 8, whiteSpace: 'nowrap',
              }}>
                · {syn.updated} 업데이트
              </span>
            </div>
          ) : (
            <div style={{
              fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5,
              fontStyle: 'italic',
            }}>
              아직 답변이 없습니다. 이 질문에 관련된 인터뷰를 업로드하면 자동으로 답이 합성됩니다.
            </div>
          )}
        </div>

        {/* Right: actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, marginTop: 2 }}>
          {hasAnswers && (
            <button
              onClick={e => e.stopPropagation()}
              title="답변 수동 편집"
              style={{
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-3)', width: 28, height: 28, borderRadius: 6,
                cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
              <Icon name="edit" size={13}/>
            </button>
          )}
          {hasAnswers && (
            <Icon
              name="chevron-down"
              size={14}
              style={{
                color: 'var(--text-3)',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 180ms ease',
                marginLeft: 4,
              }}
            />
          )}
        </div>
      </div>

      {/* Expanded: change log + sources */}
      {hasAnswers && expanded && (
        <div style={{
          padding: '0 20px 16px 20px',
          background: 'var(--surface-2)',
          borderTop: '1px solid var(--border)',
        }}>
          {/* Sources header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 14, paddingBottom: 6,
          }}>
            <div style={{
              fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
              letterSpacing: 0.4, textTransform: 'uppercase',
            }}>기여한 인터뷰 · {answers.length}</div>
            <div style={{
              display: 'inline-flex', border: '1px solid var(--border)', borderRadius: 6,
              background: 'var(--surface)', padding: 2, fontSize: 11,
            }} onClick={e => e.stopPropagation()}>
              {['summary', 'quote'].map(m => (
                <button key={m}
                  onClick={() => setSourceMode(m)}
                  style={{
                    padding: '2px 9px', borderRadius: 4, cursor: 'pointer',
                    border: 'none', fontFamily: 'inherit',
                    background: sourceMode === m ? 'var(--surface-3)' : 'transparent',
                    color: sourceMode === m ? 'var(--text)' : 'var(--text-3)',
                    fontWeight: sourceMode === m ? 600 : 450,
                  }}>
                  {m === 'summary' ? '요약' : '원문'}
                </button>
              ))}
            </div>
          </div>

          {/* Source rows — one line each */}
          <div>
            {answers.map((a, i) => {
              const showQuote = sourceMode === 'quote';
              const body = showQuote ? `"${a.quote}"` : a.summary;
              return (
                <div key={a.interviewId} style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(180px, 220px) 1fr',
                  gap: 14,
                  padding: '8px 0',
                  borderBottom: i < answers.length - 1 ? '1px dashed var(--border)' : 'none',
                  alignItems: 'center',
                }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 6, minWidth: 0,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    <span style={{
                      fontSize: 12, fontWeight: 600, color: 'var(--text)', letterSpacing: -0.1,
                      overflow: 'hidden', textOverflow: 'ellipsis',
                    }}>{a.source}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-3)', flexShrink: 0 }}>· {a.when}</span>
                  </div>
                  <div style={{
                    fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.4,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    fontStyle: showQuote ? 'italic' : 'normal', minWidth: 0,
                  }} title={body}>{body}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

window.PHSynthCard = PHSynthCard;
