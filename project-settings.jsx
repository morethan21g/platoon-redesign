// Project Settings — Page version (B option)
// Lives inside PHShell so the main sidebar stays visible (project context preserved).
// A secondary nav (left) + content (right) replaces the body slot.

const SETTINGS_NAV = [
  { group: 'GENERAL', items: [
    { id: 'details', label: 'Project Details', icon: 'info' },
    { id: 'team', label: 'Team Members', icon: 'users' },
  ]},
  { group: 'PROJECT', items: [
    { id: 'hypotheses', label: 'Key Hypotheses', icon: 'sparkles' },
    { id: 'documents', label: 'Project Documents', icon: 'file-text' },
    { id: 'sourcing', label: 'Sourcing', icon: 'share' },
  ]},
  { group: 'DANGER ZONE', items: [
    { id: 'archive', label: 'Archive Project', icon: 'folder' },
  ]},
];

// ============ Settings Header (replaces PHProjectStrip on settings) ============
const SettingsHeader = () => {
  const p = window.PH_PROJECT;
  return (
    <div style={{
      padding: '20px 28px 18px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--surface)',
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{
        fontSize: 12, color: 'var(--text-3)', display: 'flex',
        alignItems: 'center', gap: 6,
      }}>
        <span style={{ cursor: 'pointer' }}>{p.name}</span>
        <Icon name="chevron-right" size={11}/>
        <span style={{ color: 'var(--text-2)' }}>Settings</span>
      </div>
      <div style={{ flex: 1 }}/>
      <div style={{
        fontSize: 11, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 6,
        padding: '4px 8px', borderRadius: 6, background: 'var(--surface-2)',
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: 3, background: 'var(--success)',
        }}/>
        Auto-saved · just now
      </div>
    </div>
  );
};

// ============ Secondary Nav (left rail inside settings) ============
const SettingsNav = ({ active, onChange }) => (
  <aside style={{
    width: 240, flexShrink: 0,
    borderRight: '1px solid var(--border)',
    padding: '22px 14px',
    overflow: 'auto',
  }}>
    <div style={{
      fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
      letterSpacing: 0.5, textTransform: 'uppercase',
      padding: '0 8px 10px',
    }}>Project Settings</div>
    {SETTINGS_NAV.map(group => (
      <div key={group.group} style={{ marginBottom: 18 }}>
        <div style={{
          fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)',
          letterSpacing: 0.5, textTransform: 'uppercase',
          padding: '0 10px 6px',
        }}>{group.group}</div>
        {group.items.map(item => {
          const isActive = item.id === active;
          const isDanger = group.group === 'DANGER ZONE';
          return (
            <div key={item.id}
              onClick={() => onChange?.(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px', borderRadius: 7, cursor: 'pointer',
                marginBottom: 1,
                background: isActive ? 'color-mix(in oklch, var(--accent) 16%, transparent)' : 'transparent',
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
  </aside>
);

// ============ Field building blocks ============
const SettingSection = ({ title, subtitle, action, children, danger = false }) => (
  <section style={{
    border: '1px solid var(--border)',
    borderRadius: 12,
    background: 'var(--surface)',
    marginBottom: 18,
    overflow: 'hidden',
  }}>
    <header style={{
      padding: '16px 20px',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'baseline', gap: 12,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 style={{
          margin: 0, fontSize: 14, fontWeight: 600,
          letterSpacing: -0.1,
          color: danger ? 'var(--danger)' : 'var(--text)',
        }}>{title}</h3>
        {subtitle && (
          <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4, lineHeight: 1.45 }}>{subtitle}</div>
        )}
      </div>
      {action}
    </header>
    <div style={{ padding: '18px 20px' }}>
      {children}
    </div>
  </section>
);

const FieldRow = ({ label, hint, children, layout = 'stacked' }) => (
  <div style={{
    display: layout === 'inline' ? 'grid' : 'block',
    gridTemplateColumns: layout === 'inline' ? '180px 1fr' : undefined,
    gap: layout === 'inline' ? 24 : 6,
    paddingBottom: 16,
    marginBottom: 16,
    borderBottom: '1px solid var(--border)',
  }}>
    <div>
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{label}</div>
      {hint && <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4, lineHeight: 1.45 }}>{hint}</div>}
    </div>
    <div>{children}</div>
  </div>
);

const TextField = ({ value, placeholder, readOnly = false, multiline = false }) => {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <Tag
      defaultValue={value}
      placeholder={placeholder}
      readOnly={readOnly}
      rows={multiline ? 3 : undefined}
      style={{
        width: '100%',
        padding: multiline ? '10px 12px' : '0 12px',
        height: multiline ? 'auto' : 34,
        fontSize: 13,
        fontFamily: 'inherit',
        color: 'var(--text)',
        background: 'var(--surface-2)',
        border: '1px solid var(--border)',
        borderRadius: 7,
        outline: 'none',
        boxSizing: 'border-box',
        resize: multiline ? 'vertical' : 'none',
      }}/>
  );
};

const Toggle = ({ on = false, label }) => (
  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
    <span style={{
      width: 32, height: 18, borderRadius: 10, padding: 2,
      background: on ? 'var(--accent)' : 'var(--surface-3)',
      display: 'flex', alignItems: 'center',
      justifyContent: on ? 'flex-end' : 'flex-start',
      transition: 'all 120ms ease',
    }}>
      <span style={{
        width: 14, height: 14, borderRadius: 7, background: '#fff',
      }}/>
    </span>
    {label && <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{label}</span>}
  </label>
);

// ============ Page: Project Details ============
const PageDetails = () => (
  <>
    <SettingSection title="Project information" subtitle="Basic project metadata. Visible to everyone on the team.">
      <FieldRow label="Project name" layout="inline">
        <TextField value="Project Meridian"/>
      </FieldRow>
      <FieldRow label="Client" layout="inline" hint="Used in exports and report headers.">
        <TextField value="Logistics Co."/>
      </FieldRow>
      <FieldRow label="Stream" layout="inline">
        <TextField value="Korea Market Entry"/>
      </FieldRow>
      <FieldRow label="Project type" layout="inline" hint="Determines default question library and report templates.">
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          height: 34, padding: '0 12px',
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          borderRadius: 7, fontSize: 13, color: 'var(--text-2)',
          justifyContent: 'space-between',
        }}>
          <span>Market entry</span>
          <Icon name="chevron-down" size={13}/>
        </div>
      </FieldRow>
      <div style={{
        paddingTop: 4, display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>Timeline</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>Week 4 / 8 · ends Jun 30, 2026</div>
        <div style={{ flex: 1 }}/>
        <Btn size="sm" variant="subtle" icon="calendar">Edit timeline</Btn>
      </div>
    </SettingSection>

    <SettingSection title="Workspace defaults"
      subtitle="These apply to new interviews and analyses created in this project.">
      <FieldRow label="Default interview language" layout="inline">
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          height: 34, padding: '0 12px',
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          borderRadius: 7, fontSize: 13, color: 'var(--text)',
          justifyContent: 'space-between',
        }}>
          <span>Korean</span>
          <Icon name="chevron-down" size={13}/>
        </div>
      </FieldRow>
      <FieldRow label="Auto-summarize new interviews" layout="inline"
        hint="Generates a one-paragraph executive summary as soon as transcription completes.">
        <Toggle on={true}/>
      </FieldRow>
      <div style={{ paddingTop: 4 }}>
        <FieldRow label="Speaker label hints" layout="inline"
          hint="Comma-separated names. Helps the system identify speakers automatically.">
          <TextField value="우준희, 김주원, 이상훈"/>
        </FieldRow>
      </div>
    </SettingSection>
  </>
);

// ============ Page: Team Members ============
const PageTeam = () => {
  const team = window.PH_PROJECT.team;
  const allMembers = [
    { name: 'junhee woo', email: 'junhee@platoon.io', role: 'Owner', you: true, initials: 'JW' },
    { name: '김주원', email: 'jw.kim@platoon.io', role: 'Editor', initials: 'JK' },
    { name: '이상훈', email: 'sh.lee@platoon.io', role: 'Editor', initials: 'SL' },
    { name: '박민지', email: 'mj.park@platoon.io', role: 'Viewer', initials: 'MP' },
  ];
  return (
    <>
      <SettingSection title={`Team Members · ${allMembers.length}`}
        subtitle="Invite teammates to collaborate on this project. Owners can manage settings; editors can run interviews and edit reports."
        action={<Toggle on={true} label="Notifications"/>}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
          <div style={{ flex: 1 }}>
            <TextField placeholder="Enter email addresses, separated by commas"/>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', height: 34,
            padding: '0 12px', borderRadius: 7,
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            fontSize: 13, color: 'var(--text-2)', gap: 6,
          }}>
            Editor
            <Icon name="chevron-down" size={13}/>
          </div>
          <Btn size="md" variant="solid" icon="plus">Invite</Btn>
        </div>

        <div style={{ borderTop: '1px solid var(--border)' }}>
          {allMembers.map((m, i) => (
            <div key={m.email} style={{
              padding: '12px 0',
              borderBottom: i === allMembers.length - 1 ? 'none' : '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <Avatar name={m.name} initials={m.initials} size={36}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {m.name}
                  {m.you && <span style={{
                    fontSize: 10.5, color: 'var(--accent)',
                    background: 'color-mix(in oklch, var(--accent) 18%, transparent)',
                    padding: '2px 6px', borderRadius: 4, letterSpacing: 0.3,
                  }}>YOU</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{m.email}</div>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 12.5, color: 'var(--text-2)',
                padding: '5px 10px', borderRadius: 6,
                background: m.role === 'Owner' ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'var(--surface-2)',
                border: '1px solid var(--border)',
                color: m.role === 'Owner' ? 'var(--accent)' : 'var(--text-2)',
                cursor: 'pointer',
              }}>
                {m.role}
                {!m.you && <Icon name="chevron-down" size={11}/>}
              </div>
              {!m.you && <Btn size="sm" variant="ghost" icon="more"/>}
            </div>
          ))}
        </div>
      </SettingSection>

      <SettingSection title="Pending invitations · 1"
        subtitle="People who've been invited but haven't accepted yet.">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 0' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 18,
            background: 'var(--surface-2)', border: '1px dashed var(--border-strong)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-3)',
          }}>
            <Icon name="mail" size={15}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, color: 'var(--text-2)' }}>kyle.han@platoon.io</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>Invited 2 days ago · Editor</div>
          </div>
          <Btn size="sm" variant="ghost">Resend</Btn>
          <Btn size="sm" variant="ghost" icon="x"/>
        </div>
      </SettingSection>
    </>
  );
};

