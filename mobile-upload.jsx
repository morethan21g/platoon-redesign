// Mobile — Upload interview flow (single screen, step picker + drop area + meta)

const MobileUpload = () => {
  const { useState } = React;
  const [mode, setMode] = useState('file'); // file | record
  const [kind, setKind] = useState('Expert Interview');
  const [project, setProject] = useState('Project Meridian');
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');

  const canSubmit = (file || mode === 'record') && title.trim();

  const labelStyle = { fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)', letterSpacing: 0.1, display: 'block', marginBottom: 6 };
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

  return (
    <MobileApp>
      <MTopBar
        title="Upload interview"
        leading={<MIconBtn icon="chev-l" label="Back" size={22}/>}
      />

      <div style={{ padding: '18px 16px 24px', flex: 1 }}>
        {/* Mode toggle */}
        <MSegment value={mode} onChange={setMode} items={[
          { id: 'file',   label: 'Upload file' },
          { id: 'record', label: 'Record now' },
        ]}/>

        {/* File drop / record area */}
        <div style={{ marginTop: 18 }}>
          {mode === 'file' && !file && (
            <label style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 10, padding: '32px 20px',
              background: 'var(--surface)',
              border: '1.5px dashed var(--border-strong)', borderRadius: 14,
              cursor: 'pointer', textAlign: 'center',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16,
                background: 'var(--accent-soft)', color: 'var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <MIcon name="audio" size={26}/>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.1 }}>Choose a file</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5, maxWidth: 260 }}>
                Audio, video, or transcript.<br/>MP3, M4A, MP4, WAV, TXT, DOCX · up to 2 GB
              </div>
              <input type="file" style={{ display: 'none' }}
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) { setFile({ name: f.name, size: f.size }); if (!title) setTitle(f.name.replace(/\.[^.]+$/, '')); }
                }}/>
            </label>
          )}

          {mode === 'file' && file && (
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 14, padding: 14,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <MIcon name="audio" size={20}/>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{(file.size / 1024 / 1024).toFixed(1)} MB · Ready to upload</div>
              </div>
              <button onClick={() => setFile(null)} style={{ width: 32, height: 32, borderRadius: 16, border: 'none', background: 'var(--surface-2)', color: 'var(--text-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MIcon name="close" size={14}/>
              </button>
            </div>
          )}

          {mode === 'record' && (
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 14, padding: '28px 20px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
            }}>
              <div style={{ display: 'flex', alignItems: 'end', gap: 3, height: 56 }}>
                {Array.from({ length: 30 }).map((_, i) => {
                  const h = 6 + Math.abs(Math.sin(i * 0.9 + 1.3)) * 44;
                  return <div key={i} style={{ width: 4, height: h, borderRadius: 2, background: 'var(--accent)', opacity: 0.3 + (i % 5) * 0.14 }}/>;
                })}
              </div>
              <button style={{
                width: 72, height: 72, borderRadius: 36, border: '3px solid var(--surface)',
                background: 'var(--danger)', cursor: 'pointer',
                boxShadow: '0 0 0 2px var(--danger), 0 6px 20px color-mix(in oklch, var(--danger) 35%, transparent)',
              }} aria-label="Start recording"/>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>Tap to start recording</div>
            </div>
          )}
        </div>

        {/* Meta */}
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={labelStyle}>Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)}
              placeholder="e.g. CSO, 글로벌 물류 플랫폼 A사" style={inputStyle}/>
          </div>
          <div>
            <label style={labelStyle}>Interview type</label>
            <select value={kind} onChange={e => setKind(e.target.value)} style={selectStyle}>
              <option>Expert Interview</option>
              <option>Client Meeting</option>
              <option>General Meeting</option>
            </select>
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
            <label style={labelStyle}>Work stream <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>· optional</span></label>
            <select style={selectStyle} defaultValue="">
              <option value="" disabled>Select work stream…</option>
              <option>Market Entry · Korea</option>
              <option>Competitor Deep Dive</option>
              <option>Customer Interviews</option>
            </select>
          </div>

          {/* Processing preview */}
          <div style={{
            marginTop: 6, padding: 14,
            background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12,
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 8 }}>
              After upload, Platoon will:
            </div>
            {[
              { i: 'sparkle', t: 'Transcribe & translate (ko → en)' },
              { i: 'sparkle', t: 'Extract key takeaways & tags' },
              { i: 'share',   t: 'Share with 3 project members' },
            ].map((x, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', fontSize: 13, color: 'var(--text-2)' }}>
                <MIcon name={x.i} size={14} style={{ color: 'var(--accent)' }}/>
                {x.t}
              </div>
            ))}
          </div>
        </div>
      </div>

      <MDockedCTA
        label={mode === 'record' ? 'Start & upload' : 'Upload interview'}
        disabled={!canSubmit}
        hint={!canSubmit ? (mode === 'file' ? 'Choose a file and add a title' : 'Add a title to continue') : undefined}
      />
    </MobileApp>
  );
};

Object.assign(window, { MobileUpload });
