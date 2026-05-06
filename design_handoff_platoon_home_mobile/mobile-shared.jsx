// ===================================================================
// Mobile (iPhone) versions of the four Platoon pages.
// Shared tokens + tiny primitives. Uses the same design language as
// the existing desktop redesign (primitives.jsx + level1 files).
// ===================================================================

const MOBILE_TOKENS_LIGHT = {
  '--bg': 'oklch(98.5% 0.003 260)',
  '--surface': '#ffffff',
  '--surface-2': 'oklch(96% 0.004 260)',
  '--surface-3': 'oklch(93% 0.005 260)',
  '--border': 'oklch(91% 0.005 260)',
  '--border-strong': 'oklch(82% 0.006 260)',
  '--text': 'oklch(20% 0.01 260)',
  '--text-2': 'oklch(42% 0.008 260)',
  '--text-3': 'oklch(58% 0.008 260)',
  '--accent': 'oklch(52% 0.18 245)',
  '--accent-2': 'oklch(58% 0.15 230)',
  '--accent-hover': 'oklch(47% 0.18 245)',
  '--accent-soft': 'color-mix(in oklch, oklch(52% 0.18 245) 10%, transparent)',
  '--success': 'oklch(55% 0.14 150)',
  '--warning': 'oklch(62% 0.15 70)',
  '--danger': 'oklch(55% 0.2 25)',
  '--chip-bg': 'oklch(94% 0.005 260)',
  '--chip-fg': 'oklch(35% 0.01 260)',
  '--analyst': 'oklch(52% 0.14 45)',
  '--expert': 'oklch(48% 0.17 250)',
};

const mobileFont = '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif';

// iOS safe-area inset — status bar (21px clock row) + dynamic island clearance.
// 54px keeps sticky chrome clear of the island & battery icons.
const MOBILE_TOP_INSET = 54;

// Body wrapper used inside IOSDevice.
// Flex column so MDockedCTA (marginTop:auto) pins to the bottom of short screens,
// and sticky bottom works when content scrolls past the viewport.
// paddingTop reserves space for the iOS status bar + dynamic island.
const MobileApp = ({ children, style = {} }) => {
  // Stop wheel + touch events from bubbling up to DesignCanvas / focus overlay,
  // which preventDefault() them. Without this the mobile screens can't scroll
  // even though their scroll container is bigger than the viewport.
  const stop = React.useCallback((e) => { e.stopPropagation(); }, []);
  return (
    <div
      onWheelCapture={stop}
      onTouchMoveCapture={stop}
      style={{
        ...MOBILE_TOKENS_LIGHT,
        background: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: mobileFont,
        fontFeatureSettings: '"cv11", "ss01"',
        letterSpacing: -0.1,
        minHeight: '100%',
        display: 'flex', flexDirection: 'column',
        paddingTop: MOBILE_TOP_INSET,
        ...style,
      }}>
      {children}
    </div>
  );
};

// Spacer variant (rarely needed — MobileApp already pads). Kept for screens
// that override padding.
const MSafeArea = () => <div style={{ height: MOBILE_TOP_INSET }} aria-hidden="true"/>;

