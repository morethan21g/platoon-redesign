// Mobile — Project Home (V2 page) on iPhone.
// Mirror of the desktop "Project Home A v3" — Interviews + Project key questions
// dashboard, with the same data model. Adapted to mobile patterns:
//   • Briefing strip → vertical stacked header card
//   • Recent interviews → horizontal snap rail (top-3)
//   • Question dashboard → stacked cards with tap-to-expand
//   • Add question → bottom sheet (modal)

const MPH_INTERVIEW_BY_ID = (() => {
  const m = {};
  (window.PH_RECENT_INTERVIEWS || []).forEach(iv => { m[iv.id] = iv; });
  return m;
})();

const MPH_COVERAGE_META = {
  'not-discussed': { dot: 'var(--text-3)', label: 'Not discussed' },
  'mentioned':     { dot: 'var(--warning)', label: 'Mentioned, no clear answer' },
};

// ===================================================================
// Briefing card — replaces desktop's PHProjectStrip
// ===================================================================
const MPHBriefing = () => {
  const p = window.PH_PROJECT;
  const hasTeam = Array.isArray(p.team) && p.team.length > 0;

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      padding: '14px 14px 12px',
      margin: '0 16px 18px',
      display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      {/* Identity row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 9,
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 15, fontWeight: 600, flexShrink: 0,
          letterSpacing: -0.3,
        }}>M</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 16, fontWeight: 600, letterSpacing: -0.3,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{p.name}</div>
          <div style={{
            fontSize: 11.5, color: 'var(--text-3)', marginTop: 2,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{p.client} · {p.stream}</div>
        </div>
        <button style={{
          background: 'transparent', border: 'none', color: 'var(--text-3)',
          width: 30, height: 30, borderRadius: 8, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }} aria-label="More">
          <MIcon name="more" size={18}/>
        </button>
      </div>

      {/* Meta row — Interviews / Team */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,auto)',
        gap: 14, alignItems: 'center',
        paddingTop: 10,
        borderTop: '1px solid var(--border)',
      }}>
        {/* Interviews count */}
        <div>
          <div style={{
            fontSize: 10, color: 'var(--text-3)', letterSpacing: 0.4,
            textTransform: 'uppercase', fontWeight: 600, marginBottom: 4,
          }}>Interviews</div>
          <div style={{
            fontSize: 18, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
            letterSpacing: -0.3,
          }}>{p.interviews.done}</div>
        </div>

        {/* Team */}
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: 10, color: 'var(--text-3)', letterSpacing: 0.4,
            textTransform: 'uppercase', fontWeight: 600, marginBottom: 4,
          }}>Team</div>
          {hasTeam ? (
            <div style={{ display: 'inline-flex', flexDirection: 'row-reverse' }}>
              {p.team.slice().reverse().map((m, i, arr) => (
                <MPHAvatar key={m.name}
                  name={`${m.name} · ${m.role}`}
                  initials={m.initials}
                  size={24}
                  ring="var(--surface)"
                  style={{ marginLeft: i < arr.length - 1 ? -6 : 0 }}
                />
              ))}
            </div>
          ) : (
            <button style={{
              background: 'transparent', border: '1px dashed var(--border-strong)',
              color: 'var(--text-3)', fontSize: 11, padding: '3px 8px',
              borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit',
              display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>
              <MIcon name="plus" size={11}/> Invite
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ===================================================================
// Avatar with deterministic hue from name
// ===================================================================
const mphHashHue = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h) % 360;
};
const MPHAvatar = ({ name, initials, size = 26, ring = 'var(--surface)', style = {} }) => {
  const hue = mphHashHue(name);
  const bg = `linear-gradient(135deg, oklch(62% 0.14 ${hue}), oklch(54% 0.16 ${(hue + 28) % 360}))`;
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 2,
      background: bg,
      boxShadow: `0 0 0 2px ${ring}`,
      color: '#fff', fontSize: Math.round(size * 0.42), fontWeight: 600, letterSpacing: -0.2,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
      ...style,
    }}>
      {initials}
    </div>
  );
};

