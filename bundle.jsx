
// ===== design-canvas.jsx =====


// DesignCanvas.jsx — Figma-ish design canvas wrapper
// Warm gray grid bg + Sections + Artboards + PostIt notes.
// Artboards are reorderable (grip-drag), labels/titles are inline-editable,
// and any artboard can be opened in a fullscreen focus overlay (←/→/Esc).
// State persists to a .design-canvas.state.json sidecar via the host
// bridge. No assets, no deps.
//
// Usage:
//   <DesignCanvas>
//     <DCSection id="onboarding" title="Onboarding" subtitle="First-run variants">
//       <DCArtboard id="a" label="A · Dusk" width={260} height={480}>…</DCArtboard>
//       <DCArtboard id="b" label="B · Minimal" width={260} height={480}>…</DCArtboard>
//     </DCSection>
//   </DesignCanvas>

const DC = {
  bg: '#f0eee9',
  grid: 'rgba(0,0,0,0.06)',
  label: 'rgba(60,50,40,0.7)',
  title: 'rgba(40,30,20,0.85)',
  subtitle: 'rgba(60,50,40,0.6)',
  postitBg: '#fef4a8',
  postitText: '#5a4a2a',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
};

// One-time CSS injection (classes are dc-prefixed so they don't collide with
// the hosted design's own styles).
if (typeof document !== 'undefined' && !document.getElementById('dc-styles')) {
  const s = document.createElement('style');
  s.id = 'dc-styles';
  s.textContent = [
    '.dc-editable{cursor:text;outline:none;white-space:nowrap;border-radius:3px;padding:0 2px;margin:0 -2px}',
    '.dc-editable:focus{background:#fff;box-shadow:0 0 0 1.5px #c96442}',
    '[data-dc-slot]{transition:transform .18s cubic-bezier(.2,.7,.3,1)}',
    '[data-dc-slot].dc-dragging{transition:none;z-index:10;pointer-events:none}',
    '[data-dc-slot].dc-dragging .dc-card{box-shadow:0 12px 40px rgba(0,0,0,.25),0 0 0 2px #c96442;transform:scale(1.02)}',
    '.dc-card{transition:box-shadow .15s,transform .15s}',
    '.dc-card *{scrollbar-width:none}',
    '.dc-card *::-webkit-scrollbar{display:none}',
    '.dc-labelrow{display:flex;align-items:center;gap:4px;height:24px}',
    '.dc-grip{cursor:grab;display:flex;align-items:center;padding:5px 4px;border-radius:4px;transition:background .12s}',
    '.dc-grip:hover{background:rgba(0,0,0,.08)}',
    '.dc-grip:active{cursor:grabbing}',
    '.dc-labeltext{cursor:pointer;border-radius:4px;padding:3px 6px;display:flex;align-items:center;transition:background .12s}',
    '.dc-labeltext:hover{background:rgba(0,0,0,.05)}',
    '.dc-expand{position:absolute;bottom:100%;right:0;margin-bottom:5px;z-index:2;opacity:0;transition:opacity .12s,background .12s;',
    '  width:22px;height:22px;border-radius:5px;border:none;cursor:pointer;padding:0;',
    '  background:transparent;color:rgba(60,50,40,.7);display:flex;align-items:center;justify-content:center}',
    '.dc-expand:hover{background:rgba(0,0,0,.06);color:#2a251f}',
    '[data-dc-slot]:hover .dc-expand{opacity:1}',
  ].join('\n');
  document.head.appendChild(s);
}

const DCCtx = React.createContext(null);

// ─────────────────────────────────────────────────────────────
// DesignCanvas — stateful wrapper around the pan/zoom viewport.
// Owns runtime state (per-section order, renamed titles/labels, focused
// artboard). Order/titles/labels persist to a .design-canvas.state.json
// sidecar next to the HTML. Reads go via plain fetch() so the saved
// arrangement is visible anywhere the HTML + sidecar are served together
// (omelette preview, direct link, downloaded zip). Writes go through the
// host's window.omelette bridge — editing requires the omelette runtime.
// Focus is ephemeral.
// ─────────────────────────────────────────────────────────────
const DC_STATE_FILE = '.design-canvas.state.json';

function DesignCanvas({ children, minScale, maxScale, style }) {
  const [state, setState] = React.useState({ sections: {}, focus: null });
  // Hold rendering until the sidecar read settles so the saved order/titles
  // appear on first paint (no source-order flash). didRead gates writes until
  // the read settles so the empty initial state can't clobber a slow read;
  // skipNextWrite suppresses the one echo-write that would otherwise follow
  // hydration.
  const [ready, setReady] = React.useState(false);
  const didRead = React.useRef(false);
  const skipNextWrite = React.useRef(false);

  React.useEffect(() => {
    let off = false;
    fetch('./' + DC_STATE_FILE)
      .then((r) => (r.ok ? r.json() : null))
      .then((saved) => {
        if (off || !saved || !saved.sections) return;
        skipNextWrite.current = true;
        setState((s) => ({ ...s, sections: saved.sections }));
      })
      .catch(() => {})
      .finally(() => { didRead.current = true; if (!off) setReady(true); });
    const t = setTimeout(() => { if (!off) setReady(true); }, 150);
    return () => { off = true; clearTimeout(t); };
  }, []);

  React.useEffect(() => {
    if (!didRead.current) return;
    if (skipNextWrite.current) { skipNextWrite.current = false; return; }
    const t = setTimeout(() => {
      window.omelette?.writeFile(DC_STATE_FILE, JSON.stringify({ sections: state.sections })).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [state.sections]);

  // Build registries synchronously from children so FocusOverlay can read
  // them in the same render. Only direct DCSection > DCArtboard children are
  // walked — wrapping them in other elements opts out of focus/reorder.
  const registry = {};     // slotId -> { sectionId, artboard }
  const sectionMeta = {};  // sectionId -> { title, subtitle, slotIds[] }
  const sectionOrder = [];
  React.Children.forEach(children, (sec) => {
    if (!sec || sec.type !== DCSection) return;
    const sid = sec.props.id ?? sec.props.title;
    if (!sid) return;
    sectionOrder.push(sid);
    const persisted = state.sections[sid] || {};
    const srcIds = [];
    React.Children.forEach(sec.props.children, (ab) => {
      if (!ab || ab.type !== DCArtboard) return;
      const aid = ab.props.id ?? ab.props.label;
      if (!aid) return;
      registry[`${sid}/${aid}`] = { sectionId: sid, artboard: ab };
      srcIds.push(aid);
    });
    const kept = (persisted.order || []).filter((k) => srcIds.includes(k));
    sectionMeta[sid] = {
      title: persisted.title ?? sec.props.title,
      subtitle: sec.props.subtitle,
      slotIds: [...kept, ...srcIds.filter((k) => !kept.includes(k))],
    };
  });

  const api = React.useMemo(() => ({
    state,
    section: (id) => state.sections[id] || {},
    patchSection: (id, p) => setState((s) => ({
      ...s,
      sections: { ...s.sections, [id]: { ...s.sections[id], ...(typeof p === 'function' ? p(s.sections[id] || {}) : p) } },
    })),
    setFocus: (slotId) => setState((s) => ({ ...s, focus: slotId })),
  }), [state]);

  // Esc exits focus; any outside pointerdown commits an in-progress rename.
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') api.setFocus(null); };
    const onPd = (e) => {
      const ae = document.activeElement;
      if (ae && ae.isContentEditable && !ae.contains(e.target)) ae.blur();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPd, true);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPd, true);
    };
  }, [api]);

  return (
    <DCCtx.Provider value={api}>
      <DCViewport minScale={minScale} maxScale={maxScale} style={style}>{ready && children}</DCViewport>
      {state.focus && registry[state.focus] && (
        <DCFocusOverlay entry={registry[state.focus]} sectionMeta={sectionMeta} sectionOrder={sectionOrder} />
      )}
    </DCCtx.Provider>
  );
}

// ─────────────────────────────────────────────────────────────
// DCViewport — transform-based pan/zoom (internal)
//
// Input mapping (Figma-style):
//   • trackpad pinch  → zoom   (ctrlKey wheel; Safari gesture* events)
//   • trackpad scroll → pan    (two-finger)
//   • mouse wheel     → zoom   (notched; distinguished from trackpad scroll)
//   • middle-drag / primary-drag-on-bg → pan
//
// Transform state lives in a ref and is written straight to the DOM
// (translate3d + will-change) so wheel ticks don't go through React —
// keeps pans at 60fps on dense canvases.
// ─────────────────────────────────────────────────────────────
function DCViewport({ children, minScale = 0.1, maxScale = 8, style = {} }) {
  const vpRef = React.useRef(null);
  const worldRef = React.useRef(null);
  const tf = React.useRef({ x: 0, y: 0, scale: 1 });

  const apply = React.useCallback(() => {
    const { x, y, scale } = tf.current;
    const el = worldRef.current;
    if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  }, []);

  React.useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;

    const zoomAt = (cx, cy, factor) => {
      const r = vp.getBoundingClientRect();
      const px = cx - r.left, py = cy - r.top;
      const t = tf.current;
      const next = Math.min(maxScale, Math.max(minScale, t.scale * factor));
      const k = next / t.scale;
      // keep the world point under the cursor fixed
      t.x = px - (px - t.x) * k;
      t.y = py - (py - t.y) * k;
      t.scale = next;
      apply();
    };

    // Mouse-wheel vs trackpad-scroll heuristic. A physical wheel sends
    // line-mode deltas (Firefox) or large integer pixel deltas with no X
    // component (Chrome/Safari, typically multiples of 100/120). Trackpad
    // two-finger scroll sends small/fractional pixel deltas, often with
    // non-zero deltaX. ctrlKey is set by the browser for trackpad pinch.
    const isMouseWheel = (e) =>
      e.deltaMode !== 0 ||
      (e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 40);

    const onWheel = (e) => {
      e.preventDefault();
      if (isGesturing) return; // Safari: gesture* owns the pinch — discard concurrent wheels
      if (e.ctrlKey) {
        // trackpad pinch (or explicit ctrl+wheel)
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      } else if (isMouseWheel(e)) {
        // notched mouse wheel — fixed-ratio step per click
        zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * 0.18));
      } else {
        // trackpad two-finger scroll — pan
        tf.current.x -= e.deltaX;
        tf.current.y -= e.deltaY;
        apply();
      }
    };

    // Safari sends native gesture* events for trackpad pinch with a smooth
    // e.scale; preferring these over the ctrl+wheel fallback gives a much
    // better feel there. No-ops on other browsers. Safari also fires
    // ctrlKey wheel events during the same pinch — isGesturing makes
    // onWheel drop those entirely so they neither zoom nor pan.
    let gsBase = 1;
    let isGesturing = false;
    const onGestureStart = (e) => { e.preventDefault(); isGesturing = true; gsBase = tf.current.scale; };
    const onGestureChange = (e) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, (gsBase * e.scale) / tf.current.scale);
    };
    const onGestureEnd = (e) => { e.preventDefault(); isGesturing = false; };

    // Drag-pan: middle button anywhere, or primary button on canvas
    // background (anything that isn't an artboard or an inline editor).
    let drag = null;
    const onPointerDown = (e) => {
      const onBg = !e.target.closest('[data-dc-slot], .dc-editable');
      if (!(e.button === 1 || (e.button === 0 && onBg))) return;
      e.preventDefault();
      vp.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, lx: e.clientX, ly: e.clientY };
      vp.style.cursor = 'grabbing';
    };
    const onPointerMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      tf.current.x += e.clientX - drag.lx;
      tf.current.y += e.clientY - drag.ly;
      drag.lx = e.clientX; drag.ly = e.clientY;
      apply();
    };
    const onPointerUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.style.cursor = '';
    };

    vp.addEventListener('wheel', onWheel, { passive: false });
    vp.addEventListener('gesturestart', onGestureStart, { passive: false });
    vp.addEventListener('gesturechange', onGestureChange, { passive: false });
    vp.addEventListener('gestureend', onGestureEnd, { passive: false });
    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', onPointerUp);
    vp.addEventListener('pointercancel', onPointerUp);
    return () => {
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('gesturestart', onGestureStart);
      vp.removeEventListener('gesturechange', onGestureChange);
      vp.removeEventListener('gestureend', onGestureEnd);
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', onPointerUp);
      vp.removeEventListener('pointercancel', onPointerUp);
    };
  }, [apply, minScale, maxScale]);

  const gridSvg = `url("data:image/svg+xml,%3Csvg width='120' height='120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M120 0H0v120' fill='none' stroke='${encodeURIComponent(DC.grid)}' stroke-width='1'/%3E%3C/svg%3E")`;
  return (
    <div
      ref={vpRef}
      className="design-canvas"
      style={{
        height: '100vh', width: '100vw',
        background: DC.bg,
        overflow: 'hidden',
        overscrollBehavior: 'none',
        touchAction: 'none',
        position: 'relative',
        fontFamily: DC.font,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <div
        ref={worldRef}
        style={{
          position: 'absolute', top: 0, left: 0,
          transformOrigin: '0 0',
          willChange: 'transform',
          width: 'max-content', minWidth: '100%',
          minHeight: '100%',
          padding: '60px 0 80px',
        }}
      >
        <div style={{ position: 'absolute', inset: -6000, backgroundImage: gridSvg, backgroundSize: '120px 120px', pointerEvents: 'none', zIndex: -1 }} />
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// DCSection — editable title + h-row of artboards in persisted order
// ─────────────────────────────────────────────────────────────
function DCSection({ id, title, subtitle, children, gap = 48 }) {
  const ctx = React.useContext(DCCtx);
  const sid = id ?? title;
  const all = React.Children.toArray(children);
  const artboards = all.filter((c) => c && c.type === DCArtboard);
  const rest = all.filter((c) => !(c && c.type === DCArtboard));
  const srcOrder = artboards.map((a) => a.props.id ?? a.props.label);
  const sec = (ctx && sid && ctx.section(sid)) || {};

  const order = React.useMemo(() => {
    const kept = (sec.order || []).filter((k) => srcOrder.includes(k));
    return [...kept, ...srcOrder.filter((k) => !kept.includes(k))];
  }, [sec.order, srcOrder.join('|')]);

  const byId = Object.fromEntries(artboards.map((a) => [a.props.id ?? a.props.label, a]));

  return (
    <div data-dc-section={sid} style={{ marginBottom: 80, position: 'relative' }}>
      <div style={{ padding: '0 60px 56px' }}>
        <DCEditable tag="div" value={sec.title ?? title}
          onChange={(v) => ctx && sid && ctx.patchSection(sid, { title: v })}
          style={{ fontSize: 28, fontWeight: 600, color: DC.title, letterSpacing: -0.4, marginBottom: 6, display: 'inline-block' }} />
        {subtitle && <div style={{ fontSize: 16, color: DC.subtitle }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', gap, padding: '0 60px', alignItems: 'flex-start', width: 'max-content' }}>
        {order.map((k) => (
          <DCArtboardFrame key={k} sectionId={sid} artboard={byId[k]} order={order}
            label={(sec.labels || {})[k] ?? byId[k].props.label}
            onRename={(v) => ctx && ctx.patchSection(sid, (x) => ({ labels: { ...x.labels, [k]: v } }))}
            onReorder={(next) => ctx && ctx.patchSection(sid, { order: next })}
            onFocus={() => ctx && ctx.setFocus(`${sid}/${k}`)} />
        ))}
      </div>
      {rest}
    </div>
  );
}

// DCArtboard — marker; rendered by DCArtboardFrame via DCSection.
function DCArtboard() { return null; }

function DCArtboardFrame({ sectionId, artboard, label, order, onRename, onReorder, onFocus }) {
  const { id: rawId, label: rawLabel, width = 260, height = 480, children, style = {} } = artboard.props;
  const id = rawId ?? rawLabel;
  const ref = React.useRef(null);

  // Live drag-reorder: dragged card sticks to cursor; siblings slide into
  // their would-be slots in real time via transforms. DOM order only
  // changes on drop.
  const onGripDown = (e) => {
    e.preventDefault(); e.stopPropagation();
    const me = ref.current;
    // translateX is applied in local (pre-scale) space but pointer deltas and
    // getBoundingClientRect().left are screen-space — divide by the viewport's
    // current scale so the dragged card tracks the cursor at any zoom level.
    const scale = me.getBoundingClientRect().width / me.offsetWidth || 1;
    const peers = Array.from(document.querySelectorAll(`[data-dc-section="${sectionId}"] [data-dc-slot]`));
    const homes = peers.map((el) => ({ el, id: el.dataset.dcSlot, x: el.getBoundingClientRect().left }));
    const slotXs = homes.map((h) => h.x);
    const startIdx = order.indexOf(id);
    const startX = e.clientX;
    let liveOrder = order.slice();
    me.classList.add('dc-dragging');

    const layout = () => {
      for (const h of homes) {
        if (h.id === id) continue;
        const slot = liveOrder.indexOf(h.id);
        h.el.style.transform = `translateX(${(slotXs[slot] - h.x) / scale}px)`;
      }
    };

    const move = (ev) => {
      const dx = ev.clientX - startX;
      me.style.transform = `translateX(${dx / scale}px)`;
      const cur = homes[startIdx].x + dx;
      let nearest = 0, best = Infinity;
      for (let i = 0; i < slotXs.length; i++) {
        const d = Math.abs(slotXs[i] - cur);
        if (d < best) { best = d; nearest = i; }
      }
      if (liveOrder.indexOf(id) !== nearest) {
        liveOrder = order.filter((k) => k !== id);
        liveOrder.splice(nearest, 0, id);
        layout();
      }
    };

    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      const finalSlot = liveOrder.indexOf(id);
      me.classList.remove('dc-dragging');
      me.style.transform = `translateX(${(slotXs[finalSlot] - homes[startIdx].x) / scale}px)`;
      // After the settle transition, kill transitions + clear transforms +
      // commit the reorder in the same frame so there's no visual snap-back.
      setTimeout(() => {
        for (const h of homes) { h.el.style.transition = 'none'; h.el.style.transform = ''; }
        if (liveOrder.join('|') !== order.join('|')) onReorder(liveOrder);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          for (const h of homes) h.el.style.transition = '';
        }));
      }, 180);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  };

  return (
    <div ref={ref} data-dc-slot={id} style={{ position: 'relative', flexShrink: 0 }}>
      <div className="dc-labelrow" style={{ position: 'absolute', bottom: '100%', left: -4, marginBottom: 4, color: DC.label }}>
        <div className="dc-grip" onPointerDown={onGripDown} title="Drag to reorder">
          <svg width="9" height="13" viewBox="0 0 9 13" fill="currentColor"><circle cx="2" cy="2" r="1.1"/><circle cx="7" cy="2" r="1.1"/><circle cx="2" cy="6.5" r="1.1"/><circle cx="7" cy="6.5" r="1.1"/><circle cx="2" cy="11" r="1.1"/><circle cx="7" cy="11" r="1.1"/></svg>
        </div>
        <div className="dc-labeltext" onClick={onFocus} title="Click to focus">
          <DCEditable value={label} onChange={onRename} onClick={(e) => e.stopPropagation()}
            style={{ fontSize: 15, fontWeight: 500, color: DC.label, lineHeight: 1 }} />
        </div>
      </div>
      <button className="dc-expand" onClick={onFocus} onPointerDown={(e) => e.stopPropagation()} title="Focus">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 1h4v4M5 11H1V7M11 1L7.5 4.5M1 11l3.5-3.5"/></svg>
      </button>
      <div className="dc-card"
        style={{ borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,.08),0 4px 16px rgba(0,0,0,.06)', overflow: 'hidden', width, height, background: '#fff', ...style }}>
        {children || <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb', fontSize: 13, fontFamily: DC.font }}>{id}</div>}
      </div>
    </div>
  );
}

// Inline rename — commits on blur or Enter.
function DCEditable({ value, onChange, style, tag = 'span', onClick }) {
  const T = tag;
  return (
    <T className="dc-editable" contentEditable suppressContentEditableWarning
      onClick={onClick}
      onPointerDown={(e) => e.stopPropagation()}
      onBlur={(e) => onChange && onChange(e.currentTarget.textContent)}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); } }}
      style={style}>{value}</T>
  );
}

