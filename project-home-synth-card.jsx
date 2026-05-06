// Question Card v3 — Dashboard style.
// - 합성된 Working Answer가 카드의 주연
// - 카드 클릭 시 change log + contributing interviews 펼침
// - 수동 edit 가능 (약한 action)

const PHSynthCard = ({ q, defaultExpanded = false }) => {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(q.synthesis ? q.synthesis.answer : '');
  const [savedAnswer, setSavedAnswer] = React.useState(q.synthesis ? q.synthesis.answer : '');
  const textareaRef = React.useRef(null);

  React.useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, [editing]);

  const answers = q.answers || [];
  const hasAnswers = answers.length > 0;
  const syn = q.synthesis;
  const displayAnswer = savedAnswer || (syn && syn.answer);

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
        cursor: hasAnswers && !editing ? 'pointer' : 'default',
      }} onClick={() => hasAnswers && !editing && setExpanded(!expanded)}>

        <div style={{ minWidth: 0 }}>
          <div style={{
            fontSize: 14, fontWeight: 500, color: 'var(--text-2)',
            letterSpacing: -0.1, lineHeight: 1.45, marginBottom: 10,
          }}>{q.text}</div>

          {/* Working answer — the hero */}
          {hasAnswers && syn ? (
            editing ? (
              <div onClick={e => e.stopPropagation()}>
                <textarea
                  ref={textareaRef}
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  rows={4}
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    background: 'var(--surface-2)', color: 'var(--text)',
                    border: '1px solid var(--accent)', borderRadius: 8,
                    padding: '10px 12px', fontFamily: 'inherit',
                    fontSize: 15, lineHeight: 1.55, letterSpacing: -0.2,
                    resize: 'vertical', outline: 'none',
                  }}
                />
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  marginTop: 8, gap: 12, flexWrap: 'wrap',
                }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.4 }}>
                    Manual edits override the auto-synthesized answer until new interviews trigger a re-sync.
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <Btn size="sm" variant="ghost" onClick={() => { setDraft(savedAnswer); setEditing(false); }}>
                      Cancel
                    </Btn>
                    <Btn size="sm" variant="solid" onClick={() => { setSavedAnswer(draft); setEditing(false); }}>
                      Save
                    </Btn>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{
                fontSize: 15, color: 'var(--text)', lineHeight: 1.55,
                letterSpacing: -0.2, fontWeight: 450,
              }}>
                {displayAnswer}
              </div>
            )
          ) : (
            <div style={{
              fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5,
              fontStyle: 'italic',
            }}>
              No answer yet. Upload an interview related to this question and an answer will be synthesized automatically.
            </div>
          )}
        </div>

        {/* Right: actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, marginTop: 2 }}>
          {hasAnswers && !editing && (
            <button
              onClick={e => { e.stopPropagation(); setDraft(displayAnswer); setEditing(true); }}
              title="Edit answer"
              style={{
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-3)', width: 28, height: 28, borderRadius: 6,
                cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
              <Icon name="edit" size={13}/>
            </button>
          )}
          {hasAnswers && !editing && (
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
            }}>Contributing interviews · {answers.length}</div>
          </div>

          {/* Source rows — one line each */}
          <div>
            {answers.map((a, i) => {
              const body = a.summary;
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
                    minWidth: 0,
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
