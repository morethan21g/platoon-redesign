// Questionnaires page — list, detail, create modal
const { useState, useEffect, useRef, useMemo } = React;

// ============ LIST VIEW ============
const QuestionnairesList = ({ onOpen, onCreate, onDelete, onDuplicate }) => {
  const [search, setSearch] = useState('');
  const [includeAuto, setIncludeAuto] = useState(false);
  const [menuOpen, setMenuOpen] = useState(null);
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return window.QUESTIONNAIRES.filter(x => !q || x.name.toLowerCase().includes(q));
  }, [search, window.QUESTIONNAIRES]);

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '28px 36px 60px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, margin: '0 0 4px', letterSpacing: -0.4 }}>Questionnaires</h1>
          <p style={{ fontSize: 13, color: 'var(--text-3)', margin: 0 }}>Structured question sets used across your interviews.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--text-2)', cursor: 'pointer' }}>
            <Toggle checked={includeAuto} onChange={setIncludeAuto}/>
            Include auto-extracted
          </label>
          <Btn variant="solid" icon="plus" onClick={onCreate}>New questionnaire</Btn>
        </div>
      </div>

      {/* Search row */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        <div style={{
          flex: 1, maxWidth: 360, height: 32, borderRadius: 8,
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px',
        }}>
          <Icon name="search" size={13} style={{ color: 'var(--text-3)' }}/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Filter questionnaires"
            style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text)', fontSize: 12.5, fontFamily: 'inherit', outline: 'none' }}/>
        </div>
        <span style={{ fontSize: 12, color: 'var(--text-3)', alignSelf: 'center' }}>{filtered.length} of {window.QUESTIONNAIRES.length}</span>
      </div>

      {/* Card grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
        {filtered.map(q => (
          <QnCard key={q.id} q={q} onOpen={() => onOpen(q.id)}
            menuOpen={menuOpen === q.id} setMenuOpen={(v) => setMenuOpen(v ? q.id : null)}
            onDelete={() => onDelete(q.id)} onDuplicate={() => onDuplicate(q.id)}/>
        ))}
        <button onClick={onCreate} style={{
          minHeight: 156, borderRadius: 12, border: '1.5px dashed var(--border-strong)',
          background: 'transparent', color: 'var(--text-3)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
          cursor: 'pointer', fontFamily: 'inherit', fontSize: 13,
          transition: 'background 120ms, color 120ms, border-color 120ms',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-3)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}>
          <Icon name="plus" size={20}/>
          New questionnaire
        </button>
      </div>
    </div>
  );
};

const QnCard = ({ q, onOpen, menuOpen, setMenuOpen, onDelete, onDuplicate }) => {
  const [hover, setHover] = useState(false);
  return (
    <div onClick={onOpen}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: 16, cursor: 'pointer', position: 'relative',
        transition: 'border-color 120ms, transform 120ms, box-shadow 120ms',
        borderColor: hover ? 'var(--border-strong)' : 'var(--border)',
        boxShadow: hover ? '0 6px 20px rgba(0,0,0,0.18)' : 'none',
        transform: hover ? 'translateY(-1px)' : 'none',
      }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
          color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="file-text" size={17}/>
        </div>
        <button onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }} style={{
          width: 26, height: 26, border: 'none', background: hover || menuOpen ? 'var(--surface-2)' : 'transparent',
          color: 'var(--text-3)', borderRadius: 6, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hover || menuOpen ? 1 : 0, transition: 'opacity 120ms',
        }}>
          <Icon name="more" size={15}/>
        </button>
        {menuOpen && (
          <div onClick={e => e.stopPropagation()} style={{
            position: 'absolute', top: 44, right: 14, zIndex: 5,
            background: 'var(--surface)', border: '1px solid var(--border-strong)',
            borderRadius: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.25)', padding: 4, minWidth: 140,
          }}>
            <MenuItem icon="copy" onClick={() => { onDuplicate(); setMenuOpen(false); }}>Duplicate</MenuItem>
            <MenuItem icon="trash" tone="danger" onClick={() => { onDelete(); setMenuOpen(false); }}>Delete</MenuItem>
          </div>
        )}
      </div>
      <div style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.35, marginBottom: 10, letterSpacing: -0.1,
        display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden',
      }}>{q.name}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        <Chip>{q.categories} categories</Chip>
        <Chip>{q.questions} questions</Chip>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)', borderTop: '1px solid var(--border)', paddingTop: 10 }}>
        <span>{q.interviews.length} interview{q.interviews.length === 1 ? '' : 's'}</span>
        <span>{q.updatedAt}</span>
      </div>
    </div>
  );
};

const MenuItem = ({ icon, children, onClick, tone }) => {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8, width: '100%',
        padding: '7px 10px', borderRadius: 6, border: 'none',
        background: h ? 'var(--surface-2)' : 'transparent',
        color: tone === 'danger' ? 'var(--danger)' : 'var(--text)',
        fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer', textAlign: 'left',
      }}>
      <Icon name={icon} size={13}/>
      {children}
    </button>
  );
};

const Toggle = ({ checked, onChange }) => (
  <button onClick={() => onChange(!checked)} style={{
    width: 30, height: 18, borderRadius: 999, padding: 0, border: 'none',
    background: checked ? 'var(--accent)' : 'var(--surface-3)', position: 'relative',
    cursor: 'pointer', transition: 'background 120ms',
  }}>
    <span style={{
      position: 'absolute', top: 2, left: checked ? 14 : 2,
      width: 14, height: 14, borderRadius: '50%', background: '#fff',
      transition: 'left 140ms cubic-bezier(.2,.8,.2,1)',
    }}/>
  </button>
);

window.QuestionnairesList = QuestionnairesList;
window.QnCard = QnCard;
window.MenuItem = MenuItem;
window.Toggle = Toggle;
