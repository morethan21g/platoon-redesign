// Mobile Meeting Note — interview detail with 4 tabs and audio player

const MmDetail = ({ onMenu }) => {
  const note = MOBILE_NOTE;
  const [tab, setTab] = mUseState('full'); // qa | key | full | transcript
  const [t, setT] = mUseState(0);
  const [playing, setPlaying] = mUseState(false);
  const [rate, setRate] = mUseState(1);
  // collapse progress 0..1 mapped from scrollTop 0..80 — gives a smooth,
  // continuous animation tied to scroll position rather than a binary toggle.
  const [collapse, setCollapse] = mUseState(0);
  const collapsed = collapse > 0.5; // for inline-meta swap threshold
  const tickRef = mUseRef(null);
  const bodyRef = mUseRef(null);
  const rafRef = mUseRef(null);

  // play tick
  mUseEffect(() => {
    if (!playing) return;
    tickRef.current = setInterval(() => {
      setT(prev => {
        const next = prev + 0.5 * rate;
        if (next >= note.durationSec) { setPlaying(false); return note.durationSec; }
        return next;
      });
    }, 500);
    return () => clearInterval(tickRef.current);
  }, [playing, rate]);

  // smooth scroll-tied collapse via rAF — maps scrollTop 0..80px to 0..1
  const onBodyScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const y = bodyRef.current?.scrollTop || 0;
      const next = Math.max(0, Math.min(1, y / 80));
      setCollapse(next);
    });
  };

  // tab switch: keep scroll & collapse as-is so the header doesn't jump back
  // open mid-browse. Each tab shares the same scroller, so position is
  // naturally preserved across tabs.

  const tabs = [
    { id: 'qa',         label: 'Q&A Scr..' },
    { id: 'key',        label: 'Key Sum..' },
    { id: 'full',       label: 'Full Note' },
    { id: 'transcript', label: 'Transcript' },
  ];

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0,
      background: 'var(--bg)', color: 'var(--text)', fontFamily: MFONT,
    }}>
      {/* Top bar */}
      <div style={{
        display: 'flex', alignItems: 'center', padding: '6px 8px 6px 16px',
        borderBottom: '1px solid var(--border)',
      }}>
        <MmMark/>
        <div style={{ flex: 1 }}/>
        <button onClick={onMenu} aria-label="Open menu" style={{
          width: 40, height: 40, border: 'none', background: 'transparent',
          color: 'var(--text)', cursor: 'pointer', borderRadius: 8,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><MmIcon name="menu" size={22}/></button>
      </div>

      {/* Header (breadcrumb, title meta) — collapses smoothly on scroll.
          collapse: 0 = fully expanded, 1 = fully collapsed. Mapped from scrollTop 0..80px. */}
      <div style={{ padding: '10px 16px 0', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 + collapse * 4 }}>
          <span style={{ fontSize: 13, color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 90 }}>
            {note.breadcrumb[0]}
          </span>
          <MmIcon name="chev-r" size={12} style={{ color: 'var(--text-3)', flexShrink: 0 }}/>
          <span style={{ fontSize: 13, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
            {note.breadcrumb[1]}
          </span>
          <button style={{
            width: 28, height: 28, border: '1px solid var(--border)',
            background: 'var(--surface)', color: 'var(--text-2)',
            borderRadius: 7, cursor: 'pointer', display: 'inline-flex',
            alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            opacity: Math.max(0, (collapse - 0.5) * 2),
            transform: `scale(${0.85 + collapse * 0.15})`,
            maxWidth: collapse > 0.5 ? 28 : 0,
            padding: 0, marginLeft: collapse > 0.5 ? 0 : -8,
            transition: 'opacity 140ms ease, transform 200ms ease, max-width 200ms ease, margin 200ms ease',
            pointerEvents: collapse > 0.7 ? 'auto' : 'none',
          }}><MmIcon name="share" size={13}/></button>
        </div>
        {/* expandable region (subtitle + meta + share) — height/opacity/scale tied to collapse */}
        <div style={{
          height: (1 - collapse) * 80,
          opacity: Math.max(0, 1 - collapse * 1.4),
          transform: `translateY(${-collapse * 6}px)`,
          overflow: 'hidden',
          marginBottom: (1 - collapse) * 12,
          pointerEvents: collapse > 0.3 ? 'none' : 'auto',
          willChange: 'height, opacity, transform',
        }}>
          <div style={{ fontSize: 13, lineHeight: 1.45, color: 'var(--text-2)', marginBottom: 8 }}>
            {note.subtitle}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12.5, color: 'var(--text-3)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <MmIcon name="cal" size={13}/>{note.date}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <MmIcon name="clock" size={13}/>{note.duration}
            </span>
            <div style={{ flex: 1 }}/>
            <button style={{
              width: 32, height: 32, border: '1px solid var(--border)',
              background: 'var(--surface)', color: 'var(--text-2)',
              borderRadius: 8, cursor: 'pointer', display: 'inline-flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}><MmIcon name="share" size={15}/></button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex', alignItems: 'stretch', padding: '0 6px',
        borderBottom: '1px solid var(--border)', overflowX: 'auto', flexShrink: 0,
      }}>
        {tabs.map(tb => {
          const active = tab === tb.id;
          return (
            <button key={tb.id} onClick={() => setTab(tb.id)} style={{
              position: 'relative', padding: '14px 14px',
              border: 'none', background: 'transparent', cursor: 'pointer',
              color: active ? 'var(--accent)' : 'var(--text-2)',
              fontFamily: 'inherit', fontSize: 14, fontWeight: active ? 600 : 450,
              letterSpacing: -0.1, whiteSpace: 'nowrap',
            }}>
              {tb.label}
              {active && (
                <div style={{
                  position: 'absolute', left: 14, right: 14, bottom: -1,
                  height: 2, background: 'var(--accent)', borderRadius: 1,
                }}/>
              )}
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div ref={bodyRef} onScroll={onBodyScroll} style={{ flex: 1, overflow: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: tab === 'transcript' ? 70 : 16 }}>
        {tab === 'qa'         && <MmQAView    note={note} onJump={(ts) => { setTab('transcript'); setT(parseTsM(ts)); setPlaying(true); }}/>}
        {tab === 'key'        && <MmKeyView   note={note}/>}
        {tab === 'full'       && <MmFullView  note={note} onJump={(ts) => { setTab('transcript'); setT(parseTsM(ts)); setPlaying(true); }}/>}
        {tab === 'transcript' && <MmTransView note={note} t={t} onJump={(ts) => { setT(parseTsM(ts)); setPlaying(true); }}/>}
      </div>

      {/* Audio player — only on transcript tab */}
      {tab === 'transcript' && (
        <MmPlayer
          t={t} setT={setT} playing={playing} setPlaying={setPlaying}
          rate={rate} setRate={setRate} duration={note.durationSec}
        />
      )}
    </div>
  );
};

// ─── Full Note view ──────────────────────────────────────────
const MmFullView = ({ note, onJump }) => {
  return (
    <div style={{ padding: '18px 18px 4px' }}>
      {note.fullNote.map(sec => (
        <section key={sec.id} style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 19, fontWeight: 700, letterSpacing: -0.3, margin: '0 0 14px', lineHeight: 1.35 }}>
            {sec.title}
          </h2>
          {sec.items.map(it => (
            <div key={it.id} style={{ marginBottom: 18 }}>
              {/* top bullet (filled disc) */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{
                  width: 5, height: 5, borderRadius: 3, background: 'var(--text)',
                  marginTop: 9, flexShrink: 0,
                }}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.55, color: 'var(--text)', letterSpacing: -0.1 }}>
                    {it.headline}
                    {' '}<MmTsBtn ts={it.ts} onJump={onJump}/>
                  </div>
                  {it.subs && it.subs.length > 0 && (
                    <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0' }}>
                      {it.subs.map((s, i) => (
                        <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
                          {/* nested bullet (hollow circle) */}
                          <span style={{
                            width: 5, height: 5, borderRadius: 3,
                            border: '1.2px solid var(--text-2)',
                            background: 'transparent',
                            marginTop: 9, marginLeft: 6, flexShrink: 0,
                          }}/>
                          <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-2)' }}>
                            {s.text}
                            {s.ts && <> <MmTsBtn ts={s.ts} onJump={onJump} small/></>}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
};

// inline timestamp button (matches screenshot styling — small accent text)
const MmTsBtn = ({ ts, onJump, small }) => (
  <button onClick={() => onJump(ts)} style={{
    display: 'inline-flex', alignItems: 'center', verticalAlign: 'baseline',
    border: 'none', background: 'transparent', cursor: 'pointer',
    color: 'var(--accent)', fontFamily: 'ui-monospace, "SF Mono", monospace',
    fontVariantNumeric: 'tabular-nums',
    fontSize: small ? 11.5 : 12, fontWeight: 500,
    padding: 0, marginLeft: 2, letterSpacing: 0.2,
  }}>{ts}</button>
);

// ─── Q&A Scratchpad view ─────────────────────────────────────
const MmQAView = ({ note, onJump }) => (
  <div style={{ padding: '18px 18px 4px' }}>
    {note.qa.map(qa => (
      <div key={qa.id} style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '14px 16px', marginBottom: 14,
      }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'flex-start' }}>
          <div style={{
            flexShrink: 0, width: 22, height: 22, borderRadius: 11,
            background: 'var(--accent-soft)', color: 'var(--accent)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 700, marginTop: 1,
          }}>Q</div>
          <div style={{ flex: 1, fontSize: 14.5, fontWeight: 600, lineHeight: 1.5, letterSpacing: -0.1 }}>
            {qa.q} <MmTsBtn ts={qa.ts} onJump={onJump}/>
          </div>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0 4px' }}>
          {qa.bullets.map((b, i) => (
            <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
              <span style={{ width: 5, height: 5, borderRadius: 3, background: 'var(--text-3)', marginTop: 9, flexShrink: 0 }}/>
              <div style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-2)' }}>
                {b.text} <MmTsBtn ts={b.ts} onJump={onJump} small/>
              </div>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

// ─── Key Summary view ────────────────────────────────────────
const MmKeyView = ({ note }) => (
  <div style={{ padding: '18px 18px 4px' }}>
    {note.keySummary.map((c, i) => (
      <div key={i} style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '14px 16px', marginBottom: 12,
        display: 'flex', gap: 12,
      }}>
        <div style={{
          flexShrink: 0, width: 28, height: 28, borderRadius: 8,
          background: 'var(--accent-soft)', color: 'var(--accent)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700,
        }}>{i + 1}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, letterSpacing: -0.1 }}>{c.title}</div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55 }}>{c.text}</div>
        </div>
      </div>
    ))}
  </div>
);

// ─── Transcript view ─────────────────────────────────────────
const MmTransView = ({ note, t, onJump }) => {
  const speakerMap = mUseMemo(() => {
    const m = {};
    note.speakers.forEach(s => { m[s.id] = s; });
    return m;
  }, [note.speakers]);

  // active line index
  const activeIdx = mUseMemo(() => {
    let f = -1;
    for (let i = 0; i < note.transcript.length; i++) {
      if (parseTsM(note.transcript[i].ts) <= t) f = i;
    }
    return f;
  }, [t, note.transcript]);

  return (
    <div style={{ padding: '8px 16px 4px' }}>
      {note.transcript.map((line, i) => {
        const sp = speakerMap[line.speakerId];
        if (!sp) return null;
        const active = i === activeIdx;
        const color = speakerColor(sp.id);
        return (
          <div key={i} onClick={() => onJump(line.ts)} style={{
            padding: '12px 6px',
            borderRadius: 8,
            background: active ? 'color-mix(in oklch, var(--accent) 8%, transparent)' : 'transparent',
            cursor: 'pointer',
            transition: 'background 120ms',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 5, background: color, flexShrink: 0 }}/>
              <span style={{
                fontSize: 13.5, fontWeight: 600,
                color: sp.role === 'expert' ? 'var(--expert)' : 'var(--text)',
              }}>{sp.label}</span>
              <span style={{
                fontSize: 12, color: 'var(--text-3)',
                fontFamily: 'ui-monospace, "SF Mono", monospace',
                fontVariantNumeric: 'tabular-nums',
              }}>{line.ts}</span>
              <MmIcon name="play" size={11} style={{ color: 'var(--text-3)' }}/>
              <MmIcon name="copy" size={12} style={{ color: 'var(--text-3)' }}/>
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.55, color: active ? 'var(--text)' : 'var(--text-2)', paddingLeft: 16 }}>
              {line.text}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── Audio player ────────────────────────────────────────────
// Slim single-row mini player inspired by Apple Podcasts / Pocket Casts.
//
// Layout (one row, ~56px tall + 1.5px hairline progress at top edge):
//
//   ┌─────────────────────────────── progress hairline ───────────────────┐
//   │                                                                     │
//   │  [▶/⏸]   00:00 / 55:55                       [⏪15] [⏩15]   [1×]    │
//   │  primary  current / total                    secondary       speed  │
//   └─────────────────────────────────────────────────────────────────────┘
//
// • Hairline progress at the top edge replaces the bulky inline track —
//   doubles as visual continuity with the screen above.
// • Tap anywhere on the hairline to scrub.
// • Primary play/pause is a single confident 38px circle on the left —
//   thumb-reachable, unmistakable.
// • Secondary skip buttons live on the right, visually subordinated
//   (no fill, lower-contrast color).
// • Speed pill on the far right is a small chip — tap to cycle.
const MmPlayer = ({ t, setT, playing, setPlaying, rate, setRate, duration }) => {
  const RATES = [1, 1.25, 1.5, 2, 0.75];
  const cycleRate = () => {
    const i = RATES.indexOf(rate);
    setRate(RATES[(i + 1) % RATES.length]);
  };
  const trackRef = mUseRef(null);
  const [scrubbing, setScrubbing] = mUseState(false);
  const onScrubEvent = (e) => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    const pct = Math.min(1, Math.max(0, x / r.width));
    setT(pct * duration);
  };
  const pct = duration > 0 ? (t / duration) * 100 : 0;

  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: 'color-mix(in oklch, var(--bg) 90%, transparent)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderTop: '1px solid var(--border)',
      zIndex: 5,
    }}>
      {/* Hairline scrub track at the top edge — doubles the top border */}
      <div
        ref={trackRef}
        onPointerDown={(e) => { e.target.setPointerCapture?.(e.pointerId); setScrubbing(true); onScrubEvent(e); }}
        onPointerMove={(e) => { if (scrubbing) onScrubEvent(e); }}
        onPointerUp={() => setScrubbing(false)}
        onPointerCancel={() => setScrubbing(false)}
        style={{
          position: 'absolute', top: -1, left: 0, right: 0,
          height: 14, // generous hit area
          paddingTop: 0, cursor: 'pointer',
          touchAction: 'none',
        }}>
        {/* base rail */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: 'var(--border)',
        }}/>
        {/* filled portion */}
        <div style={{
          position: 'absolute', top: 0, left: 0, height: 2,
          width: `${pct}%`,
          background: 'var(--accent)',
          transition: scrubbing ? 'none' : 'width 120ms linear',
        }}/>
        {/* thumb — appears on scrub */}
        <div style={{
          position: 'absolute', top: 1, left: `${pct}%`,
          width: scrubbing ? 12 : 8, height: scrubbing ? 12 : 8,
          borderRadius: 999,
          background: 'var(--accent)',
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
          transition: 'width 140ms ease, height 140ms ease',
          pointerEvents: 'none',
        }}/>
      </div>

      {/* Single row: primary | times | spacer | secondary | speed */}
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '10px 14px 12px',
        gap: 12,
      }}>
        {/* Primary play/pause */}
        <button
          onClick={() => setPlaying(p => !p)}
          aria-label={playing ? 'Pause' : 'Play'}
          style={{
            width: 38, height: 38, borderRadius: 999, border: 'none',
            background: 'var(--text)', color: 'var(--bg)',
            cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            transition: 'transform 120ms ease',
          }}
          onPointerDown={(e) => { e.currentTarget.style.transform = 'scale(0.92)'; }}
          onPointerUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
          onPointerLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <MmIcon name={playing ? 'pause' : 'play'} size={16}/>
        </button>

        {/* Time readout */}
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 4,
          fontFamily: 'ui-monospace, "SF Mono", monospace',
          fontVariantNumeric: 'tabular-nums',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 13, fontWeight: 550, color: 'var(--text)', letterSpacing: 0.2 }}>
            {fmtSec(t)}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-3)' }}>/ {fmtSec(duration)}</span>
        </div>

        <div style={{ flex: 1 }}/>

        {/* Secondary: skip back / forward — borderless ghost buttons */}
        <button
          onClick={() => setT(Math.max(0, t - 15))}
          aria-label="Back 15 seconds"
          style={ghostBtn}
        ><MmIcon name="back-15" size={22}/></button>
        <button
          onClick={() => setT(Math.min(duration, t + 15))}
          aria-label="Forward 15 seconds"
          style={ghostBtn}
        ><MmIcon name="fwd-15" size={22}/></button>

        {/* Speed chip */}
        <button
          onClick={cycleRate}
          aria-label="Playback speed"
          style={{
            height: 26, minWidth: 36, padding: '0 8px',
            borderRadius: 6,
            border: '1px solid var(--border)',
            background: 'transparent',
            color: 'var(--text-2)',
            fontSize: 11.5, fontWeight: 600,
            fontFamily: 'inherit',
            fontVariantNumeric: 'tabular-nums',
            cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            transition: 'background 120ms ease, color 120ms ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--text)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)'; }}
        >
          {rate}×
        </button>
      </div>
    </div>
  );
};

// borderless ghost button — for secondary controls (skip ±15)
const ghostBtn = {
  width: 32, height: 32, borderRadius: 999, border: 'none',
  background: 'transparent', color: 'var(--text-2)',
  cursor: 'pointer', flexShrink: 0,
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  fontFamily: 'inherit',
  transition: 'color 120ms ease',
};

Object.assign(window, { MmDetail, MmFullView, MmQAView, MmKeyView, MmTransView, MmPlayer, MmTsBtn });
