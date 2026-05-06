// Project Settings v2 — B-centric, detail-rich
// Builds on project-settings.jsx primitives but adds:
// - Sticky in-page anchor nav (jumps within long sub-pages)
// - Permission matrix on Team
// - Document usage indicator (cited in N answers)
// - Hypothesis trend mini-graph
// - Sourcing analytics row
// - Audit log strip on Project Details
// - Animated expand/collapse for the sidebar (just CSS — no JS state)

const SETTINGS_SUB_V2 = [
  { id: 'details', label: 'Project Details', icon: 'info' },
  { id: 'team', label: 'Team Members', icon: 'users' },
  { id: 'hypotheses', label: 'Key Hypotheses', icon: 'sparkles' },
  { id: 'documents', label: 'Documents', icon: 'file-text' },
  { id: 'sourcing', label: 'Sourcing', icon: 'share' },
  { id: 'archive', label: 'Archive', icon: 'folder', danger: true },
];

const PH_NAV_V2 = [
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

// ============ Sidebar (B-style, refined) ============
const PHSidebarB = ({ activeSub = 'details', expanded = true }) => (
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
      {PH_NAV_V2.map(item => {
        const isSettings = item.id === 'project-settings';
        const isActive = isSettings;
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
              {isSettings && (
                <Icon name={expanded ? 'chevron-down' : 'chevron-right'} size={11}/>
              )}
            </div>
            {isSettings && expanded && (
              <div style={{
                paddingLeft: 22, marginBottom: 8, marginTop: 2,
                marginLeft: 17,
                borderLeft: '1px solid var(--border)',
              }}>
                {SETTINGS_SUB_V2.map(sub => {
                  const subActive = sub.id === activeSub;
                  return (
                    <div key={sub.id} style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '6px 10px', borderRadius: 6, cursor: 'pointer',
                      fontSize: 12.5, marginBottom: 1,
                      background: subActive ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'transparent',
                      color: subActive
                        ? 'var(--accent)'
                        : sub.danger ? 'var(--danger)' : 'var(--text-2)',
                      fontWeight: subActive ? 550 : 400,
                      opacity: sub.danger && !subActive ? 0.78 : 1,
                    }}>
                      <span>{sub.label}</span>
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

// ============ Settings Header v2 — richer breadcrumb ============
const SettingsHeaderV2 = ({ activeSub }) => {
  const sub = SETTINGS_SUB_V2.find(s => s.id === activeSub);
  return (
    <div style={{
      padding: '14px 32px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--surface)',
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{
        fontSize: 12.5, color: 'var(--text-3)', display: 'flex',
        alignItems: 'center', gap: 6,
      }}>
        <span style={{ cursor: 'pointer' }}>Project Meridian</span>
        <Icon name="chevron-right" size={11}/>
        <span style={{ cursor: 'pointer' }}>Settings</span>
        <Icon name="chevron-right" size={11}/>
        <span style={{ color: 'var(--text-2)' }}>{sub?.label}</span>
      </div>
      <div style={{ flex: 1 }}/>
      <div style={{
        fontSize: 11.5, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 6,
        padding: '4px 10px', borderRadius: 6, background: 'var(--surface-2)',
        border: '1px solid var(--border)',
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: 3, background: 'var(--success)',
        }}/>
        Auto-saved · just now
      </div>
      <Btn size="sm" variant="ghost" icon="clock" title="View change history"/>
    </div>
  );
};

// ============ Anchor nav inside content (right rail, optional) ============
const AnchorNav = ({ items, active }) => (
  <aside style={{
    position: 'sticky', top: 0, alignSelf: 'flex-start',
    width: 180, paddingTop: 8, paddingLeft: 16,
    flexShrink: 0,
  }}>
    <div style={{
      fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)',
      letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8,
      paddingLeft: 10,
    }}>On this page</div>
    {items.map(item => {
      const isActive = item.id === active;
      return (
        <div key={item.id} style={{
          padding: '5px 10px', borderRadius: 5,
          fontSize: 12.5, cursor: 'pointer',
          color: isActive ? 'var(--text)' : 'var(--text-3)',
          fontWeight: isActive ? 550 : 400,
          borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
          marginBottom: 1,
        }}>
          {item.label}
        </div>
      );
    })}
  </aside>
);

// ============ Page: Project Details v2 ============
const PageDetailsV2 = () => (
  <>
    <div id="anchor-info"/>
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
          borderRadius: 7, fontSize: 13, color: 'var(--text)',
          justifyContent: 'space-between',
        }}>
          <span>Market entry</span>
          <Icon name="chevron-down" size={13}/>
        </div>
      </FieldRow>
    </SettingSection>

    <div id="anchor-timeline"/>
    <SettingSection title="Timeline"
      subtitle="The active engagement window. Questions, hypotheses and reports are scoped to it."
      action={<Btn size="sm" variant="subtle" icon="calendar">Edit dates</Btn>}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12,
      }}>
        <div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase' }}>Start</div>
          <div style={{ fontSize: 14, fontWeight: 550, fontVariantNumeric: 'tabular-nums', marginTop: 2 }}>May 5, 2026</div>
        </div>
        <Icon name="arrow-right" size={14} stroke={1.4}/>
        <div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase' }}>End</div>
          <div style={{ fontSize: 14, fontWeight: 550, fontVariantNumeric: 'tabular-nums', marginTop: 2 }}>Jun 30, 2026</div>
        </div>
        <div style={{ flex: 1 }}/>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase' }}>Week</div>
          <div style={{ fontSize: 14, fontWeight: 600, fontVariantNumeric: 'tabular-nums', marginTop: 2 }}>
            4 <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>/ 8</span>
          </div>
        </div>
      </div>
      {/* timeline track */}
      <div style={{ height: 8, borderRadius: 4, background: 'var(--surface-3)', overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '50%',
          background: 'linear-gradient(90deg, var(--accent), var(--accent-2))', borderRadius: 4 }}/>
        {[1,2,3,4,5,6,7].map(w => (
          <div key={w} style={{
            position: 'absolute', left: `${(w/8)*100}%`, top: 0, bottom: 0, width: 1,
            background: 'var(--bg)', opacity: 0.6,
          }}/>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>
        <span>W1</span><span>W2</span><span>W3</span>
        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>W4 · today</span>
        <span>W5</span><span>W6</span><span>W7</span><span>W8</span>
      </div>
    </SettingSection>

    <div id="anchor-defaults"/>
    <SettingSection title="Workspace defaults"
      subtitle="Applied to new interviews and analyses created in this project.">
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
      <FieldRow label="Speaker label hints" layout="inline"
        hint="Comma-separated names. Helps the system identify speakers automatically.">
        <TextField value="우준희, 김주원, 이상훈"/>
      </FieldRow>
    </SettingSection>

    <div id="anchor-history"/>
    <SettingSection title="Recent activity" subtitle="Last 5 changes to this project's settings.">
      {[
        { who: '우준희', what: 'updated the project type to Market entry', when: 'Today, 2:14 PM' },
        { who: '김주원', what: 'invited mj.park@platoon.io as Viewer', when: 'Yesterday' },
        { who: '우준희', what: 'enabled cross-project deduplication for sourcing', when: '3 days ago' },
        { who: '이상훈', what: 'added hypothesis "D2C 화주 라스트마일 협상력"', when: 'Last week' },
      ].map((e, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '10px 0',
          borderBottom: i === 3 ? 'none' : '1px solid var(--border)',
        }}>
          <Avatar name={e.who} initials={e.who.slice(0,2)} size={26}/>
          <div style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>
            <span style={{ color: 'var(--text)', fontWeight: 500 }}>{e.who}</span> {e.what}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{e.when}</div>
        </div>
      ))}
    </SettingSection>
  </>
);

// ============ Page: Team v2 (with permission matrix) ============
const PageTeamV2 = () => {
  const allMembers = [
    { name: 'junhee woo', email: 'junhee@platoon.io', role: 'Owner', you: true, initials: 'JW', last: 'Active now' },
    { name: '김주원', email: 'jw.kim@platoon.io', role: 'Editor', initials: 'JK', last: '2h ago' },
    { name: '이상훈', email: 'sh.lee@platoon.io', role: 'Editor', initials: 'SL', last: 'Yesterday' },
    { name: '박민지', email: 'mj.park@platoon.io', role: 'Viewer', initials: 'MP', last: '4 days ago' },
  ];
  const PERMS = [
    { label: 'View interviews & reports',   o: true, e: true, v: true },
    { label: 'Edit hypotheses & questions', o: true, e: true, v: false },
    { label: 'Upload documents',            o: true, e: true, v: false },
    { label: 'Source & contact experts',    o: true, e: true, v: false },
    { label: 'Invite team members',         o: true, e: false, v: false },
    { label: 'Manage settings & archive',   o: true, e: false, v: false },
  ];
  return (
    <>
      <div id="anchor-team-list"/>
      <SettingSection title={`Team Members · ${allMembers.length}`}
        subtitle="Owners can manage settings; Editors can run interviews and edit reports; Viewers have read-only access."
        action={<Toggle on={true} label="Notify on new uploads"/>}>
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
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
                  {m.email} · <span>{m.last}</span>
                </div>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 12.5,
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

      <div id="anchor-perms"/>
      <SettingSection title="Permissions"
        subtitle="What each role can and can't do in this project.">
        <div style={{
          border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden',
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 80px 80px 80px',
            background: 'var(--surface-2)',
            fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
            letterSpacing: 0.5, textTransform: 'uppercase',
          }}>
            <div style={{ padding: '10px 14px' }}>Capability</div>
            <div style={{ padding: '10px 14px', textAlign: 'center' }}>Owner</div>
            <div style={{ padding: '10px 14px', textAlign: 'center' }}>Editor</div>
            <div style={{ padding: '10px 14px', textAlign: 'center' }}>Viewer</div>
          </div>
          {PERMS.map((p, i) => {
            const cell = (val) => (
              <div style={{
                padding: '10px 14px', textAlign: 'center',
                color: val ? 'var(--success)' : 'var(--text-3)',
              }}>
                {val
                  ? <Icon name="check" size={15}/>
                  : <span style={{ opacity: 0.4, fontSize: 13 }}>—</span>}
              </div>
            );
            return (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '1fr 80px 80px 80px',
                fontSize: 13, color: 'var(--text-2)',
                borderTop: '1px solid var(--border)',
              }}>
                <div style={{ padding: '10px 14px' }}>{p.label}</div>
                {cell(p.o)}{cell(p.e)}{cell(p.v)}
              </div>
            );
          })}
        </div>
      </SettingSection>

      <div id="anchor-pending"/>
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

// ============ Page: Hypotheses v2 (with trend mini bars) ============
const PageHypothesesV2 = () => {
  const hyps = [
    {
      text: '한국 물류 시장의 진짜 수익 구간은 미들마일이다.',
      confidence: 'High', interviews: 6, total: 8,
      trend: [40, 50, 55, 65, 70, 78, 84],
      delta: '+18 this week',
    },
    {
      text: '라스트마일 단독 진출 시 3년 내 손실 전환된다.',
      confidence: 'Medium', interviews: 4, total: 8,
      trend: [50, 55, 52, 50, 48, 52, 56],
      delta: 'Stable',
    },
    {
      text: 'D2C 비중이 높은 화주는 라스트마일 협상력이 강하다.',
      confidence: 'Low', interviews: 2, total: 8,
      trend: [30, 30, 30, 32, 30, 28, 30],
      delta: 'Needs more data',
    },
  ];
  const conf = {
    High: { c: 'var(--success)', bg: 'color-mix(in oklch, oklch(72% 0.14 150) 16%, transparent)' },
    Medium: { c: 'var(--warning)', bg: 'color-mix(in oklch, oklch(78% 0.14 70) 16%, transparent)' },
    Low: { c: 'var(--text-3)', bg: 'var(--surface-2)' },
  };
  return (
    <SettingSection title="Key hypotheses"
      subtitle="Beliefs you're testing. Each tracks evidence as new interviews come in."
      action={<Btn size="sm" variant="subtle" icon="plus">Add hypothesis</Btn>}>
      {hyps.map((h, i) => (
        <div key={i} style={{
          padding: '16px 0',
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
              display: 'flex', alignItems: 'center', gap: 10,
              fontSize: 11.5, color: 'var(--text-3)', marginTop: 10,
            }}>
              <span style={{
                color: conf[h.confidence].c, fontWeight: 600,
                background: conf[h.confidence].bg,
                padding: '2px 8px', borderRadius: 4,
                letterSpacing: 0.3, textTransform: 'uppercase', fontSize: 10.5,
              }}>{h.confidence}</span>
              <span>{h.interviews} / {h.total} interviews</span>
              <span>·</span>
              <span style={{ color: conf[h.confidence].c }}>{h.delta}</span>
            </div>
          </div>
          {/* trend sparkbars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 32, marginRight: 4 }}>
            {h.trend.map((v, j) => (
              <div key={j} style={{
                width: 5, height: `${v * 0.32}px`,
                background: conf[h.confidence].c,
                opacity: 0.3 + (j / h.trend.length) * 0.7,
                borderRadius: 1,
              }}/>
            ))}
          </div>
          <Btn size="sm" variant="ghost" icon="edit"/>
          <Btn size="sm" variant="ghost" icon="more"/>
        </div>
      ))}
    </SettingSection>
  );
};

// ============ Page: Documents v2 (with citation indicator) ============
const PageDocumentsV2 = () => {
  const docs = [
    { name: 'Logistics_Co_Brief.pdf', size: '2.4 MB', uploaded: 'Mar 12', cited: 12, by: '우준희' },
    { name: 'Korea_Market_Sizing_v2.xlsx', size: '480 KB', uploaded: 'Mar 18', cited: 7, by: '김주원' },
    { name: 'Competitor_Landscape.pptx', size: '6.1 MB', uploaded: 'Apr 02', cited: 4, by: '이상훈' },
    { name: 'Initial_Hypotheses_doc.docx', size: '120 KB', uploaded: 'Mar 12', cited: 0, by: '우준희' },
  ];
  return (
    <>
      <SettingSection title="Project documents"
        subtitle="Reference materials. The system uses these to inform synthesis and search; the citation count shows how often each is referenced in answers."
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
                  {d.size} · Uploaded {d.uploaded} by {d.by}
                </div>
              </div>
              <div style={{
                fontSize: 11.5,
                padding: '4px 10px', borderRadius: 12,
                background: d.cited > 0 ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : 'var(--surface-2)',
                color: d.cited > 0 ? 'var(--accent)' : 'var(--text-3)',
                fontWeight: 550,
                border: '1px solid var(--border)',
              }}>
                {d.cited > 0 ? `Cited in ${d.cited} answers` : 'Not yet cited'}
              </div>
              <Btn size="sm" variant="ghost" icon="download"/>
              <Btn size="sm" variant="ghost" icon="more"/>
            </div>
          ))}
        </div>
      </SettingSection>

      <SettingSection title="Indexing & retention"
        subtitle="How the system processes documents and how long they're kept.">
        <FieldRow label="Index for search & synthesis" layout="inline"
          hint="Indexed documents can be cited by answers and surfaced in chat.">
          <Toggle on={true}/>
        </FieldRow>
        <FieldRow label="Retention" layout="inline"
          hint="Documents are deleted on this schedule unless project is archived.">
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            height: 34, padding: '0 12px',
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            borderRadius: 7, fontSize: 13, color: 'var(--text)',
            justifyContent: 'space-between',
          }}>
            <span>1 year after project ends</span>
            <Icon name="chevron-down" size={13}/>
          </div>
        </FieldRow>
      </SettingSection>
    </>
  );
};

// ============ Page: Sourcing v2 (with analytics row) ============
const PageSourcingV2 = () => (
  <>
    <SettingSection title="Outreach this week"
      subtitle="Live counts for the current sourcing window. Resets every Monday.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {[
          { label: 'Sent', n: 32, of: 50, c: 'var(--text)' },
          { label: 'Replied', n: 14, c: 'var(--success)' },
          { label: 'Scheduled', n: 6, c: 'var(--accent)' },
          { label: 'Declined', n: 5, c: 'var(--danger)' },
        ].map(s => (
          <div key={s.label} style={{
            padding: 14, borderRadius: 9,
            background: 'var(--surface-2)', border: '1px solid var(--border)',
          }}>
            <div style={{
              fontSize: 11, color: 'var(--text-3)',
              letterSpacing: 0.3, textTransform: 'uppercase', fontWeight: 600,
            }}>{s.label}</div>
            <div style={{
              fontSize: 24, fontWeight: 600, color: s.c, marginTop: 4,
              fontVariantNumeric: 'tabular-nums', letterSpacing: -0.5,
            }}>
              {s.n}{s.of && <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 400 }}> / {s.of}</span>}
            </div>
          </div>
        ))}
      </div>
    </SettingSection>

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
      <FieldRow label="Auto-pause after declines" layout="inline"
        hint="Pause outreach if more than this many consecutive declines occur.">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 80, height: 34, padding: '0 12px',
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            borderRadius: 7, fontSize: 13, display: 'flex', alignItems: 'center',
          }}>10</div>
          <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>consecutive</span>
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

// ============ Page: Archive v2 ============
const PageArchiveV2 = () => (
  <>
    <SettingSection title="Export project"
      subtitle="Download a snapshot of all interviews, transcripts, and reports for this project.">
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '4px 0',
      }}>
        <div style={{ flex: 1, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
          Includes audio, transcripts, summaries, hypotheses, and the latest report draft as a single ZIP.
        </div>
        <Btn size="md" variant="subtle" icon="download">Download export</Btn>
      </div>
    </SettingSection>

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

    <SettingSection title="Delete project" danger
      subtitle="Permanently remove this project and everything in it. This cannot be undone.">
      <div style={{
        padding: '14px 16px', borderRadius: 8,
        background: 'color-mix(in oklch, var(--danger) 12%, transparent)',
        border: '1px solid color-mix(in oklch, var(--danger) 40%, transparent)',
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <div style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>
          All interviews, transcripts, summaries, and reports will be permanently deleted after 30 days.
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
            Type the project name to confirm.
          </div>
        </div>
        <Btn size="md" variant="danger" icon="trash">Delete project</Btn>
      </div>
    </SettingSection>
  </>
);

// ============ Settings Body v2 ============
const ANCHORS = {
  details: [
    { id: 'anchor-info', label: 'Project information' },
    { id: 'anchor-timeline', label: 'Timeline' },
    { id: 'anchor-defaults', label: 'Workspace defaults' },
    { id: 'anchor-history', label: 'Recent activity' },
  ],
  team: [
    { id: 'anchor-team-list', label: 'Members' },
    { id: 'anchor-perms', label: 'Permissions' },
    { id: 'anchor-pending', label: 'Pending' },
  ],
};

const SettingsBodyV2 = ({ active }) => {
  const titles = {
    details: { t: 'Project Details', s: 'Name, client, type, timeline, and recent activity.' },
    team: { t: 'Team Members', s: 'Manage who can access this project and what they can do.' },
    hypotheses: { t: 'Key Hypotheses', s: 'Track the beliefs you\u2019re testing through this engagement.' },
    documents: { t: 'Project Documents', s: 'Reference materials available to the system and team.' },
    sourcing: { t: 'Sourcing', s: 'Rules, target profile, and outreach analytics.' },
    archive: { t: 'Archive Project', s: 'Export, archive, or delete this project.' },
  };
  const meta = titles[active];
  const Page = {
    details: PageDetailsV2,
    team: PageTeamV2,
    hypotheses: PageHypothesesV2,
    documents: PageDocumentsV2,
    sourcing: PageSourcingV2,
    archive: PageArchiveV2,
  }[active];
  const anchors = ANCHORS[active];

  return (
    <div style={{ flex: 1, display: 'flex', overflow: 'auto' }}>
      <div style={{ flex: 1, padding: '32px 40px', maxWidth: 880 }}>
        <div style={{ marginBottom: 24 }}>
          <h2 style={{
            margin: 0, fontSize: 22, fontWeight: 600,
            letterSpacing: -0.4,
          }}>{meta.t}</h2>
          <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 6 }}>{meta.s}</div>
        </div>
        <Page/>
      </div>
      {anchors && <AnchorNav items={anchors} active={anchors[0].id}/>}
    </div>
  );
};

// ============ The B-centric Settings Page ============
const ProjectSettingsPageB = ({ initialTab = 'details' }) => {
  const [active, setActive] = React.useState(initialTab);
  return (
    <div style={{
      ...phThemeDark,
      width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
      fontFeatureSettings: '"cv11", "ss01"', letterSpacing: -0.1,
    }}>
      <PHSidebarB activeSub={active}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <PHTopbar/>
        <SettingsHeaderV2 activeSub={active}/>
        <SettingsBodyV2 active={active}/>
      </div>
    </div>
  );
};

// Show the sidebar in COLLAPSED state, hover/click affordance for the chevron
const ProjectSettingsPageBCollapsed = ({ initialTab = 'details' }) => {
  return (
    <div style={{
      ...phThemeDark,
      width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
      fontFeatureSettings: '"cv11", "ss01"', letterSpacing: -0.1,
    }}>
      <PHSidebarB activeSub={initialTab} expanded={false}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <PHTopbar/>
        <SettingsHeaderV2 activeSub={initialTab}/>
        <SettingsBodyV2 active={initialTab}/>
      </div>
    </div>
  );
};

window.ProjectSettingsPageB = ProjectSettingsPageB;
window.ProjectSettingsPageBCollapsed = ProjectSettingsPageBCollapsed;