// ============ Page: Key Hypotheses ============
const PageHypotheses = () => {
  const hyps = [
    { text: '한국 물류 시장의 진짜 수익 구간은 미들마일이다.', confidence: 'High', interviews: 6 },
    { text: '라스트마일 단독 진출 시 3년 내 손실 전환된다.', confidence: 'Medium', interviews: 4 },
    { text: 'D2C 비중이 높은 화주는 라스트마일 협상력이 강하다.', confidence: 'Low', interviews: 2 },
  ];
  const conf = {
    High: { c: 'var(--success)', bg: 'color-mix(in oklch, oklch(72% 0.14 150) 16%, transparent)' },
    Medium: { c: 'var(--warning)', bg: 'color-mix(in oklch, oklch(78% 0.14 70) 16%, transparent)' },
    Low: { c: 'var(--text-3)', bg: 'var(--surface-2)' },
  };
  return (
    <SettingSection title="Key hypotheses"
      subtitle="What you believe going into this engagement. Each hypothesis tracks the interviews supporting or challenging it as your work progresses."
      action={<Btn size="sm" variant="subtle" icon="plus">Add hypothesis</Btn>}>
      {hyps.map((h, i) => (
        <div key={i} style={{
          padding: '14px 0',
          borderBottom: i === hyps.length - 1 ? 'none' : '1px solid var(--border)',
          display: 'flex', alignItems: 'flex-start', gap: 14,
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 13, flexShrink: 0,
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 600, color: 'var(--text-2)',
          }}>{i + 1}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, color: 'var(--text)', lineHeight: 1.5 }}>{h.text}</div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              fontSize: 11.5, color: 'var(--text-3)', marginTop: 8,
            }}>
              <span style={{
                color: conf[h.confidence].c, fontWeight: 550,
                background: conf[h.confidence].bg,
                padding: '2px 8px', borderRadius: 4,
                letterSpacing: 0.3, textTransform: 'uppercase', fontSize: 10.5,
              }}>{h.confidence} confidence</span>
              <span>·</span>
              <span>{h.interviews} interviews referenced</span>
            </div>
          </div>
          <Btn size="sm" variant="ghost" icon="edit"/>
          <Btn size="sm" variant="ghost" icon="more"/>
        </div>
      ))}
    </SettingSection>
  );
};