// ─────────────────────────────────────────────────────────────
// Focus mode — overlay one artboard; ←/→ within section, ↑/↓ across
// sections, Esc or backdrop click to exit.
// ─────────────────────────────────────────────────────────────
function DCFocusOverlay({ entry, sectionMeta, sectionOrder }) {
  const ctx = React.useContext(DCCtx);
  const { sectionId, artboard } = entry;
  const sec = ctx.section(sectionId);
  const meta = sectionMeta[sectionId];
  const peers = meta.slotIds;
  const aid = artboard.props.id ?? artboard.props.label;
  const idx = peers.indexOf(aid);
  const secIdx = sectionOrder.indexOf(sectionId);

  const go = (d) => { const n = peers[(idx + d + peers.length) % peers.length]; if (n) ctx.setFocus(`${sectionId}/${n}`); };
  const goSection = (d) => {
    const ns = sectionOrder[(secIdx + d + sectionOrder.length) % sectionOrder.length];
    const first = sectionMeta[ns] && sectionMeta[ns].slotIds[0];
    if (first) ctx.setFocus(`${ns}/${first}`);
  };

  React.useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); goSection(-1); }
      if (e.key === 'ArrowDown') { e.preventDefault(); goSection(1); }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  });

  const { width = 260, height = 480, children } = artboard.props;
  const [vp, setVp] = React.useState({ w: window.innerWidth, h: window.innerHeight });
  React.useEffect(() => { const r = () => setVp({ w: window.innerWidth, h: window.innerHeight }); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, []);
  const scale = Math.max(0.1, Math.min((vp.w - 200) / width, (vp.h - 260) / height, 2));

  const [ddOpen, setDd] = React.useState(false);
  const Arrow = ({ dir, onClick }) => (
    <button onClick={(e) => { e.stopPropagation(); onClick(); }}
      style={{ position: 'absolute', top: '50%', [dir]: 28, transform: 'translateY(-50%)',
        border: 'none', background: 'rgba(255,255,255,.08)', color: 'rgba(255,255,255,.9)',
        width: 44, height: 44, borderRadius: 22, fontSize: 18, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .15s' }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.18)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.08)')}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d={dir === 'left' ? 'M11 3L5 9l6 6' : 'M7 3l6 6-6 6'} /></svg>
    </button>
  );

  // Portal to body so position:fixed is the real viewport regardless of any
  // transform on DesignCanvas's ancestors (including the canvas zoom itself).
  return ReactDOM.createPortal(
    <div onClick={() => ctx.setFocus(null)}
      onWheel={(e) => e.preventDefault()}
      style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(24,20,16,.6)', backdropFilter: 'blur(14px)',
        fontFamily: DC.font, color: '#fff' }}>

      {/* top bar: section dropdown (left) · close (right) */}
      <div onClick={(e) => e.stopPropagation()}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 72, display: 'flex', alignItems: 'flex-start', padding: '16px 20px 0', gap: 16 }}>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setDd((o) => !o)}
            style={{ border: 'none', background: 'transparent', color: '#fff', cursor: 'pointer', padding: '6px 8px',
              borderRadius: 6, textAlign: 'left', fontFamily: 'inherit' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.3 }}>{meta.title}</span>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ opacity: .7 }}><path d="M2 4l3.5 3.5L9 4"/></svg>
            </span>
            {meta.subtitle && <span style={{ display: 'block', fontSize: 13, opacity: .6, fontWeight: 400, marginTop: 2 }}>{meta.subtitle}</span>}
          </button>
          {ddOpen && (
            <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: 4, background: '#2a251f', borderRadius: 8,
              boxShadow: '0 8px 32px rgba(0,0,0,.4)', padding: 4, minWidth: 200, zIndex: 10 }}>
              {sectionOrder.map((sid) => (
                <button key={sid} onClick={() => { setDd(false); const f = sectionMeta[sid].slotIds[0]; if (f) ctx.setFocus(`${sid}/${f}`); }}
                  style={{ display: 'block', width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer',
                    background: sid === sectionId ? 'rgba(255,255,255,.1)' : 'transparent', color: '#fff',
                    padding: '8px 12px', borderRadius: 5, fontSize: 14, fontWeight: sid === sectionId ? 600 : 400, fontFamily: 'inherit' }}>
                  {sectionMeta[sid].title}
                </button>
              ))}
            </div>
          )}
        </div>
        <div style={{ flex: 1 }} />
        <button onClick={() => ctx.setFocus(null)}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.12)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          style={{ border: 'none', background: 'transparent', color: 'rgba(255,255,255,.7)', width: 32, height: 32,
            borderRadius: 16, fontSize: 20, cursor: 'pointer', lineHeight: 1, transition: 'background .12s' }}>×</button>
      </div>

      {/* card centered, label + index below — only the card itself stops
          propagation so any backdrop click (including the margins around
          the card) exits focus */}
      <div
        style={{ position: 'absolute', top: 64, bottom: 56, left: 100, right: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: width * scale, height: height * scale, position: 'relative' }}>
          <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left', background: '#fff', borderRadius: 2, overflow: 'hidden',
            boxShadow: '0 20px 80px rgba(0,0,0,.4)' }}>
            {children || <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb' }}>{aid}</div>}
          </div>
        </div>
        <div onClick={(e) => e.stopPropagation()} style={{ fontSize: 14, fontWeight: 500, opacity: .85, textAlign: 'center' }}>
          {(sec.labels || {})[aid] ?? artboard.props.label}
          <span style={{ opacity: .5, marginLeft: 10, fontVariantNumeric: 'tabular-nums' }}>{idx + 1} / {peers.length}</span>
        </div>
      </div>

      <Arrow dir="left" onClick={() => go(-1)} />
      <Arrow dir="right" onClick={() => go(1)} />

      {/* dots */}
      <div onClick={(e) => e.stopPropagation()}
        style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
        {peers.map((p, i) => (
          <button key={p} onClick={() => ctx.setFocus(`${sectionId}/${p}`)}
            style={{ border: 'none', padding: 0, cursor: 'pointer', width: 6, height: 6, borderRadius: 3,
              background: i === idx ? '#fff' : 'rgba(255,255,255,.3)' }} />
        ))}
      </div>
    </div>,
    document.body,
  );
}

// ─────────────────────────────────────────────────────────────
// Post-it — absolute-positioned sticky note
// ─────────────────────────────────────────────────────────────
function DCPostIt({ children, top, left, right, bottom, rotate = -2, width = 180 }) {
  return (
    <div style={{
      position: 'absolute', top, left, right, bottom, width,
      background: DC.postitBg, padding: '14px 16px',
      fontFamily: '"Comic Sans MS", "Marker Felt", "Segoe Print", cursive',
      fontSize: 14, lineHeight: 1.4, color: DC.postitText,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 5,
    }}>{children}</div>
  );
}

Object.assign(window, { DesignCanvas, DCSection, DCArtboard, DCPostIt });



// ===== primitives.jsx =====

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

Object.assign(window, { Icon, PlatoonMark, Btn, Chip, fmtTime, parseTs, useAudioPlayer });


// ===== data.jsx =====

// Shared data for all variations
const INTERVIEW_LIST = [
  { id: 'i1', name: '0416 자산운영본부장', subtitle: '자산 경량화 및 운영 효율화에 대한...', type: 'Expert', segment: '자산운용', jobTitle: '본부장', company: '삼성SRA', network: 'Internal', cost: '—', createdBy: 'junhee woo', date: 'Apr 22, 11:28 AM', duration: '1:05:30', status: 'processed' },
  { id: 'i2', name: '0416 자산운영본부장', subtitle: '자산 경량화 및 운영 효율화에 대한...', type: 'Expert', segment: '자산운용', jobTitle: '본부장', company: '삼성SRA', network: 'Internal', cost: '—', createdBy: 'junhee woo', date: 'Apr 22, 11:03 AM', duration: '0:58:12', status: 'reprocessing' },
  { id: 'i3', name: '정민경1', subtitle: '2단계 가설 검증 프레임워크 논의', type: 'Expert', segment: '컨설팅', jobTitle: '시니어', company: 'BCG', network: 'External', cost: '$450', createdBy: 'junhee woo', date: 'Apr 22, 10:54 AM', duration: '0:42:08', status: 'processed' },
  { id: 'i4', name: '몽골_trimmed_2m6s', subtitle: '몽골 POS 인프라 현황 및 경쟁 구도', type: 'Expert', segment: '리테일', jobTitle: 'VP', company: 'MobiCom', network: 'External', cost: '$300', createdBy: 'junhee woo', date: 'Apr 20, 05:59 PM', duration: '0:02:06', status: 'processed' },
  { id: 'i5', name: 'trimmed_최승리님_5...', subtitle: 'BCG 컨설턴트의 전략 수립 경험과 인사이트', type: 'Expert', segment: '컨설팅', jobTitle: 'Principal', company: 'BCG', network: 'External', cost: '$520', createdBy: 'junhee woo', date: 'Apr 20, 05:47 PM', duration: '1:12:44', status: 'processed' },
  { id: 'i6', name: '0414 물류운영팀장', subtitle: '콜드체인 운영 효율화 방안 및 파트너사 관리', type: 'Expert', segment: '물류', jobTitle: '팀장', company: 'CJ대한통운', network: 'Internal', cost: '—', createdBy: 'junhee woo', date: 'Apr 14, 03:22 PM', duration: '0:48:30', status: 'processed' },
  { id: 'i7', name: '0412 리테일 CEO 인터뷰', subtitle: '오프라인 매장 디지털 전환 전략 논의', type: 'Expert', segment: '리테일', jobTitle: 'CEO', company: 'GS리테일', network: 'External', cost: '$680', createdBy: 'junhee woo', date: 'Apr 12, 09:15 AM', duration: '1:28:05', status: 'processed' },
];

