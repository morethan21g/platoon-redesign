// Variation C — detail: 3-pane Mail/Finder style (sections outline, Q&A, transcript sidebar)

const DetailC = ({ onBack, itemId }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const d = INTERVIEW_DETAIL;
  const [tab, setTab] = useState('qa');
  const [activeSection, setActiveSection] = useState(d.sections[0].id);
  const [selectedRefs, setSelectedRefs] = useState([]);
  const audio = useAudioPlayer(parseTs(d.duration));
  const transRef = useRef(null);
  const qaRef = useRef(null);

  const activeIdx = useMemo(() => {
    let f = -1;
    for (let i = 0; i < d.transcript.length; i++) if (parseTs(d.transcript[i].ts) <= audio.t) f = i;
    return f;
  }, [audio.t]);

  const refIndices = useMemo(() => {
    if (!selectedRefs.length) return [];
    return selectedRefs.map(ts => {
      const target = parseTs(ts);
      let best = 0, bestDiff = Infinity;
      d.transcript.forEach((l, i) => {
        const df = Math.abs(parseTs(l.ts) - target);
        if (df < bestDiff) { bestDiff = df; best = i; }
      });
      return best;
    });
  }, [selectedRefs]);
  const refSet = useMemo(() => new Set(refIndices), [refIndices]);

  useEffect(() => {
    if (!transRef.current || activeIdx < 0) return;
    const el = transRef.current.querySelector(`[data-tidx="${activeIdx}"]`);
    if (el) transRef.current.scrollTo({ top: el.offsetTop - transRef.current.offsetTop - 30, behavior: 'smooth' });
  }, [activeIdx]);

  useEffect(() => {
    if (!transRef.current || !refIndices.length) return;
    const el = transRef.current.querySelector(`[data-tidx="${refIndices[0]}"]`);
    if (el) transRef.current.scrollTo({ top: el.offsetTop - transRef.current.offsetTop - 30, behavior: 'smooth' });
  }, [refIndices]);

  const jump = (ts) => { audio.setT(parseTs(ts)); if (!audio.playing) audio.setPlaying(true); };
  const showRefs = (refs, idx = 0) => {
    const list = refs && refs.length ? refs : [];
    setSelectedRefs(list);
    if (list.length > 0) jump(list[idx]);
  };
  const scrollToSection = (sid) => {
    setActiveSection(sid);
    const el = qaRef.current?.querySelector(`[data-sec="${sid}"]`);
    if (el) qaRef.current.scrollTo({ top: el.offsetTop - qaRef.current.offsetTop - 20, behavior: 'smooth' });
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Detail header strip */}
      <div style={{
        padding: '10px 14px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <button onClick={onBack} style={{ padding: '4px 8px', borderRadius: 5, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-2)', cursor: 'pointer', fontSize: 11.5, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Icon name="chevron-left" size={11}/> List
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ fontSize: 14, fontWeight: 600, margin: 0, letterSpacing: -0.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.title}</h1>
            <Chip tone="blue" size="xs">Expert</Chip>
            <span style={{ fontSize: 11, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{d.duration}</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>·</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{d.expert.name} · {d.expert.role} · {d.expert.company}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <Btn size="sm" variant="ghost" icon="share"/>
          <Btn size="sm" variant="ghost" icon="edit"/>
          <Btn size="sm" variant="ghost" icon="download"/>
          <Btn size="sm" variant="ghost" icon="more"/>
        </div>
      </div>

      {/* 3-pane */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '200px 1fr 360px', minHeight: 0 }}>
        {/* Left pane: sections outline */}
        <div style={{ background: 'var(--sidebar)', borderRight: '1px solid var(--border)', overflow: 'auto', padding: '12px 8px' }}>
          <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', padding: '4px 8px 8px' }}>Outline</div>
          {d.sections.map((sec, si) => (
            <div key={sec.id} onClick={() => scrollToSection(sec.id)} style={{
              padding: '6px 10px', borderRadius: 5, cursor: 'pointer', marginBottom: 1,
              background: activeSection === sec.id ? 'var(--surface-2)' : 'transparent',
              borderLeft: `2px solid ${activeSection === sec.id ? 'var(--accent)' : 'transparent'}`,
              fontSize: 12,
            }}
            onMouseEnter={e => { if (activeSection !== sec.id) e.currentTarget.style.background = 'var(--surface)'; }}
            onMouseLeave={e => { if (activeSection !== sec.id) e.currentTarget.style.background = 'transparent'; }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace' }}>0{si + 1}</span>
                <span style={{ fontWeight: 500, color: 'var(--text)' }}>{sec.title}</span>
              </div>
              <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 2, paddingLeft: 14 }}>
                {sec.questions.length} Q · {sec.questions.reduce((n, q) => n + q.bullets.length, 0)} bullets
              </div>
            </div>
          ))}
          <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', padding: '20px 8px 8px' }}>Speakers</div>
          {[['Analyst', 'var(--analyst)', 5], ['Expert', 'var(--expert)', 6]].map(([n, c, count]) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', fontSize: 11.5, color: 'var(--text-2)' }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: c }}/>
              <span style={{ flex: 1 }}>{n}</span>
              <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{count}</span>
            </div>
          ))}
        </div>

        {/* Middle pane: content w/ tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, borderRight: '1px solid var(--border)' }}>
          <div style={{ height: 34, padding: '0 14px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', gap: 2, background: 'var(--surface)' }}>
            {[['qa', 'Q&A'], ['summary', 'Summary'], ['fullnote', 'Note']].map(([k, lbl]) => (
              <button key={k} onClick={() => setTab(k)} style={{
                padding: '4px 10px', borderRadius: 5, border: 'none',
                background: tab === k ? 'var(--surface-3)' : 'transparent',
                color: tab === k ? 'var(--text)' : 'var(--text-2)',
                fontSize: 12, fontWeight: tab === k ? 550 : 450, cursor: 'pointer',
                fontFamily: 'inherit',
              }}>{lbl}</button>
            ))}
            <div style={{ flex: 1 }}/>
            <Btn size="sm" variant="ghost" icon="edit"/>
            <Btn size="sm" variant="ghost" icon="copy"/>
          </div>
          <div ref={qaRef} style={{ flex: 1, overflow: 'auto', padding: '16px 22px 120px' }}>
            {tab === 'qa' && <QAC sections={d.sections} onJump={jump} onShowRefs={showRefs} selectedRefs={selectedRefs}/>}
            {tab === 'summary' && <SummaryC items={d.keySummary}/>}
            {tab === 'fullnote' && <FullNoteC sections={d.sections}/>}
          </div>
        </div>

        {/* Right pane: transcript */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, background: 'var(--sidebar)' }}>
          <div style={{ height: 34, padding: '0 12px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text)', letterSpacing: 0.3, textTransform: 'uppercase' }}>Transcript</span>
              <Chip tone="neutral" size="xs">KO</Chip>
            </div>
            <div style={{ display: 'flex', gap: 2 }}>
              <Btn size="sm" variant="ghost" icon="search"/>
            </div>
          </div>
          <div ref={transRef} style={{ flex: 1, overflow: 'auto', padding: '8px 0 120px', position: 'relative' }}>
            {refIndices.length > 0 && (
              <div style={{
                position: 'sticky', top: 4, margin: '0 8px 6px',
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '4px 8px', borderRadius: 4,
                background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                color: 'var(--accent)', fontSize: 10.5, fontWeight: 600,
                fontFamily: 'ui-monospace, monospace', letterSpacing: 0.3,
                zIndex: 2,
              }}>
                <span>{refIndices.length} REF{refIndices.length > 1 ? 'S' : ''}</span>
                <div style={{ flex: 1 }}/>
                <button onClick={() => setSelectedRefs([])} style={{
                  padding: 0, width: 14, height: 14, borderRadius: 7,
                  background: 'transparent', border: 'none',
                  color: 'var(--accent)', cursor: 'pointer', fontSize: 12, lineHeight: 1,
                }}>×</button>
              </div>
            )}
            {d.transcript.map((line, i) => {
              const act = i === activeIdx;
              const isRef = refSet.has(i);
              const refOrder = refIndices.indexOf(i);
              const isE = line.speaker === 'Expert';
              const c = isE ? 'var(--expert)' : 'var(--analyst)';
              return (
                <div key={i} data-tidx={i} onClick={() => jump(line.ts)} style={{
                  padding: '7px 14px 8px', cursor: 'pointer', position: 'relative',
                  background: act ? 'color-mix(in oklch, var(--accent) 12%, transparent)'
                    : isRef ? 'color-mix(in oklch, var(--accent) 7%, transparent)'
                    : 'transparent',
                  borderLeft: `2px solid ${act ? 'var(--accent)' : isRef ? 'color-mix(in oklch, var(--accent) 55%, transparent)' : 'transparent'}`,
                }}
                onMouseEnter={e => { if (!act && !isRef) e.currentTarget.style.background = 'var(--surface)'; }}
                onMouseLeave={e => { if (!act && !isRef) e.currentTarget.style.background = 'transparent'; }}>
                  {isRef && (
                    <div style={{
                      position: 'absolute', top: 6, right: 8,
                      padding: '0 5px', borderRadius: 3,
                      background: 'var(--accent)', color: '#fff',
                      fontSize: 9, fontWeight: 600, lineHeight: '14px',
                      fontFamily: 'ui-monospace, monospace',
                    }}>{refOrder + 1}</div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: c, letterSpacing: 0.3, textTransform: 'uppercase' }}>{line.speaker}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums' }}>{line.ts}</span>
                  </div>
                  <div style={{ fontSize: 12, lineHeight: 1.55, color: (act || isRef) ? 'var(--text)' : 'var(--text-2)' }}>{line.text}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <AudioPlayerC audio={audio}/>
    </div>
  );
};

// Terminal-style ref pill for C — compact, mono
const TimestampPillC = ({ ts, refs, onShowRefs, selected, dim = false }) => {
  const { useState } = React;
  const list = (refs && refs.length > 0) ? refs : [ts];
  const [idx, setIdx] = useState(0);
  const multi = list.length > 1;
  const handle = (e) => {
    e.stopPropagation();
    if (multi) {
      const n = (idx + 1) % list.length;
      setIdx(n);
      onShowRefs(list, n);
    } else {
      onShowRefs(list, 0);
    }
  };
  const bg = selected
    ? 'var(--accent)'
    : dim ? 'transparent' : 'color-mix(in oklch, var(--accent) 12%, transparent)';
  const fg = selected ? '#fff' : dim ? 'var(--text-3)' : 'var(--accent)';
  return (
    <button onClick={handle} title={multi ? `${list.length} references — click to cycle` : `Jump to ${list[idx]}`} style={{
      marginLeft: 5, padding: '0 5px', borderRadius: 3,
      background: bg,
      border: dim && !selected ? '1px solid var(--border)' : 'none',
      color: fg,
      fontSize: 9.5, fontWeight: 500, fontFamily: 'ui-monospace, monospace',
      fontVariantNumeric: 'tabular-nums', cursor: 'pointer', verticalAlign: 'middle',
      display: 'inline-flex', alignItems: 'center', gap: 3, lineHeight: 1.6,
    }}>
      {list[idx]}
      {multi && (
        <span style={{
          padding: '0 3px', borderRadius: 2,
          background: selected ? 'rgba(255,255,255,0.25)' : 'var(--accent)',
          color: '#fff', fontSize: 8.5, fontWeight: 700, lineHeight: '10px',
        }}>{idx + 1}/{list.length}</span>
      )}
    </button>
  );
};

const QAC = ({ sections, onJump, onShowRefs, selectedRefs }) => (
  <div style={{ maxWidth: 720 }}>
    {sections.map((sec, si) => (
      <section key={sec.id} data-sec={sec.id} style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, padding: '4px 0 10px', borderBottom: '1px solid var(--border)', marginBottom: 14 }}>
          <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500, letterSpacing: 0.4 }}>SECTION {String(si + 1).padStart(2, '0')}</span>
          <h2 style={{ fontSize: 14, fontWeight: 600, margin: 0, letterSpacing: -0.1 }}>{sec.title}</h2>
        </div>
        {sec.questions.map((q, qi) => {
          const qRefs = (q.refs && q.refs.length) ? q.refs : [q.ts];
          const qSel = sameRefs(qRefs, selectedRefs);
          return (
          <div key={qi} style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600, fontFamily: 'ui-monospace, monospace', marginTop: 2, minWidth: 10 }}>Q</span>
              <div style={{ flex: 1, fontSize: 13, fontWeight: 550, lineHeight: 1.55, letterSpacing: -0.1 }}>
                {q.q}
                <TimestampPillC ts={q.ts} refs={q.refs} onShowRefs={onShowRefs} selected={qSel} dim/>
              </div>
            </div>
            {q.bullets.map((b, bi) => {
              const bRefs = (b.refs && b.refs.length) ? b.refs : [b.ts];
              const bSel = sameRefs(bRefs, selectedRefs);
              return (
              <div key={bi} style={{
                display: 'flex', alignItems: 'flex-start', gap: 8,
                padding: bSel ? '5px 8px 5px 18px' : '3px 0 3px 18px',
                marginLeft: bSel ? -8 : 0,
                borderRadius: bSel ? 4 : 0,
                background: bSel ? 'color-mix(in oklch, var(--accent) 8%, transparent)' : 'transparent',
                fontSize: 12.5, color: bSel ? 'var(--text)' : 'var(--text-2)', lineHeight: 1.6,
                transition: 'background 120ms',
              }}>
                <span style={{ color: bSel ? 'var(--accent)' : 'var(--text-3)', marginTop: 1 }}>·</span>
                <div style={{ flex: 1 }}>
                  {b.text}
                  <TimestampPillC ts={b.ts} refs={b.refs} onShowRefs={onShowRefs} selected={bSel}/>
                </div>
              </div>
              );
            })}
          </div>
          );
        })}
      </section>
    ))}
  </div>
);

