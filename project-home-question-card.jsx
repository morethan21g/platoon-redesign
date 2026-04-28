// Question Card for Project Home — v5.
// - No stance split (일치/뉘앙스/반대 제거)
// - 각 답변은 한 줄: 인터뷰어 · 답변 요약/원문 (한 행)
// - Per-card toggle (요약 / 원문), per-row " flip

// Small quote-toggle button — appears on each answer row.
const QuoteToggle = ({ active, onClick }) => (
  <button
    onClick={onClick}
    title={active ? '요약으로 보기' : '원문으로 보기'}
    style={{
      background: active ? 'color-mix(in oklch, var(--accent) 18%, transparent)' : 'transparent',
      border: `1px solid ${active ? 'color-mix(in oklch, var(--accent) 40%, transparent)' : 'var(--border)'}`,
      color: active ? 'var(--accent)' : 'var(--text-3)',
      width: 20, height: 20, borderRadius: 4, padding: 0, cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Georgia, serif',
      fontSize: 13, fontWeight: 700, lineHeight: 1,
      flexShrink: 0,
    }}
  >"</button>
);

const PHAnswerRow = ({ a, cardMode, last }) => {
  // Per-row override: null = follow card, 'quote'/'summary' = local override
  const [localMode, setLocalMode] = React.useState(null);
  const effectiveMode = localMode ?? cardMode;

  const flip = (e) => {
    e.stopPropagation();
    setLocalMode(prev => {
      if (prev === null) return cardMode === 'summary' ? 'quote' : 'summary';
      return null;
    });
  };

  const showingQuote = effectiveMode === 'quote';
  const body = showingQuote ? `"${a.quote}"` : a.summary;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'minmax(180px, 220px) 1fr auto',
      gap: 14,
      padding: '8px 4px',
      borderBottom: last ? 'none' : '1px dashed var(--border)',
      alignItems: 'center',
    }}>
      {/* Interviewer column — single line */}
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

      {/* Answer body — single line with ellipsis */}
      <div style={{
        fontSize: 12.5,
        color: 'var(--text-2)',
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        fontStyle: showingQuote ? 'italic' : 'normal',
        minWidth: 0,
      }} title={showingQuote ? a.quote : a.summary}>
        {body}
      </div>

      <QuoteToggle active={showingQuote} onClick={flip}/>
    </div>
  );
};

// Card-level mode toggle (segmented control)
const CardModeToggle = ({ mode, setMode }) => (
  <div style={{
    display: 'inline-flex', border: '1px solid var(--border)', borderRadius: 7,
    background: 'var(--surface)', padding: 2, fontSize: 11, flexShrink: 0,
  }}
  onClick={e => e.stopPropagation()}>
    {['summary', 'quote'].map(m => (
      <button key={m}
        onClick={() => setMode(m)}
        style={{
          padding: '3px 10px', borderRadius: 5, cursor: 'pointer',
          border: 'none', fontFamily: 'inherit',
          background: mode === m ? 'var(--surface-3)' : 'transparent',
          color: mode === m ? 'var(--text)' : 'var(--text-3)',
          fontWeight: mode === m ? 600 : 450,
          letterSpacing: -0.05,
        }}>
        {m === 'summary' ? '요약' : '원문'}
      </button>
    ))}
  </div>
);

const PHQuestionCard = ({
  q,
  defaultMode = 'summary',
  defaultExpanded = true,
  showMax = 4,
}) => {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const [showAll, setShowAll] = React.useState(false);
  const [cardMode, setCardMode] = React.useState(defaultMode);

  const answers = q.answers || [];
  const hasAnswers = answers.length > 0;
  const visible = showAll ? answers : answers.slice(0, showMax);
  const hiddenCount = answers.length - visible.length;

  return (
    <div style={{
      borderBottom: '1px solid var(--border)',
      background: 'transparent',
    }}>
      {/* Question header */}
      <div style={{
        padding: '14px 20px 12px',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: 16,
        alignItems: 'flex-start',
        cursor: hasAnswers ? 'pointer' : 'default',
      }} onClick={() => hasAnswers && setExpanded(!expanded)}>
        <div style={{ minWidth: 0 }}>
          <div style={{
            fontSize: 14.5, fontWeight: 550, color: 'var(--text)',
            letterSpacing: -0.2, lineHeight: 1.4, marginBottom: 6,
          }}>{q.text}</div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
            fontSize: 11.5, color: 'var(--text-3)',
          }}>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {q.tags.map(t => (
                <span key={t} style={{
                  fontSize: 10.5, color: 'var(--text-3)', background: 'var(--chip-bg)',
                  padding: '2px 7px', borderRadius: 4, letterSpacing: 0.2,
                }}>#{t}</span>
              ))}
            </div>

            {hasAnswers ? (
              <span style={{ color: 'var(--text-3)' }}>
                · {answers.length}개 인터뷰에서 답변
              </span>
            ) : (
              <span style={{ color: 'var(--text-3)' }}>· 아직 답변 없음</span>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {hasAnswers && expanded && <CardModeToggle mode={cardMode} setMode={setCardMode}/>}
          {hasAnswers && (
            <Icon
              name="chevron-down"
              size={14}
              style={{
                color: 'var(--text-3)',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 180ms ease',
              }}
            />
          )}
        </div>
      </div>

      {hasAnswers && expanded && (
        <div style={{
          padding: '4px 20px 14px 20px',
          background: 'var(--surface-2)',
          borderTop: '1px solid var(--border)',
        }}>
          <div style={{ paddingTop: 4 }}>
            {visible.map((a, i) => (
              <PHAnswerRow
                key={a.interviewId}
                a={a}
                cardMode={cardMode}
                last={i === visible.length - 1 && hiddenCount === 0}
              />
            ))}
          </div>

          {answers.length > showMax && (
            <div style={{ paddingTop: 8 }}>
              <button
                onClick={e => { e.stopPropagation(); setShowAll(!showAll); }}
                style={{
                  background: 'transparent', border: 'none',
                  color: 'var(--accent)', fontSize: 11.5, fontFamily: 'inherit',
                  padding: '4px 0', cursor: 'pointer', fontWeight: 500,
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                }}>
                {showAll ? '접기' : `+${hiddenCount}개 답변 더 보기`}
                <Icon name={showAll ? 'chevron-up' : 'chevron-down'} size={11}/>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

window.PHQuestionCard = PHQuestionCard;
window.PHAnswerRow = PHAnswerRow;
