// Keyterms & Variants management page.
// Master list (left) + detail pane (right) + inline compose at top.
// Visual grammar:
//  - Left "rail" on each row = STT injection state (solid = top 50, hairline = below)
//  - Source badges: small, monochrome for manual, tinted-blue for AI-extracted
//  - Frequency: number + horizontal meter
//  - Variants: chips with tiny ✦ glyph for AI-made

const { useState: useStateK, useMemo: useMemoK, useRef: useRefK, useEffect: useEffectK } = React;

// ─── small primitives ──────────────────────────────────────────
const SourceBadge = ({ source, size = 'sm' }) => {
  const meta = KT_SOURCES[source];
  if (!meta) return null;
  const ai = meta.ai;
  const h = size === 'xs' ? 16 : 18;
  const tones = {
    neutral: { bg: 'var(--chip-bg)',                                            fg: 'var(--text-2)',   dot: 'var(--text-3)' },
    violet:  { bg: 'color-mix(in oklch, oklch(62% 0.18 290) 14%, transparent)', fg: 'oklch(78% 0.12 290)', dot: 'oklch(70% 0.15 290)' },
    teal:    { bg: 'color-mix(in oklch, oklch(70% 0.12 200) 14%, transparent)', fg: 'oklch(80% 0.1 200)',  dot: 'oklch(72% 0.12 200)' },
    amber:   { bg: 'color-mix(in oklch, oklch(78% 0.14 70)  14%, transparent)', fg: 'oklch(82% 0.12 70)',  dot: 'oklch(74% 0.14 70)'  },
    blue:    { bg: 'color-mix(in oklch, var(--accent) 14%, transparent)',       fg: 'var(--accent)',        dot: 'var(--accent)' },
  };
  const t = tones[meta.tone] || tones.neutral;
  return (
    <span title={meta.label} style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      height: h, padding: '0 7px', borderRadius: 4,
      fontSize: size === 'xs' ? 10 : 10.5, fontWeight: 600,
      background: t.bg, color: t.fg,
      letterSpacing: 0.3, whiteSpace: 'nowrap',
      fontFeatureSettings: '"tnum"',
    }}>
      {ai && <span style={{ fontSize: 9, opacity: 0.9 }}>✦</span>}
      {meta.short.toUpperCase()}
    </span>
  );
};

