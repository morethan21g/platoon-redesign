// Mobile Safari (iPhone) browser chrome — wraps a child page so it looks
// like it's being viewed in Safari on iOS, NOT a native app.
//
// Layout (top → bottom inside the device frame):
//   ┌─ iOS status bar (clock, signal, battery) ──┐
//   ├─ Safari URL bar (lock · platoon.app · ⋯)   │
//   ├─ <viewport — children scroll here>         │
//   ├─ Safari bottom toolbar (← → ⊕ □ ☰)         │
//   └─ Home indicator                            ┘

const SafariChrome = ({ url = 'platoon.app', secure = true, dark = false, children, overlay, scale = 1 }) => {
  const fg     = dark ? '#fff' : '#000';
  const muted  = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.7)';
  const bar    = dark ? 'rgba(28,28,30,0.85)'   : 'rgba(247,247,247,0.86)';
  const border = dark ? 'rgba(84,84,88,0.55)'   : 'rgba(0,0,0,0.10)';
  const field  = dark ? 'rgba(118,118,128,0.32)' : 'rgba(118,118,128,0.18)';

  // ── iOS status bar (compact, real Safari has no large clock) ──
  const StatusBar = () => (
    <div style={{
      height: 54, padding: '0 22px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'relative', zIndex: 30,
      fontFamily: '-apple-system, "SF Pro", system-ui',
    }}>
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 24, background: '#000', zIndex: 1,
      }}/>
      <div style={{
        fontWeight: 590, fontSize: 17, lineHeight: '22px', color: fg,
        zIndex: 2, paddingTop: 16,
      }}>9:41</div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 7, paddingTop: 16, zIndex: 2,
      }}>
        <svg width="19" height="12" viewBox="0 0 19 12">
          <rect x="0"    y="7.5" width="3.2" height="4.5" rx="0.7" fill={fg}/>
          <rect x="4.8"  y="5"   width="3.2" height="7"   rx="0.7" fill={fg}/>
          <rect x="9.6"  y="2.5" width="3.2" height="9.5" rx="0.7" fill={fg}/>
          <rect x="14.4" y="0"   width="3.2" height="12"  rx="0.7" fill={fg}/>
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12">
          <path d="M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z" fill={fg}/>
          <path d="M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z" fill={fg}/>
          <circle cx="8.5" cy="10.5" r="1.5" fill={fg}/>
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke={fg} strokeOpacity="0.35" fill="none"/>
          <rect x="2"   y="2"   width="20" height="9"  rx="2"                                  fill={fg}/>
          <path d="M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z" fill={fg} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );

  // ── Safari URL bar ──
  const URLBar = () => (
    <div style={{
      padding: '6px 12px 8px', position: 'relative', zIndex: 20,
      background: bar,
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderBottom: `0.5px solid ${border}`,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        height: 36, padding: '0 10px',
        background: field, borderRadius: 12,
        fontFamily: '-apple-system, "SF Pro Text", system-ui',
      }}>
        <button style={{
          width: 24, height: 24, border: 'none', background: 'transparent',
          color: muted, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }} aria-label="aA">
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.2, color: muted }}>aA</span>
        </button>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
          minWidth: 0,
        }}>
          {secure && (
            <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
              <path d="M2.5 6V4a3 3 0 0 1 6 0v2" stroke={muted} strokeWidth="1.4" strokeLinecap="round"/>
              <rect x="1.4" y="6" width="8.2" height="6.2" rx="1.4" fill={muted}/>
            </svg>
          )}
          <span style={{
            fontSize: 15, fontWeight: 400, color: fg, letterSpacing: -0.2,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{url}</span>
        </div>
        <button style={{
          width: 24, height: 24, border: 'none', background: 'transparent',
          color: muted, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }} aria-label="Refresh">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={muted}
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8"/>
            <path d="M21 3v5h-5"/>
          </svg>
        </button>
      </div>
    </div>
  );

  // ── Safari bottom toolbar ──
  const BottomBar = () => {
    const tbIcon = (icon, dim = false) => (
      <button style={{
        width: 44, height: 44, border: 'none', background: 'transparent',
        color: dim ? (dark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.28)') : '#0a84ff',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon}</button>
    );
    const stroke = '#0a84ff';
    return (
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 20,
        background: bar,
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        borderTop: `0.5px solid ${border}`,
        paddingBottom: 22,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '4px 12px',
        }}>
          {/* back */}
          {tbIcon(
            <svg width="13" height="22" viewBox="0 0 13 22" fill="none">
              <path d="M11 2 2 11l9 9" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          {/* forward (dim — no forward history) */}
          {tbIcon(
            <svg width="13" height="22" viewBox="0 0 13 22" fill="none">
              <path d="M2 2l9 9-9 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>, true
          )}
          {/* share */}
          {tbIcon(
            <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
              <path d="M10 2v14M5 7l5-5 5 5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 11v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          {/* book */}
          {tbIcon(
            <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
              <path d="M3 3h6a4 4 0 0 1 1 8 4 4 0 0 1 1 8H3z" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round"/>
              <path d="M11 3h6v16h-6" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round"/>
            </svg>
          )}
          {/* tabs */}
          {tbIcon(
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <rect x="2" y="6" width="14" height="14" rx="2.5" stroke={stroke} strokeWidth="1.7"/>
              <path d="M6 6V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2" stroke={stroke} strokeWidth="1.7" strokeLinecap="round"/>
            </svg>
          )}
        </div>
      </div>
    );
  };

  // ── Home indicator ──
  const HomeIndicator = () => (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 60,
      height: 34, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
      paddingBottom: 8, pointerEvents: 'none',
    }}>
      <div style={{
        width: 139, height: 5, borderRadius: 100,
        background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.28)',
      }}/>
    </div>
  );

  // height of bottom safari toolbar + home indicator we need to clear
  const BOTTOM_RESERVE = 50 + 22 /* toolbar */ + 10 /* breathing */;

  return (
    <div style={{
      width: 402, height: 874, borderRadius: 48, overflow: 'hidden',
      position: 'relative', background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* status bar pinned */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30 }}>
        <StatusBar/>
      </div>
      {/* URL bar pinned below status bar */}
      <div style={{ position: 'absolute', top: 54, left: 0, right: 0, zIndex: 25 }}>
        <URLBar/>
      </div>

      {/* Page viewport */}
      <div style={{
        position: 'absolute', top: 54 + 50, left: 0, right: 0, bottom: BOTTOM_RESERVE,
        overflow: 'auto',
        background: dark ? '#000' : '#fff',
      }}>
        {children}
      </div>

      {/* Sticky overlay layer pinned to viewport (above scroll content, below browser chrome) */}
      {overlay && (
        <div style={{
          position: 'absolute', top: 54 + 50, left: 0, right: 0, bottom: BOTTOM_RESERVE,
          pointerEvents: 'none', zIndex: 15,
        }}>
          {overlay}
        </div>
      )}

      <BottomBar/>
      <HomeIndicator/>
    </div>
  );
};

Object.assign(window, { SafariChrome });