// ===================================================================
// Interviews section — Upload CTA + horizontal snap rail
// ===================================================================
const MPHInterviewsSection = () => {
  const interviews = (window.PH_RECENT_INTERVIEWS || []).slice(0, 3);
  const total = (window.PH_PROJECT && window.PH_PROJECT.interviews.done) || interviews.length;

  return (
    <div style={{ marginBottom: 28 }}>
      {/* Section header */}
      <div style={{
        padding: '0 16px',
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        marginBottom: 10, gap: 12,
      }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2, margin: 0 }}>
            Interviews
          </h2>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2, lineHeight: 1.4 }}>
            {total} total · uploads auto-link to your questions
          </div>
        </div>
        <button style={{
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: 'var(--accent)', fontSize: 12.5, fontFamily: 'inherit', padding: 4,
          display: 'inline-flex', alignItems: 'center', gap: 2, flexShrink: 0,
        }}>All <MIcon name="chev-r" size={12}/></button>
      </div>

      {/* Upload CTA */}
      <div style={{
        margin: '0 16px 12px',
        border: '1.5px dashed var(--border-strong)',
        background: 'var(--surface)', borderRadius: 14, padding: '14px 14px',
        display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: 'var(--accent-soft)', color: 'var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <MIcon name="plus" size={20}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.1 }}>Upload interview</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1 }}>
            Audio, video, or transcript
          </div>
        </div>
        <MIcon name="chev-r" size={16} style={{ color: 'var(--text-3)' }}/>
      </div>

      {/* Horizontal recent rail */}
      <div className="mph-rail" style={{
        display: 'flex', gap: 10, overflowX: 'auto',
        padding: '2px 16px 4px',
        scrollSnapType: 'x mandatory',
        scrollPaddingLeft: 16,
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
      }}>
        {interviews.map(iv => (
          <div key={iv.id} style={{
            flex: '0 0 260px', scrollSnapAlign: 'start',
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: 12,
            display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              {iv.processing && (
                <span style={{
                  width: 6, height: 6, borderRadius: 3, background: 'var(--accent)',
                  flexShrink: 0,
                }}/>
              )}
              <span style={{
                fontSize: 10.5, fontWeight: 500, padding: '2px 7px', borderRadius: 999,
                background: 'var(--chip-bg)', color: 'var(--chip-fg)',
                letterSpacing: 0.1,
              }}>{iv.kind}</span>
              <span style={{ fontSize: 10.5, color: 'var(--text-3)', marginLeft: 'auto' }}>{iv.when}</span>
            </div>
            <div style={{
              fontSize: 13, fontWeight: 600, letterSpacing: -0.1, lineHeight: 1.3,
              display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}>{iv.title}</div>
            <div style={{
              fontSize: 11.5, color: 'var(--text-2)', lineHeight: 1.45,
              display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}>{iv.summary}</div>
            <div style={{
              fontSize: 10.5, color: 'var(--text-3)', marginTop: 'auto', paddingTop: 4,
              fontVariantNumeric: 'tabular-nums',
            }}>
              {iv.duration}{iv.processing && <span style={{ color: 'var(--accent)', marginLeft: 8, fontWeight: 500 }}>Processing…</span>}
            </div>
          </div>
        ))}
        <div style={{ flex: '0 0 1px' }}/>
      </div>
    </div>
  );
};

// ===================================================================
// Synth card — answered question with expand
// ===================================================================
const MPHSynthCard = ({ q, defaultExpanded = false }) => {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(q.synthesis ? q.synthesis.answer : '');
  const [savedAnswer, setSavedAnswer] = React.useState(q.synthesis ? q.synthesis.answer : '');
  const textareaRef = React.useRef(null);

  React.useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus();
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
      <div
        onClick={() => hasAnswers && !editing && setExpanded(!expanded)}
        style={{
          padding: '14px 14px',
          cursor: hasAnswers && !editing ? 'pointer' : 'default',
        }}>
        {/* Question text */}
        <div style={{
          fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)',
          letterSpacing: -0.1, lineHeight: 1.45, marginBottom: 8,
        }}>{q.text}</div>

        {/* Working answer */}
        {editing ? (
          <div onClick={e => e.stopPropagation()}>
            <textarea
              ref={textareaRef}
              value={draft}
              onChange={e => setDraft(e.target.value)}
              rows={5}
              style={{
                width: '100%', boxSizing: 'border-box',
                background: 'var(--surface-2)', color: 'var(--text)',
                border: '1px solid var(--accent)', borderRadius: 8,
                padding: '10px 12px', fontFamily: 'inherit',
                fontSize: 14, lineHeight: 1.55, letterSpacing: -0.1,
                resize: 'vertical', outline: 'none',
              }}
            />
            <div style={{ fontSize: 11, color: 'var(--text-3)', lineHeight: 1.4, margin: '8px 0' }}>
              Manual edits override the auto-synthesized answer until new interviews trigger a re-sync.
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button onClick={() => { setDraft(savedAnswer); setEditing(false); }}
                style={{
                  background: 'transparent', border: '1px solid var(--border)',
                  color: 'var(--text-2)', fontSize: 12.5, fontWeight: 500,
                  padding: '7px 14px', borderRadius: 8, cursor: 'pointer',
                  fontFamily: 'inherit',
                }}>Cancel</button>
              <button onClick={() => { setSavedAnswer(draft); setEditing(false); }}
                style={{
                  background: 'var(--accent)', border: 'none',
                  color: '#fff', fontSize: 12.5, fontWeight: 600,
                  padding: '7px 14px', borderRadius: 8, cursor: 'pointer',
                  fontFamily: 'inherit',
                }}>Save</button>
            </div>
          </div>
        ) : (
          <div style={{
            fontSize: 14, color: 'var(--text)', lineHeight: 1.5,
            letterSpacing: -0.15, fontWeight: 450,
          }}>
            {displayAnswer}
          </div>
        )}

        {/* Footer: action row */}
        {!editing && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, marginTop: 10,
            fontSize: 11, color: 'var(--text-3)',
          }}>
            <span style={{ letterSpacing: 0.1 }}>
              {answers.length} {answers.length === 1 ? 'interview' : 'interviews'}
            </span>
            <div style={{ flex: 1 }}/>
            <button
              onClick={e => { e.stopPropagation(); setDraft(displayAnswer); setEditing(true); }}
              aria-label="Edit answer"
              style={{
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-3)', width: 28, height: 28, borderRadius: 7,
                cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
              <MIcon name="edit" size={13}/>
            </button>
            <MIcon
              name="chev-d"
              size={14}
              style={{
                color: 'var(--text-3)',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 180ms ease',
              }}
            />
          </div>
        )}
      </div>

      {/* Expanded: contributing interviews */}
      {hasAnswers && expanded && !editing && (
        <div style={{
          padding: '12px 14px 14px',
          background: 'var(--surface-2)',
          borderTop: '1px solid var(--border)',
        }}>
          <div style={{
            fontSize: 10, fontWeight: 600, color: 'var(--text-3)',
            letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 8,
          }}>Contributing interviews · {answers.length}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {answers.map(a => (
              <div key={a.interviewId} style={{
                display: 'flex', flexDirection: 'column', gap: 3,
                paddingBottom: 10, borderBottom: '1px dashed var(--border)',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'baseline', gap: 6,
                  fontSize: 11.5, color: 'var(--text)', fontWeight: 600, letterSpacing: -0.1,
                  minWidth: 0,
                }}>
                  <span style={{
                    flex: 1, minWidth: 0,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }} title={a.source}>{a.source}</span>
                  <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontWeight: 400, flexShrink: 0 }}>{a.when}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.45 }}>
                  {a.summary}
                </div>
              </div>
            ))}
            </div>
        </div>
      )}
    </div>
  );
};