// Frequency meter — number + horizontal bar scaled to max in current list.
const FreqMeter = ({ value, max, muted }) => {
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 72 }}>
      <div style={{
        fontSize: 12, fontWeight: 600, color: muted ? 'var(--text-3)' : 'var(--text)',
        fontVariantNumeric: 'tabular-nums', width: 22, textAlign: 'right',
      }}>{value}</div>
      <div style={{
        flex: 1, height: 3, borderRadius: 2, background: 'var(--surface-3)', overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct * 100}%`, height: '100%',
          background: muted ? 'var(--text-3)' : 'var(--accent)',
          opacity: muted ? 0.4 : 1,
          borderRadius: 2,
        }}/>
      </div>
    </div>
  );
};

// Variant chip — with delete x on hover, AI marker for llm source.
const VariantChip = ({ variant, onDelete }) => {
  const [hover, setHover] = useStateK(false);
  const ai = variant.source === 'llm';
  return (
    <span
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        height: 26, padding: '0 4px 0 10px',
        background: ai
          ? 'color-mix(in oklch, var(--accent) 10%, var(--surface-2))'
          : 'var(--surface-2)',
        border: `1px solid ${ai
          ? 'color-mix(in oklch, var(--accent) 40%, var(--border))'
          : 'var(--border)'}`,
        borderRadius: 6,
        fontSize: 12.5,
        color: 'var(--text)',
        letterSpacing: -0.1,
        fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
        whiteSpace: 'nowrap',
      }}
    >
      {ai && <span title="AI가 추가한 variant" style={{
        fontSize: 10, color: 'var(--accent)', lineHeight: 1,
      }}>✦</span>}
      <span>{variant.variant}</span>
      <button
        onClick={onDelete}
        title="Variant 삭제"
        style={{
          width: 18, height: 18, border: 'none', background: 'transparent',
          color: hover ? 'var(--danger)' : 'var(--text-3)',
          cursor: 'pointer', borderRadius: 4,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 0, opacity: hover ? 1 : 0.55,
          transition: 'opacity 120ms ease, color 120ms ease',
        }}
      >
        <Icon name="x" size={11} stroke={2}/>
      </button>
    </span>
  );
};

// New-variant input chip (appears inline at end of variant list).
const VariantInput = ({ onAdd }) => {
  const [value, setValue] = useStateK('');
  const submit = () => {
    const v = value.trim();
    if (!v) return;
    onAdd(v);
    setValue('');
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      height: 26, padding: '0 8px', gap: 4,
      background: 'transparent',
      border: '1px dashed var(--border-strong)',
      borderRadius: 6,
    }}>
      <Icon name="plus" size={11} style={{ color: 'var(--text-3)' }}/>
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter') submit(); }}
        onBlur={submit}
        placeholder="Variant 추가…"
        style={{
          background: 'transparent', border: 'none', outline: 'none',
          color: 'var(--text)', fontSize: 12.5,
          fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
          width: 150, padding: 0,
        }}
      />
    </span>
  );
};

// ─── Summary / header bar ──────────────────────────────────────
const KeytermsHeader = ({ stats }) => (
  <div style={{
    padding: '18px 28px 16px', borderBottom: '1px solid var(--border)',
    background: 'var(--surface)',
    display: 'flex', alignItems: 'baseline', gap: 20, flexWrap: 'wrap',
  }}>
    <h1 style={{ fontSize: 20, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>
      Keyterms & Variants
    </h1>
    <div style={{ flex: 1 }}/>
    <div style={{
      display: 'flex', gap: 18, fontSize: 12.5, color: 'var(--text-3)',
      fontVariantNumeric: 'tabular-nums',
    }}>
      <span><span style={{ color: 'var(--text)', fontWeight: 600 }}>{stats.total}</span> keyterms</span>
      <span style={{ color: 'var(--border-strong)' }}>·</span>
      <span><span style={{ color: 'var(--text)', fontWeight: 600 }}>{stats.totalVariants}</span> variants</span>
    </div>
  </div>
);

const Stat = () => null; // retained for backwards compat, unused

// ─── New Keyterm Modal ────────────────────────────────────────
const NewKeytermModal = ({ open, onClose, onCreate }) => {
  const [keyterm, setKeyterm] = useStateK('');
  const [variants, setVariants] = useStateK([]);
  const [vDraft, setVDraft] = useStateK('');
  const ktRef = useRefK(null);

  useEffectK(() => {
    if (open) {
      setTimeout(() => ktRef.current?.focus(), 20);
    } else {
      setKeyterm(''); setVariants([]); setVDraft('');
    }
  }, [open]);

  if (!open) return null;

  const pushVariant = () => {
    const v = vDraft.trim(); if (!v) return;
    setVariants(vs => [...vs, v]); setVDraft('');
  };
  const submit = () => {
    const k = keyterm.trim(); if (!k) return;
    const vs = vDraft.trim() ? [...variants, vDraft.trim()] : variants;
    onCreate?.(k, vs);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      onKeyDown={e => { if (e.key === 'Escape') onClose(); }}
      style={{
        position: 'absolute', inset: 0, zIndex: 50,
        background: 'rgba(0,0,0,0.45)',
        backdropFilter: 'blur(2px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 520, maxWidth: '90%',
          background: 'var(--surface)',
          border: '1px solid var(--border-strong)',
          borderRadius: 14,
          boxShadow: '0 24px 60px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
          overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
        }}
      >
        <div style={{
          padding: '16px 20px 12px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2, margin: 0 }}>
            새 Keyterm 추가
          </h2>
          <Btn size="sm" variant="ghost" icon="x" onClick={onClose} title="닫기"/>
        </div>

        <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={{
              display: 'block', fontSize: 10.5, color: 'var(--text-3)',
              letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 6,
            }}>Keyterm</label>
            <input
              ref={ktRef}
              value={keyterm}
              onChange={e => setKeyterm(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } }}
              placeholder="예: Recall.ai"
              style={{
                width: '100%', height: 36, padding: '0 12px',
                background: 'var(--surface-2)',
                border: '1px solid var(--border-strong)', borderRadius: 8,
                color: 'var(--text)', fontSize: 14, fontWeight: 600,
                letterSpacing: -0.1, outline: 'none', fontFamily: 'inherit',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block', fontSize: 10.5, color: 'var(--text-3)',
              letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 6,
            }}>Variants</label>
            <div style={{
              minHeight: 36,
              display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center',
              padding: '6px 10px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border-strong)', borderRadius: 8,
            }}>
              {variants.map((v, i) => (
                <span key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  height: 24, padding: '0 4px 0 9px',
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 5, fontSize: 12,
                  fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
                }}>
                  {v}
                  <button
                    onClick={() => setVariants(vs => vs.filter((_, idx) => idx !== i))}
                    style={{
                      width: 16, height: 16, border: 'none', background: 'transparent',
                      color: 'var(--text-3)', cursor: 'pointer', padding: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                    <Icon name="x" size={10} stroke={2}/>
                  </button>
                </span>
              ))}
              <input
                value={vDraft}
                onChange={e => setVDraft(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ',' || e.key === 'Tab') {
                    if (vDraft.trim()) { e.preventDefault(); pushVariant(); }
                  } else if (e.key === 'Backspace' && !vDraft && variants.length) {
                    setVariants(vs => vs.slice(0, -1));
                  }
                }}
                placeholder={variants.length ? '' : '예: recall AI'}
                style={{
                  background: 'transparent', border: 'none', outline: 'none',
                  color: 'var(--text)', fontSize: 12.5,
                  fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
                  flex: 1, minWidth: 120, padding: '4px 0', height: 24,
                }}
              />
            </div>
          </div>
        </div>

        <div style={{
          padding: '12px 20px',
          borderTop: '1px solid var(--border)',
          display: 'flex', justifyContent: 'flex-end', gap: 8,
          background: 'var(--surface-2)',
        }}>
          <Btn size="md" variant="ghost" onClick={onClose}>취소</Btn>
          <Btn size="md" variant="solid" onClick={submit} disabled={!keyterm.trim()}>추가</Btn>
        </div>
      </div>
    </div>
  );
};

// ─── Filter / sort toolbar ─────────────────────────────────────
const FilterBar = ({ query, setQuery, filter, setFilter, sort, setSort, onAddNew }) => {
  const filters = [
    { id: 'all',     label: '전체',     count: KT_STATS.total },
    { id: 'ai',      label: 'AI 추가',  count: KT_STATS.aiCreated, ai: true },
    { id: 'manual',  label: 'Manual',  count: KT_STATS.manualCreated },
  ];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'nowrap',
      padding: '10px 16px', borderBottom: '1px solid var(--border)',
      background: 'var(--surface)',
    }}>
      <div style={{
        flex: '1 1 200px', minWidth: 160, maxWidth: 260, height: 28, borderRadius: 7,
        background: 'var(--surface-2)', border: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 6, padding: '0 9px',
      }}>
        <Icon name="search" size={12} style={{ color: 'var(--text-3)' }}/>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="검색…"
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text)', fontSize: 12, fontFamily: 'inherit', minWidth: 0,
          }}
        />
        {query && (
          <button onClick={() => setQuery('')} style={{
            border: 'none', background: 'transparent', color: 'var(--text-3)',
            cursor: 'pointer', padding: 0, display: 'flex',
          }}>
            <Icon name="x" size={11} stroke={2}/>
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: 2, padding: 2, background: 'var(--surface-2)', borderRadius: 7, border: '1px solid var(--border)', height: 28, boxSizing: 'border-box', alignItems: 'center' }}>
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            title={`${f.label} · ${f.count}`}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              height: 24, padding: '0 10px', borderRadius: 5,
              border: 'none', cursor: 'pointer',
              background: filter === f.id ? 'var(--surface)' : 'transparent',
              color: filter === f.id ? 'var(--text)' : 'var(--text-2)',
              fontSize: 12, fontWeight: filter === f.id ? 600 : 500,
              fontFamily: 'inherit', letterSpacing: -0.1, whiteSpace: 'nowrap',
              boxShadow: filter === f.id ? '0 1px 2px rgba(0,0,0,0.2)' : 'none',
            }}
          >
            {f.ai && <span style={{ color: 'var(--accent)' }}>✦</span>}
            {f.label}
            <span style={{
              fontSize: 10, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums',
              marginLeft: 1,
            }}>{f.count}</span>
          </button>
        ))}
      </div>

      <div style={{ flex: 1, minWidth: 8 }}/>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 4,
        height: 28, padding: '0 4px 0 8px', borderRadius: 7,
        background: 'var(--surface-2)', border: '1px solid var(--border)',
      }}>
        <Icon name="sort" size={12} style={{ color: 'var(--text-3)' }}/>
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          style={{
            height: 26, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text)', fontSize: 11.5, padding: '0 4px',
            fontFamily: 'inherit', cursor: 'pointer',
          }}
        >
          <option value="freq">Frequency</option>
          <option value="recent">Recent</option>
          <option value="alpha">A–Z</option>
          <option value="variants">Variants</option>
        </select>
      </div>

      <Btn size="sm" variant="solid" icon="plus" onClick={onAddNew}>Keyterm 추가</Btn>
    </div>
  );
};

// ─── Keyterm row ───────────────────────────────────────────────
const KeytermRow = ({ k, maxFreq, active, onActivate, isLastInjected }) => {
  return (
    <>
      {/* Waterline divider — drawn just before the first non-injected row */}
      {k.rank === 51 && (
        <div style={{
          padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10,
          background: 'color-mix(in oklch, var(--bg) 60%, var(--surface) 40%)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}>
          <div style={{ flex: 1, height: 1, background: 'repeating-linear-gradient(90deg, var(--border-strong) 0 4px, transparent 4px 8px)' }}/>
          <div style={{
            fontSize: 10.5, letterSpacing: 0.5, textTransform: 'uppercase',
            color: 'var(--text-3)', fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <Icon name="dot" size={8}/>
            51번째 이하 — STT에 주입되지 않음
          </div>
          <div style={{ flex: 1, height: 1, background: 'repeating-linear-gradient(90deg, var(--border-strong) 0 4px, transparent 4px 8px)' }}/>
        </div>
      )}

      <div
        onClick={() => onActivate(k.id)}
        style={{
          display: 'grid',
          gridTemplateColumns: '28px 1fr 160px 80px 90px 24px',
          alignItems: 'center', gap: 12,
          padding: '10px 16px 10px 16px',
          borderBottom: '1px solid var(--border)',
          background: active ? 'color-mix(in oklch, var(--accent) 10%, transparent)' : 'transparent',
          cursor: 'pointer', position: 'relative',
          transition: 'background 120ms ease',
          opacity: k.injected ? 1 : 0.62,
        }}
        onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface-2)'; }}
        onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
      >
        {/* Rank */}
        <div style={{
          fontSize: 11, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums',
          textAlign: 'right', fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
        }}>{k.rank}</div>

        {/* Keyterm */}
        <div style={{ minWidth: 0 }}>
          <span style={{
            fontSize: 13.5, fontWeight: 600, letterSpacing: -0.1,
            color: 'var(--text)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block',
          }}>{k.keyterm}</span>
        </div>

        {/* Frequency */}
        <FreqMeter value={k.frequency} max={maxFreq} muted={!k.injected}/>

        {/* Variants count */}
        <div style={{
          fontSize: 12, color: k.variants.length > 0 ? 'var(--text-2)' : 'var(--text-3)',
          fontVariantNumeric: 'tabular-nums',
          fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
        }}>
          {k.variants.length > 0 ? k.variants.length : '—'}
        </div>

        {/* Updated / chevron */}
        <div style={{
          fontSize: 10.5, color: 'var(--text-3)',
          fontVariantNumeric: 'tabular-nums', letterSpacing: 0.2,
        }}>
          {k.rank <= 3 ? '2h ago' : k.rank <= 10 ? '1d ago' : '3d+'}
        </div>
        <Icon name="chevron-right" size={13} style={{ color: 'var(--text-3)' }}/>
      </div>
    </>
  );
};

// ─── Detail pane ───────────────────────────────────────────────
const KeytermDetail = ({ k, onAddVariant, onDeleteVariant, onClose, onChangeKeyterm }) => {
  if (!k) {
    return (
      <div style={{
        padding: 24, color: 'var(--text-3)', fontSize: 12.5,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        height: '100%', textAlign: 'center', gap: 10,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="tag" size={16} style={{ color: 'var(--text-3)' }}/>
        </div>
        <div>왼쪽에서 keyterm을 선택하면<br/>variants를 여기서 편집할 수 있습니다.</div>
      </div>
    );
  }
  const meta = KT_SOURCES[k.source];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{
        padding: '20px 20px 18px', borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <h2
            contentEditable
            suppressContentEditableWarning
            onBlur={e => onChangeKeyterm?.(k.id, e.currentTarget.textContent.trim())}
            style={{
              flex: 1, fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0,
              outline: 'none', borderRadius: 4, padding: '0 3px', marginLeft: -3,
              color: 'var(--text)', lineHeight: 1.2,
            }}
          >{k.keyterm}</h2>
          <Btn size="sm" variant="ghost" icon="x" onClick={onClose} title="닫기"/>
        </div>
        <div style={{
          marginTop: 8, fontSize: 12, color: 'var(--text-3)',
          fontVariantNumeric: 'tabular-nums',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span><span style={{ color: 'var(--text-2)', fontWeight: 600 }}>{k.frequency}</span> mentions</span>
          <span style={{ color: 'var(--border-strong)' }}>·</span>
          <span><span style={{ color: 'var(--text-2)', fontWeight: 600 }}>{k.variants.length}</span> variants</span>
          <div style={{ flex: 1 }}/>
          <Btn size="sm" variant="danger" icon="trash" title="Keyterm 삭제"/>
        </div>
      </div>

      {/* Variants */}
      <div style={{ padding: '18px 20px', flex: 1, overflowY: 'auto' }}>
        <div style={{
          fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)',
          letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 6,
        }}>
          Variants
        </div>
        <div style={{
          fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5, marginBottom: 12,
        }}>
          Forms this keyterm may be misheard as — automatically replaced during transcription.
        </div>

        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'flex-start',
        }}>
          {k.variants.map(v => (
            <VariantChip key={v.id} variant={v} onDelete={() => onDeleteVariant(k.id, v.id)}/>
          ))}
          <VariantInput onAdd={v => onAddVariant(k.id, v)}/>
        </div>

        {k.variants.length === 0 && (
          <div style={{
            marginTop: 12, padding: '18px 16px', textAlign: 'center',
            border: '1px dashed var(--border)', borderRadius: 8,
            fontSize: 12, color: 'var(--text-3)',
          }}>
            아직 variant가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

const MetaRow = () => null; // unused

// ─── Top-level page ────────────────────────────────────────────
const KeytermsPage = () => {
  const [items, setItems] = useStateK(() => KT_KEYTERMS.map(k => ({ ...k, variants: [...k.variants] })));
  const [query, setQuery] = useStateK('');
  const [filter, setFilter] = useStateK('all');
  const [sort, setSort] = useStateK('freq');
  const [activeId, setActiveId] = useStateK(items[3].id); // Recall.ai pre-selected so drawer is visible by default in the mockup
  const [showNewModal, setShowNewModal] = useStateK(false);

  const active = items.find(k => k.id === activeId) || null;

  const filtered = useMemoK(() => {
    let list = items;
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(k =>
        k.keyterm.toLowerCase().includes(q) ||
        k.variants.some(v => v.variant.toLowerCase().includes(q))
      );
    }
    if (filter === 'ai')           list = list.filter(k => k.aiCreated);
    if (filter === 'manual')       list = list.filter(k => !k.aiCreated);
    if (filter === 'has-variants') list = list.filter(k => k.variants.length > 0);
    if (filter === 'ai-variants')  list = list.filter(k => k.aiVariantCount > 0);
    if (filter === 'zero')         list = list.filter(k => k.frequency === 0);
    if (sort === 'freq')     list = [...list].sort((a, b) => b.frequency - a.frequency);
    if (sort === 'alpha')    list = [...list].sort((a, b) => a.keyterm.localeCompare(b.keyterm));
    if (sort === 'variants') list = [...list].sort((a, b) => b.variants.length - a.variants.length);
    return list;
  }, [items, query, filter, sort]);

  const maxFreq = useMemoK(() => Math.max(1, ...filtered.map(k => k.frequency)), [filtered]);

  const addVariant = (kid, text) => {
    setItems(all => all.map(k => k.id === kid
      ? { ...k, variants: [...k.variants, { id: 'vnew-' + Date.now(), variant: text, source: 'manual' }], aiVariantCount: k.aiVariantCount }
      : k));
  };
  const deleteVariant = (kid, vid) => {
    setItems(all => all.map(k => k.id === kid
      ? { ...k, variants: k.variants.filter(v => v.id !== vid), aiVariantCount: k.variants.filter(v => v.id !== vid && v.source === 'llm').length }
      : k));
  };
  const changeKeyterm = (kid, text) => {
    if (!text) return;
    setItems(all => all.map(k => k.id === kid ? { ...k, keyterm: text } : k));
  };
  const create = (keyterm, variantTexts) => {
    const id = 'knew-' + Date.now();
    const vs = variantTexts.map((t, i) => ({ id: `vnew-${Date.now()}-${i}`, variant: t, source: 'manual' }));
    const fresh = {
      id, keyterm, source: 'manual', frequency: 0,
      rank: items.length + 1, injected: false, aiCreated: false, aiVariantCount: 0,
      variants: vs,
    };
    setItems(all => [fresh, ...all]);
    setActiveId(id);
  };

  return (
    <PHShell active="project-settings">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        <KeytermsHeader stats={KT_STATS}/>

        {/* Body — single full-width list. Drawer overlays on the right. */}
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, position: 'relative',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
            <FilterBar
              query={query} setQuery={setQuery}
              filter={filter} setFilter={setFilter}
              sort={sort} setSort={setSort}
              onAddNew={() => setShowNewModal(true)}
            />
            {/* Column headers */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '28px 1fr 160px 80px 90px 24px',
              alignItems: 'center', gap: 12,
              padding: '8px 16px', marginLeft: 3,
              fontSize: 10, color: 'var(--text-3)',
              letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600,
              borderBottom: '1px solid var(--border)',
              background: 'var(--surface)',
            }}>
              <span style={{ textAlign: 'right' }}>#</span>
              <span>Keyterm</span>
              <span>Frequency</span>
              <span>Variants</span>
              <span>Updated</span>
              <span/>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              {filtered.map(k => (
                <KeytermRow
                  key={k.id} k={k} maxFreq={maxFreq}
                  active={activeId === k.id}
                  onActivate={setActiveId}
                />
              ))}
              {filtered.length === 0 && (
                <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)', fontSize: 12.5 }}>
                  조건에 맞는 keyterm이 없습니다.
                </div>
              )}
            </div>
          </div>

          {/* Floating detail drawer — overlays the list, slides in from right */}
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0,
            width: 460, maxWidth: '55%',
            background: 'var(--surface)',
            borderLeft: '1px solid var(--border)',
            boxShadow: active ? '-24px 0 48px -20px rgba(0,0,0,0.55), -2px 0 8px -4px rgba(0,0,0,0.35)' : 'none',
            transform: active ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 220ms cubic-bezier(.2,.8,.2,1), box-shadow 220ms ease',
            display: 'flex', flexDirection: 'column',
            pointerEvents: active ? 'auto' : 'none',
            zIndex: 20,
          }}>
            <KeytermDetail
              k={active}
              onAddVariant={addVariant}
              onDeleteVariant={deleteVariant}
              onChangeKeyterm={changeKeyterm}
              onClose={() => setActiveId(null)}
            />
          </div>
        </div>

        <NewKeytermModal
          open={showNewModal}
          onClose={() => setShowNewModal(false)}
          onCreate={create}
        />
      </div>
    </PHShell>
  );
};

window.KeytermsPage = KeytermsPage;
