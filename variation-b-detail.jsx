// Variation B — detail: editorial, airy, generous typography

const DetailB = ({ onBack, itemId }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const d = INTERVIEW_DETAIL;
  const [tab, setTab] = useState('qa');
  const [selectedRefs, setSelectedRefs] = useState([]);
  const audio = useAudioPlayer(parseTs(d.duration));
  const transRef = useRef(null);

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
    if (el) transRef.current.scrollTo({ top: el.offsetTop - transRef.current.offsetTop - 40, behavior: 'smooth' });
  }, [activeIdx]);

  useEffect(() => {
    if (!transRef.current || !refIndices.length) return;
    const el = transRef.current.querySelector(`[data-tidx="${refIndices[0]}"]`);
    if (el) transRef.current.scrollTo({ top: el.offsetTop - transRef.current.offsetTop - 40, behavior: 'smooth' });
  }, [refIndices]);

  const jump = (ts) => { audio.setT(parseTs(ts)); if (!audio.playing) audio.setPlaying(true); };
  const showRefs = (refs, idx = 0) => {
    const list = refs && refs.length ? refs : [];
    setSelectedRefs(list);
    if (list.length > 0) jump(list[idx]);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Hero */}
      <div style={{ padding: '14px 40px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <button onClick={onBack} style={{ border: 'none', background: 'transparent', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12.5, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 5, marginBottom: 14, padding: 0 }}>
            <Icon name="chevron-left" size={13}/> Interviews
          </button>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 28 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550, marginBottom: 6 }}>Expert Interview · {d.date}</div>
              <h1 style={{ fontSize: 32, fontWeight: 600, letterSpacing: -0.8, margin: 0, lineHeight: 1.1 }}>{d.title}</h1>
              <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.55, margin: '12px 0 0', maxWidth: 760 }}>{d.subtitle}</p>
              <div style={{ display: 'flex', gap: 22, marginTop: 16, fontSize: 12.5, color: 'var(--text-3)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="clock" size={13}/> {d.duration}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="speaker" size={13}/> {d.expert.name} · {d.expert.role}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="tag" size={13}/> {d.expert.company}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn variant="ghost" icon="share" size="md">Share</Btn>
              <Btn variant="subtle" icon="download" size="md">Export</Btn>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs row */}
      <div style={{ padding: '0 40px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', gap: 2, alignItems: 'center' }}>
          {[['qa', 'Q&A Script'], ['summary', 'Key Summary'], ['fullnote', 'Full Note']].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              position: 'relative', padding: '14px 18px', border: 'none',
              background: 'transparent', color: tab === k ? 'var(--text)' : 'var(--text-3)',
              fontSize: 13.5, fontWeight: tab === k ? 550 : 450, cursor: 'pointer',
              fontFamily: 'inherit',
            }}>
              {lbl}
              {tab === k && <div style={{ position: 'absolute', left: 18, right: 18, bottom: -1, height: 2, background: 'var(--text)', borderRadius: 1 }}/>}
            </button>
          ))}
          <div style={{ flex: 1 }}/>
          <Btn size="sm" variant="ghost" icon="edit">Edit</Btn>
          <Btn size="sm" variant="ghost" icon="copy">Copy</Btn>
        </div>
      </div>

      {/* Split */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.3fr 1fr', minHeight: 0, padding: '0 40px' }}>
        <div style={{ borderRight: '1px solid var(--border)', overflow: 'auto', padding: '28px 32px 140px 0', minHeight: 0 }}>
          {tab === 'qa' && <QAB sections={d.sections} onJump={jump} onShowRefs={showRefs} selectedRefs={selectedRefs}/>}
          {tab === 'summary' && <SummaryB items={d.keySummary}/>}
          {tab === 'fullnote' && <FullNoteB sections={d.sections}/>}
        </div>
        <div ref={transRef} style={{ overflow: 'auto', padding: '28px 0 140px 32px', minHeight: 0 }}>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>Transcript · KO</span>
            <Icon name="search" size={13}/>
          </div>
          {refIndices.length > 0 && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 12px', borderRadius: 999,
              background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
              color: 'var(--accent)', fontSize: 12, fontWeight: 550,
              marginBottom: 14,
            }}>
              <Icon name="play" size={11}/>
              {refIndices.length} reference{refIndices.length > 1 ? 's' : ''} highlighted
              <button onClick={() => setSelectedRefs([])} style={{
                padding: '0 4px', background: 'transparent', border: 'none',
                color: 'var(--accent)', cursor: 'pointer', fontSize: 14, lineHeight: 1,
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
                padding: '14px 16px', borderRadius: 12, cursor: 'pointer', marginBottom: 6,
                background: act ? 'var(--surface-2)'
                  : isRef ? 'color-mix(in oklch, var(--accent) 7%, transparent)'
                  : 'transparent',
                borderLeft: isRef && !act ? '2px solid color-mix(in oklch, var(--accent) 60%, transparent)' : '2px solid transparent',
                transition: 'background 120ms', position: 'relative',
              }}
              onMouseEnter={e => { if (!act && !isRef) e.currentTarget.style.background = 'var(--surface-2)'; }}
              onMouseLeave={e => { if (!act && !isRef) e.currentTarget.style.background = 'transparent'; }}>
                {isRef && (
                  <div style={{
                    position: 'absolute', top: 12, right: 12,
                    padding: '1px 7px', borderRadius: 8,
                    background: 'var(--accent)', color: '#fff',
                    fontSize: 9.5, fontWeight: 600,
                    fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums',
                  }}>ref {refOrder + 1}</div>
                )}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: c, letterSpacing: -0.1 }}>{line.speaker}</span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{line.ts}</span>
                  {act && <div style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--accent)', marginLeft: 'auto', animation: 'pulse 1.4s ease-in-out infinite' }}/>}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: (act || isRef) ? 'var(--text)' : 'var(--text-2)', margin: 0, letterSpacing: -0.1 }}>{line.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <AudioPlayerB audio={audio}/>
      <style>{`@keyframes pulse { 0%,100%{opacity:.4} 50%{opacity:1} }`}</style>
    </div>
  );
};