// ============ Page: Project Documents ============
const PageDocuments = () => {
  const docs = [
    { name: 'Logistics_Co_Brief.pdf', size: '2.4 MB', type: 'pdf', uploaded: 'Mar 12' },
    { name: 'Korea_Market_Sizing_v2.xlsx', size: '480 KB', type: 'xlsx', uploaded: 'Mar 18' },
    { name: 'Competitor_Landscape.pptx', size: '6.1 MB', type: 'pptx', uploaded: 'Apr 02' },
  ];
  return (
    <SettingSection title="Project documents"
      subtitle="Reference materials, briefs, and supporting research. The system uses these to inform its synthesis and search."
      action={<Btn size="sm" variant="subtle" icon="plus">Upload</Btn>}>
      <div style={{
        border: '1px dashed var(--border-strong)',
        borderRadius: 10,
        padding: '28px 20px',
        textAlign: 'center',
        background: 'var(--surface-2)',
        marginBottom: 18,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 18, margin: '0 auto 10px',
          background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--accent)',
        }}>
          <Icon name="download" size={16}/>
        </div>
        <div style={{ fontSize: 13.5, fontWeight: 500 }}>Drop files here, or click to browse</div>
        <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>PDF, DOC, DOCX, XLSX, PPTX · Max 100 MB</div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)' }}>
        {docs.map((d, i) => (
          <div key={d.name} style={{
            padding: '12px 0',
            borderBottom: i === docs.length - 1 ? 'none' : '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 7,
              background: 'var(--surface-2)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-2)',
            }}>
              <Icon name="file-text" size={16}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>{d.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
                {d.size} · Uploaded {d.uploaded}
              </div>
            </div>
            <Btn size="sm" variant="ghost" icon="download"/>
            <Btn size="sm" variant="ghost" icon="more"/>
          </div>
        ))}
      </div>
    </SettingSection>
  );
};

