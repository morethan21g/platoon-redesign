// Variation A — interview detail page (split view, refined)

const InterviewDetailA = ({ onBack, itemId, source = 'audio' }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const data = INTERVIEW_DETAIL;
  const isText = source === 'text';
  const [tab, setTab] = useState('qa'); // qa | summary | fullnote
  const [showUnref, setShowUnref] = useState(true);
  const [noteDownloadOpen, setNoteDownloadOpen] = useState(false);
  const [transDownloadOpen, setTransDownloadOpen] = useState(false);
  const [selectedRefs, setSelectedRefs] = useState([]); // array of timestamps currently highlighted in transcript
  const audio = useAudioPlayer(parseTs(data.duration));
  const transcriptRef = useRef(null);
  const scriptRef = useRef(null);
  const noteDlRef = useRef(null);
  const transDlRef = useRef(null);

  // Close download menus on outside click
  useEffect(() => {
    const onDoc = (e) => {
      if (noteDlRef.current && !noteDlRef.current.contains(e.target)) setNoteDownloadOpen(false);
      if (transDlRef.current && !transDlRef.current.contains(e.target)) setTransDownloadOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  // Auto-scroll transcript to currently-playing line
  const activeIdx = useMemo(() => {
    let found = -1;
    for (let i = 0; i < data.transcript.length; i++) {
      if (parseTs(data.transcript[i].ts) <= audio.t) found = i;
    }
    return found;
  }, [audio.t, data.transcript]);

  useEffect(() => {
    if (!transcriptRef.current || activeIdx < 0) return;
    const el = transcriptRef.current.querySelector(`[data-tidx="${activeIdx}"]`);
    if (el) {
      const container = transcriptRef.current;
      const top = el.offsetTop - container.offsetTop - 40;
      container.scrollTo({ top, behavior: 'smooth' });
    }
  }, [activeIdx]);

  // When selectedRefs change, scroll first ref into view
  useEffect(() => {
    if (!transcriptRef.current || !refIndices.length) return;
    const first = refIndices[0];
    const el = transcriptRef.current.querySelector(`[data-tidx="${first}"]`);
    if (el) {
      const container = transcriptRef.current;
      container.scrollTo({ top: el.offsetTop - container.offsetTop - 40, behavior: 'smooth' });
    }
  }, [refIndices]);

  const jumpTo = (ts) => {
    audio.setT(parseTs(ts));
    if (!audio.playing) audio.setPlaying(true);
  };

  // When a ref pill is clicked, highlight ALL refs on the transcript + jump to first.
  // `refs` is array of ts strings. If only one, treat same as jumpTo.
  const showRefs = (refs, idx = 0) => {
    const list = refs && refs.length ? refs : [];
    setSelectedRefs(list);
    if (list.length > 0) jumpTo(list[idx]);
  };

  // Indices of transcript lines that are the CLOSEST line to each selectedRefs timestamp
  const refIndices = useMemo(() => {
    if (!selectedRefs.length) return [];
    return selectedRefs.map(ts => {
      const target = parseTs(ts);
      let best = 0, bestDiff = Infinity;
      data.transcript.forEach((l, i) => {
        const d = Math.abs(parseTs(l.ts) - target);
        if (d < bestDiff) { bestDiff = d; best = i; }
      });
      return best;
    });
  }, [selectedRefs, data.transcript]);
  const refIndexSet = useMemo(() => new Set(refIndices), [refIndices]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Detail header */}
      <div style={{
        padding: '18px 28px 14px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>
          <button onClick={onBack} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Icon name="chevron-left" size={12}/> Interviews
          </button>
          <span>/</span><span>Default</span><span>/</span>
          <span style={{ color: 'var(--text-2)' }}>{data.title}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 340px', minWidth: 0 }}>
            <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0, marginBottom: 6 }}>{data.title}</h1>
            <p style={{ fontSize: 13, color: 'var(--text-2)', margin: 0, lineHeight: 1.5, maxWidth: 900 }}>{data.subtitle}</p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-3)', flexWrap: 'wrap' }}>
              {isText
                ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="file-text" size={12}/>Text transcript</span>
                : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="clock" size={12}/>{data.duration}</span>}
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="calendar" size={12}/>{data.date}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="speaker" size={12}/>{data.expert.name} · {data.expert.role} · {data.expert.company}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
            <Btn variant="ghost" icon="share" size="sm">Share</Btn>
            <Btn variant="ghost" icon="edit" size="sm">Edit</Btn>
          </div>
        </div>
      </div>

      {/* Split panes */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(380px, 1fr)', minHeight: 0, minWidth: 0 }}>
        {/* Left: Q&A Script */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, minWidth: 0, borderRight: '1px solid var(--border)' }}>
          {/* Tabs */}
          <div style={{
            display: 'flex', alignItems: 'center', padding: '0 24px',
            height: 46, borderBottom: '1px solid var(--border)', gap: 2, minWidth: 0,
          }}>
            {[['qa', 'Q&A Script'], ['summary', 'Key Summary'], ['fullnote', 'Full Note']].map(([k, lbl]) => (
              <button key={k} onClick={() => setTab(k)} style={{
                position: 'relative', padding: '0 14px', height: 46, border: 'none',
                background: 'transparent', color: tab === k ? 'var(--text)' : 'var(--text-3)',
                fontSize: 13, fontWeight: tab === k ? 550 : 450, cursor: 'pointer',
                fontFamily: 'inherit', letterSpacing: -0.1, flexShrink: 0,
                whiteSpace: 'nowrap',
              }}>
                {lbl}
                {tab === k && <div style={{
                  position: 'absolute', left: 14, right: 14, bottom: -1, height: 2,
                  background: 'var(--accent)', borderRadius: 1,
                }}/>}
              </button>
            ))}
            <div style={{ flex: 1 }}/>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-3)', flexShrink: 0 }}>
              <label title="Show unreferenced" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', padding: '0 6px' }}>
                <span className="labelText">Show unref.</span>
                <Toggle on={showUnref} onChange={() => setShowUnref(v => !v)}/>
              </label>
              <span style={{ width: 1, height: 16, background: 'var(--border)', margin: '0 4px' }}/>
              <Btn size="sm" variant="ghost" icon="edit" title="Edit"/>
              <Btn size="sm" variant="ghost" icon="copy" title="Copy"/>
              <div ref={noteDlRef} style={{ position: 'relative' }}>
                <Btn size="sm" variant="ghost" icon="download" title="Download" active={noteDownloadOpen} onClick={() => setNoteDownloadOpen(v => !v)}/>
                {noteDownloadOpen && <NoteDownloadPanel tab={tab} onClose={() => setNoteDownloadOpen(false)}/>}
              </div>
            </div>
          </div>

          {/* Scriptable content */}
          <div ref={scriptRef} style={{ flex: 1, overflow: 'auto', padding: '24px 28px 140px' }}>
            {tab === 'qa' && <QAScriptA sections={data.sections} onJump={jumpTo} onShowRefs={showRefs} selectedRefs={selectedRefs}/>}
            {tab === 'summary' && <SummaryA items={data.keySummary}/>}
            {tab === 'fullnote' && <FullNoteA sections={data.sections}/>}
          </div>
        </div>

        {/* Right: Transcript */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, minWidth: 0 }}>
          <div style={{ padding: '0 14px 0 18px', height: 46, display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <span style={{ fontSize: 13, fontWeight: 550, whiteSpace: 'nowrap' }}>Transcript</span>
              <Chip tone="neutral">KO · {data.transcript.length} lines</Chip>
            </div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexShrink: 0 }}>
              <Btn size="sm" variant="ghost" icon="search" title="Search"/>
              <div ref={transDlRef} style={{ position: 'relative' }}>
                <Btn size="sm" variant="ghost" icon="download" title="Download" active={transDownloadOpen} onClick={() => setTransDownloadOpen(v => !v)}/>
                {transDownloadOpen && <TranscriptDownloadMenu isText={isText} onClose={() => setTransDownloadOpen(false)}/>}
              </div>
              <Btn size="sm" variant="ghost" icon="more"/>
            </div>
          </div>
          <div ref={transcriptRef} style={{ flex: 1, overflow: 'auto', padding: '18px 22px 140px', position: 'relative' }}>
            {/* Ref navigation rail — small badge summary when refs selected */}
            {refIndices.length > 0 && (
              <div style={{
                position: 'sticky', top: 8, marginBottom: -28,
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 10px', borderRadius: 999,
                background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
                color: 'var(--accent)', fontSize: 11, fontWeight: 550,
                zIndex: 2,
              }}>
                <Icon name="play" size={10}/>
                {refIndices.length} reference{refIndices.length > 1 ? 's' : ''} highlighted
                <button onClick={(e) => { e.stopPropagation(); setSelectedRefs([]); }} style={{
                  marginLeft: 2, padding: '0 4px', background: 'transparent', border: 'none',
                  color: 'var(--accent)', cursor: 'pointer', fontSize: 13, lineHeight: 1,
                }}>×</button>
              </div>
            )}
            {data.transcript.map((line, i) => {
              const isActive = !isText && i === activeIdx;
              const isRef = refIndexSet.has(i);
              const refOrder = refIndices.indexOf(i); // -1 if not ref; else 0..n
              const isExpert = line.speaker === 'Expert';
              const speakerColor = isExpert ? 'var(--expert)' : 'var(--analyst)';
              return (
                <div key={i} data-tidx={i} onClick={() => jumpTo(line.ts)} style={{
                  padding: '10px 12px', borderRadius: 8, cursor: 'pointer',
                  background: isActive ? 'color-mix(in oklch, var(--accent) 10%, transparent)'
                    : isRef ? 'color-mix(in oklch, var(--accent) 6%, transparent)'
                    : 'transparent',
                  marginBottom: 4,
                  borderLeft: `2px solid ${isActive ? 'var(--accent)' : isRef ? 'color-mix(in oklch, var(--accent) 55%, transparent)' : 'transparent'}`,
                  transition: 'background 120ms',
                  position: 'relative',
                }}
                onMouseEnter={e => { if (!isActive && !isRef) e.currentTarget.style.background = 'var(--surface-2)'; }}
                onMouseLeave={e => { if (!isActive && !isRef) e.currentTarget.style.background = 'transparent'; }}
                >
                  {isRef && (
                    <div style={{
                      position: 'absolute', top: 8, right: 8,
                      display: 'inline-flex', alignItems: 'center', gap: 3,
                      padding: '1px 6px', borderRadius: 8,
                      background: 'var(--accent)', color: '#fff',
                      fontSize: 9, fontWeight: 600,
                      fontFamily: 'ui-monospace, monospace',
                      fontVariantNumeric: 'tabular-nums',
                    }}>
                      ref {refOrder + 1}
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span style={{
                      fontSize: 11, fontWeight: 600, color: speakerColor,
                      textTransform: 'uppercase', letterSpacing: 0.5,
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: 2, background: speakerColor }}/>
                      {line.speaker}
                    </span>
                    {!isText && <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>{line.ts}</span>}
                    {isText && <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>Line {i + 1}</span>}
                    {isActive && <Icon name="play" size={10} style={{ color: 'var(--accent)' }}/>}
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.65, color: (isActive || isRef) ? 'var(--text)' : 'var(--text-2)' }}>
                    {line.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Audio player / text-source footer */}
      {isText ? <TextSourceBarA data={data}/> : <AudioPlayerA audio={audio}/>}
    </div>
  );
};

const Toggle = ({ on, onChange }) => (
  <button onClick={onChange} style={{
    width: 30, height: 18, borderRadius: 9, padding: 2, border: 'none', cursor: 'pointer',
    background: on ? 'var(--accent)' : 'var(--surface-3)',
    display: 'flex', alignItems: 'center',
    transition: 'background 160ms',
  }}>
    <div style={{
      width: 14, height: 14, borderRadius: 7, background: '#fff',
      transform: `translateX(${on ? 12 : 0}px)`,
      transition: 'transform 160ms cubic-bezier(.2,.8,.2,1)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
    }}/>
  </button>
);

// Compare two ref arrays (string[]) for equality
const sameRefs = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

const QAScriptA = ({ sections, onJump, onShowRefs, selectedRefs }) => (
  <div>
    {sections.map(sec => (
      <section key={sec.id} style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 14px', letterSpacing: -0.2 }}>{sec.title}</h2>
        {sec.questions.map((q, qi) => {
          const qRefs = (q.refs && q.refs.length) ? q.refs : [q.ts];
          const qSel = sameRefs(qRefs, selectedRefs);
          return (
          <div key={qi} style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 4, alignSelf: 'stretch', background: 'var(--accent)', borderRadius: 2, marginTop: 3, marginBottom: 3 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14.5, fontWeight: 550, lineHeight: 1.55, letterSpacing: -0.1 }}>
                  {q.q}
                  <TimestampPill ts={q.ts} refs={q.refs} onShowRefs={onShowRefs} selected={qSel}/>
                </div>
              </div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0 14px' }}>
              {q.bullets.map((b, bi) => {
                const bRefs = (b.refs && b.refs.length) ? b.refs : [b.ts];
                const bSel = sameRefs(bRefs, selectedRefs);
                return (
                <li key={bi} style={{
                  position: 'relative', paddingLeft: 16, marginBottom: 4,
                  fontSize: 14, lineHeight: 1.65,
                  color: 'var(--text)',
                  background: bSel ? 'color-mix(in oklch, var(--accent) 7%, transparent)' : 'transparent',
                  borderRadius: bSel ? 6 : 0,
                  padding: bSel ? '6px 10px 6px 20px' : '0 0 0 16px',
                  marginLeft: bSel ? -4 : 0,
                  transition: 'background 120ms',
                }}>
                  <span style={{ position: 'absolute', left: bSel ? 8 : 0, top: bSel ? 15 : 9, width: 4, height: 4, borderRadius: 2, background: bSel ? 'var(--accent)' : 'var(--text-2)' }}/>
                  {b.text}
                  <TimestampPill ts={b.ts} refs={b.refs} onShowRefs={onShowRefs} selected={bSel}/>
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

// Timestamp pill — supports multiple refs. Shows first ref, cycles on click.
// onShowRefs(refsArray, indexToJumpTo) — tells parent to highlight these refs in transcript.
const TimestampPill = ({ ts, refs, onShowRefs, selected }) => {
  const { useState } = React;
  const list = (refs && refs.length > 0) ? refs : [ts];
  const [idx, setIdx] = useState(0);
  const current = list[idx];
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
    : 'color-mix(in oklch, var(--accent) 14%, transparent)';
  const fg = selected ? '#fff' : 'var(--accent)';
  return (
    <button onClick={handle} title={multi ? `${list.length} references — click to cycle` : `Jump to ${current}`} style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      marginLeft: 6, padding: '1px 6px', borderRadius: 4,
      background: bg, color: fg,
      fontSize: 10.5, fontWeight: 500,
      fontVariantNumeric: 'tabular-nums', border: 'none', cursor: 'pointer',
      fontFamily: 'ui-monospace, "SF Mono", monospace', verticalAlign: 'middle',
      position: 'relative',
      boxShadow: selected ? '0 0 0 2px color-mix(in oklch, var(--accent) 25%, transparent)' : 'none',
      transition: 'background 120ms, box-shadow 120ms',
    }}>
      <Icon name="play" size={8}/> {current}
      {multi && (
        <span style={{
          marginLeft: 2, padding: '0 4px',
          borderRadius: 6,
          background: selected ? 'rgba(255,255,255,0.25)' : 'var(--accent)',
          color: '#fff',
          fontSize: 9, fontWeight: 600, lineHeight: '12px', minWidth: 14, textAlign: 'center',
        }}>{idx + 1}/{list.length}</span>
      )}
    </button>
  );
};

const SummaryA = ({ items }) => (
  <div>
    <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 8, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550 }}>Key Insights</div>
    <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 22px', letterSpacing: -0.3, maxWidth: 600 }}>
      본부장이 그리는 성장의 두 축: <span style={{ color: 'var(--accent)' }}>마이트 네트워크 확장</span>과 캐피털 게인 중심의 장기 관점
    </h2>
    <div style={{ display: 'grid', gap: 12 }}>
      {items.map((it, i) => (
        <div key={i} style={{
          padding: 16, borderRadius: 10, border: '1px solid var(--border)',
          background: 'var(--surface)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: 5, background: 'color-mix(in oklch, var(--accent) 16%, transparent)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>{i + 1}</div>
            <h3 style={{ fontSize: 13.5, fontWeight: 600, margin: 0, letterSpacing: -0.1 }}>{it.title}</h3>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--text-2)', margin: 0 }}>{it.text}</p>
        </div>
      ))}
    </div>
  </div>
);

const FullNoteA = ({ sections }) => (
  <div style={{ fontSize: 14.5, lineHeight: 1.75, color: 'var(--text-2)', maxWidth: 720 }}>
    <p style={{ marginTop: 0 }}>
      본 인터뷰는 자산운영본부장과의 논의를 통해, 현재 <b style={{ color: 'var(--text)' }}>본진(삼성동 OPCC)의 장기 불확실성</b>을 전제로 자산 포트폴리오의 방향을 점검하기 위해 진행되었다. 본부장은 호텔업의 단기 수익률 한계를 인정하면서, 지가 및 자산 가치 상승에 기반한 캐피털 게인 중심의 장기 관점을 제시하였다.
    </p>
    {sections.map(sec => (
      <div key={sec.id} style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text)', marginTop: 24 }}>{sec.title}</h3>
        {sec.questions.map((q, qi) => (
          <div key={qi}>
            <p style={{ marginBottom: 6 }}>
              {q.bullets.map(b => b.text).join(' 또한, ')}
            </p>
          </div>
        ))}
      </div>
    ))}
  </div>
);

// ================= AUDIO PLAYER =================
const AudioPlayerA = ({ audio }) => {
  const { useRef } = React;
  const barRef = useRef(null);
  const seek = (e) => {
    const rect = barRef.current.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audio.setT(Math.max(0, Math.min(audio.total, pct * audio.total)));
  };
  const pct = (audio.t / audio.total) * 100;
  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--surface) 90%, var(--bg) 10%)',
      padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <Btn size="sm" variant="ghost" icon="skip-back" onClick={() => audio.setT(Math.max(0, audio.t - 15))}/>
        <button onClick={() => audio.setPlaying(!audio.playing)} style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'var(--accent)', color: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 1px 4px color-mix(in oklch, var(--accent) 40%, transparent)',
        }}>
          <Icon name={audio.playing ? 'pause' : 'play'} size={16}/>
        </button>
        <Btn size="sm" variant="ghost" icon="skip-fwd" onClick={() => audio.setT(Math.min(audio.total, audio.t + 15))}/>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
        <span style={{ fontSize: 11.5, color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', minWidth: 50 }}>{fmtTime(audio.t)}</span>
        <div ref={barRef} onClick={seek} style={{
          flex: 1, height: 4, borderRadius: 2, background: 'var(--surface-3)',
          cursor: 'pointer', position: 'relative',
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: `${pct}%`, background: 'var(--accent)', borderRadius: 2,
            transition: 'width 120ms linear',
          }}/>
          <div style={{
            position: 'absolute', left: `${pct}%`, top: '50%',
            width: 12, height: 12, borderRadius: 6, background: '#fff',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            border: '2px solid var(--accent)',
            opacity: audio.playing || audio.t > 0 ? 1 : 0.8,
          }}/>
        </div>
        <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', minWidth: 50 }}>{fmtTime(audio.total)}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button onClick={() => audio.setSpeed(audio.speed === 2 ? 1 : audio.speed === 1.5 ? 2 : audio.speed === 1 ? 1.5 : 1)} style={{
          padding: '4px 9px', borderRadius: 6, border: '1px solid var(--border)',
          background: 'transparent', color: 'var(--text-2)', fontSize: 11.5, fontWeight: 550,
          cursor: 'pointer', fontFamily: 'inherit', fontVariantNumeric: 'tabular-nums',
        }}>{audio.speed}×</button>
        <Btn size="sm" variant="ghost" icon="volume"/>
      </div>
    </div>
  );
};

// ================= TEXT-SOURCE FOOTER =================
// Shown in place of AudioPlayerA when the interview was created from a text transcript.
// Stays in the same slot so the layout is stable — just shows what the source is.
const TextSourceBarA = ({ data }) => {
  const filename = (data.sourceFile && data.sourceFile.name) || '0416_자산운영본부장_transcript.txt';
  const size = (data.sourceFile && data.sourceFile.size) || '18.4 KB';
  const wordCount = data.transcript.reduce((n, l) => n + l.text.split(/\s+/).length, 0);
  const readMin = Math.max(1, Math.round(wordCount / 300));
  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      background: 'color-mix(in srgb, var(--surface) 90%, var(--bg) 10%)',
      padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 14, minHeight: 52,
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 7, flexShrink: 0,
        background: 'color-mix(in srgb, var(--accent) 14%, transparent)',
        color: 'var(--accent)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="file-text" size={16}/>
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 550, letterSpacing: -0.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {filename}
          </span>
          <Chip tone="neutral" size="xs">TEXT SOURCE</Chip>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>
          {size} · {wordCount.toLocaleString()} words · ~{readMin} min read · No audio recording
        </div>
      </div>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexShrink: 0 }}>
        <Btn size="sm" variant="ghost" icon="download" title="Download original">Original</Btn>
      </div>
    </div>
  );
};

// Note download panel — anchored popover on note header. Matches screenshot 2:
// radio row [Text / Word / Excel] + [Download] [Send to email]
const RadioDot = ({ on, onClick }) => (
  <span onClick={onClick} style={{
    width: 14, height: 14, borderRadius: 7,
    border: `1.5px solid ${on ? 'var(--accent)' : 'var(--text-3)'}`,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    background: 'transparent', flexShrink: 0, cursor: 'pointer',
  }}>
    {on && <span style={{ width: 7, height: 7, borderRadius: 4, background: 'var(--accent)' }}/>}
  </span>
);

const NoteDownloadPanel = ({ tab, onClose }) => {
  const { useState } = React;
  const [fmt, setFmt] = useState('text');
  const opts = [
    { k: 'text', label: 'Text' },
    { k: 'word', label: 'Word' },
    { k: 'excel', label: 'Excel' },
  ];
  return (
    <div style={{
      position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 20,
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)',
      padding: '12px 14px', minWidth: 280,
    }}>
      <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 8, fontWeight: 550, letterSpacing: 0.3, textTransform: 'uppercase' }}>
        Download {tab === 'qa' ? 'Q&A script' : tab === 'summary' ? 'Key summary' : 'Full note'}
      </div>
      <div style={{ display: 'flex', gap: 14, marginBottom: 12 }}>
        {opts.map(o => (
          <label key={o.k} onClick={() => setFmt(o.k)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text)', cursor: 'pointer' }}>
            <RadioDot on={fmt === o.k} onClick={() => setFmt(o.k)}/>
            {o.label}
          </label>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        <Btn size="sm" variant="subtle" icon="download" onClick={onClose}>Download</Btn>
        <Btn size="sm" variant="ghost" icon="mail" onClick={onClose}>Send to email</Btn>
      </div>
    </div>
  );
};

// Transcript download menu — list-style dropdown (Text / Text for Prompting / Word / Excel / Audio)
const TranscriptDownloadMenu = ({ onClose, isText }) => {
  const items = [
    { k: 'txt', icon: 'file-text', label: 'Download as Text', ext: '.txt' },
    { k: 'prompt', icon: 'sparkles', label: 'Download as Text for Prompting', ext: '.txt' },
    { k: 'docx', icon: 'file-text', label: 'Download as Word', ext: '.docx' },
    { k: 'xlsx', icon: 'file-text', label: 'Download as Excel', ext: '.xlsx' },
    ...(isText
      ? [{ k: 'orig', icon: 'file-text', label: 'Download Original (.txt)', ext: '.txt', divider: true }]
      : [{ k: 'audio', icon: 'file-audio', label: 'Download Audio File', ext: '.m4a', divider: true }]),
  ];
  return (
    <div style={{
      position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 20,
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)',
      padding: 6, minWidth: 260, overflow: 'hidden',
    }}>
      {items.map(it => (
        <React.Fragment key={it.k}>
          {it.divider && <div style={{ height: 1, background: 'var(--border)', margin: '4px 2px' }}/>}
          <button onClick={onClose} style={{
            display: 'flex', alignItems: 'center', gap: 10, width: '100%',
            padding: '8px 10px', border: 'none', background: 'transparent',
            color: 'var(--text)', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
            borderRadius: 6, textAlign: 'left',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            <Icon name={it.icon} size={14} style={{ color: 'var(--text-2)' }}/>
            <span style={{ flex: 1 }}>{it.label}</span>
            <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace' }}>{it.ext}</span>
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

Object.assign(window, { InterviewDetailA, AudioPlayerA, TextSourceBarA, QAScriptA, SummaryA, FullNoteA, Toggle, TimestampPill, NoteDownloadPanel, TranscriptDownloadMenu, RadioDot });