const SummaryC = ({ items }) => (
  <div>
    <h2 style={{ fontSize: 16, fontWeight: 600, margin: '4px 0 16px', letterSpacing: -0.2 }}>Key Summary</h2>
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
      {items.map((it, i) => (
        <div key={i} style={{ padding: '12px 14px', borderTop: i > 0 ? '1px solid var(--border)' : 'none', display: 'flex', gap: 12 }}>
          <div style={{ width: 24, flexShrink: 0, fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500 }}>{String(i + 1).padStart(2, '0')}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, letterSpacing: -0.1 }}>{it.title}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--text-2)' }}>{it.text}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FullNoteC = ({ sections }) => (
  <div style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--text-2)', maxWidth: 680 }}>
    <p style={{ marginTop: 0 }}>본 인터뷰는 자산운영본부장과의 논의를 통해, 본진(삼성동 OPCC)의 장기 불확실성을 전제로 자산 포트폴리오의 방향을 점검하기 위해 진행되었다.</p>
    {sections.map(sec => (
      <div key={sec.id}>
        <h3 style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)', marginTop: 20, letterSpacing: -0.1 }}>{sec.title}</h3>
        {sec.questions.map((q, qi) => <p key={qi}>{q.bullets.map(b => b.text).join(' 또한, ')}</p>)}
      </div>
    ))}
  </div>
);