// ============ Page: Sourcing ============
const PageSourcing = () => (
  <>
    <SettingSection title="Sourcing rules"
      subtitle="Govern how Platoon sources experts for this project's interviews.">
      <FieldRow label="Unique outreach" layout="inline"
        hint="Prevent sending outreach to the same expert twice within this project.">
        <Toggle on={true}/>
      </FieldRow>
      <FieldRow label="Cross-project deduplication" layout="inline"
        hint="Skip experts who've already been contacted in any of your other active projects.">
        <Toggle on={false}/>
      </FieldRow>
      <FieldRow label="Outreach quota" layout="inline"
        hint="Maximum number of outreach messages per week.">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 80, height: 34, padding: '0 12px',
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            borderRadius: 7, fontSize: 13, display: 'flex', alignItems: 'center',
          }}>50</div>
          <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>per week</span>
        </div>
      </FieldRow>
    </SettingSection>

    <SettingSection title="Target expert profile"
      subtitle="Used to prioritize outreach and rank inbound candidates.">
      <FieldRow label="Industry" layout="inline">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {['Logistics', '3PL', 'Last-mile', 'Cross-border', 'E-commerce'].map(t => (
            <span key={t} style={{
              fontSize: 12, padding: '4px 10px', borderRadius: 14,
              background: 'var(--surface-2)', border: '1px solid var(--border)',
              color: 'var(--text-2)', display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>{t} <Icon name="x" size={10}/></span>
          ))}
          <span style={{
            fontSize: 12, padding: '4px 10px', borderRadius: 14,
            border: '1px dashed var(--border-strong)',
            color: 'var(--text-3)', cursor: 'pointer',
          }}>+ Add</span>
        </div>
      </FieldRow>
      <FieldRow label="Seniority" layout="inline">
        <div style={{ display: 'flex', gap: 8 }}>
          {['IC', 'Manager', 'Director', 'VP', 'C-suite'].map((s, i) => (
            <span key={s} style={{
              fontSize: 12, padding: '5px 12px', borderRadius: 6,
              background: i >= 2 ? 'color-mix(in oklch, var(--accent) 16%, transparent)' : 'var(--surface-2)',
              color: i >= 2 ? 'var(--accent)' : 'var(--text-2)',
              border: '1px solid var(--border)',
              cursor: 'pointer', fontWeight: i >= 2 ? 550 : 400,
            }}>{s}</span>
          ))}
        </div>
      </FieldRow>
      <FieldRow label="Geographic focus" layout="inline">
        <TextField value="South Korea, Japan, Southeast Asia"/>
      </FieldRow>
    </SettingSection>
  </>
);

// ============ Archive (Danger Zone) ============
const PageArchive = () => (
  <SettingSection title="Archive this project" danger
    subtitle="Archived projects become read-only. Interviews, reports, and documents are preserved, but no new content can be added. You can restore an archived project anytime.">
    <div style={{
      padding: '14px 16px', borderRadius: 8,
      background: 'color-mix(in oklch, var(--danger) 8%, transparent)',
      border: '1px solid color-mix(in oklch, var(--danger) 30%, transparent)',
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>
        Once archived, only owners can restore this project.
      </div>
      <Btn size="md" variant="danger" icon="folder">Archive project</Btn>
    </div>
  </SettingSection>
);

// ============ Settings Body (the right column) ============
const SettingsBody = ({ active }) => {
  const titles = {
    details: { t: 'Project Details', s: 'Name, client, type, and timeline.' },
    team: { t: 'Team Members', s: 'Manage who can access this project.' },
    hypotheses: { t: 'Key Hypotheses', s: 'Track the beliefs you’re testing through this engagement.' },
    documents: { t: 'Project Documents', s: 'Reference materials available to the system and team.' },
    sourcing: { t: 'Sourcing', s: 'Rules for sourcing experts and target profile.' },
    archive: { t: 'Archive Project', s: 'Move this project to a read-only state.' },
  };
  const meta = titles[active];
  const Page = {
    details: PageDetails,
    team: PageTeam,
    hypotheses: PageHypotheses,
    documents: PageDocuments,
    sourcing: PageSourcing,
    archive: PageArchive,
  }[active];

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '32px 40px', maxWidth: 920 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{
          margin: 0, fontSize: 22, fontWeight: 600,
          letterSpacing: -0.4,
        }}>{meta.t}</h2>
        <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 6 }}>{meta.s}</div>
      </div>
      <Page/>
    </div>
  );
};

