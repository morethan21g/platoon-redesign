// Create Project page — two variations.
//
// Decisions after the questions round:
// - Required: Project Name, Project Type
// - Optional (live in the form): Project Code, Timeline (start~end), Reference documents
// - Removed: Key Hypotheses step
// - Entry point: full page at /projects/new
//
// Variation A — Minimal:
//   Required fields front & center. Optional block collapsed behind an "Add more details"
//   toggle. Fastest possible path to "Create project".
//
// Variation B — Structured:
//   Everything on one page, grouped into labeled sections (Basics / Timeline / Reference /
//   Team). Consulting-style thoroughness; everything visible at once.

const PROJECT_TYPES = [
  'Corporate Strategy',
  'Commercial Due Diligence',
  'Market Entry / Expansion',
  'Operational Excellence',
  'Digital Transformation',
  'M&A / PMI',
  'Organizational Design & Change Management',
  'Pricing & Revenue Management',
  'Cost Reduction / Restructuring',
  'Customer & Marketing Strategy',
  'Sustainability & ESG',
  'Other',
];

// ------------------------------------------------------------------
// Small shared building blocks scoped to the create-project screens
// ------------------------------------------------------------------

// Labeled field wrapper — label + optional hint + children
const Field = ({ label, required, hint, children, tone }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <span style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
      <span style={{
        fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)', letterSpacing: 0.1,
      }}>{label}</span>
      {required && <span style={{ fontSize: 10.5, color: 'var(--accent)', fontWeight: 500 }}>Required</span>}
      {tone === 'optional' && !required && (
        <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>Optional</span>
      )}
    </span>
    {children}
    {hint && <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{hint}</span>}
  </label>
);

