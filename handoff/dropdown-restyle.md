# Dropdown Restyle — Handoff for Claude Code

Apply the visual + interaction style from the **Platoon Upload B** prototype to our existing dropdowns. Keep all existing behavior, props, and event handlers intact — this is a **visual + UX polish** pass, not a functional rewrite.

---

## Scope

Three dropdowns to update:

| Dropdown | Type | Reference component |
|---|---|---|
| **Segment** | Search + Create combobox | `SegmentCombo` |
| **Summary Language** | Simple select with optional flag/icon prefix | `Select` |
| **Project** | Simple select | `Select` |

Map each to your actual file paths before starting.

---

## Visual Spec (shared)

**Trigger button (closed)**
- Height: `38px`
- Padding: `0 12px`
- Background: `--surface`
- Border: `1px solid --border` (default), `1px solid --accent` (open/focus)
- Border radius: `8px`
- Font size: `13px`
- Right chevron icon: `12px`, color `--text-3`, flips to `chevron-up` when open
- Focus ring: `box-shadow: 0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)`
- Transitions: `border-color 120ms, box-shadow 120ms`

**Popover panel**
- Position: `absolute; top: calc(100% + 4px); left: 0; right: 0`
- Background: `--surface`
- Border: `1px solid --border`
- Border radius: `8px` (Select) / `10px` (SegmentCombo)
- Padding: `4px` (Select) / `6px` (SegmentCombo)
- Shadow: `0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)` (Select)
  or `0 10px 28px rgba(0,0,0,0.22), 0 2px 6px rgba(0,0,0,0.10)` (SegmentCombo)
- Max height: `260px` (Select) / `240px` for the inner list (SegmentCombo)
- z-index: `10` (Select) / `20` (SegmentCombo)

**List row**
- Padding: `8px 10px`
- Font size: `13px`
- Border radius: `6px`
- Hover background: `--surface-2`
- Selected: trailing check icon (13px) in `--accent`
- Optional leading flag/emoji at `14px` font-size
- Gap between leading icon and label: `8px`

---

## Token mapping

The reference uses these CSS custom properties. Map each to your design system equivalent:

| Reference token | Meaning | Map to |
|---|---|---|
| `--bg` | App background | (your app bg) |
| `--surface` | Card / input background | (your surface bg) |
| `--surface-2` | Hover / elevated surface | (your hover bg) |
| `--surface-3` | Pressed / deeper surface | (your pressed bg) |
| `--border` | Default border | (your default border) |
| `--border-strong` | Stronger border | (your strong border) |
| `--text` | Primary text | (your primary text) |
| `--text-2` | Secondary text | (your secondary text) |
| `--text-3` | Tertiary / placeholder | (your tertiary text) |
| `--accent` | Brand accent | (your primary accent) |

If your tokens already exist, use the names directly. If you use Tailwind, keep the same visual values via `bg-[var(--…)]` or convert to your theme scale.

---

## SegmentCombo (search + create) — interaction spec

**Trigger button**
- When **no value**: shows placeholder `Select a segment…` in `--text-3`
- When **value selected**: render the value as a **rounded pill chip** inside the trigger:
  - Height: `22px`
  - Padding: `0 8px`
  - Font size: `11.5px`, weight `500`
  - Background: `color-mix(in oklch, var(--accent) 14%, transparent)`
  - Color: `--accent`
  - Border radius: `999px`

**Popover (when open)**
1. **Top: search input** (auto-focused on open)
   - Wrapper: `34px` tall, `--surface-2` bg, `1px solid --border`, `7px` radius, padding `0 10px`, gap `8px`
   - Leading search icon (`13px`, `--text-3`)
   - Input is borderless / transparent inside the wrapper
   - Placeholder: `Search or create…`
   - Trailing `Clear` button visible only when a value is selected AND query is empty
2. **Below: scrollable list** (`max-height: 240px`)
   - Each existing option:
     - Leading dot indicator: `8×8`, `4px` radius. Selected = solid `--accent`. Unselected = `--surface-3` with `1px solid --border-strong`.
     - Label
     - Trailing check icon (`13px`, `--accent`) when selected
   - "Create" row appears at the bottom **only when** the trimmed query is non-empty AND no existing option matches case-insensitively:
     - Leading `+` icon in a `20×20` circle, `color-mix(in oklch, var(--accent) 16%, transparent)` bg, `--accent` fg
     - Label: `Create "<query>"` — query in `--text` weight 550, prefix in `--text-2`
     - Trailing keyboard hint chip: `↵` in mono font, `1px solid --border`, `4px` radius, `1px 5px` padding
   - Empty state (no options at all): centered `--text-3` message `No segments yet — start typing to create one.`

