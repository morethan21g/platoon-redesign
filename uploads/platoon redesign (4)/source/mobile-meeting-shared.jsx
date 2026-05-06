// Mobile Meeting Note — main app component
// Three views: side menu (drawer), interview detail (tabs + audio), back to list.

const { useState: mUseState, useEffect: mUseEffect, useRef: mUseRef, useMemo: mUseMemo } = React;

// ─── Tokens (dark, matching desktop redesign) ─────────────────────────
// Match desktop Client Meeting Note dark tokens exactly.
const MOBILE_DARK = {
  '--bg':            'oklch(16% 0.008 260)',
  '--bg-2':          'oklch(14% 0.008 260)',
  '--surface':       'oklch(19% 0.01 260)',
  '--surface-2':     'oklch(22% 0.01 260)',
  '--surface-3':     'oklch(26% 0.012 260)',
  '--border':        'oklch(26% 0.01 260)',
  '--border-strong': 'oklch(34% 0.012 260)',
  '--text':          'oklch(95% 0.005 260)',
  '--text-2':        'oklch(72% 0.008 260)',
  '--text-3':        'oklch(55% 0.01 260)',
  '--accent':        'oklch(62% 0.18 250)',
  '--accent-2':      'oklch(70% 0.16 240)',
  '--accent-soft':   'color-mix(in oklch, oklch(62% 0.18 250) 14%, transparent)',
  '--analyst':       'oklch(75% 0.14 45)',
  '--expert':        'oklch(70% 0.15 250)',
  '--chip-bg':       'oklch(26% 0.01 260)',
  '--chip-fg':       'oklch(78% 0.01 260)',
};

// ─── Tokens (light, matching desktop Client Meeting Note light theme) ─
const MOBILE_LIGHT = {
  '--bg':            'oklch(98.5% 0.003 260)',
  '--bg-2':          'oklch(96% 0.004 260)',
  '--surface':       'oklch(100% 0 0)',
  '--surface-2':     'oklch(96% 0.004 260)',
  '--surface-3':     'oklch(93% 0.005 260)',
  '--border':        'oklch(90% 0.005 260)',
  '--border-strong': 'oklch(82% 0.005 260)',
  '--text':          'oklch(22% 0.01 260)',
  '--text-2':        'oklch(44% 0.008 260)',
  '--text-3':        'oklch(60% 0.006 260)',
  '--accent':        'oklch(52% 0.18 245)',
  '--accent-2':      'oklch(58% 0.15 230)',
  '--accent-soft':   'color-mix(in oklch, oklch(52% 0.18 245) 10%, transparent)',
  '--analyst':       'oklch(52% 0.14 45)',
  '--expert':        'oklch(48% 0.17 250)',
  '--chip-bg':       'oklch(94% 0.004 260)',
  '--chip-fg':       'oklch(35% 0.01 260)',
};

const MFONT = '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif';

// ─── small icon helper (we already have MIcon from mobile-shared, but it's
// a light-mode component; declare a local one to keep this file standalone)
const MmIcon = ({ name, size = 18, stroke = 1.7, style = {} }) => {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round', style };
  switch (name) {
    case 'menu':     return <svg {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case 'close':    return <svg {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    case 'share':    return <svg {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>;
    case 'play':     return <svg {...p} fill="currentColor" stroke="none"><path d="M8 5v14l11-7z"/></svg>;
    case 'pause':    return <svg {...p} fill="currentColor" stroke="none"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>;
    case 'back-15':  return <svg {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>;
    case 'fwd-15':   return <svg {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>;
    case 'copy':     return <svg {...p}><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>;
    case 'clock':    return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'cal':      return <svg {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    case 'home':     return <svg {...p}><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></svg>;
    case 'users':    return <svg {...p}><circle cx="9" cy="8" r="3.2"/><path d="M2.5 19c.6-3.2 3.3-5 6.5-5s5.9 1.8 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14.5c3 .3 5.2 1.8 5.5 4.5"/></svg>;
    case 'mic':      return <svg {...p}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>;
    case 'search':   return <svg {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'grid':     return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>;
    case 'list':     return <svg {...p}><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>;
    case 'gear':     return <svg {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>;
    case 'chat':     return <svg {...p}><path d="M4 5h16v11H8l-4 4V5z"/></svg>;
    case 'report':   return <svg {...p}><path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5"/><path d="M8 13h8M8 17h5"/></svg>;
    case 'chev-d':   return <svg {...p}><path d="m6 9 6 6 6-6"/></svg>;
    case 'chev-r':   return <svg {...p}><path d="m9 6 6 6-6 6"/></svg>;
    case 'sun':      return <svg {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>;
    case 'moon':     return <svg {...p}><path d="M21 12.5A8.5 8.5 0 1 1 11.5 3a6.5 6.5 0 0 0 9.5 9.5z"/></svg>;
    default: return null;
  }
};

// Platoon mark (matches desktop)
const MmMark = ({ size = 22, withWord = true }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <rect x="2" y="2" width="24" height="24" rx="6" fill="url(#mmplg)"/>
      <path d="M9 8h6.5a4.5 4.5 0 0 1 0 9H12v4h-3z" fill="#fff"/>
      <circle cx="14.5" cy="12.5" r="1.5" fill="url(#mmplg)"/>
      <defs>
        <linearGradient id="mmplg" x1="0" y1="0" x2="28" y2="28">
          <stop offset="0" stopColor="var(--accent)"/>
          <stop offset="1" stopColor="var(--accent-2)"/>
        </linearGradient>
      </defs>
    </svg>
    {withWord && <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2 }}>Platoon</span>}
  </div>
);

// Speaker color
const speakerColor = (id) => id === 'expert' ? 'var(--expert)' : 'var(--analyst)';

const fmtSec = (sec) => {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};
const parseTsM = (ts) => { const p = ts.split(':').map(Number); return p.length === 2 ? p[0]*60+p[1] : p[0]*3600+p[1]*60+p[2]; };

Object.assign(window, { MOBILE_DARK, MOBILE_LIGHT, MFONT, MmIcon, MmMark, speakerColor, fmtSec, parseTsM });