// Small icon set — reused inline SVGs (don't depend on primitives.jsx)
const MIcon = ({ name, size = 18, stroke = 1.7, style = {} }) => {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round', style };
  switch (name) {
    case 'search':   return <svg {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'plus':     return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
    case 'chev-r':   return <svg {...p}><path d="m9 6 6 6-6 6"/></svg>;
    case 'chev-l':   return <svg {...p}><path d="m15 6-6 6 6 6"/></svg>;
    case 'chev-d':   return <svg {...p}><path d="m6 9 6 6 6-6"/></svg>;
    case 'close':    return <svg {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    case 'mic':      return <svg {...p}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>;
    case 'file':     return <svg {...p}><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/></svg>;
    case 'audio':    return <svg {...p}><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M10 16v-3l4-1.5V15"/><circle cx="9" cy="16.5" r="1.2"/><circle cx="13" cy="15" r="1.2"/></svg>;
    case 'play':     return <svg {...p} fill="currentColor" stroke="none"><path d="M8 5v14l11-7z"/></svg>;
    case 'pause':    return <svg {...p} fill="currentColor" stroke="none"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>;
    case 'home':     return <svg {...p}><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></svg>;
    case 'mic-nav':  return <svg {...p}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>;
    case 'folder':   return <svg {...p}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>;
    case 'chat':     return <svg {...p}><path d="M4 5h16v11H8l-4 4V5z"/></svg>;
    case 'more':     return <svg {...p}><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/></svg>;
    case 'share':    return <svg {...p}><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>;
    case 'filter':   return <svg {...p}><path d="M3 5h18l-7 9v5l-4 2v-7z"/></svg>;
    case 'check':    return <svg {...p}><path d="m5 12 5 5L20 7"/></svg>;
    case 'lock':     return <svg {...p}><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>;
    case 'download': return <svg {...p}><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/></svg>;
    case 'edit':     return <svg {...p}><path d="M16 3 21 8 8 21H3v-5z"/></svg>;
    case 'back-15':  return <svg {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>;
    case 'fwd-15':   return <svg {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>;
    case 'sparkle':  return <svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>;
    case 'person':   return <svg {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>;
    case 'users':    return <svg {...p}><circle cx="9" cy="8" r="3.2"/><path d="M2.5 19c.6-3.2 3.3-5 6.5-5s5.9 1.8 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14.5c3 .3 5.2 1.8 5.5 4.5"/></svg>;
    case 'calendar': return <svg {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    default: return null;
  }
};

// Platoon mark (small)
const MMark = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <rect x="2" y="2" width="24" height="24" rx="6" fill="url(#mplg)"/>
    <path d="M9 8h6.5a4.5 4.5 0 0 1 0 9H12v4h-3z" fill="#fff"/>
    <circle cx="14.5" cy="12.5" r="1.5" fill="url(#mplg)"/>
    <defs>
      <linearGradient id="mplg" x1="0" y1="0" x2="28" y2="28">
        <stop offset="0" stopColor="var(--accent)"/>
        <stop offset="1" stopColor="var(--accent-2)"/>
      </linearGradient>
    </defs>
  </svg>
);

// Mobile top bar (not-nav): title + leading/trailing slots
const MTopBar = ({ title, leading, trailing, subtitle, compact }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 8,
    padding: compact ? '8px 14px 10px' : '10px 16px 12px',
    minHeight: 48,
    background: 'var(--bg)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky', top: MOBILE_TOP_INSET, zIndex: 5,
  }}>
    {leading}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
      {subtitle && <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1 }}>{subtitle}</div>}
    </div>
    {trailing}
  </div>
);

// Icon button
const MIconBtn = ({ icon, onClick, tone = 'ghost', label, size = 18 }) => (
  <button onClick={onClick} style={{
    width: 36, height: 36, borderRadius: 10, border: 'none', cursor: 'pointer',
    background: tone === 'solid' ? 'var(--accent)' : 'transparent',
    color: tone === 'solid' ? '#fff' : 'var(--text-2)',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'inherit',
  }} aria-label={label} title={label}>
    <MIcon name={icon} size={size}/>
  </button>
);

// Mobile bottom tab bar — 4 tabs (Home / Interviews / Chat / Settings)
const MTabBar = ({ active = 'home', onTab }) => {
  const tabs = [
    { id: 'home',  icon: 'home',    label: 'Home' },
    { id: 'ivs',   icon: 'mic-nav', label: 'Interviews' },
    { id: 'chat',  icon: 'chat',    label: 'Chat' },
    { id: 'more',  icon: 'more',    label: 'More' },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10,
      paddingBottom: 22, paddingTop: 8,
      background: 'color-mix(in oklch, var(--bg) 80%, transparent)',
      backdropFilter: 'saturate(180%) blur(18px)',
      WebkitBackdropFilter: 'saturate(180%) blur(18px)',
      borderTop: '1px solid var(--border)',
      display: 'flex', justifyContent: 'space-around',
    }}>
      {tabs.map(t => {
        const on = t.id === active;
        return (
          <button key={t.id} onClick={() => onTab && onTab(t.id)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px 14px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            color: on ? 'var(--accent)' : 'var(--text-3)',
            fontFamily: 'inherit',
          }}>
            <MIcon name={t.icon} size={22} stroke={on ? 1.9 : 1.6}/>
            <span style={{ fontSize: 10.5, fontWeight: on ? 600 : 500, letterSpacing: 0.1 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};

// Docked CTA bar — sticky at the bottom of the screen, above the home indicator.
// Use for primary destructive/submit actions (Create, Upload, Save) on form screens.
const MDockedCTA = ({ label, onClick, disabled, secondary, onSecondary, hint }) => (
  <div style={{
    position: 'sticky', bottom: 0, left: 0, right: 0, zIndex: 8,
    marginTop: 'auto',
    padding: '12px 16px 26px',
    background: 'color-mix(in oklch, var(--bg) 88%, transparent)',
    backdropFilter: 'saturate(180%) blur(18px)',
    WebkitBackdropFilter: 'saturate(180%) blur(18px)',
    borderTop: '1px solid var(--border)',
  }}>
    {hint && (
      <div style={{ fontSize: 11.5, color: 'var(--text-3)', textAlign: 'center', marginBottom: 8 }}>
        {hint}
      </div>
    )}
    <div style={{ display: 'flex', gap: 10 }}>
      {secondary && (
        <button onClick={onSecondary} style={{
          height: 50, padding: '0 18px', borderRadius: 12,
          border: '1px solid var(--border)', background: 'var(--surface)',
          color: 'var(--text)', fontSize: 15, fontWeight: 500,
          fontFamily: 'inherit', cursor: 'pointer',
        }}>{secondary}</button>
      )}
      <button onClick={onClick} disabled={disabled} style={{
        flex: 1, height: 50, borderRadius: 12, border: 'none',
        background: disabled ? 'var(--surface-3)' : 'var(--accent)',
        color: disabled ? 'var(--text-3)' : '#fff',
        fontSize: 15.5, fontWeight: 600, letterSpacing: -0.1,
        fontFamily: 'inherit', cursor: disabled ? 'default' : 'pointer',
        boxShadow: disabled ? 'none' : '0 6px 18px color-mix(in oklch, var(--accent) 28%, transparent)',
        transition: 'background .15s, box-shadow .15s',
      }}>{label}</button>
    </div>
  </div>
);

// Segmented control
const MSegment = ({ items, value, onChange }) => (
  <div style={{
    display: 'flex', padding: 3, borderRadius: 10,
    background: 'var(--surface-2)', border: '1px solid var(--border)',
    gap: 2,
  }}>
    {items.map(it => {
      const on = value === it.id;
      return (
        <button key={it.id} onClick={() => onChange(it.id)} style={{
          flex: 1, height: 28, borderRadius: 8, border: 'none', cursor: 'pointer',
          background: on ? 'var(--surface)' : 'transparent',
          color: on ? 'var(--text)' : 'var(--text-2)',
          fontWeight: on ? 600 : 500, fontSize: 12.5,
          boxShadow: on ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
          fontFamily: 'inherit',
          whiteSpace: 'nowrap',
        }}>{it.label}</button>
      );
    })}
  </div>
);

// Kind badge (Expert Interview / Client Meeting / General)
const MKindBadge = ({ kind }) => {
  const map = {
    'Expert Interview': { bg: 'oklch(95% 0.03 245)', fg: 'oklch(42% 0.15 245)', dot: 'oklch(55% 0.17 245)' },
    'Client Meeting':   { bg: 'oklch(95% 0.04 75)',  fg: 'oklch(48% 0.13 55)',  dot: 'oklch(65% 0.14 65)' },
    'General Meeting':  { bg: 'oklch(94% 0.006 260)',fg: 'oklch(40% 0.012 260)', dot: 'oklch(55% 0.02 260)' },
  };
  const c = map[kind] || map['General Meeting'];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      height: 20, padding: '0 8px', fontSize: 10.5, fontWeight: 500,
      background: c.bg, color: c.fg, borderRadius: 999, whiteSpace: 'nowrap', letterSpacing: 0.1,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: 3, background: c.dot }}/>
      {kind}
    </span>
  );
};

Object.assign(window, {
  MOBILE_TOKENS_LIGHT, mobileFont, MOBILE_TOP_INSET,
  MobileApp, MSafeArea, MIcon, MMark, MTopBar, MIconBtn, MTabBar, MSegment, MKindBadge,
  MDockedCTA,
});
