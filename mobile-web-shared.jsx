// Web wrapper for the mobile pages — same content components, but instead of
// MobileApp's iOS-app top inset (status bar + dynamic island clearance), we
// give them a flat scroll area that sits inside SafariChrome's viewport.
// Used by all "Mobile (web)" variations.

const MobileWebApp = ({ children, style = {} }) => {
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
        ...style,
      }}>
      {children}
    </div>
  );
};

// Top bar variant for the web — no sticky-under-status-bar offset, since
// the Safari URL bar already serves that role.
const MWebTopBar = ({ title, leading, trailing, subtitle }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '10px 16px 12px', minHeight: 48,
    background: 'var(--bg)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky', top: 0, zIndex: 5,
  }}>
    {leading}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{
        fontSize: 16, fontWeight: 600, letterSpacing: -0.2,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{title}</div>
      {subtitle && (
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1 }}>{subtitle}</div>
      )}
    </div>
    {trailing}
  </div>
);

Object.assign(window, { MobileWebApp, MWebTopBar });
