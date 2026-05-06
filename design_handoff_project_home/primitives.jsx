// Shared tokens, icons, and small components
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ============ ICONS ============
const Icon = ({ name, size = 16, stroke = 1.6, className = '', style = {} }) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round', className, style };
  switch (name) {
    case 'home': return <svg {...props}><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></svg>;
    case 'users': return <svg {...props}><circle cx="9" cy="8" r="3.2"/><path d="M2.5 19c.6-3.2 3.3-5 6.5-5s5.9 1.8 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14.5c3 .3 5.2 1.8 5.5 4.5"/></svg>;
    case 'mic': return <svg {...props}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>;
    case 'search': return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'grid': return <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>;
    case 'chat': return <svg {...props}><path d="M4 5h16v11H8l-4 4V5z"/></svg>;
    case 'list': return <svg {...props}><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>;
    case 'report': return <svg {...props}><path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5"/><path d="M8 13h8M8 17h5"/></svg>;
    case 'gear': return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>;
    case 'download': return <svg {...props}><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/></svg>;
    case 'edit': return <svg {...props}><path d="M16 3 21 8 8 21H3v-5z"/></svg>;
    case 'copy': return <svg {...props}><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>;
    case 'share': return <svg {...props}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>;
    case 'plus': return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case 'trash': return <svg {...props}><path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7v13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7M9 7V4h6v3"/></svg>;
    case 'clock': return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'calendar': return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    case 'chevron-right': return <svg {...props}><path d="m9 6 6 6-6 6"/></svg>;
    case 'chevron-left': return <svg {...props}><path d="m15 6-6 6 6 6"/></svg>;
    case 'chevron-down': return <svg {...props}><path d="m6 9 6 6 6-6"/></svg>;
    case 'chevron-up': return <svg {...props}><path d="m6 15 6-6 6 6"/></svg>;
    case 'folder': return <svg {...props}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>;
    case 'arrow-right': return <svg {...props}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'info': return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>;
    case 'play': return <svg {...props} fill="currentColor" stroke="none"><path d="M8 5v14l11-7z"/></svg>;
    case 'pause': return <svg {...props} fill="currentColor" stroke="none"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>;
    case 'skip-back': return <svg {...props} fill="currentColor" stroke="none"><path d="M6 5v14h2V5zM20 5 9 12l11 7z"/></svg>;
    case 'skip-fwd': return <svg {...props} fill="currentColor" stroke="none"><path d="M16 5v14h2V5zM4 5v14l11-7z"/></svg>;
    case 'volume': return <svg {...props}><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 9a4 4 0 0 1 0 6"/></svg>;
    case 'check': return <svg {...props}><path d="m5 12 5 5L20 7"/></svg>;
    case 'sidebar': return <svg {...props}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>;
    case 'sun': return <svg {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2 12h2M20 12h2M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"/></svg>;
    case 'moon': return <svg {...props}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>;
    case 'kbd-cmd': return <svg {...props}><path d="M9 15a2.5 2.5 0 1 1-2.5-2.5H9zM15 15a2.5 2.5 0 1 0 2.5-2.5H15zM9 9a2.5 2.5 0 1 1-2.5 2.5H9zM15 9a2.5 2.5 0 1 0 2.5 2.5H15zM9 9h6v6H9z"/></svg>;
    case 'tag': return <svg {...props}><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1"/></svg>;
    case 'speaker': return <svg {...props}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>;
    case 'dot': return <svg {...props} fill="currentColor" stroke="none"><circle cx="12" cy="12" r="3"/></svg>;
    case 'more': return <svg {...props}><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/></svg>;
    case 'link': return <svg {...props}><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 1 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 1 0 7 7l1-1"/></svg>;
    case 'mail': return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
    case 'file-text': return <svg {...props}><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/></svg>;
    case 'file-audio': return <svg {...props}><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M10 16v-3l4-1.5V15"/><circle cx="9" cy="16.5" r="1.2"/><circle cx="13" cy="15" r="1.2"/></svg>;
    case 'x': return <svg {...props}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    case 'sparkles': return <svg {...props}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>;
    case 'filter': return <svg {...props}><path d="M3 5h18l-7 9v5l-4 2v-7z"/></svg>;
    case 'sort': return <svg {...props}><path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/></svg>;
    case 'platoon': return (<svg width={size} height={size} viewBox="0 0 28 28" fill="none"><path d="M4 8l10-4 10 4v12l-10 4-10-4z" stroke="currentColor" strokeWidth="1.6"/><path d="M9 11l5-2 5 2v6l-5 2-5-2z" fill="currentColor" opacity="0.9"/></svg>);
    default: return null;
  }
};

// ============ Platoon wordmark ============
const PlatoonMark = ({ size = 22 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <rect x="2" y="2" width="24" height="24" rx="6" fill="url(#plg)"/>
      <path d="M9 8h6.5a4.5 4.5 0 0 1 0 9H12v4h-3z" fill="#fff"/>
      <circle cx="14.5" cy="12.5" r="1.5" fill="url(#plg)"/>
      <defs>
        <linearGradient id="plg" x1="0" y1="0" x2="28" y2="28">
          <stop offset="0" stopColor="var(--accent)"/>
          <stop offset="1" stopColor="var(--accent-2)"/>
        </linearGradient>
      </defs>
    </svg>
    <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2 }}>Platoon</span>
  </div>
);