// Plain text input styled against the tokens
const TextInput = React.forwardRef(function TextInput({ style, invalid, ...rest }, ref) {
  const [focus, setFocus] = React.useState(false);
  return (
    <input
      ref={ref}
      {...rest}
      onFocus={e => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
      onBlur={e => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
      style={{
        height: 38, padding: '0 12px',
        background: 'var(--surface-2)',
        border: `1px solid ${invalid ? 'var(--danger)' : (focus ? 'var(--accent)' : 'var(--border)')}`,
        borderRadius: 8,
        color: 'var(--text)',
        fontSize: 13.5, fontFamily: 'inherit',
        outline: 'none',
        transition: 'border-color 140ms ease',
        ...style,
      }}
    />
  );
});

// Custom dropdown — behaves nicer than native <select> against tokens
const Select = ({ value, onChange, placeholder, options }) => {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const onDoc = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        style={{
          width: '100%', height: 38, padding: '0 12px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--surface-2)',
          border: `1px solid ${open ? 'var(--accent)' : 'var(--border)'}`,
          borderRadius: 8,
          color: value ? 'var(--text)' : 'var(--text-3)',
          fontSize: 13.5, fontFamily: 'inherit',
          cursor: 'pointer', textAlign: 'left',
          transition: 'border-color 140ms ease',
        }}
      >
        <span>{value || placeholder}</span>
        <Icon name="chevron-down" size={14}/>
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          boxShadow: '0 8px 24px color-mix(in oklch, black 30%, transparent)',
          maxHeight: 260, overflowY: 'auto',
          zIndex: 20, padding: 4,
        }}>
          {options.map(opt => (
            <button
              key={opt}
              type="button"
              onClick={() => { onChange(opt); setOpen(false); }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '8px 10px', borderRadius: 6,
                background: value === opt ? 'var(--surface-2)' : 'transparent',
                border: 'none', color: 'var(--text)',
                fontSize: 13, fontFamily: 'inherit',
                cursor: 'pointer',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Compact date input — stays close to tokens
const DateInput = ({ value, onChange, placeholder }) => (
  <input
    type="date"
    value={value || ''}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
    style={{
      height: 38, padding: '0 12px',
      background: 'var(--surface-2)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      color: value ? 'var(--text)' : 'var(--text-3)',
      fontSize: 13.5, fontFamily: 'inherit',
      outline: 'none',
      colorScheme: 'dark',
    }}
  />
);

// Small reference-docs drop zone — compact version of home page upload
const RefDocsDrop = ({ files, onAdd, onRemove }) => {
  const [hover, setHover] = React.useState(false);
  const inputRef = React.useRef(null);
  return (
    <div>
      <div
        onDragOver={e => { e.preventDefault(); setHover(true); }}
        onDragLeave={() => setHover(false)}
        onDrop={e => {
          e.preventDefault(); setHover(false);
          const dropped = [...e.dataTransfer.files].map(f => ({ name: f.name, size: f.size }));
          onAdd(dropped);
        }}
        onClick={() => inputRef.current?.click()}
        style={{
          border: `1.5px dashed ${hover ? 'var(--accent)' : 'var(--border-strong)'}`,
          background: hover ? 'var(--accent-soft)' : 'var(--surface-2)',
          borderRadius: 10, padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
          cursor: 'pointer', transition: 'border-color 160ms ease, background 160ms ease',
        }}
      >
        <div style={{
          width: 30, height: 30, borderRadius: 8,
          background: 'var(--surface-3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: hover ? 'var(--accent)' : 'var(--text-2)',
        }}>
          <Icon name="file-text" size={15}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>
            Drop files here or click to browse
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>
            Proposals, kickoff decks, prior research · PDF, DOC, PPT, XLSX
          </div>
        </div>
        <input
          ref={inputRef} type="file" multiple
          style={{ display: 'none' }}
          onChange={e => {
            const picked = [...(e.target.files || [])].map(f => ({ name: f.name, size: f.size }));
            onAdd(picked);
            e.target.value = '';
          }}
        />
      </div>
      {files.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 8 }}>
          {files.map((f, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '6px 10px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              fontSize: 12.5,
            }}>
              <Icon name="file-text" size={13} className="" style={{ color: 'var(--text-3)' }}/>
              <span style={{ flex: 1, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {f.name}
              </span>
              <button
                type="button"
                onClick={() => onRemove(i)}
                style={{
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'var(--text-3)', padding: 4,
                }}
                title="Remove"
              >×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Small compact team invite — chips for added emails, single input
const TeamInvite = ({ members, onAdd, onRemove }) => {
  const [email, setEmail] = React.useState('');
  const add = () => {
    const v = email.trim();
    if (!v) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return;
    if (members.includes(v)) return;
    onAdd(v);
    setEmail('');
  };
  return (
    <div>
      <div style={{ display: 'flex', gap: 8 }}>
        <TextInput
          type="email"
          placeholder="colleague@firm.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
          style={{ flex: 1 }}
        />
        <button
          type="button"
          onClick={add}
          style={{
            height: 38, padding: '0 14px',
            background: 'var(--surface-2)', color: 'var(--text)',
            border: '1px solid var(--border)', borderRadius: 8,
            fontSize: 12.5, fontFamily: 'inherit', cursor: 'pointer',
          }}
        >Add</button>
      </div>
      {members.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
          {members.map(m => (
            <span key={m} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 6px 4px 10px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: 999,
              fontSize: 12,
            }}>
              {m}
              <button
                type="button"
                onClick={() => onRemove(m)}
                style={{
                  width: 18, height: 18, borderRadius: 9,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  background: 'transparent', color: 'var(--text-3)',
                  border: 'none', cursor: 'pointer', fontSize: 14, lineHeight: 1,
                }}
              >×</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// ------------------------------------------------------------------
// Shell chrome shared by both variations — header + canvas
// ------------------------------------------------------------------
const CreateProjectShell = ({ children, theme = 'dark' }) => {
  const tokens = theme === 'light' ? L1_TOKENS_LIGHT : L1_TOKENS_DARK;
  return (
    <div style={{
      ...tokens,
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
      fontFeatureSettings: '"cv11", "ss01"',
      letterSpacing: -0.1,
      width: '100%', minHeight: 920, display: 'flex', flexDirection: 'column',
    }}>
      <header style={{
        height: 56, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 16,
        borderBottom: '1px solid var(--border)', flexShrink: 0,
      }}>
        <PlatoonMark size={20}/>
        <div style={{
          width: 360, height: 30, borderRadius: 8, background: 'var(--surface-2)',
          border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8,
          padding: '0 10px', color: 'var(--text-3)', fontSize: 12.5,
        }}>
          <Icon name="search" size={13}/>
          <span style={{ flex: 1 }}>Search interviews, projects, keywords</span>
          <span style={{ fontSize: 10.5, fontFamily: 'ui-monospace, monospace' }}>⌘K</span>
        </div>
        <div style={{ flex: 1 }}/>
        <Btn variant="ghost" size="md" icon="gear"/>
        <div style={{
          width: 28, height: 28, borderRadius: 14,
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 600,
        }}>JW</div>
      </header>
      {children}
    </div>
  );
};

// Breadcrumb back to home
const Breadcrumb = () => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 6,
    fontSize: 12.5, color: 'var(--text-3)', marginBottom: 18,
  }}>
    <a href="#" style={{ color: 'var(--text-3)', textDecoration: 'none' }}>Projects</a>
    <Icon name="chevron-right" size={12}/>
    <span style={{ color: 'var(--text-2)' }}>New project</span>
  </div>
);

// Sticky footer action bar
const FooterActions = ({ canSubmit, onCancel, onSubmit }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 20, marginTop: 28,
    borderTop: '1px solid var(--border)',
  }}>
    <button
      type="button"
      onClick={onCancel}
      style={{
        background: 'transparent', border: 'none',
        color: 'var(--text-2)', fontSize: 13, fontFamily: 'inherit',
        cursor: 'pointer', padding: '8px 4px',
        display: 'inline-flex', alignItems: 'center', gap: 6,
      }}
    >
      <Icon name="chevron-left" size={13}/>
      Cancel
    </button>
    <div style={{ display: 'flex', gap: 8 }}>
      <Btn variant="subtle" size="md">Save as draft</Btn>
      <Btn variant="solid" size="md" icon="check" disabled={!canSubmit} onClick={onSubmit}>
        Create project
      </Btn>
    </div>
  </div>
);

// ==================================================================
// Variation A — MINIMAL
//   Name + Type in big rhythm; everything else collapsed
// ==================================================================
const CreateProjectA = () => {
  const [name, setName] = React.useState('');
  const [type, setType] = React.useState('');
  const [code, setCode] = React.useState('');
  const [start, setStart] = React.useState('');
  const [end, setEnd] = React.useState('');
  const [files, setFiles] = React.useState([]);
  const [members, setMembers] = React.useState([]);

  const canSubmit = name.trim().length > 0 && type.length > 0;

  return (
    <CreateProjectShell theme="dark">
      <div style={{ flex: 1, overflowY: 'auto', padding: '40px 32px 80px' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <Breadcrumb/>

          <h1 style={{
            fontSize: 28, fontWeight: 600, letterSpacing: -0.6,
            margin: '0 0 6px',
          }}>
            Start a new project
          </h1>
          <div style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 36 }}>
            Give it a name and a type. You can fill in the rest later.
          </div>

          {/* Required fields — given visual priority */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Field label="Project name" required>
              <TextInput
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Consumer Electronics PMI"
                autoFocus
              />
            </Field>
            <Field label="Project type" required>
              <Select
                value={type}
                onChange={setType}
                placeholder="Select project type…"
                options={PROJECT_TYPES}
              />
            </Field>
          </div>

          {/* Optional fields — always visible, just visually quieter */}
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Field label="Project code" tone="optional" hint="Internal reference, e.g. HZ-2025-Q2">
              <TextInput
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="HZ-2025-Q2"
                style={{ maxWidth: 240 }}
              />
            </Field>
            <Field label="Timeline" tone="optional" hint="Drives progress indicator on the home page">
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <DateInput value={start} onChange={setStart}/>
                <span style={{ color: 'var(--text-3)' }}>→</span>
                <DateInput value={end} onChange={setEnd}/>
              </div>
            </Field>
            <Field
              label="Reference documents"
              tone="optional"
              hint="We'll extract key terms to help tag interviews later"
            >
              <RefDocsDrop
                files={files}
                onAdd={fs => setFiles(cur => [...cur, ...fs])}
                onRemove={i => setFiles(cur => cur.filter((_, idx) => idx !== i))}
              />
            </Field>
            <Field
              label="Invite collaborators"
              tone="optional"
              hint="They'll get a project invite by email. You can manage access anytime."
            >
              <TeamInvite
                members={members}
                onAdd={m => setMembers(cur => [...cur, m])}
                onRemove={m => setMembers(cur => cur.filter(x => x !== m))}
              />
            </Field>
          </div>

          <FooterActions canSubmit={canSubmit}/>
        </div>
      </div>
    </CreateProjectShell>
  );
};

// ==================================================================
// Variation B — STRUCTURED
//   Section-based, everything visible
// ==================================================================
const Section = ({ title, description, children, optional }) => (
  <section style={{
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: '22px 24px',
  }}>
    <header style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0, letterSpacing: -0.2 }}>{title}</h3>
        {optional && (
          <span style={{ fontSize: 11, color: 'var(--text-3)' }}>Optional</span>
        )}
      </div>
      {description && (
        <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>{description}</div>
      )}
    </header>
    {children}
  </section>
);

const CreateProjectB = () => {
  const [name, setName] = React.useState('');
  const [type, setType] = React.useState('');
  const [code, setCode] = React.useState('');
  const [start, setStart] = React.useState('');
  const [end, setEnd] = React.useState('');
  const [files, setFiles] = React.useState([]);
  const [members, setMembers] = React.useState([]);

  const canSubmit = name.trim().length > 0 && type.length > 0;

  return (
    <CreateProjectShell theme="dark">
      <div style={{ flex: 1, overflowY: 'auto', padding: '40px 32px 80px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <Breadcrumb/>

          <h1 style={{
            fontSize: 26, fontWeight: 600, letterSpacing: -0.5,
            margin: '0 0 6px',
          }}>
            New project
          </h1>
          <div style={{ fontSize: 13.5, color: 'var(--text-2)', marginBottom: 28 }}>
            Set up the basics now — the rest can be adjusted from project settings later.
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Basics */}
            <Section
              title="Basics"
              description="Name and type are how this project shows up across Platoon."
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <Field label="Project name" required>
                  <TextInput
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Consumer Electronics PMI"
                    autoFocus
                  />
                </Field>
                <Field label="Project type" required>
                  <Select
                    value={type}
                    onChange={setType}
                    placeholder="Select…"
                    options={PROJECT_TYPES}
                  />
                </Field>
                <Field label="Project code" tone="optional" hint="Internal reference (e.g. HZ-2025-Q2)">
                  <TextInput
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    placeholder="HZ-2025-Q2"
                  />
                </Field>
              </div>
            </Section>

            {/* Timeline */}
            <Section
              title="Timeline"
              description="Used to show progress on the home page (e.g. Week 4 of 8)."
              optional
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <Field label="Start date">
                  <DateInput value={start} onChange={setStart}/>
                </Field>
                <span style={{ alignSelf: 'flex-end', color: 'var(--text-3)', paddingBottom: 10 }}>→</span>
                <Field label="End date">
                  <DateInput value={end} onChange={setEnd}/>
                </Field>
              </div>
            </Section>

            {/* Reference documents */}
            <Section
              title="Reference documents"
              description="Proposals, kickoff decks, prior research. We'll scan them to suggest tags for interviews."
              optional
            >
              <RefDocsDrop
                files={files}
                onAdd={fs => setFiles(cur => [...cur, ...fs])}
                onRemove={i => setFiles(cur => cur.filter((_, idx) => idx !== i))}
              />
            </Section>

            {/* Team */}
            <Section
              title="Collaborators"
              description="Invite teammates who should have access from day one. You can add more later."
              optional
            >
              <TeamInvite
                members={members}
                onAdd={m => setMembers(cur => [...cur, m])}
                onRemove={m => setMembers(cur => cur.filter(x => x !== m))}
              />
            </Section>
          </div>

          <FooterActions canSubmit={canSubmit}/>
        </div>
      </div>
    </CreateProjectShell>
  );
};

Object.assign(window, { CreateProjectA, CreateProjectB });
