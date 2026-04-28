// Mobile — Create Project screen
// Simplified from desktop: single column, required-first, optional fields inline.

const MobileCreateProject = () => {
  const { useState, useRef } = React;
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [code, setCode] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [files, setFiles] = useState([]);
  const [members, setMembers] = useState([]);
  const [email, setEmail] = useState('');
  const [optionalOpen, setOptionalOpen] = useState(true);
  const [typeOpen, setTypeOpen] = useState(false);
  const fileInputRef = useRef(null);

  const canSubmit = name.trim().length > 0 && type.length > 0;

  const PROJECT_TYPES = [
    'Corporate Strategy', 'Commercial Due Diligence',
    'Market Entry / Expansion', 'Operational Excellence',
    'Digital Transformation', 'M&A / PMI',
    'Cost Reduction / Restructuring', 'Customer & Marketing Strategy',
    'Other',
  ];

  const Field = ({ label, required, hint, children, optional }) => (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)', letterSpacing: 0.1 }}>{label}</span>
        {required && <span style={{ fontSize: 10.5, color: 'var(--accent)', fontWeight: 500 }}>Required</span>}
        {optional && <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>Optional</span>}
      </span>
      {children}
      {hint && <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{hint}</span>}
    </label>
  );

  const inputStyle = {
    height: 44, padding: '0 14px', width: '100%',
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 10, color: 'var(--text)', fontSize: 15, fontFamily: 'inherit',
    outline: 'none', boxSizing: 'border-box',
  };

  const addEmail = () => {
    const v = email.trim();
    if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || members.includes(v)) return;
    setMembers([...members, v]); setEmail('');
  };

  return (
    <MobileApp>
      <MTopBar
        title="New project"
        leading={<MIconBtn icon="chev-l" label="Back" size={22}/>}
      />

      <div style={{ padding: '18px 16px 24px', flex: 1 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: '0 0 6px' }}>
          Start a new project
        </h1>
        <div style={{ fontSize: 13.5, color: 'var(--text-2)', marginBottom: 24, lineHeight: 1.5 }}>
          Give it a name and a type. You can fill in the rest later.
        </div>

        {/* Required block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
          <Field label="Project name" required>
            <input value={name} onChange={e => setName(e.target.value)}
              placeholder="e.g. Consumer Electronics PMI" style={inputStyle}/>
          </Field>
          <Field label="Project type" required>
            <button type="button" onClick={() => setTypeOpen(v => !v)} style={{
              ...inputStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              textAlign: 'left', cursor: 'pointer',
              color: type ? 'var(--text)' : 'var(--text-3)',
            }}>
              <span>{type || 'Select project type…'}</span>
              <MIcon name="chev-d" size={15} style={{ color: 'var(--text-3)' }}/>
            </button>
            {typeOpen && (
              <div style={{
                marginTop: 6, background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 10, maxHeight: 220, overflowY: 'auto', padding: 4,
              }}>
                {PROJECT_TYPES.map(opt => (
                  <button key={opt} onClick={() => { setType(opt); setTypeOpen(false); }} style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '10px 10px', borderRadius: 6, border: 'none',
                    background: type === opt ? 'var(--surface-2)' : 'transparent',
                    color: 'var(--text)', fontSize: 14, fontFamily: 'inherit', cursor: 'pointer',
                  }}>{opt}</button>
                ))}
              </div>
            )}
          </Field>
        </div>

        {/* Optional accordion — keeps the required flow short on a small screen */}
        <button onClick={() => setOptionalOpen(v => !v)} style={{
          width: '100%', height: 44, borderRadius: 10,
          background: 'var(--surface)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 14px', cursor: 'pointer', fontFamily: 'inherit',
          color: 'var(--text)', fontSize: 13.5, fontWeight: 500,
        }}>
          <span>More details <span style={{ color: 'var(--text-3)', fontWeight: 400, marginLeft: 4 }}>— code, timeline, docs, team</span></span>
          <MIcon name={optionalOpen ? 'chev-d' : 'chev-r'} size={15} style={{ color: 'var(--text-3)' }}/>
        </button>

        {optionalOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 16 }}>
            <Field label="Project code" optional hint="Internal reference, e.g. HZ-2025-Q2">
              <input value={code} onChange={e => setCode(e.target.value)} placeholder="HZ-2025-Q2" style={inputStyle}/>
            </Field>
            <Field label="Timeline" optional>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input type="date" value={start} onChange={e => setStart(e.target.value)} style={{ ...inputStyle, flex: 1 }}/>
                <span style={{ color: 'var(--text-3)' }}>→</span>
                <input type="date" value={end} onChange={e => setEnd(e.target.value)} style={{ ...inputStyle, flex: 1 }}/>
              </div>
            </Field>
            <Field label="Reference documents" optional hint="We'll extract key terms to help tag interviews later">
              <button type="button" onClick={() => fileInputRef.current?.click()} style={{
                padding: '14px', borderRadius: 10,
                border: '1.5px dashed var(--border-strong)',
                background: 'var(--surface-2)', color: 'var(--text)', fontFamily: 'inherit',
                display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
              }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)' }}>
                  <MIcon name="file" size={16}/>
                </div>
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Browse files</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>PDF, DOC, PPT, XLSX</div>
                </div>
              </button>
              <input ref={fileInputRef} type="file" multiple style={{ display: 'none' }}
                onChange={e => { setFiles([...files, ...[...(e.target.files || [])].map(f => ({ name: f.name }))]); e.target.value = ''; }}/>
              {files.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 6 }}>
                  {files.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12.5 }}>
                      <MIcon name="file" size={13} style={{ color: 'var(--text-3)' }}/>
                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</span>
                      <button onClick={() => setFiles(files.filter((_, idx) => idx !== i))} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', padding: 4 }}>×</button>
                    </div>
                  ))}
                </div>
              )}
            </Field>
            <Field label="Invite collaborators" optional>
              <div style={{ display: 'flex', gap: 8 }}>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addEmail(); } }}
                  placeholder="colleague@firm.com" style={{ ...inputStyle, flex: 1 }}/>
                <button onClick={addEmail} style={{
                  height: 44, padding: '0 16px', borderRadius: 10, border: '1px solid var(--border)',
                  background: 'var(--surface)', color: 'var(--text)', fontSize: 13,
                  fontFamily: 'inherit', cursor: 'pointer', fontWeight: 500,
                }}>Add</button>
              </div>
              {members.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {members.map(m => (
                    <span key={m} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      padding: '5px 8px 5px 12px', background: 'var(--surface-2)',
                      border: '1px solid var(--border)', borderRadius: 999, fontSize: 12,
                    }}>
                      {m}
                      <button onClick={() => setMembers(members.filter(x => x !== m))} style={{
                        width: 18, height: 18, borderRadius: 9, border: 'none', background: 'transparent',
                        color: 'var(--text-3)', cursor: 'pointer', fontSize: 14, lineHeight: 1,
                      }}>×</button>
                    </span>
                  ))}
                </div>
              )}
            </Field>
          </div>
        )}
      </div>

      <MDockedCTA
        label="Create project"
        disabled={!canSubmit}
        hint={!canSubmit ? 'Name and type are required' : undefined}
      />
    </MobileApp>
  );
};

Object.assign(window, { MobileCreateProject });
