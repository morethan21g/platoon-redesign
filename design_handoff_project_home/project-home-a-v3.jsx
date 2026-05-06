// Project Home A v3 — Dashboard style.
// - Interviews 섹션(업로드 + 최근 3개)이 상단
// - Project key questions dashboard (synthesized answers) 그 아래
// - 인터뷰가 추가될 때마다 key question 답이 자동 업데이트됨
// - "No answers yet" 질문도 펼쳐서 인터뷰별 coverage(not-discussed / mentioned) 확인 가능

const PH_INTERVIEW_BY_ID = (() => {
  const m = {};
  (window.PH_RECENT_INTERVIEWS || []).forEach(iv => { m[iv.id] = iv; });
  return m;
})();

const COVERAGE_META = {
  'not-discussed': {
    dot: 'var(--text-3)',
    label: 'Not discussed',
    body: 'This interview did not touch this topic.',
  },
  'mentioned': {
    dot: 'var(--warning)',
    label: 'Mentioned, no clear answer',
    body: 'Briefly mentioned but no clear answer surfaced.',
  },
};

// One row: an interview's coverage status for a single open question
const PHCoverageRow = ({ entry }) => {
  const iv = PH_INTERVIEW_BY_ID[entry.interviewId];
  const meta = COVERAGE_META[entry.status] || COVERAGE_META['not-discussed'];
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'minmax(180px, 240px) 130px 1fr',
      gap: 14,
      padding: '7px 0',
      alignItems: 'center',
      borderBottom: '1px dashed var(--border)',
    }}>
      <div style={{
        fontSize: 12, color: 'var(--text)', fontWeight: 500, letterSpacing: -0.1,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0,
      }} title={iv ? iv.title : entry.interviewId}>
        {iv ? iv.title : entry.interviewId}
      </div>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: 11, color: 'var(--text-2)', letterSpacing: 0.1,
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: 3, background: meta.dot, flexShrink: 0,
        }}/>
        {meta.label}
      </div>
      <div style={{
        fontSize: 12, color: 'var(--text-3)', lineHeight: 1.4,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0,
        fontStyle: entry.note ? 'italic' : 'normal',
      }} title={entry.note || meta.body}>
        {entry.note || ''}
      </div>
    </div>
  );
};

// Open-question card: question text, expandable to per-interview coverage
const PHOpenQuestionCard = ({ q, isNew }) => {
  const [expanded, setExpanded] = React.useState(false);
  const cov = q.coverage || [];
  const mentionedCount = cov.filter(c => c.status === 'mentioned').length;
  const notDiscussedCount = cov.filter(c => c.status === 'not-discussed').length;

  const summary = (() => {
    if (cov.length === 0) return 'No interviews yet';
    const parts = [];
    if (mentionedCount > 0) parts.push(`${mentionedCount} mentioned, no clear answer`);
    if (notDiscussedCount > 0) parts.push(`${notDiscussedCount} not discussed`);
    return parts.join(' · ');
  })();

  return (
    <div style={{
      borderBottom: '1px dashed var(--border)',
      background: isNew ? 'color-mix(in oklch, var(--accent) 10%, transparent)' : 'transparent',
      transition: 'background 1500ms ease',
      borderRadius: isNew ? 6 : 0,
      margin: isNew ? '0 -8px' : 0,
      padding: isNew ? '0 8px' : 0,
    }}>
      <div
        onClick={() => cov.length > 0 && setExpanded(!expanded)}
        style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '9px 0',
          cursor: cov.length > 0 ? 'pointer' : 'default',
        }}>
        <Icon name="dot" size={10} style={{ color: 'var(--text-3)', flexShrink: 0 }}/>
        <div style={{ flex: 1, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.4, minWidth: 0 }}>
          {q.text}
        </div>
        <div style={{
          fontSize: 11, color: 'var(--text-3)', whiteSpace: 'nowrap',
          letterSpacing: 0.1,
        }}>{summary}</div>
        {cov.length > 0 && (
          <Icon name="chevron-down" size={13} style={{
            color: 'var(--text-3)',
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 180ms ease',
          }}/>
        )}
      </div>
      {expanded && cov.length > 0 && (
        <div style={{
          padding: '6px 0 12px 22px',
        }}>
          {cov.map((entry, i) => (
            <PHCoverageRow key={entry.interviewId + i} entry={entry}/>
          ))}
        </div>
      )}
    </div>
  );
};