const AudioPlayerC = ({ audio }) => {
  const { useRef } = React;
  const bar = useRef(null);
  const seek = e => { const r = bar.current.getBoundingClientRect(); audio.setT((e.clientX - r.left) / r.width * audio.total); };
  const pct = (audio.t / audio.total) * 100;
  return (
    <div style={{
      height: 40, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px',
      borderTop: '1px solid var(--border)', background: 'var(--sidebar)',
    }}>
      <div style={{ display: 'flex', gap: 2 }}>
        <Btn size="sm" variant="ghost" icon="skip-back" onClick={() => audio.setT(Math.max(0, audio.t - 15))}/>
        <button onClick={() => audio.setPlaying(!audio.playing)} style={{
          width: 26, height: 26, borderRadius: 13, border: 'none',
          background: 'var(--accent)', color: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name={audio.playing ? 'pause' : 'play'} size={12}/></button>
        <Btn size="sm" variant="ghost" icon="skip-fwd" onClick={() => audio.setT(Math.min(audio.total, audio.t + 15))}/>
      </div>
      <span style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums', minWidth: 44 }}>{fmtTime(audio.t)}</span>
      <div ref={bar} onClick={seek} style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--surface-3)', cursor: 'pointer', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: '0 auto 0 0', width: `${pct}%`, background: 'var(--accent)', borderRadius: 2 }}/>
        <div style={{ position: 'absolute', left: `${pct}%`, top: '50%', width: 9, height: 9, borderRadius: 5, background: 'var(--accent)', transform: 'translate(-50%, -50%)' }}/>
      </div>
      <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums', minWidth: 44 }}>{fmtTime(audio.total)}</span>
      <button onClick={() => audio.setSpeed(audio.speed === 2 ? 1 : audio.speed === 1.5 ? 2 : audio.speed === 1 ? 1.5 : 1)} style={{
        padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)',
        background: 'transparent', color: 'var(--text-2)', fontSize: 10.5, fontWeight: 550,
        cursor: 'pointer', fontFamily: 'inherit', fontVariantNumeric: 'tabular-nums',
      }}>{audio.speed}×</button>
    </div>
  );
};

Object.assign(window, { DetailC, QAC, SummaryC, FullNoteC, AudioPlayerC, TimestampPillC });