// Interview detail data (the 0416 자산운영본부장 interview)
const INTERVIEW_DETAIL = {
  id: 'i1',
  title: '0416 자산운영본부장',
  subtitle: '자산 경량화 및 운영 효율화 중심의 성장 전략 수립을 위한 자산운영본부장의 주요 자산 현안 점검 및 신사업 제안',
  duration: '1:05:30',
  date: 'Apr 22, 2026',
  expert: { name: '김영수', role: '자산운영본부장', company: '삼성SRA' },
  breadcrumb: ['Default', '0416 자산운영본부장'],
  sections: [
    {
      id: 's1',
      title: '본부장 업무 범위',
      questions: [
        {
          q: '본부장님이 현재 총괄하시는 업무의 범위가 어떤 부분인가요?',
          ts: '00:30',
          bullets: [
            { text: '임대 공간의 매출 및 수익 관리: 신규 매출 파트인 임대 공간(별관, 지하 1–3층, 지하 씨씨 매장 포함)을 총괄하며, 고정적인 임대 매출과 수익을 발생시키고 관리함', ts: '00:57' },
            { text: '시설 관리 총괄 및 현업: 호텔과 임대 매장을 포함한 대규모 시설관리 사업장의 시설 관리를 담당하며, 소유한 건축물 전체를 관리함. 외부 N개 프로퍼티의 시설업도 합업을 진행함', ts: '00:57', refs: ['00:57', '02:51'] },
            { text: '기술 서비스 및 투자 계획 관리: 건축팀을 통해 캐펙스(CAPEX) 및 시설 투자 계획을 수립하고 내부 의사결정을 받아 집행하는 등 기술 서비스 업무를 관장함', ts: '02:02' },
          ],
        },
      ],
    },
    {
      id: 's2',
      title: '회사 성장 전략',
      questions: [
        {
          q: '회사가 앞으로 지금보다 2배 혹은 2.5배 이상의 크기로 성장해야 한다면, 그 속도감과 무게감을 고려할 때 어떤 방식으로 성장하는 것이 적절한가요?',
          ts: '03:53',
          bullets: [
            { text: '자산 가치 상승을 통한 장기 성장 추구: 호텔업은 단기 수익률이 낮으므로, 장기적으로는 지가 및 자산 가치 상승을 통한 캐피털 게인(Capital Gain)으로 성장하는 방향을 고려해야 함', ts: '04:34' },
            { text: '마이트 자산 중심의 네트워크 확장: 현재는 검증된 운영 역량을 바탕으로 마이트형 성격의 프로퍼티를 확장해 나가는 것이 바람직하며, 이는 본진(삼성동 OPCC)가 2040년 이후 미래가 불확실한 상황을 고려한 전략임', ts: '05:38', refs: ['05:38', '04:34', '00:57'] },
            { text: '거점 프로퍼티 중심의 단계적 성장: 핵심 거점 프로퍼티를 중심으로 네트워크처럼 연결된 라이트 자산을 계속 확장하여 규모를 키우다가, 2035년 이후 본진의 미래가 결정되면 추가적인 대규모 투자를 결정하는 단계적 성장 경로가 예상됨', ts: '05:38' },
          ],
        },
      ],
    },
    {
      id: 's3',
      title: '기존 자산 운영 및 개선',
      questions: [
        {
          q: '현재 보유한 세 가지 자산의 시설 관리, 임대 관리, 투자 관점에서 회사의 자산 가치, 수익성, 운영 용이성을 높이기 위해 개선이 필요하다고 생각하는 과제가 무엇인가요?',
          ts: '06:12',
          bullets: [
            { text: '내부 프로세스 및 R&R 정립: 조직 개편을 포함한 명확한 역할과 책임(R&R) 정립이 필요하며, 특히 투자 및 개선 활동에 대한 명확한 프로토콜이 부족하여 연내 수립을 목표로 하고 있음', ts: '07:45' },
            { text: '생산성 및 효율 개선: 시설 노후화와 비효율적인 공간 사용 형태로 인해 생산성이 낮지 않은 점이 문제로, 투자 금액을 고려하여 지속적인 내부 스터디를 통해 개선 방안을 모색 중임', ts: '08:53', refs: ['08:53', '02:02'] },
          ],
        },
        {
          q: '언급하신 생산성이 어떤 것을 의미하는지 구체적으로 설명해 줄 수 있을까요?',
          ts: '09:51',
          bullets: [
            { text: '생산성의 정의: 생산성이란 유사한 면적을 가진 경쟁 호텔(그랜드 인터, 웨스틴 등)과 비교했을 때의 단위 면적당 매출과 이익을 의미함', ts: '09:56' },
            { text: '생산성 향상 방안: 비용이 비교적 고정적이므로 매출 증대를 통한 생산성 향상이 핵심 과제이며, 이를 위해 객실 사이즈를 줄여 객실 수를 늘리는 방안이 검토되었음', ts: '10:56' },
          ],
        },
      ],
    },
  ],
  keySummary: [
    { title: '자산 포트폴리오 전략', text: '본진(삼성동 OPCC)의 2040년 이후 미래가 불확실한 상황에서, 검증된 운영 역량을 바탕으로 마이트형 성격의 프로퍼티를 네트워크처럼 확장해 나가는 단계적 성장 경로가 예상됨.' },
    { title: '성장 철학', text: '호텔업 단기 수익률의 한계를 인정하고, 지가 상승과 자산 가치 상승을 통한 캐피털 게인을 중심에 둔 장기 성장 전략이 제시됨.' },
    { title: '시급 과제', text: 'R&R 정립과 투자 프로토콜 부재가 가장 시급한 내부 과제로 꼽혔으며, 연내 수립을 목표로 하고 있음.' },
    { title: '생산성 벤치마크', text: '그랜드 인터콘티넨탈, 웨스틴 등 유사 면적 호텔 대비 단위 면적당 매출/이익을 지표로 삼고 있으며, 객실 다운사이징을 통한 객실 수 확대가 검토됨.' },
  ],
  transcript: [
    { speaker: 'Analyst', ts: '00:00', text: '진행 방향에 대해서 설명드린 것 같은데 개략적인 거는 전달드린 것 같고요. 그래서 사실 저희가 이번 주에 이에 인터뷰하고 그 논의드렸으니 들을 수 있는 거는 그냥 솔직히 말씀하셔도 되지 않을까 싶은 겁니다. 그래서 저희가 성장이라는 테마는 있는데 그 관점에서 그냥 본부장님 보시기에 중요하다 싶은 거 말씀해 주시면 될 것 같습니다.' },
    { speaker: 'Analyst', ts: '00:30', text: '추가적으로 어떻게 하면 좋을까라든가 바탕 라운지의 효과성을 찾을 수 있는 레버들 찾고 있는 게 두 번째입니다. 그래서 제가 좀 더 이렇게 논의를 드려내 질문을 확장하면 될 것 같습니다. 그런데 제가 좀 걱정 되지않게 하는 질문은 드리면 저희 본부장님 기억에서 게시는 답이 꼭 된 부분의 업무들을 총괄하고 계신다고 하셨는데 이해가 돼서 제기 이해하고 계시면 좋을 것 같습니다.' },
    { speaker: 'Expert', ts: '00:57', text: '일단 저희는 매출의 큰 파트를 처음 만들고 있는 임대 공간에 대한 스킬을 커버하고 있고 그 임대 공간 말씀 드리는 세트에 키지 이제 별관을 비롯해서 지하 3층 2층 그리고 이제 지하 씨씨 매장까지 그 부분에 대한 임대 고정적인 매출과 수익을 매년 내고 도입에 그 부분에 대한 매출을 수익이 발생하는 데 일단 관리를 하고 있고요.' },
    { speaker: 'Expert', ts: '02:02', text: '하는 이제 공간에 대한 전체적인 요 건축물은 저희가 소유이기 때문에 여기에 있는 시설들의 인원이 조금 더 많이 관리하고 있는 범위도 조금 더 크고요. 그래서 그 시설 관리에 대한 전체적인 업무 그리고 다른 두 개 프로젝트에 있는 시설이 설립되고 해당 합업을 같이 하고 있습니다.' },
    { speaker: 'Expert', ts: '02:51', text: '그래서 이제 거기는 임대 공간을 이제 수익과 매출 수익을 원 파트를 담당하고 있고 나머지 시설과 터비니 서비스를 관장하는 그 부분은 주로 비용을 집행하는 쪽에서 업무를 하고 있는 것 같습니다.' },
    { speaker: 'Analyst', ts: '03:09', text: '네 완전 잘 이해했습니다. 좀 더 질문을 드리자면 이제 질문이 이제 확장될 수 있으니까 편하게 좀 질문드리면 일단 저희가 이번에 과제하면 다니고 이제 앞으로도 회사가 5년 뒤에 성장을 해야 한다 확신을 해야 한다는 모토는 정해진 것 같은데.' },
    { speaker: 'Expert', ts: '03:53', text: '네 그 관점에서 우리가 그걸 어떻게 볼 것이냐 특히 이제 앞뒤로 이제 분 하시는 중이실 텐데 그거에 대해서 어떻게 저희가 자산에 대한 뷰를 가져가야 하는지 부여 점검할 수 있는 관점을 좀 저희 공략을 해서 포트폴리오를 함께 디벨롭하고.' },
    { speaker: 'Expert', ts: '04:34', text: '그러니까 호텔업은 단기적으로 봤을 때 수익률이 낮은 사업이라서 장기적으로는 지가 상승이나 자산 가치 상승을 통한 캐피털 게인으로 성장해야 한다고 생각합니다. 그런 관점에서 보면 지금 보유한 자산들을 그 자체로 수익화하려고 하기보다는 장기 보유 관점에서 가치를 키우는 쪽이 맞다고 봐요.' },
    { speaker: 'Analyst', ts: '05:38', text: '그러면 본부장님께서 생각하시는 마이트형 프로퍼티라는 건 구체적으로 어떤 성격을 가진 자산을 말씀하시는 건가요?' },
    { speaker: 'Expert', ts: '05:38', text: '저희가 지금 운영 중인 자산들처럼 본격적인 대형 호텔이나 복합시설이 아니라, 검증된 운영 모델을 좀 더 가볍게 적용할 수 있는 형태의 자산들이에요. 규모는 작지만 수익률이 비교적 안정적이고, 네트워크처럼 여러 개를 연결해서 관리할 수 있는 그런 포트폴리오를 생각하고 있습니다.' },
  ],
};

// Nav items
const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'expert-sourcing', label: 'Expert Sourcing', icon: 'users' },
  { id: 'interviews', label: 'Interviews', icon: 'mic', active: true },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'question-tracker', label: 'Question Tracker', icon: 'grid', badge: 'NEW' },
  { id: 'chat', label: 'Chat', icon: 'chat', badge: 'NEW' },
  { id: 'questionnaires', label: 'Questionnaires', icon: 'list' },
  { id: 'executive-report', label: 'Executive Report', icon: 'report', badge: 'NEW' },
  { id: 'project-settings', label: 'Project Settings', icon: 'gear' },
];

Object.assign(window, { INTERVIEW_LIST, INTERVIEW_DETAIL, NAV_ITEMS });


// ===== variation-a-shell.jsx =====

// Variation A — "Refined": Closest to current structure, elevated with Apple polish.
// Familiar split view, but with proper hierarchy, spacing, and a proper audio player.

const AppA = ({ theme = 'dark', accent = 'blue', density = 'comfortable' }) => {
  const { useState, useEffect, useRef, useMemo } = React;
  const [view, setView] = useState('list'); // list | detail
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [openRow, setOpenRow] = useState(null);

  const openDetail = (id) => { setOpenRow(id); setView('detail'); };
  const back = () => setView('list');

  const themeVars = useMemo(() => themeA(theme, accent), [theme, accent]);

  return (
    <div className="appA" style={{
      ...themeVars,
      width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
      fontFeatureSettings: '"cv11", "ss01"', letterSpacing: -0.1,
    }}>
      <SidebarA collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(v => !v)}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopbarA/>
        {view === 'list'
          ? <InterviewListA onOpen={openDetail} selectedIds={selectedIds} setSelectedIds={setSelectedIds} density={density}/>
          : <InterviewDetailA onBack={back} itemId={openRow}/>}
      </div>
    </div>
  );
};

const themeA = (theme, accent) => {
  const accents = {
    blue:   { accent: 'oklch(62% 0.18 250)', accent2: 'oklch(70% 0.16 240)', accentHover: 'oklch(56% 0.19 250)' },
    indigo: { accent: 'oklch(58% 0.18 280)', accent2: 'oklch(66% 0.17 275)', accentHover: 'oklch(52% 0.19 280)' },
    graphite: { accent: 'oklch(55% 0.02 270)', accent2: 'oklch(62% 0.02 270)', accentHover: 'oklch(48% 0.02 270)' },
  };
  const a = accents[accent] || accents.blue;
  if (theme === 'light') {
    return {
      '--bg': 'oklch(98.5% 0.003 260)',
      '--surface': 'oklch(100% 0 0)',
      '--surface-2': 'oklch(96% 0.004 260)',
      '--surface-3': 'oklch(93% 0.005 260)',
      '--sidebar': 'oklch(97% 0.003 260)',
      '--border': 'oklch(90% 0.005 260)',
      '--border-strong': 'oklch(82% 0.005 260)',
      '--text': 'oklch(22% 0.01 260)',
      '--text-2': 'oklch(44% 0.008 260)',
      '--text-3': 'oklch(60% 0.006 260)',
      '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
      '--chip-bg': 'oklch(94% 0.004 260)', '--chip-fg': 'oklch(35% 0.01 260)',
      '--success': 'oklch(62% 0.14 150)', '--warning': 'oklch(70% 0.14 70)', '--danger': 'oklch(58% 0.18 25)',
      '--analyst': 'oklch(62% 0.14 45)', '--expert': 'oklch(55% 0.16 250)',
    };
  }
  return {
    '--bg': 'oklch(16% 0.008 260)',
    '--surface': 'oklch(19% 0.01 260)',
    '--surface-2': 'oklch(22% 0.01 260)',
    '--surface-3': 'oklch(26% 0.012 260)',
    '--sidebar': 'oklch(14% 0.008 260)',
    '--border': 'oklch(26% 0.01 260)',
    '--border-strong': 'oklch(34% 0.012 260)',
    '--text': 'oklch(95% 0.005 260)',
    '--text-2': 'oklch(72% 0.008 260)',
    '--text-3': 'oklch(55% 0.01 260)',
    '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
    '--chip-bg': 'oklch(26% 0.01 260)', '--chip-fg': 'oklch(78% 0.01 260)',
    '--success': 'oklch(72% 0.14 150)', '--warning': 'oklch(78% 0.14 70)', '--danger': 'oklch(68% 0.18 25)',
    '--analyst': 'oklch(75% 0.14 45)', '--expert': 'oklch(70% 0.15 250)',
  };
};

