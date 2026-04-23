// ===== variation-a-upload.jsx =====
// Variation A — Add New Interview page (upload flow)
// Step 1: Basic Info (Source Type + File + Type + Title + Language + Dev options)
// Step 2: Interview Details (ONLY if Type === 'expert')
// Non-expert types skip Step 2 and go straight to upload.

const UploadFlowA = ({ onBack, onDone }) => {
  const { useState, useRef, useMemo } = React;

  // Form state
  const [step, setStep] = useState(1); // 1 | 2 | 'uploading'
  const [sourceType, setSourceType] = useState('audio'); // audio | text | url
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState('expert'); // expert | weekly | general
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('English');
  const [engineOpen, setEngineOpen] = useState(false);
  const [engine, setEngine] = useState('Default (Auto-select based on type)');
  const [checkDup, setCheckDup] = useState(true);

  // Step 2 state (only used if expert)
  const [keyQuestions, setKeyQuestions] = useState('');
  const [segment, setSegment] = useState('');
  const [segmentOpen, setSegmentOpen] = useState(false);
  const [expertName, setExpertName] = useState('');
  const [expertTitle, setExpertTitle] = useState('');
  const [expertCompany, setExpertCompany] = useState('');
  const [network, setNetwork] = useState('');
  const [networkOpen, setNetworkOpen] = useState(false);
  const [cost, setCost] = useState('');
  const [bio, setBio] = useState('');

  // Upload progress simulation
  const [progress, setProgress] = useState(0);
  const progRef = useRef(null);

  // Step gating logic
  const hasStep2 = type === 'expert';
  const step1Valid = useMemo(() => {
    if (sourceType === 'audio') return !!file;
    if (sourceType === 'text') return text.trim().length > 10;
    if (sourceType === 'url') return /^https?:\/\/\S+/.test(url);
    return false;
  }, [sourceType, file, text, url]);

  const goContinue = () => {
    if (!step1Valid) return;
    if (hasStep2) setStep(2);
    else startUpload();
  };

  const startUpload = () => {
    setStep('uploading');
    setProgress(0);
    let p = 0;
    progRef.current = setInterval(() => {
      p += Math.random() * 11 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(progRef.current);
        setTimeout(() => onDone && onDone(), 600);
      }
      setProgress(p);
    }, 260);
  };

  // ---------- source type cards ----------
  const SourceCard = ({ k, icon, label, hint }) => {
    const active = sourceType === k;
    return (
      <button onClick={() => setSourceType(k)} style={{
        flex: 1, minWidth: 0, padding: '12px 14px',
        background: active ? 'color-mix(in srgb, var(--accent) 8%, var(--surface))' : 'var(--surface)',
        border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 10, cursor: 'pointer', textAlign: 'left',
        display: 'flex', alignItems: 'center', gap: 10,
        color: 'var(--text)', fontFamily: 'inherit',
        boxShadow: active ? '0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent)' : 'none',
        transition: 'background 120ms, border-color 120ms, box-shadow 120ms',
      }}>
        <span style={{
          width: 16, height: 16, borderRadius: 8,
          border: `1.5px solid ${active ? 'var(--accent)' : 'var(--text-3)'}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          {active && <span style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--accent)' }}/>}
        </span>
        <Icon name={icon} size={14} style={{ color: active ? 'var(--accent)' : 'var(--text-2)', flexShrink: 0 }}/>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 550, letterSpacing: -0.1 }}>{label}</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{hint}</div>
        </div>
      </button>
    );
  };

  // ---------- type card (Expert / Weekly / General) ----------
  const TypeCard = ({ k, title, desc, tags, recommend }) => {
    const active = type === k;
    return (
      <button onClick={() => setType(k)} style={{
        display: 'block', width: '100%', padding: '14px 16px',
        background: active ? 'color-mix(in srgb, var(--accent) 8%, var(--surface))' : 'var(--surface)',
        border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 10, cursor: 'pointer', textAlign: 'left',
        color: 'var(--text)', fontFamily: 'inherit', marginBottom: 8,
        boxShadow: active ? '0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent)' : 'none',
        transition: 'background 120ms, border-color 120ms, box-shadow 120ms',
        position: 'relative',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <span style={{
            width: 16, height: 16, borderRadius: 8,
            border: `1.5px solid ${active ? 'var(--accent)' : 'var(--text-3)'}`,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            {active && <span style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--accent)' }}/>}
          </span>
          <span style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: -0.1 }}>{title}</span>
          {recommend && (
            <span style={{
              fontSize: 10, fontWeight: 600, color: 'var(--accent)',
              background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
              padding: '2px 6px', borderRadius: 4, letterSpacing: 0.3, textTransform: 'uppercase',
            }}>+2 STEPS</span>
          )}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.55, marginLeft: 26, marginBottom: 8 }}>{desc}</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginLeft: 26 }}>
          {tags.map(t => (
            <span key={t} style={{
              fontSize: 11, color: 'var(--text-3)',
              background: 'var(--surface-2)', padding: '3px 8px', borderRadius: 5,
              fontFamily: 'ui-monospace, "SF Mono", monospace', letterSpacing: -0.1,
            }}>{t}</span>
          ))}
        </div>
      </button>
    );
  };

  // ---------- field row ----------
  const Row = ({ label, required, hint, children }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 24, alignItems: 'flex-start', marginBottom: 20 }}>
      <div style={{ paddingTop: 8 }}>
        <div style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--text)' }}>
          {label}
          {required && <span style={{ color: 'var(--accent)', marginLeft: 2 }}>*</span>}
        </div>
        {hint && <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3, lineHeight: 1.5 }}>{hint}</div>}
      </div>
      <div style={{ minWidth: 0 }}>{children}</div>
    </div>
  );

  // ---------- input styles ----------
  const inputStyle = {
    width: '100%', height: 38, padding: '0 12px',
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 8, color: 'var(--text)', fontSize: 13,
    fontFamily: 'inherit', outline: 'none',
    transition: 'border-color 120ms, box-shadow 120ms',
  };
  const textareaStyle = {
    width: '100%', padding: '10px 12px',
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 8, color: 'var(--text)', fontSize: 13, lineHeight: 1.55,
    fontFamily: 'inherit', outline: 'none', resize: 'vertical',
    transition: 'border-color 120ms, box-shadow 120ms',
  };

  // ---------- RENDER ----------
  if (step === 'uploading') {
    return <UploadingScreen progress={progress} file={file} type={type} title={title || (file && file.name) || 'New interview'}/>;
  }

  return (
    <main style={{ flex: 1, overflow: 'auto', padding: '24px 32px 80px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>
        <button onClick={onBack} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Icon name="chevron-left" size={12}/> Interviews
        </button>
        <span>/</span><span>Default</span><span>/</span>
        <span style={{ color: 'var(--text-2)' }}>New Interview</span>
      </div>
      <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0, marginBottom: 6 }}>Add New Interview</h1>
      <p style={{ fontSize: 13, color: 'var(--text-3)', margin: 0, marginBottom: 28 }}>
        Upload an audio file, paste a transcript, or drop a meeting URL. {hasStep2 ? "We'll ask for expert details next." : "We'll process it and add it to your workspace."}
      </p>

      {/* Stepper */}
      <Stepper step={step} hasStep2={hasStep2} onStepClick={(n) => {
        if (n === 1) setStep(1);
        if (n === 2 && hasStep2 && step1Valid) setStep(2);
      }}/>

      {/* Content card */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '24px 28px', maxWidth: 900, margin: '0 auto',
      }}>
        {step === 1 && (
          <>
            {/* Source Type */}
            <Row label="Source Type" required>
              <div style={{ display: 'flex', gap: 8 }}>
                <SourceCard k="audio" icon="mic" label="Audio File" hint="MP3, WAV, M4A…"/>
                <SourceCard k="text" icon="file-text" label="Text Transcript" hint="Paste or type"/>
                <SourceCard k="url" icon="link" label="Meeting URL" hint="Zoom, Meet, Teams"/>
              </div>
            </Row>

            {/* Source-specific input */}
            {sourceType === 'audio' && (
              <Row label="Audio File" required>
                <DropZone file={file} onFile={setFile}/>
              </Row>
            )}
            {sourceType === 'text' && (
              <Row label="Transcript" required hint="Any format — we'll parse speakers and timestamps.">
                <textarea
                  value={text} onChange={e => setText(e.target.value)}
                  placeholder="Analyst: ...&#10;Expert: ...&#10;&#10;Or drop in a raw transcript — we'll figure it out."
                  style={{ ...textareaStyle, minHeight: 160, fontFamily: 'ui-monospace, "SF Mono", monospace', fontSize: 12.5 }}
                  onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
                />
              </Row>
            )}
            {sourceType === 'url' && (
              <Row label="Meeting URL" required hint="We'll fetch and transcribe the recording.">
                <input
                  type="url" value={url} onChange={e => setUrl(e.target.value)}
                  placeholder="https://zoom.us/rec/share/…"
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
                />
              </Row>
            )}

            {/* Type */}
            <Row label="Type" required hint="Changes how we structure the output.">
              <TypeCard k="expert" title="Expert Interview" recommend
                desc="External or client expert interview. We'll generate a Q&A script, key summary, and full note."
                tags={['Q&A script', 'Key summary', 'Full note']}/>
              <TypeCard k="weekly" title="Client Weekly Review"
                desc="Weekly check-ins, mid-term or final review with a client. We pull progress + decisions."
                tags={['Progress summary', 'Full note']}/>
              <TypeCard k="general" title="General Discussion"
                desc="Day-to-day sync, informal team discussion, brainstorms, etc."
                tags={['Full note', 'Q&A script']}/>
            </Row>

            {/* Title */}
            <Row label="Title" hint="Leave blank to auto-generate from file name.">
              <input
                value={title} onChange={e => setTitle(e.target.value)}
                placeholder="If left blank, auto-generated from file name"
                style={inputStyle}
                onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
              />
            </Row>

            {/* Summary Language */}
            <Row label="Summary Language" required>
              <Select
                value={language} onChange={setLanguage}
                options={[
                  { v: 'English', flag: '🇺🇸' },
                  { v: 'Korean', flag: '🇰🇷' },
                  { v: 'Japanese', flag: '🇯🇵' },
                  { v: 'Chinese (Simplified)', flag: '🇨🇳' },
                  { v: 'Spanish', flag: '🇪🇸' },
                ]}
              />
            </Row>

            {/* Dev-mode block */}
            <div style={{
              marginTop: 4, padding: 14,
              border: '1px dashed var(--border)', borderRadius: 10,
              background: 'color-mix(in oklch, var(--bg) 60%, transparent)',
            }}>
              <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icon name="sparkles" size={11}/> Dev Mode
              </div>
              <div style={{ marginBottom: 10 }}>
                <Select
                  value={engine} onChange={setEngine}
                  options={[
                    { v: 'Default (Auto-select based on type)' },
                    { v: 'Whisper v3 Large' },
                    { v: 'Whisper v2 Medium (fast)' },
                    { v: 'Deepgram Nova-3' },
                    { v: 'Clova Speech (KO-optimized)' },
                  ]}
                  label="Transcription Engine"
                />
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 12.5, color: 'var(--text-2)' }}>
                <Checkbox on={checkDup} onChange={() => setCheckDup(v => !v)}/>
                Check for duplicate audio and reuse transcription
              </label>
            </div>

            {/* Continue */}
            <div style={{ marginTop: 24 }}>
              <button onClick={goContinue} disabled={!step1Valid} style={{
                width: '100%', height: 44, borderRadius: 10, border: 'none',
                background: step1Valid ? 'var(--accent)' : 'var(--surface-3)',
                color: step1Valid ? '#fff' : 'var(--text-3)',
                fontSize: 13.5, fontWeight: 600, letterSpacing: -0.1,
                cursor: step1Valid ? 'pointer' : 'not-allowed',
                fontFamily: 'inherit',
                transition: 'background 120ms, transform 120ms',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: step1Valid ? '0 1px 4px color-mix(in oklch, var(--accent) 40%, transparent)' : 'none',
              }}
              onMouseDown={e => { if (step1Valid) e.currentTarget.style.transform = 'translateY(1px)'; }}
              onMouseUp={e => e.currentTarget.style.transform = 'none'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                {hasStep2 ? 'Continue' : 'Upload & Process'}
                <Icon name="chevron-right" size={14}/>
              </button>
              {!step1Valid && (
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', textAlign: 'center', marginTop: 8 }}>
                  {sourceType === 'audio' ? 'Drop an audio file to continue.' :
                   sourceType === 'text' ? 'Paste at least a few lines of transcript.' :
                   'Paste a valid meeting URL.'}
                </div>
              )}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <Row label="Key Questions" hint="Add your questionnaire (any format). You'll get a tailored Q&A script.">
              <textarea
                value={keyQuestions} onChange={e => setKeyQuestions(e.target.value)}
                placeholder={"A. What is the current status of AI SaaS businesses in the US?\n  A-1. What are the strengths and weaknesses of major players?\n  A-2. How is the competitive landscape structured?\nB. What practical constraints must be considered when launching the business?"}
                style={{ ...textareaStyle, minHeight: 150, fontFamily: 'ui-monospace, "SF Mono", monospace', fontSize: 12.5 }}
                onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
              />
            </Row>

            <Row label="Segment" hint="Categorize this interview by segment or topic.">
              <Select
                value={segment} onChange={setSegment} placeholder="Select a segment…"
                options={[{ v: 'Asset Management' }, { v: 'Retail' }, { v: 'Logistics' }, { v: 'Consulting' }, { v: 'Finance' }, { v: 'Technology' }]}
              />
            </Row>

            <div style={{ margin: '24px 0', height: 1, background: 'var(--border)' }}/>

            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 24, marginBottom: 16 }}>
              <div style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--text)', paddingTop: 8 }}>
                Expert Info
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3, lineHeight: 1.5, fontWeight: 400 }}>
                  About the person you interviewed.
                </div>
              </div>
              <div style={{ display: 'grid', gap: 12 }}>
                <Field label="Name" required>
                  <input value={expertName} onChange={e => setExpertName(e.target.value)}
                    placeholder="e.g. John Smith"
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}/>
                </Field>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <Field label="Job Title">
                    <input value={expertTitle} onChange={e => setExpertTitle(e.target.value)}
                      placeholder="e.g. Senior Battery Engineer"
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                      onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}/>
                  </Field>
                  <Field label="Company">
                    <input value={expertCompany} onChange={e => setExpertCompany(e.target.value)}
                      placeholder="e.g. Tesla"
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                      onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}/>
                  </Field>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12 }}>
                  <Field label="Network">
                    <Select
                      value={network} onChange={setNetwork} placeholder="Select network…"
                      options={[{ v: 'Internal' }, { v: 'GLG' }, { v: 'Third Bridge' }, { v: 'AlphaSights' }, { v: 'Guidepoint' }, { v: 'Other External' }]}
                    />
                  </Field>
                  <Field label="Cost (USD)">
                    <input value={cost} onChange={e => setCost(e.target.value)}
                      placeholder="e.g. 1.25"
                      inputMode="decimal"
                      style={{ ...inputStyle, fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, "SF Mono", monospace' }}
                      onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                      onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}/>
                  </Field>
                </div>
                <Field label="Bio">
                  <textarea value={bio} onChange={e => setBio(e.target.value)}
                    placeholder="Brief background about the expert…"
                    style={{ ...textareaStyle, minHeight: 80 }}
                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)'; }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}/>
                </Field>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 24 }}>
              <button onClick={() => setStep(1)} style={{
                height: 44, padding: '0 18px', borderRadius: 10,
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-2)', fontSize: 13, fontWeight: 550, cursor: 'pointer',
                fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                <Icon name="chevron-left" size={14}/> Back
              </button>
              <button onClick={startUpload} style={{
                flex: 1, height: 44, borderRadius: 10, border: 'none',
                background: 'var(--accent)', color: '#fff',
                fontSize: 13.5, fontWeight: 600, letterSpacing: -0.1, cursor: 'pointer',
                fontFamily: 'inherit',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: '0 1px 4px color-mix(in oklch, var(--accent) 40%, transparent)',
                transition: 'transform 120ms',
              }}
              onMouseDown={e => e.currentTarget.style.transform = 'translateY(1px)'}
              onMouseUp={e => e.currentTarget.style.transform = 'none'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                <Icon name="download" size={14} style={{ transform: 'rotate(180deg)' }}/>
                Upload
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
};

// ============ Stepper ============
const Stepper = ({ step, hasStep2, onStepClick }) => {
  // If no step2, show a single-step pill so we don't mislead users.
  const steps = hasStep2
    ? [{ n: 1, label: 'Basic Info' }, { n: 2, label: 'Interview Details' }]
    : [{ n: 1, label: 'Basic Info' }, { n: 2, label: 'Details', skipped: true }];

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 0, maxWidth: 900, margin: '0 auto 20px',
    }}>
      {steps.map((s, i) => {
        const isActive = step === s.n;
        const isDone = (typeof step === 'number' && step > s.n) || step === 'uploading';
        const isSkipped = s.skipped && !isDone && !isActive;
        const clickable = onStepClick && !isSkipped && (s.n === 1 || isDone || isActive);
        return (
          <React.Fragment key={s.n}>
            <button
              onClick={() => clickable && onStepClick(s.n)}
              disabled={!clickable}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '8px 14px', background: 'transparent', border: 'none',
                cursor: clickable ? 'pointer' : 'default',
                fontFamily: 'inherit', opacity: isSkipped ? 0.4 : 1,
              }}>
              <span style={{
                width: 26, height: 26, borderRadius: 13,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: isDone ? 'var(--accent)' : isActive ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'var(--surface-2)',
                color: isDone ? '#fff' : isActive ? 'var(--accent)' : 'var(--text-3)',
                border: isActive ? '1.5px solid var(--accent)' : isDone ? 'none' : '1px solid var(--border)',
                fontSize: 12, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
                transition: 'background 160ms, color 160ms',
              }}>
                {isDone ? <Icon name="check" size={13} stroke={2.4}/> : s.n}
              </span>
              <span style={{
                fontSize: 12.5, fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--text)' : isDone ? 'var(--text-2)' : 'var(--text-3)',
                letterSpacing: -0.1,
              }}>
                {s.label}
                {isSkipped && <span style={{ marginLeft: 6, fontSize: 10.5, color: 'var(--text-3)', fontWeight: 500 }}>— skipped</span>}
              </span>
            </button>
            {i < steps.length - 1 && (
              <div style={{
                flex: '0 1 120px', height: 1,
                background: isDone ? 'var(--accent)' : 'var(--border)',
                transition: 'background 160ms',
              }}/>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ============ DropZone ============
const DropZone = ({ file, onFile }) => {
  const { useState, useRef } = React;
  const [drag, setDrag] = useState(false);
  const inputRef = useRef(null);

  const onDrop = (e) => {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) onFile(f);
  };
  if (file) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    return (
      <div style={{
        padding: 14, borderRadius: 10, border: '1px solid var(--border)',
        background: 'var(--surface)', display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 8,
          background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
          color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <Icon name="file-audio" size={20}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 550, letterSpacing: -0.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file.name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>
            {sizeMb} MB · Ready to upload
          </div>
        </div>
        <button onClick={() => onFile(null)} style={{
          width: 28, height: 28, borderRadius: 6, border: 'none',
          background: 'transparent', color: 'var(--text-3)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Icon name="x" size={14}/>
        </button>
      </div>
    );
  }
  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={e => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
      style={{
        padding: '28px 20px', borderRadius: 10,
        border: `1.5px dashed ${drag ? 'var(--accent)' : 'var(--border-strong)'}`,
        background: drag ? 'color-mix(in oklch, var(--accent) 8%, var(--surface))' : 'var(--surface)',
        textAlign: 'center', cursor: 'pointer',
        transition: 'background 120ms, border-color 120ms',
      }}>
      <div style={{
        width: 40, height: 40, borderRadius: 20, margin: '0 auto 10px',
        background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
        color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="download" size={18} style={{ transform: 'rotate(180deg)' }}/>
      </div>
      <div style={{ fontSize: 13.5, fontWeight: 550, letterSpacing: -0.1, marginBottom: 4 }}>
        {drag ? 'Drop it here' : 'Upload audio file'}
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-2)', marginBottom: 2 }}>
        Drag and drop your file here, or <span style={{ color: 'var(--accent)', fontWeight: 550 }}>click to browse</span>
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 6, fontFamily: 'ui-monospace, "SF Mono", monospace' }}>
        MP3 · WAV · M4A · FLAC · AAC · Up to 500 MB
      </div>
      <input ref={inputRef} type="file" accept="audio/*" style={{ display: 'none' }}
        onChange={e => { const f = e.target.files && e.target.files[0]; if (f) onFile(f); }}/>
    </div>
  );
};

// ============ Field wrapper (for step 2 inner grid) ============
const Field = ({ label, required, children }) => (
  <div>
    <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginBottom: 5, fontWeight: 500 }}>
      {label}{required && <span style={{ color: 'var(--accent)', marginLeft: 2 }}>*</span>}
    </div>
    {children}
  </div>
);

// ============ Select ============
const Select = ({ value, onChange, options, placeholder, label }) => {
  const { useState, useRef, useEffect } = React;
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  const current = options.find(o => o.v === value);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {label && <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginBottom: 5, fontWeight: 500 }}>{label}</div>}
      <button onClick={() => setOpen(v => !v)} style={{
        width: '100%', height: 38, padding: '0 12px',
        background: 'var(--surface)', border: `1px solid ${open ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 8, color: value ? 'var(--text)' : 'var(--text-3)',
        fontSize: 13, fontFamily: 'inherit', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left',
        boxShadow: open ? '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)' : 'none',
        transition: 'border-color 120ms, box-shadow 120ms',
      }}>
        {current && current.flag && <span style={{ fontSize: 14 }}>{current.flag}</span>}
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value || placeholder || '—'}</span>
        <Icon name={open ? 'chevron-up' : 'chevron-down'} size={12} style={{ color: 'var(--text-3)' }}/>
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 10,
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 8, padding: 4,
          boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)',
          maxHeight: 260, overflow: 'auto',
        }}>
          {options.map(o => {
            const active = o.v === value;
            return (
              <button key={o.v} onClick={() => { onChange(o.v); setOpen(false); }}
                style={{
                  width: '100%', padding: '8px 10px', border: 'none', background: 'transparent',
                  color: 'var(--text)', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
                  borderRadius: 6, textAlign: 'left',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                {o.flag && <span style={{ fontSize: 14 }}>{o.flag}</span>}
                <span style={{ flex: 1 }}>{o.v}</span>
                {active && <Icon name="check" size={13} style={{ color: 'var(--accent)' }}/>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ============ Checkbox ============
const Checkbox = ({ on, onChange }) => (
  <span onClick={onChange} style={{
    width: 16, height: 16, borderRadius: 4, flexShrink: 0, cursor: 'pointer',
    border: `1.5px solid ${on ? 'var(--accent)' : 'var(--text-3)'}`,
    background: on ? 'var(--accent)' : 'transparent',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    transition: 'background 120ms, border-color 120ms',
  }}>
    {on && <Icon name="check" size={11} stroke={2.8} style={{ color: '#fff' }}/>}
  </span>
);

// ============ Uploading screen ============
const UploadingScreen = ({ progress, file, type, title }) => {
  const stages = [
    { pct: 30, label: 'Uploading file' },
    { pct: 55, label: 'Transcribing audio' },
    { pct: 80, label: 'Generating summary' },
    { pct: 100, label: 'Finalizing' },
  ];
  const activeStage = stages.findIndex(s => progress < s.pct);
  return (
    <main style={{ flex: 1, overflow: 'auto', padding: '24px 32px' }}>
      <div style={{ maxWidth: 640, margin: '80px auto 0', textAlign: 'center' }}>
        <div style={{
          width: 56, height: 56, borderRadius: 28, margin: '0 auto 18px',
          background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
          color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="mic" size={24}/>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0, marginBottom: 6 }}>Processing interview</h1>
        <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 26 }}>
          {title} · {type === 'expert' ? 'Expert Interview' : type === 'weekly' ? 'Client Weekly Review' : 'General Discussion'}
        </div>
        <div style={{
          height: 6, borderRadius: 3, background: 'var(--surface-2)', overflow: 'hidden',
          marginBottom: 8, position: 'relative',
        }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
            borderRadius: 3, transition: 'width 260ms ease-out',
          }}/>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', marginBottom: 28 }}>
          <span>{Math.round(progress)}%</span>
          <span>{progress < 100 ? 'Est. ~2 min' : 'Done'}</span>
        </div>
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
          padding: 16, textAlign: 'left',
        }}>
          {stages.map((s, i) => {
            const done = progress >= s.pct;
            const active = i === activeStage;
            return (
              <div key={s.label} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 0', fontSize: 13,
                color: done ? 'var(--text-2)' : active ? 'var(--text)' : 'var(--text-3)',
              }}>
                <span style={{
                  width: 18, height: 18, borderRadius: 9,
                  background: done ? 'var(--accent)' : active ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'var(--surface-2)',
                  color: done ? '#fff' : 'var(--accent)',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {done
                    ? <Icon name="check" size={11} stroke={2.8}/>
                    : active
                      ? <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.2-8.6"/></svg>
                      : <span style={{ width: 5, height: 5, borderRadius: 3, background: 'var(--text-3)' }}/>}
                </span>
                <span style={{ flex: 1, fontWeight: active ? 550 : 450 }}>{s.label}</span>
                {active && <span style={{ fontSize: 11, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>in progress</span>}
                {done && <Icon name="check" size={12} style={{ color: 'var(--accent)' }}/>}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 16, fontSize: 11.5, color: 'var(--text-3)' }}>
          You can leave this page — we'll notify you when it's ready.
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </main>
  );
};

Object.assign(window, { UploadFlowA });
