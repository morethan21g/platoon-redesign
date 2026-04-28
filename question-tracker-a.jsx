// Variation A — Refined Matrix
// Closest to current. Cleaner layout, sticky Summary column, better source pills,
// row-level density toggle, expandable cells, sentiment dots on each cell.

const QTVariationA = ({ onPickRefs, activeRefs, drawerOpen }) => {
  const { useState } = React;
  const [hoverRow, setHoverRow] = useState(null);
  const [hoverCol, setHoverCol] = useState(null);

  // Column width sizing
  const QCOL = 280; // question column
  const SCOL = 320; // summary column
  const ICOL = 260; // each interview column

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Header bar */}
      <div style={{
        padding: '14px 24px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface)',
      }}>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', padding: 4, display: 'flex', alignItems: 'center' }}>
          <Icon name="chevron-left" size={16}/>
        </button>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>Value Perception</h1>
            <Chip tone="neutral" size="xs">{QT_QUESTIONS.length} QUESTIONS</Chip>
            <Chip tone="blue" size="xs">{QT_INTERVIEWS.length} INTERVIEWS</Chip>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3 }}>Last generated 12 min ago · Auto-generate is on</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-2)', padding: '0 8px' }}>
            Auto-generate <QTToggle on={true} onChange={() => {}}/>
          </label>
          <Btn size="md" variant="solid" icon="sparkles">Generate Answers</Btn>
          <span style={{ width: 1, height: 18, background: 'var(--border)', margin: '0 4px' }}/>
          <Btn size="sm" variant="ghost" icon="download" title="Export"/>
          <Btn size="sm" variant="ghost" icon="trash" title="Delete"/>
        </div>
      </div>

      {/* Body: matrix + drawer */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0, minWidth: 0 }}>
        <div style={{ flex: 1, overflow: 'auto', minWidth: 0 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: `${QCOL}px ${SCOL}px repeat(${QT_INTERVIEWS.length}, ${ICOL}px)`,
            minWidth: QCOL + SCOL + QT_INTERVIEWS.length * ICOL,
          }}>
            {/* HEADER ROW */}
            <div style={{
              position: 'sticky', top: 0, left: 0, zIndex: 5,
              background: 'var(--surface-2)',
              borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)',
              padding: '12px 18px', height: 50, display: 'flex', alignItems: 'center',
              fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)',
              textTransform: 'uppercase', letterSpacing: 0.6,
            }}>
              QUESTIONS
            </div>
            <div style={{
              position: 'sticky', top: 0, zIndex: 4,
              background: 'var(--surface-2)',
              borderBottom: '1px solid var(--border)', borderRight: '2px solid var(--border-strong)',
              padding: '12px 18px', height: 50, display: 'flex', alignItems: 'center', gap: 8,
              fontSize: 10.5, fontWeight: 600, color: 'var(--accent)',
              textTransform: 'uppercase', letterSpacing: 0.6,
            }}>
              <Icon name="sparkles" size={11}/>
              SUMMARY
              <div style={{ flex: 1 }}/>
              <button title="Regenerate summaries" style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', padding: 2, display: 'flex' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/></svg>
              </button>
            </div>
            {QT_INTERVIEWS.map(iv => (
              <div key={iv.id}
                onMouseEnter={() => setHoverCol(iv.id)} onMouseLeave={() => setHoverCol(null)}
                style={{
                position: 'sticky', top: 0, zIndex: 3,
                background: hoverCol === iv.id ? 'var(--surface-3)' : 'var(--surface-2)',
                borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)',
                padding: '8px 14px', height: 50,
                display: 'flex', alignItems: 'center',
                cursor: 'pointer',
              }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', letterSpacing: -0.1 }}>
                  {iv.name}
                </div>
              </div>
            ))}

            {/* DATA ROWS */}
            {QT_QUESTIONS.map((q, qi) => {
              const isHover = hoverRow === q.id;
              return (
                <React.Fragment key={q.id}>
                  {/* Question cell */}
                  <div
                    onMouseEnter={() => setHoverRow(q.id)} onMouseLeave={() => setHoverRow(null)}
                    style={{
                    background: isHover ? 'color-mix(in oklch, var(--accent) 4%, var(--surface))' : 'var(--surface)',
                    borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)',
                    padding: '18px 18px',
                  }}>
                    <QTQuestionCell q={q} idx={qi} format="BULLET POINTS"/>
                  </div>
                  {/* Summary cell */}
                  <div
                    onMouseEnter={() => setHoverRow(q.id)} onMouseLeave={() => setHoverRow(null)}
                    style={{
                    background: isHover ? 'color-mix(in oklch, var(--accent) 4%, var(--surface))' : 'var(--surface)',
                    borderBottom: '1px solid var(--border)', borderRight: '2px solid var(--border-strong)',
                    padding: '18px 18px',
                  }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {q.summary.map((s, si) => (
                        <li key={si} style={{
                          position: 'relative', paddingLeft: 14, marginBottom: 10,
                          fontSize: 12.5, lineHeight: 1.55,
                          color: s.emphasis ? 'var(--text)' : 'var(--text-2)',
                          fontWeight: s.emphasis ? 500 : 400,
                        }}>
                          <span style={{
                            position: 'absolute', left: 0, top: 8, width: 4, height: 4, borderRadius: 2,
                            background: s.emphasis ? 'var(--accent)' : 'var(--text-3)',
                          }}/>
                          {s.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Each interview cell */}
                  {QT_INTERVIEWS.map(iv => {
                    const ans = q.answers[iv.id];
                    const colHover = hoverCol === iv.id;
                    return (
                      <div key={iv.id}
                        onMouseEnter={() => { setHoverRow(q.id); setHoverCol(iv.id); }}
                        onMouseLeave={() => setHoverCol(null)}
                        style={{
                          background: (isHover || colHover)
                            ? 'color-mix(in oklch, var(--accent) 4%, var(--surface))'
                            : 'var(--surface)',
                          borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)',
                          padding: '18px 16px', position: 'relative',
                        }}>
                        {!ans || !ans.bullets || ans.bullets.length === 0 ? (
                          <QTEmptyAnswer/>
                        ) : ans.bullets.length === 1 && (!ans.bullets[0].refs || ans.bullets[0].refs.length === 0) ? (
                          <QTEmptyAnswer label={ans.bullets[0].text}/>
                        ) : (
                          <QTAnswerBullets
                            bullets={ans.bullets}
                            activeRefs={activeRefs}
                            onPickRefs={(refs) => onPickRefs(refs, iv)}
                          />
                        )}
                      </div>
                    );
                  })}
                </React.Fragment>
              );
            })}

            {/* Add row */}
            <div style={{
              gridColumn: `1 / span ${QT_INTERVIEWS.length + 2}`,
              padding: 14, background: 'var(--surface-2)',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <Btn size="sm" variant="ghost" icon="plus">Question</Btn>
              <Btn size="sm" variant="ghost" icon="plus">Category</Btn>
              <div style={{ flex: 1 }}/>
              <Btn size="sm" variant="ghost" icon="plus">Add interview column</Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { QTVariationA });
