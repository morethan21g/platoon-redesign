// Mobile Meeting Note — drawer (side menu) component

const MmDrawer = ({ open, onClose, theme, onToggleTheme }) => {
  const items = [
    { id: 'home',     label: 'Home',             icon: 'home' },
    { id: 'experts',  label: 'Expert Sourcing',  icon: 'users' },
    { id: 'ivs',      label: 'Interviews',       icon: 'mic',  active: true },
    { id: 'search',   label: 'Search',           icon: 'search' },
    { id: 'qt',       label: 'Question Tracker', icon: 'grid', badge: 'NEW' },
    { id: 'chat',     label: 'Chat',             icon: 'chat', badge: 'NEW' },
    { id: 'qn',       label: 'Questionnaires',   icon: 'list' },
    { id: 'rep',      label: 'Executive Report', icon: 'report', badge: 'NEW' },
    { id: 'set',      label: 'Project Settings', icon: 'gear' },
  ];
  return (
    <>
      {/* scrim */}
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, zIndex: 20,
        background: open ? 'rgba(0,0,0,0.5)' : 'transparent',
        opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 200ms ease',
      }}/>
      {/* panel */}
      <aside style={{
        position: 'absolute', top: 0, bottom: 0, right: 0, width: '86%', maxWidth: 320,
        background: 'var(--bg-2)', zIndex: 21,
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 240ms cubic-bezier(.2,.8,.2,1)',
        display: 'flex', flexDirection: 'column',
        borderLeft: '1px solid var(--border)',
        paddingTop: 54, // status bar inset
      }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '10px 18px 14px' }}>
          <MmMark/>
          <div style={{ flex: 1 }}/>
          <button onClick={onClose} style={{
            width: 36, height: 36, border: 'none', background: 'transparent',
            color: 'var(--text-2)', cursor: 'pointer', borderRadius: 8,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}><MmIcon name="close" size={20}/></button>
        </div>

        {/* Current Project */}
        <div style={{ padding: '6px 18px 14px' }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '10px 14px',
          }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500, letterSpacing: 0.2, marginBottom: 6 }}>
              Current Project
            </div>
            <div style={{
              display: 'flex', alignItems: 'center',
              background: 'var(--surface-2)', border: '1px solid var(--border)',
              borderRadius: 9, padding: '10px 12px',
            }}>
              <span style={{ fontSize: 14, fontWeight: 500, flex: 1 }}>Default</span>
              <MmIcon name="chev-d" size={16} style={{ color: 'var(--text-3)' }}/>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '4px 10px', overflow: 'auto' }}>
          {items.map(it => (
            <button key={it.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, width: '100%',
              padding: '12px 14px', borderRadius: 10, marginBottom: 2,
              border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
              background: it.active ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'transparent',
              color: it.active ? 'var(--text)' : 'var(--text-2)',
              fontSize: 15, fontWeight: it.active ? 550 : 450, letterSpacing: -0.1,
            }}>
              <MmIcon name={it.icon} size={19} stroke={it.active ? 1.9 : 1.7}/>
              <span style={{ flex: 1 }}>{it.label}</span>
              {it.badge && (
                <span style={{
                  fontSize: 9, fontWeight: 700, color: 'var(--accent)',
                  background: 'color-mix(in oklch, var(--accent) 18%, transparent)',
                  padding: '2px 6px', borderRadius: 4, letterSpacing: 0.5,
                }}>{it.badge}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer / user */}
        <div style={{
          padding: '14px 18px 24px',
          borderTop: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 16,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 600,
          }}>JW</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 500 }}>Junhee Woo</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Work</div>
          </div>
          {/* Theme toggle — sun/moon segmented switch */}
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            style={{
              position: 'relative', width: 56, height: 28, borderRadius: 14,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              cursor: 'pointer', flexShrink: 0, padding: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              transition: 'background 200ms ease, border-color 200ms ease',
            }}>
            {/* sun icon (left) */}
            <span style={{
              width: 28, height: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              color: theme === 'light' ? 'var(--bg)' : 'var(--text-3)',
              zIndex: 1, transition: 'color 200ms ease',
            }}><MmIcon name="sun" size={14}/></span>
            {/* moon icon (right) */}
            <span style={{
              width: 28, height: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              color: theme === 'dark' ? 'var(--bg)' : 'var(--text-3)',
              zIndex: 1, transition: 'color 200ms ease',
            }}><MmIcon name="moon" size={13}/></span>
            {/* sliding thumb */}
            <span style={{
              position: 'absolute', top: 2, left: theme === 'light' ? 2 : 28,
              width: 24, height: 22, borderRadius: 11,
              background: 'var(--text)',
              transition: 'left 220ms cubic-bezier(.2,.8,.2,1)',
              boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
            }}/>
          </button>
        </div>
      </aside>
    </>
  );
};

Object.assign(window, { MmDrawer });