const ProjectHomeAV3 = () => {
  const [addingQuestion, setAddingQuestion] = React.useState(false);
  const [newQuestion, setNewQuestion] = React.useState('');
  const [extraOpenQs, setExtraOpenQs] = React.useState([]);
  const [highlightId, setHighlightId] = React.useState(null);
  const newQuestionRef = React.useRef(null);

  React.useEffect(() => {
    if (addingQuestion && newQuestionRef.current) {
      newQuestionRef.current.focus();
    }
  }, [addingQuestion]);

  const submitNewQuestion = () => {
    const text = newQuestion.trim();
    if (!text) { setAddingQuestion(false); return; }
    const id = 'extra-' + Date.now();
    setExtraOpenQs(prev => [{ id, text, tags: [], answers: [], coverage: [] }, ...prev]);
    setHighlightId(id);
    setNewQuestion('');
    setAddingQuestion(false);
    setTimeout(() => setHighlightId(curr => curr === id ? null : curr), 2500);
  };

  // Stable: extras (newest first) → original open Qs (deck order)
  const baseOpenQs = PH_QUESTIONS.filter(q => (q.answers || []).length === 0);
  const openQs = [...extraOpenQs, ...baseOpenQs];

  return (
    <PHShell active="home">
      <PHProjectStrip/>
      <main style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 60px', position: 'relative' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>

          {/* ========== INTERVIEWS: UPLOAD + RECENT ========== */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
            marginBottom: 20, overflow: 'hidden',
          }}>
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
                  {PH_PROJECT.interviews.done} total · uploading a recording or transcript will auto-link it to your questions
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <Btn size="sm" variant="ghost" iconRight="chevron-right">View all</Btn>
                <Btn size="sm" variant="solid" icon="plus">Upload interview</Btn>
              </div>
            </div>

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
                  Project key questions
                </h2>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>
                  Each answer re-syncs automatically as new interviews are added
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn size="sm" variant="ghost" icon="plus" onClick={() => setAddingQuestion(true)}>Add question</Btn>
                <Btn size="sm" variant="subtle" iconRight="chevron-right">Open Tracker</Btn>
              </div>
            </div>

            {/* Answered questions */}
            <div>
              {PH_QUESTIONS.filter(q => (q.answers || []).length > 0).map((q, i) => (
                <PHSynthCard key={q.id} q={q} defaultExpanded={i === 0}/>
              ))}
            </div>

            {/* Open questions */}
            {(openQs.length > 0 || addingQuestion) && (
              <div style={{
                padding: '14px 20px',
                background: 'var(--surface-2)',
                borderTop: '1px solid var(--border)',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  marginBottom: 8, gap: 12,
                }}>
                  <div style={{
                    fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
                    letterSpacing: 0.4, textTransform: 'uppercase',
                  }}>
                    No answers yet · {openQs.length}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)' }}>
                    Click a question to see how each interview covered it
                  </div>
                </div>

                {/* New-question input — pinned at TOP so users can see what they just added */}
                {addingQuestion && (
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 10px',
                    borderRadius: 8,
                    border: '1px solid var(--accent)',
                    background: 'var(--surface)',
                    marginBottom: 8,
                  }}>
                    <Icon name="plus" size={12} style={{ color: 'var(--accent)', flexShrink: 0 }}/>
                    <input
                      ref={newQuestionRef}
                      value={newQuestion}
                      onChange={e => setNewQuestion(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') submitNewQuestion();
                        if (e.key === 'Escape') { setNewQuestion(''); setAddingQuestion(false); }
                      }}
                      placeholder="Type a new research question and press Enter"
                      style={{
                        flex: 1, fontSize: 13, lineHeight: 1.4,
                        background: 'transparent', border: 'none',
                        color: 'var(--text)', outline: 'none',
                        fontFamily: 'inherit', padding: 0,
                      }}
                    />
                    <button
                      onClick={() => { setNewQuestion(''); setAddingQuestion(false); }}
                      style={{
                        background: 'transparent', border: 'none', color: 'var(--text-3)',
                        cursor: 'pointer', padding: 4, fontSize: 11, fontFamily: 'inherit',
                      }}>Cancel</button>
                    <button
                      onClick={submitNewQuestion}
                      style={{
                        background: 'var(--accent)', border: 'none', color: '#fff',
                        cursor: 'pointer', padding: '4px 10px', fontSize: 11.5, fontFamily: 'inherit',
                        borderRadius: 5, fontWeight: 500,
                      }}>Add</button>
                  </div>
                )}

                {openQs.map((q) => (
                  <PHOpenQuestionCard key={q.id} q={q} isNew={q.id === highlightId}/>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </PHShell>
  );
};

window.ProjectHomeAV3 = ProjectHomeAV3;