// ============ The full Settings Page ============
// variant: 'two-column' (default) | 'expand' | 'replace'
const ProjectSettingsPage = ({ initialTab = 'details', variant = 'two-column' }) => {
  const [active, setActive] = React.useState(initialTab);

  if (variant === 'expand' || variant === 'replace') {
    const Sidebar = variant === 'expand' ? window.PHSidebarExpand : window.PHSidebarReplace;
    return (
      <div style={{
        ...phThemeDark,
        width: '100%', height: '100%', display: 'flex',
        background: 'var(--bg)', color: 'var(--text)',
        fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
        fontFeatureSettings: '"cv11", "ss01"', letterSpacing: -0.1,
      }}>
        <Sidebar activeSub={active}/>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <PHTopbar/>
          <SettingsHeader/>
          <div style={{ flex: 1, overflow: 'auto', display: 'flex', justifyContent: 'flex-start' }}>
            <SettingsBody active={active}/>
          </div>
        </div>
      </div>
    );
  }

  // Two-column (variant A)
  return (
    <PHShell active="project-settings">
      <SettingsHeader/>
      <div style={{
        flex: 1, display: 'flex', minHeight: 0,
        background: 'var(--bg)',
      }}>
        <SettingsNav active={active} onChange={setActive}/>
        <SettingsBody active={active}/>
      </div>
    </PHShell>
  );
};

window.ProjectSettingsPage = ProjectSettingsPage;