// Editorial-style ref pill for B — outlined or filled-when-selected
const TimestampPillB = ({ ts, refs, onShowRefs, selected, outline = false }) => {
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
    ? 'var(--text)'
    : outline ? 'transparent' : 'color-mix(in oklch, var(--accent) 10%, transparent)';
  const fg = selected ? 'var(--bg)' : outline ? 'var(--text-3)' : 'var(--accent)';
  return (
    <button onClick={handle} title={multi ? `${list.length} references — click to cycle` : `Jump to ${list[idx]}`} style={{
      marginLeft: outline ? 8 : 6, padding: outline ? '2px 8px' : '1px 6px',
      borderRadius: outline ? 5 : 4,
      background: bg,
      border: outline && !selected ? '1px solid var(--border)' : 'none',
      color: fg,
      fontSize: outline ? 11 : 10.5, fontWeight: 500,
      fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums',
      cursor: 'pointer', verticalAlign: 'middle',
      display: 'inline-flex', alignItems: 'center', gap: 3,
      transition: 'background 120ms',
    }}>
      {outline ? '▸' : <Icon name="play" size={8}/>} {list[idx]}
      {multi && (
        <span style={{
          marginLeft: 2, padding: '0 4px', borderRadius: 6,
          background: selected ? 'rgba(255,255,255,0.25)' : 'var(--accent)',
          color: '#fff',
          fontSize: 9, fontWeight: 600, lineHeight: '12px', minWidth: 14, textAlign: 'center',
        }}>{idx + 1}/{list.length}</span>
      )}
    </button>
  );
};

const QAB = ({ sections, onJump, onShowRefs, selectedRefs }) => (
  <div style={{ maxWidth: 720 }}>
    {sections.map((sec, si) => (
      <section key={sec.id} style={{ marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 18 }}>
          <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500 }}>0{si + 1}</span>
          <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>{sec.title}</h2>
        </div>
        {sec.questions.map((q, qi) => {
          const qRefs = (q.refs && q.refs.length) ? q.refs : [q.ts];
          const qSel = sameRefs(qRefs, selectedRefs);
          return (
          <div key={qi} style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 15.5, fontWeight: 550, lineHeight: 1.5, letterSpacing: -0.2, marginBottom: 12 }}>
              {q.q}
              <TimestampPillB ts={q.ts} refs={q.refs} onShowRefs={onShowRefs} selected={qSel} outline/>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {q.bullets.map((b, bi) => {
                const bRefs = (b.refs && b.refs.length) ? b.refs : [b.ts];
                const bSel = sameRefs(bRefs, selectedRefs);
                return (
                <li key={bi} style={{
                  position: 'relative', padding: '10px 0 10px 22px',
                  fontSize: 14, lineHeight: 1.65,
                  color: bSel ? 'var(--text)' : 'var(--text-2)',
                  borderTop: bi > 0 ? '1px solid var(--border)' : 'none',
                  background: bSel ? 'color-mix(in oklch, var(--accent) 6%, transparent)' : 'transparent',
                  transition: 'background 120ms',
                }}>
                  <span style={{ position: 'absolute', left: 0, top: 18, width: 10, height: 1, background: bSel ? 'var(--accent)' : 'var(--text-3)' }}/>
                  {b.text}
                  <TimestampPillB ts={b.ts} refs={b.refs} onShowRefs={onShowRefs} selected={bSel}/>
                </li>
                );
              })}
            </ul>
          </div>
          );
        })}
      </section>
    ))}
  </div>
);