// ===================================================================
// Open question card — tap to expand coverage
// ===================================================================
const MPHOpenQuestionCard = ({ q, isNew }) => {
  const [expanded, setExpanded] = React.useState(false);
  const cov = q.coverage || [];
  const mentionedCount = cov.filter(c => c.status === 'mentioned').length;
  const notDiscussedCount = cov.filter(c => c.status === 'not-discussed').length;

  const summary = (() => {
    if (cov.length === 0) return 'No interviews yet';
    const parts = [];
    if (mentionedCount > 0) parts.push(`${mentionedCount} mentioned`);
    if (notDiscussedCount > 0) parts.push(`${notDiscussedCount} not discussed`);
    return parts.join(' · ');
  })();

  return (
    <div style={{
      borderBottom: '1px dashed var(--border)',
      background: isNew ? 'color-mix(in oklch, var(--accent) 10%, transparent)' : 'transparent',
      transition: 'background 1500ms ease',
      borderRadius: isNew ? 8 : 0,
      margin: isNew ? '0 -6px' : 0,
      padding: isNew ? '0 6px' : 0,
    }}>
      <div
        onClick={() => cov.length > 0 && setExpanded(!expanded)}
        style={{
          display: 'flex', alignItems: 'flex-start', gap: 10,
          padding: '11px 0',
          cursor: cov.length > 0 ? 'pointer' : 'default',
        }}>
        <span style={{
          width: 6, height: 6, borderRadius: 3, background: 'var(--text-3)',
          flexShrink: 0, marginTop: 7,
        }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.4,
            letterSpacing: -0.1,
          }}>{q.text}</div>
          <div style={{
            fontSize: 10.5, color: 'var(--text-3)', marginTop: 4,
            letterSpacing: 0.1,
          }}>{summary}</div>
        </div>
        {cov.length > 0 && (
          <MIcon name="chev-d" size={13} style={{
            color: 'var(--text-3)',
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 180ms ease',
            marginTop: 4, flexShrink: 0,
          }}/>
        )}
      </div>
      {expanded && cov.length > 0 && (
        <div style={{ paddingLeft: 16, paddingBottom: 10 }}>
          {cov.map((entry, i) => {
            const iv = MPH_INTERVIEW_BY_ID[entry.interviewId];
            const meta = MPH_COVERAGE_META[entry.status] || MPH_COVERAGE_META['not-discussed'];
            return (
              <div key={entry.interviewId + i} style={{
                padding: '7px 0',
                borderBottom: i < cov.length - 1 ? '1px dashed var(--border)' : 'none',
              }}>
                <div style={{
                  fontSize: 11.5, color: 'var(--text)', fontWeight: 500,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  marginBottom: 3,
                }} title={iv ? iv.title : entry.interviewId}>
                  {iv ? iv.title : entry.interviewId}
                </div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  fontSize: 10.5, color: 'var(--text-2)', letterSpacing: 0.1,
                  marginBottom: entry.note ? 4 : 0,
                }}>
                  <span style={{
                    width: 5, height: 5, borderRadius: 3, background: meta.dot, flexShrink: 0,
                  }}/>
                  {meta.label}
                </div>
                {entry.note && (
                  <div style={{
                    fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.4,
                    fontStyle: 'italic',
                  }}>{entry.note}</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ===================================================================
// Add-question bottom sheet
// ===================================================================
const MPHAddQuestionSheet = ({ open, value, onChange, onSubmit, onClose }) => {
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    if (open && inputRef.current) {
      // delay so the sheet animates in first
      setTimeout(() => inputRef.current && inputRef.current.focus(), 80);
    }
  }, [open]);

  if (!open) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 30,
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      pointerEvents: 'auto',
    }}>
      {/* Scrim */}
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'color-mix(in oklch, oklch(0% 0 0) 38%, transparent)',
        backdropFilter: 'blur(2px)',
        WebkitBackdropFilter: 'blur(2px)',
      }}/>
      {/* Sheet */}
      <div style={{
        position: 'relative',
        background: 'var(--bg)',
        borderTopLeftRadius: 20, borderTopRightRadius: 20,
        boxShadow: '0 -10px 30px rgba(0,0,0,0.25)',
        padding: '14px 16px 26px',
        animation: 'mphSheetUp 220ms cubic-bezier(.2,.7,.2,1)',
      }}>
        <div style={{
          width: 40, height: 4, borderRadius: 2,
          background: 'var(--border-strong)',
          margin: '0 auto 12px',
        }}/>
        <div style={{
          fontSize: 15, fontWeight: 600, letterSpacing: -0.2, marginBottom: 4,
        }}>Add a research question</div>
        <div style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.4, marginBottom: 14 }}>
          We'll synthesize an answer as soon as an interview touches this topic.
        </div>
        <textarea
          ref={inputRef}
          value={value}
          onChange={e => onChange(e.target.value)}
          rows={3}
          placeholder="Type a new research question…"
          style={{
            width: '100%', boxSizing: 'border-box',
            background: 'var(--surface)', color: 'var(--text)',
            border: '1px solid var(--border)', borderRadius: 10,
            padding: '12px 14px', fontFamily: 'inherit',
            fontSize: 14, lineHeight: 1.5, letterSpacing: -0.1,
            resize: 'none', outline: 'none',
          }}
        />
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          <button onClick={onClose} style={{
            flex: '0 0 auto', height: 46, padding: '0 18px', borderRadius: 12,
            border: '1px solid var(--border)', background: 'var(--surface)',
            color: 'var(--text)', fontSize: 14.5, fontWeight: 500,
            fontFamily: 'inherit', cursor: 'pointer',
          }}>Cancel</button>
          <button
            onClick={onSubmit}
            disabled={!value.trim()}
            style={{
              flex: 1, height: 46, borderRadius: 12, border: 'none',
              background: value.trim() ? 'var(--accent)' : 'var(--surface-3)',
              color: value.trim() ? '#fff' : 'var(--text-3)',
              fontSize: 14.5, fontWeight: 600, letterSpacing: -0.1,
              fontFamily: 'inherit', cursor: value.trim() ? 'pointer' : 'default',
              boxShadow: value.trim() ? '0 6px 18px color-mix(in oklch, var(--accent) 28%, transparent)' : 'none',
            }}>Add question</button>
        </div>
      </div>
      <style>{`
        @keyframes mphSheetUp {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

// ===================================================================
// Main page
// ===================================================================
const MobileProjectHome = ({ theme = 'dark' }) => {
  const [addingQuestion, setAddingQuestion] = React.useState(false);
  const [newQuestion, setNewQuestion] = React.useState('');
  const [extraOpenQs, setExtraOpenQs] = React.useState([]);
  const [highlightId, setHighlightId] = React.useState(null);

  const submitNewQuestion = () => {
    const text = newQuestion.trim();
    if (!text) return;
    const id = 'extra-' + Date.now();
    setExtraOpenQs(prev => [{ id, text, tags: [], answers: [], coverage: [] }, ...prev]);
    setHighlightId(id);
    setNewQuestion('');
    setAddingQuestion(false);
    setTimeout(() => setHighlightId(curr => curr === id ? null : curr), 2500);
  };

  const QS = window.PH_QUESTIONS || [];
  const answeredQs = QS.filter(q => (q.answers || []).length > 0);
  const baseOpenQs = QS.filter(q => (q.answers || []).length === 0);
  const openQs = [...extraOpenQs, ...baseOpenQs];

  return (
    <MobileAppThemed theme={theme}>
      <style>{`
        .mph-rail::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Top bar — back + project switcher + search */}
      <div style={{
        position: 'sticky', top: MOBILE_TOP_INSET, zIndex: 5, background: 'var(--bg)',
        padding: '8px 12px 10px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 4,
      }}>
        <button style={{
          width: 36, height: 36, borderRadius: 10, border: 'none',
          background: 'transparent', color: 'var(--text-2)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }} aria-label="Back">
          <MIcon name="chev-l" size={20}/>
        </button>
        <button style={{
          flex: 1, minWidth: 0,
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'transparent', border: 'none', cursor: 'pointer',
          padding: '6px 6px',
          fontFamily: 'inherit',
        }}>
          <span style={{
            width: 14, height: 14, borderRadius: 3, flexShrink: 0,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          }}/>
          <span style={{
            fontSize: 14, fontWeight: 600, letterSpacing: -0.2, color: 'var(--text)',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>Meridian</span>
          <MIcon name="chev-d" size={13} style={{ color: 'var(--text-3)' }}/>
        </button>
        <button style={{
          width: 36, height: 36, borderRadius: 10, border: 'none',
          background: 'transparent', color: 'var(--text-2)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }} aria-label="Search">
          <MIcon name="search" size={18}/>
        </button>
      </div>

      <div style={{ paddingTop: 18, paddingBottom: 28 }}>
        {/* Briefing */}
        <MPHBriefing/>

        {/* Interviews section */}
        <MPHInterviewsSection/>

        {/* Project key questions section */}
        <div style={{ padding: '0 16px' }}>
          <div style={{
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
            marginBottom: 10, gap: 12,
          }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2, margin: 0 }}>
                Project key questions
              </h2>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2, lineHeight: 1.4 }}>
                Each answer re-syncs as new interviews are added
              </div>
            </div>
            <button
              onClick={() => setAddingQuestion(true)}
              style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: 'var(--accent)', fontSize: 12.5, fontFamily: 'inherit',
                padding: 4, fontWeight: 500,
                display: 'inline-flex', alignItems: 'center', gap: 3, flexShrink: 0,
              }}>
              <MIcon name="plus" size={13}/> Add
            </button>
          </div>

          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 14, overflow: 'hidden',
          }}>
            {/* Answered */}
            {answeredQs.map((q, i) => (
              <MPHSynthCard key={q.id} q={q} defaultExpanded={i === 0}/>
            ))}

            {/* Open questions */}
            {openQs.length > 0 && (
              <div style={{
                background: 'var(--surface-2)',
                padding: '12px 14px 4px',
                borderTop: '1px solid var(--border)',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  marginBottom: 4,
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 600, color: 'var(--text-3)',
                    letterSpacing: 0.4, textTransform: 'uppercase',
                  }}>
                    No answers yet · {openQs.length}
                  </div>
                </div>
                {openQs.map(q => (
                  <MPHOpenQuestionCard key={q.id} q={q} isNew={q.id === highlightId}/>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add question sheet */}
      <MPHAddQuestionSheet
        open={addingQuestion}
        value={newQuestion}
        onChange={setNewQuestion}
        onSubmit={submitNewQuestion}
        onClose={() => { setNewQuestion(''); setAddingQuestion(false); }}
      />
    </MobileAppThemed>
  );
};

Object.assign(window, {
  MobileProjectHome, MPHBriefing, MPHInterviewsSection,
  MPHSynthCard, MPHOpenQuestionCard, MPHAddQuestionSheet, MPHAvatar,
});