// ================= SIDEBAR =================
const SidebarA = ({ collapsed, onToggle }) => {
  const w = collapsed ? 60 : 220;
  return (
    <aside style={{
      width: w, flexShrink: 0, background: 'var(--sidebar)',
      borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
      transition: 'width 240ms cubic-bezier(.2,.8,.2,1)',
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
          <Icon name="tag" size={13}/>
          {!collapsed && <><span style={{ flex: 1, textAlign: 'left' }}>Default</span><Icon name="chevron-down" size={12}/></>}
        </button>
      </div>
      <nav style={{ flex: 1, padding: 8, overflow: 'auto' }}>
        {NAV_ITEMS.map(item => (
          <div key={item.id} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '8px 10px' : '7px 10px',
            borderRadius: 7, marginBottom: 2, cursor: 'pointer',
            background: item.active ? 'color-mix(in oklch, var(--accent) 18%, transparent)' : 'transparent',
            color: item.active ? 'var(--accent)' : 'var(--text-2)',
            fontSize: 13, fontWeight: item.active ? 550 : 450,
          }}
          onMouseEnter={e => { if (!item.active) e.currentTarget.style.background = 'var(--surface-2)'; }}
          onMouseLeave={e => { if (!item.active) e.currentTarget.style.background = 'transparent'; }}>
            <Icon name={item.icon} size={15} stroke={item.active ? 1.9 : 1.6}/>
            {!collapsed && (<>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--accent)', background: 'color-mix(in oklch, var(--accent) 16%, transparent)', padding: '2px 5px', borderRadius: 4, letterSpacing: 0.3 }}>{item.badge}</span>}
            </>)}
          </div>
        ))}
      </nav>
      <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 14, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11.5, fontWeight: 600 }}>N</div>
        {!collapsed && <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>junhee woo</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Work</div>
        </div>}
        <button onClick={onToggle} style={{
          width: 24, height: 24, border: 'none', background: 'transparent', color: 'var(--text-3)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4,
        }} title="Toggle sidebar">
          <Icon name="sidebar" size={14}/>
        </button>
      </div>
    </aside>
  );
};

// ================= TOPBAR =================
const TopbarA = () => (
  <header style={{
    height: 52, display: 'flex', alignItems: 'center', gap: 12,
    padding: '0 20px', borderBottom: '1px solid var(--border)',
    background: 'color-mix(in oklch, var(--bg) 80%, var(--surface) 20%)',
    backdropFilter: 'saturate(180%) blur(14px)',
  }}>
    <div style={{
      flex: 1, maxWidth: 560, height: 30, borderRadius: 8,
      background: 'var(--surface-2)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px',
      color: 'var(--text-3)', fontSize: 12.5,
    }}>
      <Icon name="search" size={13}/>
      <span style={{ flex: 1 }}>Search keywords, interviews, and projects</span>
      <span style={{ fontSize: 10.5, fontFamily: 'ui-monospace, monospace', color: 'var(--text-3)' }}>⌘K</span>
    </div>
    <div style={{ flex: 1 }}/>
    <Btn size="sm" variant="subtle" iconRight="chevron-down">Hybrid</Btn>
    <Btn size="sm" variant="ghost" icon="gear" title="Settings"/>
    <Btn size="sm" variant="ghost">Admin</Btn>
  </header>
);

// ================= INTERVIEW LIST =================
const InterviewListA = ({ onOpen, selectedIds, setSelectedIds, density }) => {
  const [sort, setSort] = useState('date');
  const [filter, setFilter] = useState('all');
  const rowH = density === 'compact' ? 40 : 48;
  const toggle = (id) => {
    const s = new Set(selectedIds);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelectedIds(s);
  };
  const toggleAll = () => {
    if (selectedIds.size === INTERVIEW_LIST.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(INTERVIEW_LIST.map(i => i.id)));
  };
  const allSelected = selectedIds.size === INTERVIEW_LIST.length;
  return (
    <main style={{ flex: 1, overflow: 'auto', padding: '24px 32px' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 2 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0 }}>My Interviews</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn variant="subtle" icon="download" size="md">Download <span style={{ color: 'var(--text-3)', marginLeft: 2 }}>{selectedIds.size}</span></Btn>
          <Btn variant="danger" icon="trash" size="md">Delete <span style={{ marginLeft: 2, opacity: 0.7 }}>{selectedIds.size}</span></Btn>
          <Btn variant="solid" icon="plus" size="md">New Interview</Btn>
        </div>
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 18 }}>
        {INTERVIEW_LIST.length} interviews · {selectedIds.size > 0 ? `${selectedIds.size} selected` : 'Tap a row to open'}
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
        {[
          ['all', 'All', INTERVIEW_LIST.length],
          ['internal', 'Internal', INTERVIEW_LIST.filter(i => i.network === 'Internal').length],
          ['external', 'External', INTERVIEW_LIST.filter(i => i.network === 'External').length],
          ['recent', 'Last 7 days', 4],
        ].map(([k, lbl, n]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            padding: '5px 11px', borderRadius: 7, fontSize: 12, fontWeight: 500,
            background: filter === k ? 'var(--surface-3)' : 'transparent',
            color: filter === k ? 'var(--text)' : 'var(--text-2)',
            border: '1px solid ' + (filter === k ? 'var(--border-strong)' : 'transparent'),
            cursor: 'pointer', fontFamily: 'inherit',
          }}>{lbl} <span style={{ color: 'var(--text-3)', marginLeft: 4 }}>{n}</span></button>
        ))}
        <div style={{ flex: 1 }}/>
        <Btn size="sm" variant="ghost" icon="filter">Filter</Btn>
        <Btn size="sm" variant="ghost" icon="sort">Sort: Date</Btn>
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--surface)', borderRadius: 12, border: '1px solid var(--border)',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '36px minmax(260px, 2.2fr) 78px 108px 108px 108px 84px 76px 120px 140px 30px',
          gap: 0, padding: '0 14px', height: 38,
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface-2)',
          fontSize: 11.5, fontWeight: 550, color: 'var(--text-3)',
          letterSpacing: 0.3, textTransform: 'uppercase',
          alignItems: 'center',
        }}>
          <div><input type="checkbox" checked={allSelected} onChange={toggleAll} style={{ accentColor: 'var(--accent)' }}/></div>
          <div>Name</div>
          <div>Type</div>
          <div>Segment</div>
          <div>Job Title</div>
          <div>Company</div>
          <div>Network</div>
          <div>Cost</div>
          <div>Created By</div>
          <div>Date</div>
          <div></div>
        </div>
        {INTERVIEW_LIST.map((it, i) => {
          const sel = selectedIds.has(it.id);
          return (
            <div key={it.id}
              onClick={() => onOpen(it.id)}
              style={{
                display: 'grid',
                gridTemplateColumns: '36px minmax(260px, 2.2fr) 78px 108px 108px 108px 84px 76px 120px 140px 30px',
                padding: '0 14px', height: rowH, alignItems: 'center',
                borderBottom: i < INTERVIEW_LIST.length - 1 ? '1px solid var(--border)' : 'none',
                background: sel ? 'color-mix(in oklch, var(--accent) 8%, transparent)' : 'transparent',
                cursor: 'pointer', fontSize: 13,
                transition: 'background 80ms ease',
              }}
              onMouseEnter={e => { if (!sel) e.currentTarget.style.background = 'var(--surface-2)'; }}
              onMouseLeave={e => { if (!sel) e.currentTarget.style.background = 'transparent'; }}
            >
              <div onClick={e => { e.stopPropagation(); toggle(it.id); }}>
                <input type="checkbox" checked={sel} onChange={() => {}} style={{ accentColor: 'var(--accent)' }}/>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: it.status === 'reprocessing' ? 'color-mix(in oklch, var(--accent) 20%, transparent)' : 'var(--surface-2)',
                  color: it.status === 'reprocessing' ? 'var(--accent)' : 'var(--text-2)',
                }}>
                  {it.status === 'reprocessing'
                    ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/></svg>
                    : <Icon name="mic" size={12} stroke={1.8}/>}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 500, color: 'var(--text)', fontSize: 13.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', letterSpacing: -0.1 }}>{it.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 1 }}>{it.subtitle}</div>
                </div>
              </div>
              <div><Chip tone="blue">{it.type}</Chip></div>
              <div style={{ color: 'var(--text-2)' }}>{it.segment || '—'}</div>
              <div style={{ color: 'var(--text-2)' }}>{it.jobTitle || '—'}</div>
              <div style={{ color: 'var(--text-2)' }}>{it.company || '—'}</div>
              <div><span style={{ fontSize: 12, color: it.network === 'Internal' ? 'var(--text-2)' : 'var(--accent)' }}>{it.network || '—'}</span></div>
              <div style={{ color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums' }}>{it.cost}</div>
              <div style={{ color: 'var(--text-2)' }}>{it.createdBy}</div>
              <div style={{ color: 'var(--text-3)', fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>{it.date}</div>
              <div style={{ color: 'var(--text-3)' }} onClick={e => e.stopPropagation()}><Icon name="more" size={16}/></div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, fontSize: 12, color: 'var(--text-3)' }}>
        <div>Showing 1–{INTERVIEW_LIST.length} of {INTERVIEW_LIST.length}</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span>Rows per page: 20</span>
          <Btn size="sm" variant="ghost" icon="chevron-left" disabled/>
          <Btn size="sm" variant="ghost" icon="chevron-right" disabled/>
        </div>
      </div>
    </main>
  );
};

Object.assign(window, { AppA, SidebarA, TopbarA, InterviewListA, themeA });


// ===== variation-a-detail.jsx =====

// Variation A — interview detail page (split view, refined)

const InterviewDetailA = ({ onBack, itemId }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const data = INTERVIEW_DETAIL;
  const [tab, setTab] = useState('qa'); // qa | summary | fullnote
  const [showUnref, setShowUnref] = useState(true);
  const [noteDownloadOpen, setNoteDownloadOpen] = useState(false);
  const [transDownloadOpen, setTransDownloadOpen] = useState(false);
  const audio = useAudioPlayer(parseTs(data.duration));
  const transcriptRef = useRef(null);
  const scriptRef = useRef(null);
  const noteDlRef = useRef(null);
  const transDlRef = useRef(null);

  // Close download menus on outside click
  useEffect(() => {
    const onDoc = (e) => {
      if (noteDlRef.current && !noteDlRef.current.contains(e.target)) setNoteDownloadOpen(false);
      if (transDlRef.current && !transDlRef.current.contains(e.target)) setTransDownloadOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  // Auto-scroll transcript to currently-playing line
  const activeIdx = useMemo(() => {
    let found = -1;
    for (let i = 0; i < data.transcript.length; i++) {
      if (parseTs(data.transcript[i].ts) <= audio.t) found = i;
    }
    return found;
  }, [audio.t, data.transcript]);

  useEffect(() => {
    if (!transcriptRef.current || activeIdx < 0) return;
    const el = transcriptRef.current.querySelector(`[data-tidx="${activeIdx}"]`);
    if (el) {
      const container = transcriptRef.current;
      const top = el.offsetTop - container.offsetTop - 40;
      container.scrollTo({ top, behavior: 'smooth' });
    }
  }, [activeIdx]);

  const jumpTo = (ts) => {
    audio.setT(parseTs(ts));
    if (!audio.playing) audio.setPlaying(true);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Detail header */}
      <div style={{
        padding: '18px 28px 14px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>
          <button onClick={onBack} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Icon name="chevron-left" size={12}/> Interviews
          </button>
          <span>/</span><span>Default</span><span>/</span>
          <span style={{ color: 'var(--text-2)' }}>{data.title}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0, marginBottom: 6 }}>{data.title}</h1>
            <p style={{ fontSize: 13, color: 'var(--text-2)', margin: 0, lineHeight: 1.5, maxWidth: 900 }}>{data.subtitle}</p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-3)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="clock" size={12}/>{data.duration}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="calendar" size={12}/>{data.date}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="speaker" size={12}/>{data.expert.name} · {data.expert.role} · {data.expert.company}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Btn variant="ghost" icon="share" size="sm">Share</Btn>
            <Btn variant="ghost" icon="edit" size="sm">Edit</Btn>
          </div>
        </div>
      </div>

      {/* Split panes */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.15fr 1fr', minHeight: 0 }}>
        {/* Left: Q&A Script */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, borderRight: '1px solid var(--border)' }}>
          {/* Tabs */}
          <div style={{
            display: 'flex', alignItems: 'center', padding: '0 24px',
            height: 46, borderBottom: '1px solid var(--border)', gap: 2,
          }}>
            {[['qa', 'Q&A Script'], ['summary', 'Key Summary'], ['fullnote', 'Full Note']].map(([k, lbl]) => (
              <button key={k} onClick={() => setTab(k)} style={{
                position: 'relative', padding: '0 14px', height: 46, border: 'none',
                background: 'transparent', color: tab === k ? 'var(--text)' : 'var(--text-3)',
                fontSize: 13, fontWeight: tab === k ? 550 : 450, cursor: 'pointer',
                fontFamily: 'inherit', letterSpacing: -0.1,
              }}>
                {lbl}
                {tab === k && <div style={{
                  position: 'absolute', left: 14, right: 14, bottom: -1, height: 2,
                  background: 'var(--accent)', borderRadius: 1,
                }}/>}
              </button>
            ))}
            <div style={{ flex: 1 }}/>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <span>Show unreferenced</span>
                <Toggle on={showUnref} onChange={() => setShowUnref(v => !v)}/>
              </label>
              <span style={{ width: 1, height: 16, background: 'var(--border)', margin: '0 4px' }}/>
              <Btn size="sm" variant="ghost" icon="edit">Edit</Btn>
              <Btn size="sm" variant="ghost" icon="copy">Copy</Btn>
              <div ref={noteDlRef} style={{ position: 'relative' }}>
                <Btn size="sm" variant="ghost" icon="download" active={noteDownloadOpen} onClick={() => setNoteDownloadOpen(v => !v)}>Download</Btn>
                {noteDownloadOpen && <NoteDownloadPanel tab={tab} onClose={() => setNoteDownloadOpen(false)}/>}
              </div>
            </div>
          </div>

          {/* Scriptable content */}
          <div ref={scriptRef} style={{ flex: 1, overflow: 'auto', padding: '24px 28px 140px' }}>
            {tab === 'qa' && <QAScriptA sections={data.sections} onJump={jumpTo}/>}
            {tab === 'summary' && <SummaryA items={data.keySummary}/>}
            {tab === 'fullnote' && <FullNoteA sections={data.sections}/>}
          </div>
        </div>

        {/* Right: Transcript */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '0 18px 0 22px', height: 46, display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 550 }}>Transcript</span>
              <Chip tone="neutral">KO · {data.transcript.length} lines</Chip>
            </div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <Btn size="sm" variant="ghost" icon="search"/>
              <div ref={transDlRef} style={{ position: 'relative' }}>
                <Btn size="sm" variant="ghost" icon="download" active={transDownloadOpen} onClick={() => setTransDownloadOpen(v => !v)}>Download</Btn>
                {transDownloadOpen && <TranscriptDownloadMenu onClose={() => setTransDownloadOpen(false)}/>}
              </div>
              <Btn size="sm" variant="ghost" icon="more"/>
            </div>
          </div>
          <div ref={transcriptRef} style={{ flex: 1, overflow: 'auto', padding: '18px 22px 140px' }}>
            {data.transcript.map((line, i) => {
              const isActive = i === activeIdx;
              const isExpert = line.speaker === 'Expert';
              const speakerColor = isExpert ? 'var(--expert)' : 'var(--analyst)';
              return (
                <div key={i} data-tidx={i} onClick={() => jumpTo(line.ts)} style={{
                  padding: '10px 12px', borderRadius: 8, cursor: 'pointer',
                  background: isActive ? 'color-mix(in oklch, var(--accent) 10%, transparent)' : 'transparent',
                  marginBottom: 4,
                  borderLeft: `2px solid ${isActive ? 'var(--accent)' : 'transparent'}`,
                  transition: 'background 120ms',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--surface-2)'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span style={{
                      fontSize: 11, fontWeight: 600, color: speakerColor,
                      textTransform: 'uppercase', letterSpacing: 0.5,
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: 2, background: speakerColor }}/>
                      {line.speaker}
                    </span>
                    <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>{line.ts}</span>
                    {isActive && <Icon name="play" size={10} style={{ color: 'var(--accent)' }}/>}
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.65, color: isActive ? 'var(--text)' : 'var(--text-2)' }}>
                    {line.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Audio player */}
      <AudioPlayerA audio={audio}/>
    </div>
  );
};

const Toggle = ({ on, onChange }) => (
  <button onClick={onChange} style={{
    width: 30, height: 18, borderRadius: 9, padding: 2, border: 'none', cursor: 'pointer',
    background: on ? 'var(--accent)' : 'var(--surface-3)',
    display: 'flex', alignItems: 'center',
    transition: 'background 160ms',
  }}>
    <div style={{
      width: 14, height: 14, borderRadius: 7, background: '#fff',
      transform: `translateX(${on ? 12 : 0}px)`,
      transition: 'transform 160ms cubic-bezier(.2,.8,.2,1)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
    }}/>
  </button>
);

const QAScriptA = ({ sections, onJump }) => (
  <div>
    {sections.map(sec => (
      <section key={sec.id} style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 14px', letterSpacing: -0.2 }}>{sec.title}</h2>
        {sec.questions.map((q, qi) => (
          <div key={qi} style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 4, alignSelf: 'stretch', background: 'var(--accent)', borderRadius: 2, marginTop: 3, marginBottom: 3 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 550, lineHeight: 1.55, letterSpacing: -0.1 }}>
                  {q.q}
                  <TimestampPill ts={q.ts} refs={q.refs} onJump={onJump}/>
                </div>
              </div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0 14px' }}>
              {q.bullets.map((b, bi) => (
                <li key={bi} style={{
                  position: 'relative', paddingLeft: 16, marginBottom: 8,
                  fontSize: 13, lineHeight: 1.65, color: 'var(--text-2)',
                }}>
                  <span style={{ position: 'absolute', left: 0, top: 9, width: 4, height: 4, borderRadius: 2, background: 'var(--text-3)' }}/>
                  {b.text}
                  <TimestampPill ts={b.ts} refs={b.refs} onJump={onJump}/>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    ))}
  </div>
);

// Timestamp pill — supports multiple refs. Shows first ref, cycles on click.
const TimestampPill = ({ ts, refs, onJump }) => {
  const { useState } = React;
  const list = (refs && refs.length > 0) ? refs : [ts];
  const [idx, setIdx] = useState(0);
  const current = list[idx];
  const multi = list.length > 1;
  const next = () => {
    const n = (idx + 1) % list.length;
    setIdx(n);
    onJump(list[n]);
  };
  const handle = (e) => {
    e.stopPropagation();
    if (multi) { next(); } else { onJump(current); }
  };
  return (
    <button onClick={handle} title={multi ? `${list.length} references — click to cycle` : `Jump to ${current}`} style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      marginLeft: 6, padding: '1px 6px', borderRadius: 4,
      background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
      color: 'var(--accent)', fontSize: 10.5, fontWeight: 500,
      fontVariantNumeric: 'tabular-nums', border: 'none', cursor: 'pointer',
      fontFamily: 'ui-monospace, "SF Mono", monospace', verticalAlign: 'middle',
      position: 'relative',
    }}>
      <Icon name="play" size={8}/> {current}
      {multi && (
        <span style={{
          marginLeft: 2, padding: '0 4px',
          borderRadius: 6,
          background: 'var(--accent)', color: '#fff',
          fontSize: 9, fontWeight: 600, lineHeight: '12px', minWidth: 14, textAlign: 'center',
        }}>{list.length}</span>
      )}
    </button>
  );
};

const SummaryA = ({ items }) => (
  <div>
    <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 8, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550 }}>Key Insights</div>
    <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 22px', letterSpacing: -0.3, maxWidth: 600 }}>
      본부장이 그리는 성장의 두 축: <span style={{ color: 'var(--accent)' }}>마이트 네트워크 확장</span>과 캐피털 게인 중심의 장기 관점
    </h2>
    <div style={{ display: 'grid', gap: 12 }}>
      {items.map((it, i) => (
        <div key={i} style={{
          padding: 16, borderRadius: 10, border: '1px solid var(--border)',
          background: 'var(--surface)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: 5, background: 'color-mix(in oklch, var(--accent) 16%, transparent)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>{i + 1}</div>
            <h3 style={{ fontSize: 13.5, fontWeight: 600, margin: 0, letterSpacing: -0.1 }}>{it.title}</h3>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--text-2)', margin: 0 }}>{it.text}</p>
        </div>
      ))}
    </div>
  </div>
);

const FullNoteA = ({ sections }) => (
  <div style={{ fontSize: 13.5, lineHeight: 1.75, color: 'var(--text-2)', maxWidth: 720 }}>
    <p style={{ marginTop: 0 }}>
      본 인터뷰는 자산운영본부장과의 논의를 통해, 현재 <b style={{ color: 'var(--text)' }}>본진(삼성동 OPCC)의 장기 불확실성</b>을 전제로 자산 포트폴리오의 방향을 점검하기 위해 진행되었다. 본부장은 호텔업의 단기 수익률 한계를 인정하면서, 지가 및 자산 가치 상승에 기반한 캐피털 게인 중심의 장기 관점을 제시하였다.
    </p>
    {sections.map(sec => (
      <div key={sec.id} style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text)', marginTop: 24 }}>{sec.title}</h3>
        {sec.questions.map((q, qi) => (
          <div key={qi}>
            <p style={{ marginBottom: 6 }}>
              {q.bullets.map(b => b.text).join(' 또한, ')}
            </p>
          </div>
        ))}
      </div>
    ))}
  </div>
);

// ================= AUDIO PLAYER =================
const AudioPlayerA = ({ audio }) => {
  const { useRef } = React;
  const barRef = useRef(null);
  const seek = (e) => {
    const rect = barRef.current.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audio.setT(Math.max(0, Math.min(audio.total, pct * audio.total)));
  };
  const pct = (audio.t / audio.total) * 100;
  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--surface) 90%, var(--bg) 10%)',
      padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <Btn size="sm" variant="ghost" icon="skip-back" onClick={() => audio.setT(Math.max(0, audio.t - 15))}/>
        <button onClick={() => audio.setPlaying(!audio.playing)} style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: 'var(--accent)', color: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 1px 4px color-mix(in oklch, var(--accent) 40%, transparent)',
        }}>
          <Icon name={audio.playing ? 'pause' : 'play'} size={16}/>
        </button>
        <Btn size="sm" variant="ghost" icon="skip-fwd" onClick={() => audio.setT(Math.min(audio.total, audio.t + 15))}/>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
        <span style={{ fontSize: 11.5, color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', minWidth: 50 }}>{fmtTime(audio.t)}</span>
        <div ref={barRef} onClick={seek} style={{
          flex: 1, height: 4, borderRadius: 2, background: 'var(--surface-3)',
          cursor: 'pointer', position: 'relative',
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: `${pct}%`, background: 'var(--accent)', borderRadius: 2,
            transition: 'width 120ms linear',
          }}/>
          <div style={{
            position: 'absolute', left: `${pct}%`, top: '50%',
            width: 12, height: 12, borderRadius: 6, background: '#fff',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            border: '2px solid var(--accent)',
            opacity: audio.playing || audio.t > 0 ? 1 : 0.8,
          }}/>
        </div>
        <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', minWidth: 50 }}>{fmtTime(audio.total)}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button onClick={() => audio.setSpeed(audio.speed === 2 ? 1 : audio.speed === 1.5 ? 2 : audio.speed === 1 ? 1.5 : 1)} style={{
          padding: '4px 9px', borderRadius: 6, border: '1px solid var(--border)',
          background: 'transparent', color: 'var(--text-2)', fontSize: 11.5, fontWeight: 550,
          cursor: 'pointer', fontFamily: 'inherit', fontVariantNumeric: 'tabular-nums',
        }}>{audio.speed}×</button>
        <Btn size="sm" variant="ghost" icon="volume"/>
      </div>
    </div>
  );
};