const SummaryB = ({ items }) => (
  <div style={{ maxWidth: 680 }}>
    <h2 style={{ fontSize: 26, fontWeight: 600, margin: '8px 0 24px', letterSpacing: -0.6, lineHeight: 1.2 }}>
      본부장이 그리는 성장의 두 축
    </h2>
    <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.65, marginBottom: 32 }}>
      호텔업 단기 수익률의 한계를 인정하면서, <b style={{ color: 'var(--text)' }}>지가 상승 기반의 장기 캐피털 게인</b>과 <b style={{ color: 'var(--text)' }}>마이트형 네트워크 확장</b>을 성장의 두 축으로 제시.
    </p>
    {items.map((it, i) => (
      <div key={i} style={{ padding: '24px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500, marginBottom: 8 }}>{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</div>
        <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 8px', letterSpacing: -0.2 }}>{it.title}</h3>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-2)', margin: 0 }}>{it.text}</p>
      </div>
    ))}
  </div>
);

const FullNoteB = ({ sections }) => (
  <div style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text-2)', maxWidth: 680, letterSpacing: -0.1 }}>
    <p style={{ fontSize: 17, color: 'var(--text)', lineHeight: 1.6 }}>
      본 인터뷰는 자산운영본부장과의 논의를 통해 본진(삼성동 OPCC)의 장기 불확실성을 전제로 자산 포트폴리오의 방향을 점검하기 위해 진행되었다.
    </p>
    {sections.map(sec => (
      <div key={sec.id}>
        <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)', marginTop: 32, letterSpacing: -0.2 }}>{sec.title}</h3>
        {sec.questions.map((q, qi) => <p key={qi}>{q.bullets.map(b => b.text).join(' 또한, ')}</p>)}
      </div>
    ))}
  </div>
);

const AudioPlayerB = ({ audio }) => {
  const { useRef } = React;
  const bar = useRef(null);
  const seek = e => { const r = bar.current.getBoundingClientRect(); audio.setT((e.clientX - r.left) / r.width * audio.total); };
  const pct = (audio.t / audio.total) * 100;
  return (
    <div style={{
      position: 'relative', borderTop: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--surface) 70%, var(--bg))',
      backdropFilter: 'blur(20px)',
      padding: '14px 40px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 18 }}>
        <button onClick={() => audio.setPlaying(!audio.playing)} style={{
          width: 42, height: 42, borderRadius: 21, border: 'none',
          background: 'var(--text)', color: 'var(--bg)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name={audio.playing ? 'pause' : 'play'} size={17}/>
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', marginBottom: 6 }}>
            <span>{fmtTime(audio.t)}</span>
            <span>−{fmtTime(audio.total - audio.t)}</span>
          </div>
          <div ref={bar} onClick={seek} style={{ height: 3, borderRadius: 2, background: 'var(--surface-3)', cursor: 'pointer', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '0 auto 0 0', width: `${pct}%`, background: 'var(--text)', borderRadius: 2 }}/>
          </div>
        </div>
        <button onClick={() => audio.setSpeed(audio.speed === 2 ? 1 : audio.speed === 1.5 ? 2 : audio.speed === 1 ? 1.5 : 1)} style={{
          padding: '6px 11px', borderRadius: 999, border: '1px solid var(--border)',
          background: 'transparent', color: 'var(--text-2)', fontSize: 12, fontWeight: 550,
          cursor: 'pointer', fontFamily: 'inherit', fontVariantNumeric: 'tabular-nums',
        }}>{audio.speed}×</button>
      </div>
    </div>
  );
};

Object.assign(window, { DetailB, QAB, SummaryB, FullNoteB, AudioPlayerB, TimestampPillB });
