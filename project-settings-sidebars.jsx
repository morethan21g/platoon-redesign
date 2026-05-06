// Sidebar variants for Settings page navigation comparison
// A: two-column (existing — main sidebar + secondary sidebar)
// B: indented expand (settings sub-items render under "Project Settings" in main sidebar)
// C: replace (sidebar swaps to settings nav with back button)

// ============ Variant B: Indented Expand ============
// Inline replacement for PHSidebar that expands sub-items under the active "Project Settings" row.

const SETTINGS_SUB = [
  { id: 'details', label: 'Project Details' },
  { id: 'team', label: 'Team Members' },
  { id: 'hypotheses', label: 'Key Hypotheses' },
  { id: 'documents', label: 'Documents' },
  { id: 'sourcing', label: 'Sourcing' },
  { id: 'archive', label: 'Archive', danger: true },
];

const PH_NAV_B = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'expert-sourcing', label: 'Expert Sourcing', icon: 'users' },
  { id: 'interviews', label: 'Interviews', icon: 'mic' },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'question-tracker', label: 'Question Tracker', icon: 'grid', badge: 'NEW' },
  { id: 'chat', label: 'Chat', icon: 'chat', badge: 'NEW' },
  { id: 'questionnaires', label: 'Questionnaires', icon: 'list' },
  { id: 'executive-report', label: 'Executive Report', icon: 'report', badge: 'NEW' },
  { id: 'project-settings', label: 'Project Settings', icon: 'gear' },
];

const PHSidebarExpand = ({ activeSub = 'details' }) => (
  <aside style={{
    width: 240, flexShrink: 0, background: 'var(--sidebar)',
    borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
  }}>
    <div style={{ height: 56, display: 'flex', alignItems: 'center', padding: '0 16px', borderBottom: '1px solid var(--border)' }}>
      <PlatoonMark/>
    </div>
    <div style={{ padding: '10px 8px', borderBottom: '1px solid var(--border)' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8, width: '100%',
        padding: '7px 10px', borderRadius: 8, border: '1px solid var(--border)',
        background: 'var(--surface)', color: 'var(--text)', fontSize: 12.5, cursor: 'pointer',
        fontFamily: 'inherit',
      }}>
        <span style={{
          width: 14, height: 14, borderRadius: 3,
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          flexShrink: 0,
        }}/>
        <span style={{ flex: 1, textAlign: 'left', fontWeight: 550 }}>Meridian</span>
        <Icon name="chevron-down" size={12}/>
      </button>
    </div>
    <nav style={{ flex: 1, padding: 8, overflow: 'auto' }}>
      {PH_NAV_B.map(item => {
        const isActive = item.id === 'project-settings';
        const isSettings = item.id === 'project-settings';
        return (
          <div key={item.id}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px',
              borderRadius: 7, marginBottom: 2, cursor: 'pointer',
              background: isActive ? 'color-mix(in oklch, var(--accent) 18%, transparent)' : 'transparent',
              color: isActive ? 'var(--accent)' : 'var(--text-2)',
              fontSize: 13, fontWeight: isActive ? 550 : 450,
            }}>
              <Icon name={item.icon} size={15} stroke={isActive ? 1.9 : 1.6}/>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{
                fontSize: 9, fontWeight: 600, color: 'var(--accent)',
                background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                padding: '2px 5px', borderRadius: 4, letterSpacing: 0.3,
              }}>{item.badge}</span>}
              {isSettings && <Icon name="chevron-down" size={11}/>}
            </div>
            {isSettings && (
              <div style={{
                paddingLeft: 28, marginBottom: 6, marginTop: 2,
                borderLeft: '1px solid var(--border)',
                marginLeft: 17,
              }}>
                {SETTINGS_SUB.map(sub => {
                  const subActive = sub.id === activeSub;
                  return (
                    <div key={sub.id} style={{
                      padding: '6px 10px', borderRadius: 6, cursor: 'pointer',
                      fontSize: 12.5, marginBottom: 1,
                      background: subActive ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'transparent',
                      color: subActive
                        ? 'var(--accent)'
                        : sub.danger ? 'var(--danger)' : 'var(--text-2)',
                      fontWeight: subActive ? 550 : 400,
                      opacity: sub.danger && !subActive ? 0.75 : 1,
                    }}>
                      {sub.label}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
    <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
      <Avatar name="junhee woo" initials="JW" size={28} ring="var(--sidebar)"/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>junhee woo</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Work</div>
      </div>
    </div>
  </aside>
);

// ============ Variant C: Replace ============
const PHSidebarReplace = ({ activeSub = 'details' }) => (
  <aside style={{
    width: 240, flexShrink: 0, background: 'var(--sidebar)',
    borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
  }}>
    <div style={{ height: 56, display: 'flex', alignItems: 'center', padding: '0 12px', borderBottom: '1px solid var(--border)', gap: 4 }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 6, padding: '6px 8px',
        background: 'transparent', border: 'none', color: 'var(--text-2)',
        fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit', borderRadius: 6,
      }}>
        <Icon name="chevron-left" size={14}/>
        Back
      </button>
    </div>
    <div style={{ padding: '18px 14px 12px' }}>
      <div style={{
        fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
        letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 4,
      }}>Settings for</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          width: 18, height: 18, borderRadius: 4,
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          flexShrink: 0,
        }}/>
        <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2 }}>Project Meridian</span>
      </div>
    </div>
    <nav style={{ flex: 1, padding: 8, overflow: 'auto' }}>
      {[
        { group: 'GENERAL', items: [
          { id: 'details', label: 'Project Details', icon: 'info' },
          { id: 'team', label: 'Team Members', icon: 'users' },
        ]},
        { group: 'PROJECT', items: [
          { id: 'hypotheses', label: 'Key Hypotheses', icon: 'sparkles' },
          { id: 'documents', label: 'Project Documents', icon: 'file-text' },
          { id: 'sourcing', label: 'Sourcing', icon: 'share' },
        ]},
        { group: 'DANGER', items: [
          { id: 'archive', label: 'Archive Project', icon: 'folder' },
        ]},
      ].map(group => (
        <div key={group.group} style={{ marginBottom: 14 }}>
          <div style={{
            fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)',
            letterSpacing: 0.5, textTransform: 'uppercase',
            padding: '4px 10px',
          }}>{group.group}</div>
          {group.items.map(item => {
            const isActive = item.id === activeSub;
            const isDanger = group.group === 'DANGER';
            return (
              <div key={item.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '7px 10px', borderRadius: 7, cursor: 'pointer',
                marginBottom: 1,
                background: isActive ? 'color-mix(in oklch, var(--accent) 18%, transparent)' : 'transparent',
                color: isActive
                  ? 'var(--accent)'
                  : isDanger ? 'var(--danger)' : 'var(--text-2)',
                fontSize: 13, fontWeight: isActive ? 550 : 450,
              }}>
                <Icon name={item.icon} size={15} stroke={isActive ? 1.9 : 1.6}/>
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      ))}
    </nav>
    <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
      <Avatar name="junhee woo" initials="JW" size={28} ring="var(--sidebar)"/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>junhee woo</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Work</div>
      </div>
    </div>
  </aside>
);

window.PHSidebarExpand = PHSidebarExpand;
window.PHSidebarReplace = PHSidebarReplace;