// Note download panel \u2014 anchored popover on note header. Matches screenshot 2:
// radio row [Text / Word / Excel] + [Download] [Send to email]\nconst NoteDownloadPanel = ({ tab, onClose }) => {\n  const { useState } = React;\n  const [fmt, setFmt] = useState('text');\n  const opts = [\n    { k: 'text', label: 'Text' },\n    { k: 'word', label: 'Word' },\n    { k: 'excel', label: 'Excel' },\n  ];\n  return (\n    <div style={{\n      position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 20,\n      background: 'var(--surface)', border: '1px solid var(--border)',\n      borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)',\n      padding: '12px 14px', minWidth: 280,\n    }}>\n      <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 8, fontWeight: 550, letterSpacing: 0.3, textTransform: 'uppercase' }}>\n        Download {tab === 'qa' ? 'Q&amp;A script' : tab === 'summary' ? 'Key summary' : 'Full note'}\n      </div>\n      <div style={{ display: 'flex', gap: 14, marginBottom: 10 }}>\n        {opts.map(o => (\n          <label key={o.k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text)', cursor: 'pointer' }}>\n            <RadioDot on={fmt === o.k} onClick={() => setFmt(o.k)}/>\n            {o.label}\n          </label>\n        ))}\n      </div>\n      <div style={{ display: 'flex', gap: 6 }}>\n        <Btn size=\"sm\" variant=\"subtle\" icon=\"download\" onClick={onClose}>Download</Btn>\n        <Btn size=\"sm\" variant=\"ghost\" icon=\"mail\" onClick={onClose}>Send to email</Btn>\n      </div>\n    </div>\n  );\n};\n\nconst RadioDot = ({ on, onClick }) => (\n  <span onClick={onClick} style={{\n    width: 14, height: 14, borderRadius: 7,\n    border: `1.5px solid ${on ? 'var(--accent)' : 'var(--border-strong, var(--text-3))'}`,\n    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',\n    background: 'transparent', flexShrink: 0,\n  }}>\n    {on && <span style={{ width: 7, height: 7, borderRadius: 4, background: 'var(--accent)' }}/>}\n  </span>\n);\n\n// Transcript download menu \u2014 list-style dropdown matching screenshot 1\nconst TranscriptDownloadMenu = ({ onClose }) => {\n  const items = [\n    { k: 'txt', icon: 'file-text', label: 'Download as Text', ext: '.txt' },\n    { k: 'prompt', icon: 'sparkles', label: 'Download as Text for Prompting', ext: '.txt' },\n    { k: 'docx', icon: 'file-text', label: 'Download as Word', ext: '.docx' },\n    { k: 'xlsx', icon: 'file-text', label: 'Download as Excel', ext: '.xlsx' },\n    { k: 'audio', icon: 'file-audio', label: 'Download Audio File', ext: '.m4a', divider: true },\n  ];\n  return (\n    <div style={{\n      position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 20,\n      background: 'var(--surface)', border: '1px solid var(--border)',\n      borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)',\n      padding: 6, minWidth: 260, overflow: 'hidden',\n    }}>\n      {items.map(it => (\n        <React.Fragment key={it.k}>\n          {it.divider && <div style={{ height: 1, background: 'var(--border)', margin: '4px 2px' }}/>}\n          <button onClick={onClose} style={{\n            display: 'flex', alignItems: 'center', gap: 10, width: '100%',\n            padding: '8px 10px', border: 'none', background: 'transparent',\n            color: 'var(--text)', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',\n            borderRadius: 6, textAlign: 'left',\n          }}\n          onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}\n          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>\n            <Icon name={it.icon} size={14} style={{ color: 'var(--text-2)' }}/>\n            <span style={{ flex: 1 }}>{it.label}</span>\n            <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace' }}>{it.ext}</span>\n          </button>\n        </React.Fragment>\n      ))}\n    </div>\n  );\n};\n\nObject.assign(window, { InterviewDetailA, AudioPlayerA, QAScriptA, SummaryA, FullNoteA, Toggle, TimestampPill, NoteDownloadPanel, TranscriptDownloadMenu });


// ===== variation-b-shell.jsx =====

// Variation B — "Editorial": Airy, content-first, iCloud-esque.
// Lighter surfaces, more whitespace, typographic hierarchy, pill-shaped active states.

const AppB = ({ theme = 'light', accent = 'blue' }) => {
  const { useState, useMemo } = React;
  const [view, setView] = useState('list');
  const [openRow, setOpenRow] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [collapsed, setCollapsed] = useState(false);
  const vars = useMemo(() => themeB(theme, accent), [theme, accent]);
  return (
    <div className="appB" style={{
      ...vars, width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Display", -apple-system, "Pretendard Variable", Pretendard, sans-serif',
      letterSpacing: -0.15,
    }}>
      <SidebarB collapsed={collapsed} onToggle={() => setCollapsed(v => !v)}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopbarB/>
        {view === 'list'
          ? <ListB onOpen={(id) => { setOpenRow(id); setView('detail'); }} selectedIds={selectedIds} setSelectedIds={setSelectedIds}/>
          : <DetailB onBack={() => setView('list')} itemId={openRow}/>}
      </div>
    </div>
  );
};

const themeB = (theme, accent) => {
  const accents = {
    blue:   { accent: 'oklch(60% 0.17 245)', accent2: 'oklch(68% 0.15 235)', accentHover: 'oklch(54% 0.18 245)' },
    indigo: { accent: 'oklch(55% 0.2 280)', accent2: 'oklch(64% 0.17 275)', accentHover: 'oklch(48% 0.2 280)' },
    graphite: { accent: 'oklch(40% 0.02 270)', accent2: 'oklch(55% 0.015 270)', accentHover: 'oklch(30% 0.02 270)' },
  };
  const a = accents[accent] || accents.blue;
  if (theme === 'light') {
    return {
      '--bg': 'oklch(99% 0.003 90)', // warm paper
      '--surface': 'oklch(100% 0 0)',
      '--surface-2': 'oklch(97% 0.004 90)',
      '--surface-3': 'oklch(94% 0.005 90)',
      '--sidebar': 'oklch(99% 0.003 90)',
      '--border': 'oklch(92% 0.005 90)',
      '--border-strong': 'oklch(85% 0.006 90)',
      '--text': 'oklch(18% 0.01 260)',
      '--text-2': 'oklch(42% 0.008 260)',
      '--text-3': 'oklch(62% 0.006 260)',
      '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
      '--chip-bg': 'oklch(95% 0.005 90)', '--chip-fg': 'oklch(32% 0.01 260)',
      '--success': 'oklch(55% 0.14 150)', '--warning': 'oklch(64% 0.16 65)', '--danger': 'oklch(55% 0.18 25)',
      '--analyst': 'oklch(55% 0.14 45)', '--expert': 'oklch(50% 0.16 250)',
    };
  }
  return {
    '--bg': 'oklch(14% 0.005 260)',
    '--surface': 'oklch(17% 0.008 260)',
    '--surface-2': 'oklch(21% 0.01 260)',
    '--surface-3': 'oklch(25% 0.012 260)',
    '--sidebar': 'oklch(14% 0.005 260)',
    '--border': 'oklch(24% 0.01 260)',
    '--border-strong': 'oklch(32% 0.012 260)',
    '--text': 'oklch(96% 0.005 260)',
    '--text-2': 'oklch(72% 0.008 260)',
    '--text-3': 'oklch(55% 0.01 260)',
    '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
    '--chip-bg': 'oklch(24% 0.01 260)', '--chip-fg': 'oklch(80% 0.01 260)',
    '--success': 'oklch(70% 0.14 150)', '--warning': 'oklch(76% 0.14 70)', '--danger': 'oklch(68% 0.18 25)',
    '--analyst': 'oklch(75% 0.14 45)', '--expert': 'oklch(70% 0.15 250)',
  };
};