**Keyboard**
- `↑` / `↓` move highlight, clamped to list bounds
- `Enter` chooses highlighted row; if none highlighted but `showCreate` is true, creates the new segment
- `Esc` closes popover and clears query
- Click outside closes and clears query

**State on close**
- Reset query to `''`
- Highlight resets to `0` on next open

---

## Select (simple) — interaction spec

- No search input.
- Optional `placeholder` prop for empty state.
- Optional `label` prop renders `11.5px / weight 500 / --text-2` label above the trigger.
- Each option object: `{ v: string, flag?: string }` — `flag` renders as a leading emoji at `14px`.
- Click outside closes.
- (Optional improvement) add keyboard support: `↑`/`↓`/`Enter`/`Esc` on the trigger when open.

---

## Reference implementations

### `Select` (~50 lines)

```jsx
const Select = ({ value, onChange, options, placeholder, label }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  const current = options.find(o => o.v === value);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {label && <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginBottom: 5, fontWeight: 500 }}>{label}</div>}
      <button onClick={() => setOpen(v => !v)} style={{
        width: '100%', height: 38, padding: '0 12px',
        background: 'var(--surface)', border: `1px solid ${open ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 8, color: value ? 'var(--text)' : 'var(--text-3)',
        fontSize: 13, cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left',
        boxShadow: open ? '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)' : 'none',
        transition: 'border-color 120ms, box-shadow 120ms',
      }}>
        {current && current.flag && <span style={{ fontSize: 14 }}>{current.flag}</span>}
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {value || placeholder || '—'}
        </span>
        <ChevronIcon direction={open ? 'up' : 'down'} size={12} color="var(--text-3)"/>
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 10,
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 8, padding: 4,
          boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)',
          maxHeight: 260, overflow: 'auto',
        }}>
          {options.map(o => {
            const active = o.v === value;
            return (
              <button key={o.v} onClick={() => { onChange(o.v); setOpen(false); }}
                style={{
                  width: '100%', padding: '8px 10px', border: 'none', background: 'transparent',
                  color: 'var(--text)', fontSize: 13, cursor: 'pointer',
                  borderRadius: 6, textAlign: 'left',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                {o.flag && <span style={{ fontSize: 14 }}>{o.flag}</span>}
                <span style={{ flex: 1 }}>{o.v}</span>
                {active && <CheckIcon size={13} color="var(--accent)"/>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
```

### `SegmentCombo` (~150 lines)

```jsx
const SegmentCombo = ({ value, onChange, options, onCreate }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false); setQuery('');
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
      setHighlight(0);
    }
  }, [open]);

  const q = query.trim();
  const qLower = q.toLowerCase();
  const filtered = options.filter(o => o.toLowerCase().includes(qLower));
  const exact = q && options.some(o => o.toLowerCase() === qLower);
  const showCreate = !!q && !exact;

  const rows = [
    ...filtered.map(name => ({ kind: 'item', name })),
    ...(showCreate ? [{ kind: 'create', name: q }] : []),
  ];

  const choose = (row) => {
    if (!row) return;
    if (row.kind === 'create') onCreate && onCreate(row.name);
    else onChange(row.name);
    setOpen(false);
    setQuery('');
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlight(h => Math.min(h + 1, rows.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHighlight(h => Math.max(h - 1, 0)); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (rows[highlight]) choose(rows[highlight]);
      else if (showCreate) choose({ kind: 'create', name: q });
    } else if (e.key === 'Escape') { setOpen(false); setQuery(''); }
  };

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      {/* Trigger */}
      <button onClick={() => setOpen(v => !v)} style={{
        width: '100%', height: 38, padding: '0 12px',
        background: 'var(--surface)',
        border: `1px solid ${open ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 8, color: value ? 'var(--text)' : 'var(--text-3)',
        fontSize: 13, cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left',
        boxShadow: open ? '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)' : 'none',
        transition: 'border-color 120ms, box-shadow 120ms',
      }}>
        {value
          ? <span style={{ flex: 1, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px',
                fontSize: 11.5, fontWeight: 500, letterSpacing: 0.1,
                background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
                color: 'var(--accent)', borderRadius: 999,
              }}>{value}</span>
            </span>
          : <span style={{ flex: 1 }}>Select a segment…</span>}
        <ChevronIcon direction={open ? 'up' : 'down'} size={12} color="var(--text-3)"/>
      </button>

      {/* Popover */}
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 20,
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 10, padding: 6,
          boxShadow: '0 10px 28px rgba(0,0,0,0.22), 0 2px 6px rgba(0,0,0,0.10)',
        }}>
          {/* Search */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '0 10px', height: 34,
            background: 'var(--surface-2)', borderRadius: 7,
            border: '1px solid var(--border)',
            marginBottom: 4,
          }}>
            <SearchIcon size={13} color="var(--text-3)"/>
            <input
              ref={inputRef}
              value={query}
              onChange={e => { setQuery(e.target.value); setHighlight(0); }}
              onKeyDown={onKey}
              placeholder="Search or create…"
              style={{
                flex: 1, height: '100%', padding: 0, border: 'none', background: 'transparent',
                color: 'var(--text)', fontSize: 13, outline: 'none',
              }}
            />
            {value && !query && (
              <button onClick={(e) => { e.stopPropagation(); onChange(''); }} title="Clear selection"
                style={{ background: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'var(--text-3)', fontSize: 11, padding: 0 }}>
                Clear
              </button>
            )}
          </div>

          {/* List */}
          <div style={{ maxHeight: 240, overflow: 'auto', padding: 2 }}>
            {rows.length === 0 && (
              <div style={{ padding: '14px 10px', fontSize: 12.5, color: 'var(--text-3)', textAlign: 'center' }}>
                No segments yet — start typing to create one.
              </div>
            )}
            {rows.map((row, i) => {
              const isHi = i === highlight;
              const isSelected = row.kind === 'item' && row.name === value;
              return (
                <button key={row.kind + ':' + row.name}
                  onMouseEnter={() => setHighlight(i)}
                  onClick={() => choose(row)}
                  style={{
                    width: '100%', padding: '8px 10px', border: 'none',
                    background: isHi ? 'var(--surface-2)' : 'transparent',
                    color: 'var(--text)', fontSize: 13, cursor: 'pointer',
                    borderRadius: 6, textAlign: 'left',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                  {row.kind === 'create' ? (
                    <>
                      <span style={{
                        width: 20, height: 20, borderRadius: 10,
                        background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
                        color: 'var(--accent)',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        <PlusIcon size={12} stroke={2.4}/>
                      </span>
                      <span style={{ flex: 1, color: 'var(--text-2)' }}>
                        Create <span style={{ color: 'var(--text)', fontWeight: 550 }}>"{row.name}"</span>
                      </span>
                      <span style={{
                        fontSize: 10.5, color: 'var(--text-3)',
                        fontFamily: 'ui-monospace, "SF Mono", monospace',
                        padding: '1px 5px', border: '1px solid var(--border)', borderRadius: 4,
                      }}>↵</span>
                    </>
                  ) : (
                    <>
                      <span style={{
                        width: 8, height: 8, borderRadius: 4, flexShrink: 0,
                        background: isSelected ? 'var(--accent)' : 'var(--surface-3)',
                        border: isSelected ? 'none' : '1px solid var(--border-strong)',
                      }}/>
                      <span style={{ flex: 1 }}>{row.name}</span>
                      {isSelected && <CheckIcon size={13} color="var(--accent)"/>}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
```

> Replace the inline `ChevronIcon`, `CheckIcon`, `SearchIcon`, `PlusIcon` placeholders with your project's icon components.

---

## Acceptance checklist

### Both
- [ ] Trigger height `38px`, radius `8px`, focus ring matches spec
- [ ] Popover offset `4px`, shadow + radius match spec
- [ ] Click outside closes popover
- [ ] All hardcoded colors replaced with design-system tokens
- [ ] Existing event handlers / form integration unchanged
- [ ] Works in both light + dark themes

### Select (Language, Project)
- [ ] Optional flag/emoji prefix renders correctly
- [ ] Selected item shows trailing check
- [ ] Hover background swaps in/out cleanly

### SegmentCombo
- [ ] Selected value renders as accent pill in trigger (not plain text)
- [ ] Search input auto-focuses on open
- [ ] Filtering is case-insensitive
- [ ] "Create '…'" row appears only when query has no exact match
- [ ] `↑`/`↓`/`Enter`/`Esc` keyboard navigation works
- [ ] Newly created segments appear in the list immediately and stay across re-opens
- [ ] Closing the popover resets the query

---

## Out of scope

- Don't change the option data model in the parent forms.
- Don't change the surrounding `Row` / `Field` label layout.
- Don't add async loading / debouncing — segments are local state.