// ============ BUTTONS / CHIPS ============
const Btn = ({ children, variant = 'ghost', size = 'md', icon, iconRight, onClick, active, disabled, style = {}, title }) => {
  const sizes = {
    sm: { h: 26, px: 10, fs: 12, gap: 6, radius: 7 },
    md: { h: 30, px: 12, fs: 13, gap: 6, radius: 8 },
    lg: { h: 36, px: 14, fs: 13.5, gap: 7, radius: 9 },
  };
  const s = sizes[size];
  const variants = {
    ghost: { bg: 'transparent', color: 'var(--text)', bd: 'transparent', hover: 'var(--surface-2)' },
    subtle: { bg: 'var(--surface-2)', color: 'var(--text)', bd: 'var(--border)', hover: 'var(--surface-3)' },
    solid: { bg: 'var(--accent)', color: '#fff', bd: 'var(--accent)', hover: 'var(--accent-hover)' },
    outline: { bg: 'transparent', color: 'var(--text)', bd: 'var(--border-strong)', hover: 'var(--surface-2)' },
    danger: { bg: 'transparent', color: 'var(--danger)', bd: 'var(--border)', hover: 'color-mix(in oklch, var(--danger) 12%, transparent)' },
  };
  const v = variants[variant];
  const [hover, setHover] = useState(false);
  return (
    <button
      title={title}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: s.gap,
        height: s.h, padding: `0 ${s.px}px`, fontSize: s.fs, fontWeight: 500,
        background: active ? 'var(--surface-3)' : (hover && !disabled ? v.hover : v.bg),
        color: v.color, border: `1px solid ${v.bd}`, borderRadius: s.radius,
        cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.5 : 1,
        fontFamily: 'inherit', letterSpacing: -0.1, whiteSpace: 'nowrap',
        transition: 'background 120ms ease, transform 120ms ease',
        transform: hover && !disabled && variant === 'solid' ? 'translateY(-0.5px)' : 'none',
        ...style,
      }}
    >
      {icon && <Icon name={icon} size={s.fs + 2} stroke={1.8}/>}
      {children}
      {iconRight && <Icon name={iconRight} size={s.fs + 1} stroke={1.8}/>}
    </button>
  );
};

const Chip = ({ children, tone = 'neutral', size = 'sm' }) => {
  const tones = {
    neutral: { bg: 'var(--chip-bg)', fg: 'var(--chip-fg)' },
    blue: { bg: 'color-mix(in oklch, var(--accent) 14%, transparent)', fg: 'var(--accent)' },
    green: { bg: 'color-mix(in oklch, var(--success) 14%, transparent)', fg: 'var(--success)' },
    amber: { bg: 'color-mix(in oklch, var(--warning) 14%, transparent)', fg: 'var(--warning)' },
  };
  const t = tones[tone] || tones.neutral;
  const h = size === 'xs' ? 18 : 22;
  return <span style={{
    display: 'inline-flex', alignItems: 'center', height: h, padding: '0 8px',
    fontSize: size === 'xs' ? 10.5 : 11.5, fontWeight: 500, letterSpacing: 0.1,
    background: t.bg, color: t.fg, borderRadius: 999, whiteSpace: 'nowrap',
  }}>{children}</span>;
};

// ============ TIME ============
const fmtTime = (sec) => {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};
const parseTs = (ts) => {
  const parts = ts.split(':').map(Number);
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
};

// ============ AUDIO PLAYER HOOK ============
const useAudioPlayer = (totalSec = 3930) => {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [speed, setSpeed] = useState(1);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT(v => {
      const nv = v + speed;
      if (nv >= totalSec) { setPlaying(false); return totalSec; }
      return nv;
    }), 1000);
    return () => clearInterval(id);
  }, [playing, speed, totalSec]);
  return { playing, setPlaying, t, setT, speed, setSpeed, total: totalSec };
};

// ============ AVATAR ============
// Deterministic hue from a string — same name => same hue, every render.
// Lightness/chroma are fixed so palette stays cohesive.
const hashHue = (str = '') => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h) % 360;
};
const Avatar = ({ name = '?', initials, size = 26, ring = 'var(--surface)', style = {} }) => {
  const text = (initials || name.slice(0, 2)).toUpperCase();
  const hue = hashHue(name);
  return (
    <div title={name} style={{
      width: size, height: size, borderRadius: size / 2,
      background: `linear-gradient(135deg, oklch(62% 0.14 ${hue}), oklch(54% 0.16 ${(hue + 28) % 360}))`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontSize: Math.max(9, size * 0.42), fontWeight: 600,
      letterSpacing: -0.2, border: `2px solid ${ring}`, boxSizing: 'border-box',
      flexShrink: 0, ...style,
    }}>{text}</div>
  );
};

Object.assign(window, { Icon, PlatoonMark, Btn, Chip, fmtTime, parseTs, useAudioPlayer, hashHue, Avatar });