const SidebarB = ({ collapsed, onToggle }) => (
  <aside style={{ width: collapsed ? 64 : 228, flexShrink: 0, background: 'var(--sidebar)', display: 'flex', flexDirection: 'column', transition: 'width 220ms' }}>
    <div style={{ height: 60, display: 'flex', alignItems: 'center', padding: '0 18px' }}>
      <PlatoonMark/>
    </div>
    <div style={{ padding: '4px 12px 10px' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8, width: '100%',
        padding: '8px 10px', borderRadius: 10, border: 'none',
        background: 'var(--surface-2)', color: 'var(--text)', fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <div style={{ width: 16, height: 16, borderRadius: 4, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))' }}/>
        {!collapsed && <><span style={{ flex: 1, textAlign: 'left', fontWeight: 500 }}>Default</span><Icon name="chevron-down" size={11}/></>}
      </button>
    </div>
    <nav style={{ flex: 1, padding: '4px 10px', overflow: 'auto' }}>
      {NAV_ITEMS.map(item => (
        <div key={item.id} style={{
          display: 'flex', alignItems: 'center', gap: 11, padding: collapsed ? '10px' : '9px 12px',
          borderRadius: 999, marginBottom: 2, cursor: 'pointer',
          background: item.active ? 'var(--text)' : 'transparent',
          color: item.active ? 'var(--bg)' : 'var(--text-2)',
          fontSize: 13, fontWeight: item.active ? 550 : 450,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
        onMouseEnter={e => { if (!item.active) e.currentTarget.style.background = 'var(--surface-2)'; }}
        onMouseLeave={e => { if (!item.active) e.currentTarget.style.background = 'transparent'; }}>
          <Icon name={item.icon} size={15} stroke={item.active ? 1.9 : 1.6}/>
          {!collapsed && (<>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 5px', borderRadius: 4, background: item.active ? 'color-mix(in oklch, var(--bg) 20%, transparent)' : 'color-mix(in oklch, var(--accent) 18%, transparent)', color: item.active ? 'var(--bg)' : 'var(--accent)' }}>{item.badge}</span>}
          </>)}
        </div>
      ))}
    </nav>
    <div style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 30, height: 30, borderRadius: 15, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 600 }}>N</div>
      {!collapsed && <><div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>junhee woo</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Platoon Work</div>
      </div>
      <button onClick={onToggle} style={{ border: 'none', background: 'transparent', color: 'var(--text-3)', cursor: 'pointer', padding: 4 }}><Icon name="sidebar" size={14}/></button></>}
    </div>
  </aside>
);

const TopbarB = () => (
  <header style={{
    height: 60, display: 'flex', alignItems: 'center', gap: 14, padding: '0 28px',
  }}>
    <div style={{
      flex: 1, maxWidth: 480, height: 34, borderRadius: 999,
      background: 'var(--surface-2)',
      display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px',
      color: 'var(--text-3)', fontSize: 13,
    }}>
      <Icon name="search" size={14}/>
      <span style={{ flex: 1 }}>Search keywords, interviews, and projects</span>
      <span style={{ fontSize: 11, fontFamily: 'ui-monospace, monospace' }}>⌘K</span>
    </div>
    <div style={{ flex: 1 }}/>
    <Btn size="md" variant="ghost" iconRight="chevron-down">Hybrid Search</Btn>
    <Btn size="md" variant="ghost">Admin</Btn>
  </header>
);

const ListB = ({ onOpen, selectedIds, setSelectedIds }) => {
  const { useState } = React;
  const [filter, setFilter] = useState('all');
  const toggle = (id) => { const s = new Set(selectedIds); s.has(id) ? s.delete(id) : s.add(id); setSelectedIds(s); };
  return (
    <main style={{ flex: 1, overflow: 'auto', padding: '8px 40px 60px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550, marginBottom: 6 }}>Workspace · Default</div>
            <h1 style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.8, margin: 0 }}>Interviews</h1>
            <p style={{ fontSize: 14, color: 'var(--text-2)', margin: '6px 0 0', maxWidth: 560 }}>
              {INTERVIEW_LIST.length} interviews across {new Set(INTERVIEW_LIST.map(i => i.company).filter(Boolean)).size} companies — {selectedIds.size > 0 ? `${selectedIds.size} selected` : 'the latest was 2 hours ago.'}
            </p>
          </div>
          <Btn variant="solid" icon="plus" size="lg">New Interview</Btn>
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 18, alignItems: 'center' }}>
          {[['all', 'All'], ['internal', 'Internal'], ['external', 'External'], ['recent', 'This week']].map(([k, lbl]) => (
            <button key={k} onClick={() => setFilter(k)} style={{
              padding: '6px 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 500,
              background: filter === k ? 'var(--text)' : 'transparent',
              color: filter === k ? 'var(--bg)' : 'var(--text-2)',
              border: '1px solid ' + (filter === k ? 'var(--text)' : 'var(--border)'),
              cursor: 'pointer', fontFamily: 'inherit',
            }}>{lbl}</button>
          ))}
          <div style={{ flex: 1 }}/>
          <Btn size="sm" variant="ghost" icon="sort">Date</Btn>
        </div>

        {/* Card-style list rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '28px minmax(240px, 2.4fr) 84px 110px 100px 82px 130px 28px',
            padding: '6px 18px', fontSize: 11, color: 'var(--text-3)',
            letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550,
          }}>
            <div></div><div>Interview</div><div>Type</div><div>Segment</div><div>Company</div><div>Network</div><div>Date</div><div></div>
          </div>
          {INTERVIEW_LIST.map(it => {
            const sel = selectedIds.has(it.id);
            return (
              <div key={it.id} onClick={() => onOpen(it.id)} style={{
                display: 'grid', gridTemplateColumns: '28px minmax(240px, 2.4fr) 84px 110px 100px 82px 130px 28px',
                padding: '14px 18px', alignItems: 'center', borderRadius: 14,
                background: sel ? 'color-mix(in oklch, var(--accent) 8%, var(--surface))' : 'var(--surface)',
                border: '1px solid ' + (sel ? 'color-mix(in oklch, var(--accent) 30%, transparent)' : 'var(--border)'),
                cursor: 'pointer', fontSize: 13.5,
                transition: 'transform 120ms, border-color 120ms, background 120ms',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = sel ? 'color-mix(in oklch, var(--accent) 30%, transparent)' : 'var(--border)'; }}
              >
                <div onClick={e => { e.stopPropagation(); toggle(it.id); }}><input type="checkbox" checked={sel} onChange={() => {}} style={{ accentColor: 'var(--accent)' }}/></div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center', minWidth: 0 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: it.status === 'reprocessing' ? 'color-mix(in oklch, var(--accent) 16%, transparent)' : 'linear-gradient(135deg, var(--surface-2), var(--surface-3))',
                    color: it.status === 'reprocessing' ? 'var(--accent)' : 'var(--text-2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {it.status === 'reprocessing'
                      ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/></svg>
                      : <Icon name="mic" size={15}/>}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 550, letterSpacing: -0.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 2 }}>{it.subtitle}</div>
                  </div>
                </div>
                <div><Chip tone="blue">{it.type}</Chip></div>
                <div style={{ color: 'var(--text-2)', fontSize: 13 }}>{it.segment}</div>
                <div style={{ color: 'var(--text-2)', fontSize: 13 }}>{it.company}</div>
                <div style={{ fontSize: 12.5, color: it.network === 'External' ? 'var(--accent)' : 'var(--text-2)' }}>{it.network}</div>
                <div style={{ color: 'var(--text-3)', fontSize: 12.5, fontVariantNumeric: 'tabular-nums' }}>{it.date}</div>
                <div style={{ color: 'var(--text-3)' }}><Icon name="chevron-right" size={14}/></div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

Object.assign(window, { AppB, SidebarB, TopbarB, ListB, themeB });


// ===== variation-b-detail.jsx =====

// Variation B — detail: editorial, airy, generous typography

const DetailB = ({ onBack, itemId }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const d = INTERVIEW_DETAIL;
  const [tab, setTab] = useState('qa');
  const audio = useAudioPlayer(parseTs(d.duration));
  const transRef = useRef(null);

  const activeIdx = useMemo(() => {
    let f = -1;
    for (let i = 0; i < d.transcript.length; i++) if (parseTs(d.transcript[i].ts) <= audio.t) f = i;
    return f;
  }, [audio.t]);

  useEffect(() => {
    if (!transRef.current || activeIdx < 0) return;
    const el = transRef.current.querySelector(`[data-tidx="${activeIdx}"]`);
    if (el) transRef.current.scrollTo({ top: el.offsetTop - transRef.current.offsetTop - 40, behavior: 'smooth' });
  }, [activeIdx]);

  const jump = (ts) => { audio.setT(parseTs(ts)); if (!audio.playing) audio.setPlaying(true); };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Hero */}
      <div style={{ padding: '14px 40px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <button onClick={onBack} style={{ border: 'none', background: 'transparent', color: 'var(--text-3)', cursor: 'pointer', fontSize: 12.5, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 5, marginBottom: 14, padding: 0 }}>
            <Icon name="chevron-left" size={13}/> Interviews
          </button>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 28 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550, marginBottom: 6 }}>Expert Interview · {d.date}</div>
              <h1 style={{ fontSize: 32, fontWeight: 600, letterSpacing: -0.8, margin: 0, lineHeight: 1.1 }}>{d.title}</h1>
              <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.55, margin: '12px 0 0', maxWidth: 760 }}>{d.subtitle}</p>
              <div style={{ display: 'flex', gap: 22, marginTop: 16, fontSize: 12.5, color: 'var(--text-3)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="clock" size={13}/> {d.duration}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="speaker" size={13}/> {d.expert.name} · {d.expert.role}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="tag" size={13}/> {d.expert.company}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn variant="ghost" icon="share" size="md">Share</Btn>
              <Btn variant="subtle" icon="download" size="md">Export</Btn>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs row */}
      <div style={{ padding: '0 40px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', gap: 2, alignItems: 'center' }}>
          {[['qa', 'Q&A Script'], ['summary', 'Key Summary'], ['fullnote', 'Full Note']].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              position: 'relative', padding: '14px 18px', border: 'none',
              background: 'transparent', color: tab === k ? 'var(--text)' : 'var(--text-3)',
              fontSize: 13.5, fontWeight: tab === k ? 550 : 450, cursor: 'pointer',
              fontFamily: 'inherit',
            }}>
              {lbl}
              {tab === k && <div style={{ position: 'absolute', left: 18, right: 18, bottom: -1, height: 2, background: 'var(--text)', borderRadius: 1 }}/>}
            </button>
          ))}
          <div style={{ flex: 1 }}/>
          <Btn size="sm" variant="ghost" icon="edit">Edit</Btn>
          <Btn size="sm" variant="ghost" icon="copy">Copy</Btn>
        </div>
      </div>

      {/* Split */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.3fr 1fr', minHeight: 0, padding: '0 40px' }}>
        <div style={{ borderRight: '1px solid var(--border)', overflow: 'auto', padding: '28px 32px 140px 0', minHeight: 0 }}>
          {tab === 'qa' && <QAB sections={d.sections} onJump={jump}/>}
          {tab === 'summary' && <SummaryB items={d.keySummary}/>}
          {tab === 'fullnote' && <FullNoteB sections={d.sections}/>}
        </div>
        <div ref={transRef} style={{ overflow: 'auto', padding: '28px 0 140px 32px', minHeight: 0 }}>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 550, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>Transcript · KO</span>
            <Icon name="search" size={13}/>
          </div>
          {d.transcript.map((line, i) => {
            const act = i === activeIdx;
            const isE = line.speaker === 'Expert';
            const c = isE ? 'var(--expert)' : 'var(--analyst)';
            return (
              <div key={i} data-tidx={i} onClick={() => jump(line.ts)} style={{
                padding: '14px 16px', borderRadius: 12, cursor: 'pointer', marginBottom: 6,
                background: act ? 'var(--surface-2)' : 'transparent',
                transition: 'background 120ms',
              }}
              onMouseEnter={e => { if (!act) e.currentTarget.style.background = 'var(--surface-2)'; }}
              onMouseLeave={e => { if (!act) e.currentTarget.style.background = 'transparent'; }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: c, letterSpacing: -0.1 }}>{line.speaker}</span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{line.ts}</span>
                  {act && <div style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--accent)', marginLeft: 'auto', animation: 'pulse 1.4s ease-in-out infinite' }}/>}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: act ? 'var(--text)' : 'var(--text-2)', margin: 0, letterSpacing: -0.1 }}>{line.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <AudioPlayerB audio={audio}/>
      <style>{`@keyframes pulse { 0%,100%{opacity:.4} 50%{opacity:1} }`}</style>
    </div>
  );
};

const QAB = ({ sections, onJump }) => (
  <div style={{ maxWidth: 720 }}>
    {sections.map((sec, si) => (
      <section key={sec.id} style={{ marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 18 }}>
          <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500 }}>0{si + 1}</span>
          <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>{sec.title}</h2>
        </div>
        {sec.questions.map((q, qi) => (
          <div key={qi} style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 15.5, fontWeight: 550, lineHeight: 1.5, letterSpacing: -0.2, marginBottom: 12 }}>
              {q.q}
              <button onClick={() => onJump(q.ts)} style={{
                marginLeft: 8, verticalAlign: 'middle', padding: '2px 8px', borderRadius: 5,
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-3)', fontSize: 11, fontVariantNumeric: 'tabular-nums',
                fontFamily: 'ui-monospace, monospace', cursor: 'pointer',
              }}>▸ {q.ts}</button>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {q.bullets.map((b, bi) => (
                <li key={bi} style={{
                  position: 'relative', padding: '10px 0 10px 22px',
                  fontSize: 14, lineHeight: 1.65, color: 'var(--text-2)',
                  borderTop: bi > 0 ? '1px solid var(--border)' : 'none',
                }}>
                  <span style={{ position: 'absolute', left: 0, top: 18, width: 10, height: 1, background: 'var(--text-3)' }}/>
                  {b.text}
                  <button onClick={() => onJump(b.ts)} style={{
                    marginLeft: 6, padding: '1px 6px', borderRadius: 4,
                    background: 'color-mix(in oklch, var(--accent) 10%, transparent)',
                    border: 'none', color: 'var(--accent)', fontSize: 10.5, fontFamily: 'ui-monospace, monospace',
                    cursor: 'pointer', verticalAlign: 'middle', fontVariantNumeric: 'tabular-nums',
                  }}>{b.ts}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    ))}
  </div>
);

const SummaryB = ({ items }) => (
  <div style={{ maxWidth: 680 }}>
    <h2 style={{ fontSize: 26, fontWeight: 600, margin: '8px 0 24px', letterSpacing: -0.6, lineHeight: 1.2 }}>
      본부장이 그리는 성장의 두 축
    </h2>
    <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.65, marginBottom: 32 }}>
      호텔업 단기 수익률의 한계를 인정하면서, <b style={{ color: 'var(--text)' }}>지가 상승 기반의 장기 캐피털 게인</b>과 <b style={{ color: 'var(--text)' }}>마이트형 네트워크 확장</b>을 성장의 두 축으로 제시.
    </p>
    {items.map((it, i) => (
      <div key={i} style={{ padding: '24px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500, marginBottom: 8 }}>{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</div>
        <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 8px', letterSpacing: -0.2 }}>{it.title}</h3>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-2)', margin: 0 }}>{it.text}</p>
      </div>
    ))}
  </div>
);

const FullNoteB = ({ sections }) => (
  <div style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text-2)', maxWidth: 680, letterSpacing: -0.1 }}>
    <p style={{ fontSize: 17, color: 'var(--text)', lineHeight: 1.6 }}>
      본 인터뷰는 자산운영본부장과의 논의를 통해 본진(삼성동 OPCC)의 장기 불확실성을 전제로 자산 포트폴리오의 방향을 점검하기 위해 진행되었다.
    </p>
    {sections.map(sec => (
      <div key={sec.id}>
        <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)', marginTop: 32, letterSpacing: -0.2 }}>{sec.title}</h3>
        {sec.questions.map((q, qi) => <p key={qi}>{q.bullets.map(b => b.text).join(' 또한, ')}</p>)}
      </div>
    ))}
  </div>
);

