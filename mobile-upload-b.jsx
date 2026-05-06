// ===================================================================
// Mobile — Upload B (File-first, progressive)
// Mobile adaptation of "Platoon Upload B — File-first":
//   1. Drop / pick a file → upload + transcribe starts IMMEDIATELY
//   2. No step wizard — single scroll, fields revealed top→bottom
//   3. User fills metadata DURING upload (perceived wait ≈ 0)
//   4. Expert-only sections (Key Questions, Expert Info) collapse in/out
//   5. Advanced engine settings tucked in a disclosure
// ===================================================================

const MobileUploadB = () => {
  const { useState, useRef, useEffect, useMemo } = React;

  // ---- File / upload state ----
  const [file, setFile] = useState(null);
  const [phase, setPhase] = useState('idle'); // idle | uploading | transcribing | ready | error
  const [progress, setProgress] = useState(0);
  const progRef = useRef(null);

  // ---- Form ----
  const [type, setType] = useState('expert'); // expert | weekly | general
  const [title, setTitle] = useState('');
  const [titleEdited, setTitleEdited] = useState(false);
  const [project, setProject] = useState('Project Meridian');
  const [language, setLanguage] = useState('Korean');

  // expert-only
  const [keyQuestions, setKeyQuestions] = useState('');
  const [expertName, setExpertName] = useState('');
  const [expertTitle, setExpertTitle] = useState('');
  const [expertCompany, setExpertCompany] = useState('');
  const [network, setNetwork] = useState('');
  const [cost, setCost] = useState('');

  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [engine, setEngine] = useState('Default · Auto-pick');
  const [checkDup, setCheckDup] = useState(true);

  const isExpert = type === 'expert';
  const canSubmit = !!file && !!title.trim() && phase !== 'error';

  // ---- Background upload simulation ----
  useEffect(() => {
    if (!file) {
      setPhase('idle'); setProgress(0);
      if (progRef.current) clearInterval(progRef.current);
      return;
    }
    if (!titleEdited) {
      const base = file.name.replace(/\.[^.]+$/, '');
      setTitle(base);
    }
    setPhase('uploading'); setProgress(0);
    let p = 0;
    progRef.current = setInterval(() => {
      p += Math.random() * 5 + 3;
      if (p >= 55 && p < 60) setPhase('transcribing');
      if (p >= 100) { p = 100; setPhase('ready'); clearInterval(progRef.current); }
      setProgress(p);
    }, 320);
    return () => { if (progRef.current) clearInterval(progRef.current); };
  }, [file]);

  // ---- Field styles ----
  const labelStyle = {
    fontSize: 12, fontWeight: 600, color: 'var(--text-2)',
    letterSpacing: 0.2, textTransform: 'uppercase', display: 'block', marginBottom: 8,
  };
  const inputStyle = {
    height: 44, padding: '0 14px', width: '100%',
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 10, color: 'var(--text)', fontSize: 15, fontFamily: 'inherit',
    outline: 'none', boxSizing: 'border-box',
  };
  const selectStyle = {
    ...inputStyle, appearance: 'none',
    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'><path d='M1 1.5 6 6.5l5-5' stroke='%23888' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>\")",
    backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
    paddingRight: 36,
  };
  const textareaStyle = {
    width: '100%', padding: '12px 14px', minHeight: 110,
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 10, color: 'var(--text)', fontSize: 13.5, lineHeight: 1.6,
    fontFamily: 'ui-monospace, "SF Mono", monospace', outline: 'none', resize: 'none',
    boxSizing: 'border-box',
  };

  // ---- File card (drop zone OR live progress) ----
  const inputRef = useRef(null);
  const FileZone = () => {
    if (!file) {
      return (
        <label
          onClick={() => inputRef.current?.click()}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 10, padding: '28px 18px',
            background: 'var(--surface)',
            border: '1.5px dashed var(--border-strong)',
            borderRadius: 14, cursor: 'pointer', textAlign: 'center',
          }}>
          <div style={{
            width: 52, height: 52, borderRadius: 26,
            background: 'var(--accent-soft)', color: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <MIcon name="audio" size={24}/>
          </div>
          <div style={{ fontSize: 15.5, fontWeight: 600, letterSpacing: -0.2 }}>
            Drop a file to start
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5, maxWidth: 280 }}>
            Uploading begins immediately.<br/>
            Fill in details while it processes.
          </div>
          <div style={{
            display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center',
            marginTop: 4, fontSize: 10, color: 'var(--text-3)',
            fontFamily: 'ui-monospace, "SF Mono", monospace', letterSpacing: 0.2,
          }}>
            <span>MP3 · M4A · WAV</span>
            <span style={{ width: 1, height: 9, background: 'var(--border)' }}/>
            <span>TXT · DOCX · VTT</span>
          </div>
          <input ref={inputRef} type="file"
            accept="audio/*,.txt,.docx,.doc,.md,.pdf,.vtt,.srt,text/*"
            style={{ display: 'none' }}
            onChange={e => { const f = e.target.files?.[0]; if (f) setFile(f); }}/>
        </label>
      );
    }

    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    const ext = (file.name.split('.').pop() || '').toUpperCase();
    const isAudio = /mp3|m4a|wav|flac|aac|ogg/i.test(ext);
    const phaseLabel = {
      uploading:    'Uploading…',
      transcribing: isAudio ? 'Transcribing audio…' : 'Parsing transcript…',
      ready:        'Ready · processed in background',
      error:        'Upload failed',
    }[phase] || 'Preparing…';
    const phaseColor = phase === 'ready' ? 'var(--success)'
                     : phase === 'error' ? 'var(--danger)' : 'var(--accent)';

    return (
      <div style={{
        padding: 14, borderRadius: 14, border: '1px solid var(--border)',
        background: 'var(--surface)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10,
            background: 'var(--accent-soft)', color: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <MIcon name={isAudio ? 'audio' : 'file'} size={20}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: -0.1,
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {file.name}
            </div>
            <div style={{
              fontSize: 11.5, color: 'var(--text-3)', marginTop: 3,
              fontVariantNumeric: 'tabular-nums',
              display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap',
            }}>
              <span>{ext} · {sizeMb} MB</span>
              <span style={{ width: 3, height: 3, borderRadius: 2, background: 'var(--text-3)' }}/>
              <span style={{
                color: phaseColor, fontWeight: 600,
                display: 'inline-flex', alignItems: 'center', gap: 5,
              }}>
                {phase !== 'ready' && phase !== 'error' && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                    style={{ animation: 'mubspin 1s linear infinite' }}>
                    <path d="M21 12a9 9 0 1 1-6.2-8.6"/>
                  </svg>
                )}
                {phase === 'ready' && <MIcon name="check" size={11} stroke={2.8}/>}
                {phaseLabel}
              </span>
            </div>
          </div>
          <button onClick={() => setFile(null)} style={{
            width: 32, height: 32, borderRadius: 16, border: 'none',
            background: 'var(--surface-2)', color: 'var(--text-2)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }} aria-label="Remove">
            <MIcon name="close" size={14}/>
          </button>
        </div>
        <div style={{
          marginTop: 12, height: 4, borderRadius: 2,
          background: 'var(--surface-3)', overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: phase === 'ready'
              ? 'var(--success)'
              : 'linear-gradient(90deg, var(--accent), var(--accent-2))',
            borderRadius: 2,
            transition: 'width 280ms ease-out, background 300ms',
          }}/>
        </div>
        <style>{`@keyframes mubspin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  };

  // ---- Type segmented control with description ----
  const TypeSelect = () => {
    const opts = [
      { k: 'expert',  label: 'Expert',  desc: 'External / client expert · Q&A script + summary' },
      { k: 'weekly',  label: 'Weekly',  desc: 'Client check-in or review · pulls progress' },
      { k: 'general', label: 'General', desc: 'Internal sync, brainstorm, informal call' },
    ];
    const active = opts.find(o => o.k === type);
    return (
      <div>
        <div style={{
          display: 'flex', padding: 3, borderRadius: 10,
          background: 'var(--surface-2)', border: '1px solid var(--border)', gap: 2,
        }}>
          {opts.map(o => {
            const on = type === o.k;
            return (
              <button key={o.k} onClick={() => setType(o.k)} style={{
                flex: 1, height: 32, borderRadius: 8, border: 'none', cursor: 'pointer',
                background: on ? 'var(--surface)' : 'transparent',
                color: on ? 'var(--text)' : 'var(--text-2)',
                fontWeight: on ? 600 : 500, fontSize: 13, fontFamily: 'inherit',
                boxShadow: on ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
              }}>{o.label}</button>
            );
          })}
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 7, lineHeight: 1.5 }}>
          {active.desc}
        </div>
      </div>
    );
  };

  // ---- Section card primitive ----
  const SectionCard = ({ icon, title, hint, children }) => (
    <div style={{
      padding: 16, background: 'var(--surface)',
      border: '1px solid var(--border)', borderRadius: 14,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <div style={{
          width: 22, height: 22, borderRadius: 11,
          background: 'var(--surface-2)', color: 'var(--text-2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <MIcon name={icon} size={12}/>
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', letterSpacing: -0.1 }}>
          {title}
        </div>
        {hint && (
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginLeft: 'auto' }}>
            {hint}
          </div>
        )}
      </div>
      {children}
    </div>
  );

  // ---- Hint shown when nothing is uploaded yet ----
  const dimmed = !file;

  return (
    <MobileWebApp>
      {/* Page title — inline */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '14px 16px 6px',
      }}>
        <MIconBtn icon="chev-l" label="Back" size={20}/>
        <div style={{
          flex: 1, fontSize: 15, fontWeight: 600, letterSpacing: -0.2,
          color: 'var(--text)',
        }}>New interview</div>
        <button style={{
          background: 'transparent', border: 'none', color: 'var(--text-3)',
          fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
          padding: '6px 8px', cursor: 'pointer',
        }}>Cancel</button>
      </div>

      {/* File zone — pinned at top, becomes a progress card once filled */}
      <div style={{ padding: '16px 16px 0' }}>
        <FileZone/>

        {/* Subtle "fill below while we process" cue */}
        {file && phase !== 'ready' && (
          <div style={{
            marginTop: 10, fontSize: 11.5, color: 'var(--text-3)',
            display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center',
          }}>
            <MIcon name="sparkle" size={11} style={{ color: 'var(--accent)' }}/>
            Keep going — we're processing in the background
          </div>
        )}
      </div>

      {/* Everything below dims until a file is picked */}
      <div style={{
        padding: '20px 16px 24px',
        display: 'flex', flexDirection: 'column', gap: 14,
        opacity: dimmed ? 0.45 : 1,
        pointerEvents: dimmed ? 'none' : 'auto',
        transition: 'opacity 220ms ease',
      }}>

        {/* Title + Type — flat, the most-used fields */}
        <div>
          <label style={labelStyle}>Title</label>
          <input
            value={title}
            onChange={e => { setTitle(e.target.value); setTitleEdited(true); }}
            placeholder="e.g. 0416 자산운영본부장"
            style={inputStyle}/>
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 6 }}>
            Auto-filled from filename — edit anytime.
          </div>
        </div>

        <div>
          <label style={labelStyle}>Type</label>
          <TypeSelect/>
        </div>

        <div>
          <label style={labelStyle}>Project</label>
          <select value={project} onChange={e => setProject(e.target.value)} style={selectStyle}>
            <option>Project Meridian</option>
            <option>Project Atlas</option>
            <option>Project Horizon</option>
            <option>— Unassigned —</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Language</label>
          <select value={language} onChange={e => setLanguage(e.target.value)} style={selectStyle}>
            <option>Korean</option>
            <option>English</option>
            <option>Japanese</option>
            <option>Auto-detect</option>
          </select>
        </div>

        {/* Expert-only sections */}
        {isExpert && (
          <>
            <SectionCard icon="chat" title="Key Questions" hint="drives Q&A script">
              <textarea
                value={keyQuestions}
                onChange={e => setKeyQuestions(e.target.value)}
                placeholder={"A. Current status of AI SaaS in the US?\n  A-1. Strengths/weaknesses of major players?\nB. Constraints when launching?"}
                style={textareaStyle}/>
            </SectionCard>

            <SectionCard icon="person" title="Expert Info" hint="who you interviewed">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <input
                  value={expertName}
                  onChange={e => setExpertName(e.target.value)}
                  placeholder="Name (e.g. John Smith)"
                  style={inputStyle}/>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <input
                    value={expertTitle}
                    onChange={e => setExpertTitle(e.target.value)}
                    placeholder="Job title"
                    style={inputStyle}/>
                  <input
                    value={expertCompany}
                    onChange={e => setExpertCompany(e.target.value)}
                    placeholder="Company"
                    style={inputStyle}/>
                </div>
              </div>

              {/* Tracking sub-block */}
              <div style={{
                marginTop: 14, paddingTop: 14,
                borderTop: '1px dashed var(--border)',
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 600, color: 'var(--text-3)',
                  letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 10,
                }}>
                  Tracking · internal
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10 }}>
                  <select value={network} onChange={e => setNetwork(e.target.value)}
                    style={{ ...selectStyle, height: 40, fontSize: 13.5 }}>
                    <option value="">Network…</option>
                    <option>Internal</option>
                    <option>GLG</option>
                    <option>Third Bridge</option>
                    <option>AlphaSights</option>
                    <option>Guidepoint</option>
                  </select>
                  <input
                    value={cost}
                    onChange={e => setCost(e.target.value)}
                    placeholder="Cost USD"
                    inputMode="decimal"
                    style={{
                      ...inputStyle, height: 40, fontSize: 13.5,
                      fontVariantNumeric: 'tabular-nums',
                      fontFamily: 'ui-monospace, "SF Mono", monospace',
                    }}/>
                </div>
              </div>
            </SectionCard>
          </>
        )}

        {/* Advanced disclosure */}
        <div>
          <button
            onClick={() => setAdvancedOpen(v => !v)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 14px',
              background: 'transparent', border: '1px solid var(--border)',
              borderRadius: 10, cursor: 'pointer', fontFamily: 'inherit',
              color: 'var(--text-2)', fontSize: 13, fontWeight: 500,
            }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <MIcon name="filter" size={14}/>
              Advanced settings
            </span>
            <MIcon name="chev-d" size={14}
              style={{ transform: advancedOpen ? 'rotate(180deg)' : 'none', transition: 'transform 180ms' }}/>
          </button>

          {advancedOpen && (
            <div style={{
              marginTop: 8, padding: 14,
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 10, display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              <div>
                <label style={labelStyle}>Transcription engine</label>
                <select value={engine} onChange={e => setEngine(e.target.value)} style={selectStyle}>
                  <option>Default · Auto-pick</option>
                  <option>Whisper Large v3</option>
                  <option>Clova Speech (Korean)</option>
                  <option>AssemblyAI · Best</option>
                </select>
              </div>
              <label style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 0', cursor: 'pointer',
              }}>
                <input type="checkbox" checked={checkDup}
                  onChange={e => setCheckDup(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: 'var(--accent)' }}/>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>Check for duplicates</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>
                    Warn if a similar file already exists in this project.
                  </div>
                </div>
              </label>
            </div>
          )}
        </div>

        {/* Processing summary footer (only after a file is picked) */}
        <div style={{
          marginTop: 4, padding: 14,
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          borderRadius: 12,
        }}>
          <div style={{
            fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)',
            letterSpacing: 0.7, textTransform: 'uppercase', marginBottom: 8,
          }}>
            What happens next
          </div>
          {[
            { i: 'sparkle', t: 'Transcribe & translate (ko → en)' },
            { i: 'sparkle', t: isExpert ? 'Generate Q&A script + key takeaways' : 'Extract key takeaways & tags' },
            { i: 'share',   t: 'Share with project members' },
          ].map((x, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '5px 0', fontSize: 13, color: 'var(--text-2)',
            }}>
              <MIcon name={x.i} size={13} style={{ color: 'var(--accent)' }}/>
              {x.t}
            </div>
          ))}
        </div>
      </div>

      <MDockedCTA
        label={
          phase === 'ready'    ? 'Save & open'
          : phase === 'idle'   ? 'Drop a file to start'
          : 'Save when ready'
        }
        disabled={!canSubmit}
        hint={
          !file ? undefined
          : phase === 'uploading'    ? 'Uploading in background — feel free to keep typing'
          : phase === 'transcribing' ? 'Transcribing in background — feel free to keep typing'
          : phase === 'ready'        ? 'All set — saved to your library on tap'
          : !title.trim()            ? 'Add a title to continue'
          : undefined
        }
      />
    </MobileWebApp>
  );
};

Object.assign(window, { MobileUploadB });