const AudioPlayerB = ({ audio }) => {
  const { useRef } = React;
  const bar = useRef(null);
  const seek = e => { const r = bar.current.getBoundingClientRect(); audio.setT((e.clientX - r.left) / r.width * audio.total); };
  const pct = (audio.t / audio.total) * 100;
  return (
    <div style={{
      position: 'relative', borderTop: '1px solid var(--border)',
      background: 'color-mix(in oklch, var(--surface) 70%, var(--bg))',
      backdropFilter: 'blur(20px)',
      padding: '14px 40px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 18 }}>
        <button onClick={() => audio.setPlaying(!audio.playing)} style={{
          width: 42, height: 42, borderRadius: 21, border: 'none',
          background: 'var(--text)', color: 'var(--bg)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name={audio.playing ? 'pause' : 'play'} size={17}/>
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', marginBottom: 6 }}>
            <span>{fmtTime(audio.t)}</span>
            <span>−{fmtTime(audio.total - audio.t)}</span>
          </div>
          <div ref={bar} onClick={seek} style={{ height: 3, borderRadius: 2, background: 'var(--surface-3)', cursor: 'pointer', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '0 auto 0 0', width: `${pct}%`, background: 'var(--text)', borderRadius: 2 }}/>
          </div>
        </div>
        <button onClick={() => audio.setSpeed(audio.speed === 2 ? 1 : audio.speed === 1.5 ? 2 : audio.speed === 1 ? 1.5 : 1)} style={{
          padding: '6px 11px', borderRadius: 999, border: '1px solid var(--border)',
          background: 'transparent', color: 'var(--text-2)', fontSize: 12, fontWeight: 550,
          cursor: 'pointer', fontFamily: 'inherit', fontVariantNumeric: 'tabular-nums',
        }}>{audio.speed}×</button>
      </div>
    </div>
  );
};

Object.assign(window, { DetailB, QAB, SummaryB, FullNoteB, AudioPlayerB });


// ===== variation-c-shell.jsx =====

// Variation C — "Pro": macOS Mail / Finder dense. Three-pane feel on detail, tight rows.

const AppC = ({ theme = 'dark', accent = 'blue' }) => {
  const { useState, useMemo } = React;
  const [view, setView] = useState('list');
  const [openRow, setOpenRow] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [collapsed, setCollapsed] = useState(false);
  const vars = useMemo(() => themeC(theme, accent), [theme, accent]);
  return (
    <div className="appC" style={{
      ...vars, width: '100%', height: '100%', display: 'flex',
      background: 'var(--bg)', color: 'var(--text)',
      fontFamily: '"SF Pro Text", -apple-system, "Pretendard Variable", Pretendard, sans-serif',
      letterSpacing: -0.1,
    }}>
      <SidebarC collapsed={collapsed} onToggle={() => setCollapsed(v => !v)}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, borderLeft: '1px solid var(--border)' }}>
        <TopbarC/>
        {view === 'list'
          ? <ListC onOpen={(id) => { setOpenRow(id); setView('detail'); }} selectedIds={selectedIds} setSelectedIds={setSelectedIds}/>
          : <DetailC onBack={() => setView('list')} itemId={openRow}/>}
      </div>
    </div>
  );
};

const themeC = (theme, accent) => {
  const accents = {
    blue:   { accent: 'oklch(65% 0.17 240)', accent2: 'oklch(72% 0.14 235)', accentHover: 'oklch(58% 0.18 240)' },
    indigo: { accent: 'oklch(60% 0.2 280)', accent2: 'oklch(68% 0.17 275)', accentHover: 'oklch(54% 0.2 280)' },
    graphite: { accent: 'oklch(60% 0.02 270)', accent2: 'oklch(68% 0.02 270)', accentHover: 'oklch(52% 0.02 270)' },
  };
  const a = accents[accent] || accents.blue;
  if (theme === 'light') {
    return {
      '--bg': 'oklch(99% 0 0)',
      '--surface': 'oklch(98% 0.002 260)',
      '--surface-2': 'oklch(95% 0.004 260)',
      '--surface-3': 'oklch(91% 0.005 260)',
      '--sidebar': 'oklch(93.5% 0.004 260)',
      '--border': 'oklch(88% 0.005 260)',
      '--border-strong': 'oklch(78% 0.006 260)',
      '--text': 'oklch(18% 0.008 260)',
      '--text-2': 'oklch(42% 0.008 260)',
      '--text-3': 'oklch(60% 0.006 260)',
      '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
      '--chip-bg': 'oklch(93% 0.004 260)', '--chip-fg': 'oklch(34% 0.01 260)',
      '--success': 'oklch(55% 0.14 150)', '--warning': 'oklch(64% 0.16 65)', '--danger': 'oklch(58% 0.18 25)',
      '--analyst': 'oklch(55% 0.14 45)', '--expert': 'oklch(50% 0.16 250)',
      '--row-alt': 'oklch(97% 0.003 260)',
    };
  }
  return {
    '--bg': 'oklch(13% 0.006 260)',
    '--surface': 'oklch(16% 0.008 260)',
    '--surface-2': 'oklch(20% 0.01 260)',
    '--surface-3': 'oklch(24% 0.012 260)',
    '--sidebar': 'oklch(11% 0.006 260)',
    '--border': 'oklch(22% 0.01 260)',
    '--border-strong': 'oklch(32% 0.012 260)',
    '--text': 'oklch(95% 0.005 260)',
    '--text-2': 'oklch(72% 0.008 260)',
    '--text-3': 'oklch(52% 0.01 260)',
    '--accent': a.accent, '--accent-2': a.accent2, '--accent-hover': a.accentHover,
    '--chip-bg': 'oklch(24% 0.01 260)', '--chip-fg': 'oklch(78% 0.01 260)',
    '--success': 'oklch(72% 0.14 150)', '--warning': 'oklch(78% 0.14 70)', '--danger': 'oklch(68% 0.18 25)',
    '--analyst': 'oklch(75% 0.14 45)', '--expert': 'oklch(70% 0.15 250)',
    '--row-alt': 'oklch(15% 0.007 260)',
  };
};

const SidebarC = ({ collapsed, onToggle }) => (
  <aside style={{ width: collapsed ? 56 : 204, flexShrink: 0, background: 'var(--sidebar)', display: 'flex', flexDirection: 'column', transition: 'width 200ms' }}>
    <div style={{ height: 44, display: 'flex', alignItems: 'center', padding: '0 14px', WebkitAppRegion: 'drag' }}>
      <PlatoonMark size={18}/>
    </div>
    <div style={{ padding: '2px 8px 8px' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 6, width: '100%',
        padding: '5px 8px', borderRadius: 6, border: 'none',
        background: 'transparent', color: 'var(--text-2)', fontSize: 11.5,
        cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <span style={{ fontSize: 10, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.4 }}>Workspace</span>
        {!collapsed && <><span style={{ flex: 1, textAlign: 'left', fontWeight: 500, fontSize: 12 }}>Default</span><Icon name="chevron-down" size={10}/></>}
      </button>
    </div>
    <nav style={{ flex: 1, padding: '0 6px', overflow: 'auto' }}>
      {NAV_ITEMS.map(item => (
        <div key={item.id} style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: collapsed ? '6px 8px' : '5px 8px',
          borderRadius: 5, marginBottom: 1, cursor: 'pointer',
          background: item.active ? 'var(--accent)' : 'transparent',
          color: item.active ? '#fff' : 'var(--text-2)',
          fontSize: 12.5, fontWeight: item.active ? 500 : 450,
        }}
        onMouseEnter={e => { if (!item.active) e.currentTarget.style.background = 'var(--surface-2)'; }}
        onMouseLeave={e => { if (!item.active) e.currentTarget.style.background = 'transparent'; }}>
          <Icon name={item.icon} size={13} stroke={1.6}/>
          {!collapsed && <>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && <span style={{ fontSize: 8.5, fontWeight: 600, color: item.active ? '#fff' : 'var(--accent)', background: item.active ? 'color-mix(in oklch, #fff 25%, transparent)' : 'color-mix(in oklch, var(--accent) 20%, transparent)', padding: '1.5px 4px', borderRadius: 3, letterSpacing: 0.3 }}>{item.badge}</span>}
          </>}
        </div>
      ))}
    </nav>
    <div style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 8, borderTop: '1px solid var(--border)' }}>
      <div style={{ width: 22, height: 22, borderRadius: 11, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 600 }}>N</div>
      {!collapsed && <>
        <div style={{ flex: 1, fontSize: 11.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>junhee woo</div>
        <button onClick={onToggle} style={{ border: 'none', background: 'transparent', color: 'var(--text-3)', cursor: 'pointer', padding: 2 }}><Icon name="sidebar" size={13}/></button>
      </>}
    </div>
  </aside>
);

const TopbarC = () => (
  <header style={{
    height: 44, display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px',
    borderBottom: '1px solid var(--border)',
    background: 'color-mix(in oklch, var(--surface) 80%, var(--bg))',
  }}>
    <Btn size="sm" variant="ghost" icon="chevron-left"/>
    <Btn size="sm" variant="ghost" icon="chevron-right" disabled/>
    <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 4px' }}/>
    <Btn size="sm" variant="ghost" icon="sort">Group</Btn>
    <Btn size="sm" variant="ghost" icon="filter">Filter</Btn>
    <div style={{ flex: 1 }}/>
    <div style={{
      width: 300, height: 26, borderRadius: 6,
      background: 'var(--surface-2)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px',
      color: 'var(--text-3)', fontSize: 12,
    }}>
      <Icon name="search" size={12}/>
      <span style={{ flex: 1 }}>Search</span>
      <span style={{ fontSize: 10, fontFamily: 'ui-monospace, monospace' }}>⌘K</span>
    </div>
  </header>
);

const ListC = ({ onOpen, selectedIds, setSelectedIds }) => {
  const [sortCol, setSortCol] = React.useState('date');
  const [sortDir, setSortDir] = React.useState('desc');
  const toggle = (id) => { const s = new Set(selectedIds); s.has(id) ? s.delete(id) : s.add(id); setSelectedIds(s); };
  const toggleAll = () => selectedIds.size === INTERVIEW_LIST.length ? setSelectedIds(new Set()) : setSelectedIds(new Set(INTERVIEW_LIST.map(i => i.id)));

  const headerCell = (col, label, width) => (
    <div style={{ width, padding: '0 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}
      onClick={() => { sortCol === col ? setSortDir(sortDir === 'asc' ? 'desc' : 'asc') : setSortCol(col); }}>
      <span>{label}</span>
      {sortCol === col && <Icon name={sortDir === 'desc' ? 'chevron-down' : 'chevron-up'} size={10}/>}
    </div>
  );

  return (
    <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Page header */}
      <div style={{ padding: '14px 18px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <h1 style={{ fontSize: 16, fontWeight: 600, margin: 0, letterSpacing: -0.2 }}>My Interviews</h1>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{INTERVIEW_LIST.length} items{selectedIds.size > 0 ? ` · ${selectedIds.size} selected` : ''}</span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <Btn size="sm" variant="subtle" icon="download">Export</Btn>
          <Btn size="sm" variant="solid" icon="plus">New Interview</Btn>
        </div>
      </div>

      {/* Table header */}
      <div style={{
        display: 'flex', alignItems: 'center', height: 28,
        fontSize: 11, fontWeight: 550, color: 'var(--text-3)',
        letterSpacing: 0.3, textTransform: 'uppercase',
        background: 'var(--surface)', borderBottom: '1px solid var(--border)',
        paddingLeft: 14,
      }}>
        <div style={{ width: 28 }}><input type="checkbox" checked={selectedIds.size === INTERVIEW_LIST.length} onChange={toggleAll} style={{ accentColor: 'var(--accent)' }}/></div>
        {headerCell('name', 'Name', 340)}
        {headerCell('type', 'Type', 68)}
        {headerCell('duration', 'Duration', 80)}
        {headerCell('segment', 'Segment', 100)}
        {headerCell('company', 'Company', 112)}
        {headerCell('network', 'Network', 82)}
        {headerCell('createdBy', 'Created by', 108)}
        {headerCell('date', 'Date', 120)}
      </div>

      {/* Rows */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {INTERVIEW_LIST.map((it, i) => {
          const sel = selectedIds.has(it.id);
          return (
            <div key={it.id} onClick={() => onOpen(it.id)} style={{
              display: 'flex', alignItems: 'center', height: 30,
              paddingLeft: 14, fontSize: 12.5,
              background: sel ? 'var(--accent)' : (i % 2 === 1 ? 'var(--row-alt)' : 'transparent'),
              color: sel ? '#fff' : 'var(--text)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { if (!sel) e.currentTarget.style.background = 'var(--surface-2)'; }}
            onMouseLeave={e => { if (!sel) e.currentTarget.style.background = i % 2 === 1 ? 'var(--row-alt)' : 'transparent'; }}>
              <div style={{ width: 28 }} onClick={e => { e.stopPropagation(); toggle(it.id); }}><input type="checkbox" checked={sel} onChange={() => {}} style={{ accentColor: sel ? '#fff' : 'var(--accent)' }}/></div>
              <div style={{ width: 340, padding: '0 8px', display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                {it.status === 'reprocessing'
                  ? <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: sel ? '#fff' : 'var(--accent)', flexShrink: 0 }}><path d="M3 12a9 9 0 0 1 15.5-6.3l2.5-2.7M21 12a9 9 0 0 1-15.5 6.3L3 21M21 3v6h-6M3 21v-6h6"/></svg>
                  : <Icon name="mic" size={11} style={{ color: sel ? '#fff' : 'var(--text-3)', flexShrink: 0 }}/>}
                <span style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.name}</span>
                <span style={{ color: sel ? 'color-mix(in oklch, #fff 75%, transparent)' : 'var(--text-3)', fontSize: 11.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>— {it.subtitle}</span>
              </div>
              <div style={{ width: 68, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.type}</div>
              <div style={{ width: 80, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace', fontSize: 11.5 }}>{it.duration}</div>
              <div style={{ width: 100, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.segment}</div>
              <div style={{ width: 112, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.company}</div>
              <div style={{ width: 82, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : (it.network === 'External' ? 'var(--accent)' : 'var(--text-2)') }}>{it.network}</div>
              <div style={{ width: 108, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 85%, transparent)' : 'var(--text-2)' }}>{it.createdBy}</div>
              <div style={{ width: 120, padding: '0 8px', color: sel ? 'color-mix(in oklch, #fff 75%, transparent)' : 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontSize: 11.5 }}>{it.date}</div>
            </div>
          );
        })}
      </div>

      {/* Status bar */}
      <div style={{ height: 24, display: 'flex', alignItems: 'center', padding: '0 14px', borderTop: '1px solid var(--border)', background: 'var(--sidebar)', fontSize: 11, color: 'var(--text-3)' }}>
        <span>{INTERVIEW_LIST.length} interviews</span>
        <span style={{ margin: '0 8px', color: 'var(--border-strong)' }}>·</span>
        <span>{INTERVIEW_LIST.filter(i => i.network === 'External').length} external</span>
        <div style={{ flex: 1 }}/>
        <span>Last sync 2m ago</span>
      </div>
    </main>
  );
};

Object.assign(window, { AppC, SidebarC, TopbarC, ListC, themeC });


// ===== variation-c-detail.jsx =====

// Variation C — detail: 3-pane Mail/Finder style (sections outline, Q&A, transcript sidebar)

const DetailC = ({ onBack, itemId }) => {
  const { useState, useRef, useEffect, useMemo } = React;
  const d = INTERVIEW_DETAIL;
  const [tab, setTab] = useState('qa');
  const [activeSection, setActiveSection] = useState(d.sections[0].id);
  const audio = useAudioPlayer(parseTs(d.duration));
  const transRef = useRef(null);
  const qaRef = useRef(null);

  const activeIdx = useMemo(() => {
    let f = -1;
    for (let i = 0; i < d.transcript.length; i++) if (parseTs(d.transcript[i].ts) <= audio.t) f = i;
    return f;
  }, [audio.t]);

  useEffect(() => {
    if (!transRef.current || activeIdx < 0) return;
    const el = transRef.current.querySelector(`[data-tidx="${activeIdx}"]`);
    if (el) transRef.current.scrollTo({ top: el.offsetTop - transRef.current.offsetTop - 30, behavior: 'smooth' });
  }, [activeIdx]);

  const jump = (ts) => { audio.setT(parseTs(ts)); if (!audio.playing) audio.setPlaying(true); };
  const scrollToSection = (sid) => {
    setActiveSection(sid);
    const el = qaRef.current?.querySelector(`[data-sec="${sid}"]`);
    if (el) qaRef.current.scrollTo({ top: el.offsetTop - qaRef.current.offsetTop - 20, behavior: 'smooth' });
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Detail header strip */}
      <div style={{
        padding: '10px 14px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <button onClick={onBack} style={{ padding: '4px 8px', borderRadius: 5, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-2)', cursor: 'pointer', fontSize: 11.5, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Icon name="chevron-left" size={11}/> List
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ fontSize: 14, fontWeight: 600, margin: 0, letterSpacing: -0.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.title}</h1>
            <Chip tone="blue" size="xs">Expert</Chip>
            <span style={{ fontSize: 11, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'ui-monospace, monospace' }}>{d.duration}</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>·</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{d.expert.name} · {d.expert.role} · {d.expert.company}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <Btn size="sm" variant="ghost" icon="share"/>
          <Btn size="sm" variant="ghost" icon="edit"/>
          <Btn size="sm" variant="ghost" icon="download"/>
          <Btn size="sm" variant="ghost" icon="more"/>
        </div>
      </div>

      {/* 3-pane */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '200px 1fr 360px', minHeight: 0 }}>
        {/* Left pane: sections outline */}
        <div style={{ background: 'var(--sidebar)', borderRight: '1px solid var(--border)', overflow: 'auto', padding: '12px 8px' }}>
          <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', padding: '4px 8px 8px' }}>Outline</div>
          {d.sections.map((sec, si) => (
            <div key={sec.id} onClick={() => scrollToSection(sec.id)} style={{
              padding: '6px 10px', borderRadius: 5, cursor: 'pointer', marginBottom: 1,
              background: activeSection === sec.id ? 'var(--surface-2)' : 'transparent',
              borderLeft: `2px solid ${activeSection === sec.id ? 'var(--accent)' : 'transparent'}`,
              fontSize: 12,
            }}
            onMouseEnter={e => { if (activeSection !== sec.id) e.currentTarget.style.background = 'var(--surface)'; }}
            onMouseLeave={e => { if (activeSection !== sec.id) e.currentTarget.style.background = 'transparent'; }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace' }}>0{si + 1}</span>
                <span style={{ fontWeight: 500, color: 'var(--text)' }}>{sec.title}</span>
              </div>
              <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 2, paddingLeft: 14 }}>
                {sec.questions.length} Q · {sec.questions.reduce((n, q) => n + q.bullets.length, 0)} bullets
              </div>
            </div>
          ))}
          <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', padding: '20px 8px 8px' }}>Speakers</div>
          {[['Analyst', 'var(--analyst)', 5], ['Expert', 'var(--expert)', 6]].map(([n, c, count]) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', fontSize: 11.5, color: 'var(--text-2)' }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: c }}/>
              <span style={{ flex: 1 }}>{n}</span>
              <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{count}</span>
            </div>
          ))}
        </div>

        {/* Middle pane: content w/ tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, borderRight: '1px solid var(--border)' }}>
          <div style={{ height: 34, padding: '0 14px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', gap: 2, background: 'var(--surface)' }}>
            {[['qa', 'Q&A'], ['summary', 'Summary'], ['fullnote', 'Note']].map(([k, lbl]) => (
              <button key={k} onClick={() => setTab(k)} style={{
                padding: '4px 10px', borderRadius: 5, border: 'none',
                background: tab === k ? 'var(--surface-3)' : 'transparent',
                color: tab === k ? 'var(--text)' : 'var(--text-2)',
                fontSize: 12, fontWeight: tab === k ? 550 : 450, cursor: 'pointer',
                fontFamily: 'inherit',
              }}>{lbl}</button>
            ))}
            <div style={{ flex: 1 }}/>
            <Btn size="sm" variant="ghost" icon="edit"/>
            <Btn size="sm" variant="ghost" icon="copy"/>
          </div>
          <div ref={qaRef} style={{ flex: 1, overflow: 'auto', padding: '16px 22px 120px' }}>
            {tab === 'qa' && <QAC sections={d.sections} onJump={jump}/>}
            {tab === 'summary' && <SummaryC items={d.keySummary}/>}
            {tab === 'fullnote' && <FullNoteC sections={d.sections}/>}
          </div>
        </div>

        {/* Right pane: transcript */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, background: 'var(--sidebar)' }}>
          <div style={{ height: 34, padding: '0 12px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text)', letterSpacing: 0.3, textTransform: 'uppercase' }}>Transcript</span>
              <Chip tone="neutral" size="xs">KO</Chip>
            </div>
            <div style={{ display: 'flex', gap: 2 }}>
              <Btn size="sm" variant="ghost" icon="search"/>
            </div>
          </div>
          <div ref={transRef} style={{ flex: 1, overflow: 'auto', padding: '8px 0 120px' }}>
            {d.transcript.map((line, i) => {
              const act = i === activeIdx;
              const isE = line.speaker === 'Expert';
              const c = isE ? 'var(--expert)' : 'var(--analyst)';
              return (
                <div key={i} data-tidx={i} onClick={() => jump(line.ts)} style={{
                  padding: '7px 14px 8px', cursor: 'pointer', position: 'relative',
                  background: act ? 'color-mix(in oklch, var(--accent) 12%, transparent)' : 'transparent',
                  borderLeft: `2px solid ${act ? 'var(--accent)' : 'transparent'}`,
                }}
                onMouseEnter={e => { if (!act) e.currentTarget.style.background = 'var(--surface)'; }}
                onMouseLeave={e => { if (!act) e.currentTarget.style.background = 'transparent'; }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: c, letterSpacing: 0.3, textTransform: 'uppercase' }}>{line.speaker}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums' }}>{line.ts}</span>
                  </div>
                  <div style={{ fontSize: 12, lineHeight: 1.55, color: act ? 'var(--text)' : 'var(--text-2)' }}>{line.text}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <AudioPlayerC audio={audio}/>
    </div>
  );
};

const QAC = ({ sections, onJump }) => (
  <div style={{ maxWidth: 720 }}>
    {sections.map((sec, si) => (
      <section key={sec.id} data-sec={sec.id} style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, padding: '4px 0 10px', borderBottom: '1px solid var(--border)', marginBottom: 14 }}>
          <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500, letterSpacing: 0.4 }}>SECTION {String(si + 1).padStart(2, '0')}</span>
          <h2 style={{ fontSize: 14, fontWeight: 600, margin: 0, letterSpacing: -0.1 }}>{sec.title}</h2>
        </div>
        {sec.questions.map((q, qi) => (
          <div key={qi} style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600, fontFamily: 'ui-monospace, monospace', marginTop: 2, minWidth: 10 }}>Q</span>
              <div style={{ flex: 1, fontSize: 13, fontWeight: 550, lineHeight: 1.55, letterSpacing: -0.1 }}>
                {q.q}
                <button onClick={() => onJump(q.ts)} style={{ marginLeft: 6, padding: '1px 5px', borderRadius: 3, background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-3)', fontSize: 10, fontFamily: 'ui-monospace, monospace', cursor: 'pointer', fontVariantNumeric: 'tabular-nums' }}>{q.ts}</button>
              </div>
            </div>
            {q.bullets.map((b, bi) => (
              <div key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '3px 0 3px 18px', fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6 }}>
                <span style={{ color: 'var(--text-3)', marginTop: 1 }}>·</span>
                <div style={{ flex: 1 }}>
                  {b.text}
                  <button onClick={() => onJump(b.ts)} style={{ marginLeft: 5, padding: '0 4px', borderRadius: 3, background: 'color-mix(in oklch, var(--accent) 12%, transparent)', border: 'none', color: 'var(--accent)', fontSize: 9.5, fontFamily: 'ui-monospace, monospace', cursor: 'pointer', fontVariantNumeric: 'tabular-nums', verticalAlign: 'middle' }}>{b.ts}</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    ))}
  </div>
);

const SummaryC = ({ items }) => (
  <div>
    <h2 style={{ fontSize: 16, fontWeight: 600, margin: '4px 0 16px', letterSpacing: -0.2 }}>Key Summary</h2>
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
      {items.map((it, i) => (
        <div key={i} style={{ padding: '12px 14px', borderTop: i > 0 ? '1px solid var(--border)' : 'none', display: 'flex', gap: 12 }}>
          <div style={{ width: 24, flexShrink: 0, fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontWeight: 500 }}>{String(i + 1).padStart(2, '0')}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, letterSpacing: -0.1 }}>{it.title}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--text-2)' }}>{it.text}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FullNoteC = ({ sections }) => (
  <div style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--text-2)', maxWidth: 680 }}>
    <p style={{ marginTop: 0 }}>본 인터뷰는 자산운영본부장과의 논의를 통해, 본진(삼성동 OPCC)의 장기 불확실성을 전제로 자산 포트폴리오의 방향을 점검하기 위해 진행되었다.</p>
    {sections.map(sec => (
      <div key={sec.id}>
        <h3 style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)', marginTop: 20, letterSpacing: -0.1 }}>{sec.title}</h3>
        {sec.questions.map((q, qi) => <p key={qi}>{q.bullets.map(b => b.text).join(' 또한, ')}</p>)}
      </div>
    ))}
  </div>
);

const AudioPlayerC = ({ audio }) => {
  const { useRef } = React;
  const bar = useRef(null);
  const seek = e => { const r = bar.current.getBoundingClientRect(); audio.setT((e.clientX - r.left) / r.width * audio.total); };
  const pct = (audio.t / audio.total) * 100;
  return (
    <div style={{
      height: 40, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px',
      borderTop: '1px solid var(--border)', background: 'var(--sidebar)',
    }}>
      <div style={{ display: 'flex', gap: 2 }}>
        <Btn size="sm" variant="ghost" icon="skip-back" onClick={() => audio.setT(Math.max(0, audio.t - 15))}/>
        <button onClick={() => audio.setPlaying(!audio.playing)} style={{
          width: 26, height: 26, borderRadius: 13, border: 'none',
          background: 'var(--accent)', color: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name={audio.playing ? 'pause' : 'play'} size={12}/></button>
        <Btn size="sm" variant="ghost" icon="skip-fwd" onClick={() => audio.setT(Math.min(audio.total, audio.t + 15))}/>
      </div>
      <span style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums', minWidth: 44 }}>{fmtTime(audio.t)}</span>
      <div ref={bar} onClick={seek} style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--surface-3)', cursor: 'pointer', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: '0 auto 0 0', width: `${pct}%`, background: 'var(--accent)', borderRadius: 2 }}/>
        <div style={{ position: 'absolute', left: `${pct}%`, top: '50%', width: 9, height: 9, borderRadius: 5, background: 'var(--accent)', transform: 'translate(-50%, -50%)' }}/>
      </div>
      <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace', fontVariantNumeric: 'tabular-nums', minWidth: 44 }}>{fmtTime(audio.total)}</span>
      <button onClick={() => audio.setSpeed(audio.speed === 2 ? 1 : audio.speed === 1.5 ? 2 : audio.speed === 1 ? 1.5 : 1)} style={{
        padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)',
        background: 'transparent', color: 'var(--text-2)', fontSize: 10.5, fontWeight: 550,
        cursor: 'pointer', fontFamily: 'inherit', fontVariantNumeric: 'tabular-nums',
      }}>{audio.speed}×</button>
    </div>
  );
};

Object.assign(window, { DetailC, QAC, SummaryC, FullNoteC, AudioPlayerC });

