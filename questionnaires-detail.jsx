// Questionnaire detail view + create modal
const { useState: useStateD, useRef: useRefD, useEffect: useEffectD, useMemo: useMemoD } = React;

// =============== DETAIL ===============
const QuestionnaireDetail = ({ qn, onBack, onUpdate }) => {
  const [tree, setTree] = useState(qn.tree);
  const [name, setName] = useState(qn.name);
  const [editingName, setEditingName] = useState(false);
  const [activeCat, setActiveCat] = useState(qn.tree[0]?.id || null);
  const [activeQ, setActiveQ] = useState(null);
  const [hoverQ, setHoverQ] = useState(null);
  const [openInterview, setOpenInterview] = useState(null); // interview id for drawer
  const [movePicker, setMovePicker] = useState(null); // { qid, catId, subId }
  const scrollRef = useRef(null);
  const catRefs = useRef({});
  const qRefs = useRef({});

  // Compute totals
  const totalCats = tree.length;
  const totalQs = tree.reduce((acc, c) => acc + c.subs.reduce((a2, s) => a2 + s.questions.length, 0), 0);

  // Track active section on scroll
  useEffect(() => {
    const onScroll = () => {
      if (!scrollRef.current) return;
      const top = scrollRef.current.scrollTop + 120;
      let current = tree[0]?.id;
      for (const c of tree) {
        const el = catRefs.current[c.id];
        if (el && el.offsetTop <= top) current = c.id;
      }
      setActiveCat(current);
    };
    const el = scrollRef.current;
    el?.addEventListener('scroll', onScroll);
    return () => el?.removeEventListener('scroll', onScroll);
  }, [tree]);

  const scrollToCat = (id) => {
    const el = catRefs.current[id];
    if (el && scrollRef.current) {
      scrollRef.current.scrollTo({ top: el.offsetTop - 24, behavior: 'smooth' });
    }
  };

  // Move category up/down
  const moveCategory = (catId, dir) => {
    setTree(prev => {
      const idx = prev.findIndex(c => c.id === catId);
      const ni = idx + dir;
      if (ni < 0 || ni >= prev.length) return prev;
      const arr = [...prev];
      [arr[idx], arr[ni]] = [arr[ni], arr[idx]];
      return arr;
    });
  };

  // Move subcategory up/down within its category
  const moveSub = (catId, subId, dir) => {
    setTree(prev => prev.map(c => {
      if (c.id !== catId) return c;
      const idx = c.subs.findIndex(s => s.id === subId);
      const ni = idx + dir;
      if (ni < 0 || ni >= c.subs.length) return c;
      const arr = [...c.subs];
      [arr[idx], arr[ni]] = [arr[ni], arr[idx]];
      return { ...c, subs: arr };
    }));
  };

  // Move a question to a different (catId, subId)
  const moveQuestionTo = (fromCat, fromSub, qid, toCat, toSub) => {
    let moved = null;
    setTree(prev => {
      const stripped = prev.map(c => {
        if (c.id !== fromCat) return c;
        return { ...c, subs: c.subs.map(s => {
          if (s.id !== fromSub) return s;
          const found = s.questions.find(q => q.id === qid);
          if (found) moved = found;
          return { ...s, questions: s.questions.filter(q => q.id !== qid) };
        })};
      });
      if (!moved) return prev;
      return stripped.map(c => {
        if (c.id !== toCat) return c;
        return { ...c, subs: c.subs.map(s => {
          if (s.id !== toSub) return s;
          return { ...s, questions: [...s.questions, moved] };
        })};
      });
    });
    setMovePicker(null);
  };

  const moveQuestion = (catId, subId, qid, dir) => {
    setTree(prev => prev.map(c => {
      if (c.id !== catId) return c;
      return { ...c, subs: c.subs.map(s => {
        if (s.id !== subId) return s;
        const idx = s.questions.findIndex(q => q.id === qid);
        const newIdx = idx + dir;
        if (newIdx < 0 || newIdx >= s.questions.length) return s;
        const arr = [...s.questions];
        [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
        return { ...s, questions: arr };
      })};
    }));
  };

  const deleteQuestion = (catId, subId, qid) => {
    setTree(prev => prev.map(c => c.id !== catId ? c : ({
      ...c, subs: c.subs.map(s => s.id !== subId ? s : ({
        ...s, questions: s.questions.filter(q => q.id !== qid),
      })),
    })));
  };

  const updateQuestionText = (catId, subId, qid, text) => {
    setTree(prev => prev.map(c => c.id !== catId ? c : ({
      ...c, subs: c.subs.map(s => s.id !== subId ? s : ({
        ...s, questions: s.questions.map(q => q.id !== qid ? q : ({ ...q, text })),
      })),
    })));
  };

  const addQuestion = (catId, subId, afterId, position = 'below') => {
    const newQ = { id: 'qq' + Date.now(), text: '' };
    setTree(prev => prev.map(c => c.id !== catId ? c : ({
      ...c, subs: c.subs.map(s => {
        if (s.id !== subId) return s;
        if (!afterId) return { ...s, questions: [...s.questions, newQ] };
        const idx = s.questions.findIndex(q => q.id === afterId);
        const arr = [...s.questions];
        arr.splice(position === 'above' ? idx : idx + 1, 0, newQ);
        return { ...s, questions: arr };
      }),
    })));
    setActiveQ(newQ.id);
  };

  const addSubcategory = (catId) => {
    const newSub = { id: 's' + Date.now(), title: 'New subcategory', questions: [] };
    setTree(prev => prev.map(c => c.id !== catId ? c : ({ ...c, subs: [...c.subs, newSub] })));
  };

  const addCategory = () => {
    const newCat = { id: 'c' + Date.now(), title: 'New category', subs: [{ id: 's' + Date.now(), title: 'Section', questions: [] }] };
    setTree(prev => [...prev, newCat]);
    setTimeout(() => scrollToCat(newCat.id), 50);
  };

  return (
    <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      {/* Left rail: categories TOC + interviews */}
      <aside style={{
        width: 260, flexShrink: 0, borderRight: '1px solid var(--border)',
        background: 'var(--sidebar)', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <button onClick={onBack} style={{
            display: 'flex', alignItems: 'center', gap: 6, background: 'transparent',
            border: 'none', color: 'var(--text-3)', fontFamily: 'inherit', fontSize: 12, cursor: 'pointer', padding: 0,
          }}>
            <Icon name="chevron-left" size={13}/> Questionnaires
          </button>
        </div>
        <div style={{ padding: '10px 8px 8px 8px', overflow: 'auto', flex: 1 }}>
          <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.5, padding: '6px 10px 8px' }}>Categories</div>
          {tree.map((c, i) => {
            const qCount = c.subs.reduce((a, s) => a + s.questions.length, 0);
            const active = c.id === activeCat;
            return (
              <button key={c.id} onClick={() => scrollToCat(c.id)} style={{
                display: 'flex', alignItems: 'center', gap: 8, width: '100%',
                padding: '7px 10px', borderRadius: 6, border: 'none',
                background: active ? 'color-mix(in oklch, var(--accent) 16%, transparent)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--text-2)',
                fontFamily: 'inherit', fontSize: 12.5, fontWeight: active ? 550 : 450,
                cursor: 'pointer', textAlign: 'left', marginBottom: 1,
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface-2)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
                <span style={{ width: 20, fontSize: 11, color: active ? 'var(--accent)' : 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>{String(i+1).padStart(2,'0')}</span>
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</span>
                <span style={{ fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>{qCount}</span>
              </button>
            );
          })}
          <button onClick={addCategory} style={{
            display: 'flex', alignItems: 'center', gap: 8, width: '100%',
            padding: '7px 10px', borderRadius: 6, border: 'none', background: 'transparent',
            color: 'var(--text-3)', fontFamily: 'inherit', fontSize: 12, cursor: 'pointer', textAlign: 'left', marginTop: 4,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--accent)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-3)'; }}>
            <Icon name="plus" size={12}/> Add category
          </button>

          {qn.interviews.length > 0 && (<>
            <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.5, padding: '20px 10px 8px' }}>Linked interviews</div>
            {qn.interviews.map(iv => {
              const active = openInterview === iv.id;
              return (
                <div key={iv.id} onClick={() => setOpenInterview(active ? null : iv.id)} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 8, padding: '8px 10px',
                  borderRadius: 6, fontSize: 12, cursor: 'pointer',
                  background: active ? 'color-mix(in oklch, var(--accent) 16%, transparent)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-2)',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface-2)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
                  <Icon name="mic" size={12} style={{ marginTop: 2, color: active ? 'var(--accent)' : 'var(--accent)' }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: active ? 550 : 450 }}>{iv.name}</div>
                    <div style={{ fontSize: 10.5, color: active ? 'var(--accent)' : 'var(--text-3)', marginTop: 2, opacity: active ? 0.85 : 1 }}>{iv.date} · {iv.duration}</div>
                  </div>
                </div>
              );
            })}
          </>)}
        </div>
      </aside>

      {/* Main scroll area */}
      <div ref={scrollRef} style={{ flex: 1, overflow: 'auto', minWidth: 0, position: 'relative' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '32px 40px 80px' }}>
          {/* Header */}
          <div style={{ marginBottom: 28 }}>
            {editingName ? (
              <input value={name} autoFocus onChange={e => setName(e.target.value)}
                onBlur={() => setEditingName(false)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === 'Escape') setEditingName(false); }}
                style={{
                  fontSize: 22, fontWeight: 600, letterSpacing: -0.4, width: '100%',
                  border: '1.5px solid var(--accent)', borderRadius: 6, padding: '4px 8px',
                  margin: '-4px -8px', background: 'var(--surface)', color: 'var(--text)',
                  fontFamily: 'inherit', outline: 'none',
                }}/>
            ) : (
              <h1 onDoubleClick={() => setEditingName(true)} title="Double-click to rename"
                style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px', letterSpacing: -0.4, cursor: 'text' }}>
                {name}
              </h1>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: 'var(--text-3)' }}>
              <span>{totalCats} categories</span>
              <span style={{ width: 3, height: 3, borderRadius: 2, background: 'var(--text-3)' }}/>
              <span>{totalQs} questions</span>
              <span style={{ width: 3, height: 3, borderRadius: 2, background: 'var(--text-3)' }}/>
              <span>Updated {qn.updatedAt}</span>
              <div style={{ flex: 1 }}/>
              <Btn size="sm" variant="ghost" icon="copy">Duplicate</Btn>
              <Btn size="sm" variant="ghost" icon="download">Export</Btn>
            </div>
          </div>

          {/* Categories */}
          {tree.map((c, ci) => (
            <section key={c.id} ref={el => catRefs.current[c.id] = el} style={{ marginBottom: 36 }}>
              <CategoryHeader cat={c} index={ci} canUp={ci > 0} canDown={ci < tree.length - 1}
                onMoveUp={() => moveCategory(c.id, -1)}
                onMoveDown={() => moveCategory(c.id, 1)}
                onRename={(t) => setTree(prev => prev.map(x => x.id === c.id ? { ...x, title: t } : x))}
                onDelete={() => setTree(prev => prev.filter(x => x.id !== c.id))}/>
              {c.subs.map((s, si) => (
                <SubBlock key={s.id} sub={s} cat={c}
                  canUp={si > 0} canDown={si < c.subs.length - 1}
                  onSubMoveUp={() => moveSub(c.id, s.id, -1)}
                  onSubMoveDown={() => moveSub(c.id, s.id, 1)}
                  activeQ={activeQ} setActiveQ={setActiveQ}
                  hoverQ={hoverQ} setHoverQ={setHoverQ}
                  qRefs={qRefs}
                  onMove={(qid, dir) => moveQuestion(c.id, s.id, qid, dir)}
                  onDelete={(qid) => deleteQuestion(c.id, s.id, qid)}
                  onUpdate={(qid, text) => updateQuestionText(c.id, s.id, qid, text)}
                  onAdd={(afterId, pos) => addQuestion(c.id, s.id, afterId, pos)}
                  onMoveTo={(qid) => setMovePicker({ qid, catId: c.id, subId: s.id })}
                  onRenameSub={(t) => setTree(prev => prev.map(x => x.id !== c.id ? x : ({
                    ...x, subs: x.subs.map(ss => ss.id === s.id ? { ...ss, title: t } : ss),
                  })))}
                  onDeleteSub={() => setTree(prev => prev.map(x => x.id !== c.id ? x : ({ ...x, subs: x.subs.filter(ss => ss.id !== s.id) })))}/>
              ))}
              <button onClick={() => addSubcategory(c.id)} style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px',
                marginLeft: 14, marginTop: 8, border: '1px dashed var(--border-strong)',
                borderRadius: 6, background: 'transparent', color: 'var(--text-3)',
                fontFamily: 'inherit', fontSize: 11.5, cursor: 'pointer',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-3)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}>
                <Icon name="plus" size={11}/> Add subcategory
              </button>
            </section>
          ))}

          <button onClick={addCategory} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%',
            padding: '14px', border: '1.5px dashed var(--border-strong)',
            borderRadius: 10, background: 'transparent', color: 'var(--text-3)',
            fontFamily: 'inherit', fontSize: 13, cursor: 'pointer', marginTop: 12,
          }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-3)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}>
            <Icon name="plus" size={14}/> Add category
          </button>
        </div>
      </div>

      {/* Answer drawer */}
      {openInterview && (
        <AnswerDrawer
          interview={qn.interviews.find(i => i.id === openInterview)}
          tree={tree}
          onClose={() => setOpenInterview(null)}
          onJumpToQuestion={(qid) => {
            const el = qRefs.current[qid];
            if (el && scrollRef.current) {
              const top = el.offsetTop - 100;
              scrollRef.current.scrollTo({ top, behavior: 'smooth' });
              setActiveQ(qid);
              setTimeout(() => setActiveQ(null), 1500);
            }
          }}/>
      )}

      {/* Move-to picker */}
      {movePicker && (
        <MoveToPicker tree={tree} from={movePicker}
          onClose={() => setMovePicker(null)}
          onPick={(toCat, toSub) => moveQuestionTo(movePicker.catId, movePicker.subId, movePicker.qid, toCat, toSub)}/>
      )}
    </div>
  );
};

const CategoryHeader = ({ cat, index, canUp, canDown, onMoveUp, onMoveDown, onRename, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [hover, setHover] = useState(false);
  const [val, setVal] = useState(cat.title);
  useEffect(() => setVal(cat.title), [cat.title]);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, paddingBottom: 8,
        borderBottom: '2px solid var(--accent)',
      }}>
      <span style={{
        fontSize: 11, fontWeight: 600, color: 'var(--accent)', fontVariantNumeric: 'tabular-nums',
        background: 'color-mix(in oklch, var(--accent) 14%, transparent)',
        padding: '3px 7px', borderRadius: 4, letterSpacing: 0.5,
      }}>CATEGORY {String(index+1).padStart(2,'0')}</span>
      {editing ? (
        <input value={val} autoFocus onChange={e => setVal(e.target.value)}
          onBlur={() => { onRename(val.trim() || cat.title); setEditing(false); }}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur(); }}
          style={{
            flex: 1, fontSize: 16, fontWeight: 600, letterSpacing: -0.2,
            border: '1.5px solid var(--accent)', borderRadius: 5, padding: '3px 7px',
            margin: '-3px -7px', background: 'var(--surface)', color: 'var(--text)',
            fontFamily: 'inherit', outline: 'none',
          }}/>
      ) : (
        <h2 onDoubleClick={() => setEditing(true)} title="Double-click to rename"
          style={{ flex: 1, fontSize: 16, fontWeight: 600, margin: 0, letterSpacing: -0.2, cursor: 'text' }}>
          {cat.title}
        </h2>
      )}
      <button onClick={onMoveUp} disabled={!canUp} title="Move up" style={iconBtnStyle(hover, !canUp)}><Icon name="chevron-up" size={13}/></button>
      <button onClick={onMoveDown} disabled={!canDown} title="Move down" style={iconBtnStyle(hover, !canDown)}><Icon name="chevron-down" size={13}/></button>
      <button onClick={onDelete} title="Delete category" style={iconBtnStyle(hover, false, 'danger')}>
        <Icon name="trash" size={13}/>
      </button>
    </div>
  );
};

const iconBtnStyle = (hover, disabled, tone) => ({
  width: 24, height: 24, border: 'none', background: 'transparent',
  color: disabled ? 'var(--text-3)' : (tone === 'danger' ? 'var(--text-3)' : 'var(--text-3)'),
  borderRadius: 4, cursor: disabled ? 'default' : 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  opacity: hover ? (disabled ? 0.3 : 1) : 0, transition: 'opacity 120ms',
});

const SubBlock = ({ sub, cat, canUp, canDown, onSubMoveUp, onSubMoveDown, activeQ, setActiveQ, hoverQ, setHoverQ, qRefs, onMove, onDelete, onUpdate, onAdd, onMoveTo, onRenameSub, onDeleteSub }) => {
  const [editingTitle, setEditingTitle] = useState(false);
  const [val, setVal] = useState(sub.title);
  const [hoverHeader, setHoverHeader] = useState(false);
  useEffect(() => setVal(sub.title), [sub.title]);
  return (
    <div style={{ marginBottom: 18 }}>
      <div onMouseEnter={() => setHoverHeader(true)} onMouseLeave={() => setHoverHeader(false)}
        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', marginBottom: 4 }}>
        {editingTitle ? (
          <input value={val} autoFocus onChange={e => setVal(e.target.value)}
            onBlur={() => { onRenameSub(val.trim() || sub.title); setEditingTitle(false); }}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur(); }}
            style={{
              flex: 1, fontSize: 13, fontWeight: 600,
              border: '1.5px solid var(--accent)', borderRadius: 5, padding: '3px 7px',
              margin: '-3px -7px', background: 'var(--surface)', color: 'var(--text)',
              fontFamily: 'inherit', outline: 'none',
            }}/>
        ) : (
          <h3 onDoubleClick={() => setEditingTitle(true)} title="Double-click to rename"
            style={{ flex: 1, fontSize: 13, fontWeight: 600, margin: 0, color: 'var(--text)', cursor: 'text' }}>
            {sub.title}
          </h3>
        )}
        <button onClick={onSubMoveUp} disabled={!canUp} title="Move up" style={iconBtnStyle(hoverHeader, !canUp)}><Icon name="chevron-up" size={12}/></button>
        <button onClick={onSubMoveDown} disabled={!canDown} title="Move down" style={iconBtnStyle(hoverHeader, !canDown)}><Icon name="chevron-down" size={12}/></button>
        <button onClick={onDeleteSub} style={{
          width: 22, height: 22, border: 'none', background: 'transparent', color: 'var(--text-3)',
          borderRadius: 4, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hoverHeader ? 1 : 0, transition: 'opacity 120ms',
        }} title="Delete subcategory"
        onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-3)'; }}>
          <Icon name="trash" size={12}/>
        </button>
      </div>
      <div>
        {sub.questions.map((q, qi) => (
          <QuestionRow key={q.id} q={q} index={qi} total={sub.questions.length}
            qRef={el => qRefs.current[q.id] = el}
            active={activeQ === q.id} setActive={() => setActiveQ(q.id)}
            hover={hoverQ === q.id} setHover={(b) => setHoverQ(b ? q.id : null)}
            onMove={(dir) => onMove(q.id, dir)}
            onDelete={() => onDelete(q.id)}
            onUpdate={(t) => onUpdate(q.id, t)}
            onAddAbove={() => onAdd(q.id, 'above')}
            onAddBelow={() => onAdd(q.id, 'below')}
            onMoveTo={() => onMoveTo(q.id)}/>
        ))}
        <button onClick={() => onAdd(null, 'below')} style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px 6px 28px',
          border: 'none', background: 'transparent', color: 'var(--text-3)',
          fontFamily: 'inherit', fontSize: 11.5, cursor: 'pointer', borderRadius: 4,
        }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}>
          <Icon name="plus" size={11}/> Add question
        </button>
      </div>
    </div>
  );
};

const QuestionRow = ({ q, index, total, qRef, active, setActive, hover, setHover, onMove, onDelete, onUpdate, onAddAbove, onAddBelow, onMoveTo }) => {
  const [editing, setEditing] = useState(!q.text);
  const [val, setVal] = useState(q.text);
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef(null);
  const taRef = useRef(null);
  useEffect(() => setVal(q.text), [q.text]);
  useEffect(() => {
    if (editing && taRef.current) {
      taRef.current.focus();
      taRef.current.style.height = 'auto';
      taRef.current.style.height = (taRef.current.scrollHeight) + 'px';
    }
  }, [editing]);

  // Click outside closes menu
  useEffect(() => {
    if (!menuOpen) return;
    const f = (e) => { if (ref.current && !ref.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', f);
    return () => document.removeEventListener('mousedown', f);
  }, [menuOpen]);

  const showActions = hover || menuOpen || active || editing;

  return (
    <div ref={el => { ref.current = el; if (qRef) qRef(el); }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 10, padding: '7px 8px 7px 14px',
        borderRadius: 6, position: 'relative',
        background: editing ? 'var(--surface-2)' : (active ? 'color-mix(in oklch, var(--accent) 14%, transparent)' : (hover && !editing ? 'var(--surface-2)' : 'transparent')),
        transition: 'background 200ms',
        outline: active ? '1px solid var(--accent)' : 'none',
      }}>
      {/* Drag handle / bullet */}
      <div style={{
        width: 14, marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, cursor: 'grab', color: 'var(--text-3)',
      }} title="Drag to reorder">
        {hover ? (
          <svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
            <circle cx="2" cy="3" r="1"/><circle cx="8" cy="3" r="1"/>
            <circle cx="2" cy="7" r="1"/><circle cx="8" cy="7" r="1"/>
            <circle cx="2" cy="11" r="1"/><circle cx="8" cy="11" r="1"/>
          </svg>
        ) : (
          <span style={{ width: 4, height: 4, borderRadius: 2, background: 'var(--accent)', opacity: 0.7 }}/>
        )}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        {editing ? (
          <textarea ref={taRef} value={val}
            onChange={e => { setVal(e.target.value); e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }}
            onBlur={() => { onUpdate(val); setEditing(false); }}
            onKeyDown={e => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) e.currentTarget.blur();
              if (e.key === 'Escape') { setVal(q.text); setEditing(false); }
            }}
            placeholder="Enter question…"
            style={{
              width: '100%', minHeight: 24, resize: 'none',
              border: '1.5px solid var(--accent)', borderRadius: 5, padding: '4px 7px',
              background: 'var(--surface)', color: 'var(--text)',
              fontSize: 12.5, lineHeight: 1.55, fontFamily: 'inherit', outline: 'none',
              boxShadow: '0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)',
            }}/>
        ) : (
          <div onClick={() => { setEditing(true); setActive(); }}
            style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--text)', cursor: 'text', minHeight: 20 }}>
            {q.text || <span style={{ color: 'var(--text-3)', fontStyle: 'italic' }}>Empty question — click to edit</span>}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0, opacity: showActions ? 1 : 0, transition: 'opacity 120ms' }}>
        <IconBtn icon="chevron-up" disabled={index === 0} title="Move up" onClick={() => onMove(-1)}/>
        <IconBtn icon="chevron-down" disabled={index === total-1} title="Move down" onClick={() => onMove(1)}/>
        <IconBtn icon="trash" tone="danger" title="Delete" onClick={onDelete}/>
        <div style={{ position: 'relative' }}>
          <IconBtn icon="more" title="More" onClick={() => setMenuOpen(v => !v)}/>
          {menuOpen && (
            <div style={{
              position: 'absolute', right: 0, top: 28, zIndex: 10,
              background: 'var(--surface)', border: '1px solid var(--border-strong)',
              borderRadius: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.25)', padding: 4, minWidth: 130,
            }}>
              <MenuItem icon="plus" onClick={() => { onAddAbove(); setMenuOpen(false); }}>Add above</MenuItem>
              <MenuItem icon="plus" onClick={() => { onAddBelow(); setMenuOpen(false); }}>Add below</MenuItem>
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }}/>
              <MenuItem icon="folder" onClick={() => { onMoveTo(); setMenuOpen(false); }}>Move to…</MenuItem>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const IconBtn = ({ icon, onClick, disabled, title, tone }) => {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        width: 24, height: 24, border: 'none', borderRadius: 4,
        background: h && !disabled ? 'var(--surface-3)' : 'transparent',
        color: disabled ? 'var(--text-3)' : (tone === 'danger' && h ? 'var(--danger)' : 'var(--text-2)'),
        cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.4 : 1,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
      <Icon name={icon} size={13}/>
    </button>
  );
};

// =============== CREATE MODAL ===============
const CreateQuestionnaireModal = ({ onClose, onCreate }) => {
  const [mode, setMode] = useState('ai'); // 'ai' | 'manual'
  const [name, setName] = useState('');
  const [paste, setPaste] = useState('');
  const [manualQs, setManualQs] = useState(['']);

  const canSubmit = name.trim() && (mode === 'ai' ? paste.trim() : manualQs.some(q => q.trim()));

  const submit = () => {
    if (!canSubmit) return;
    onCreate({ name: name.trim(), mode, paste, manualQs: manualQs.filter(q => q.trim()) });
  };

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', maxWidth: 540, background: 'var(--surface)',
        border: '1px solid var(--border-strong)', borderRadius: 14,
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: 'color-mix(in oklch, var(--accent) 16%, transparent)',
            color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Icon name="file-text" size={15}/></div>
          <h2 style={{ flex: 1, fontSize: 15, fontWeight: 600, margin: 0, letterSpacing: -0.2 }}>New questionnaire</h2>
          <button onClick={onClose} style={{ width: 28, height: 28, border: 'none', background: 'transparent', color: 'var(--text-3)', borderRadius: 6, cursor: 'pointer' }}>
            <Icon name="x" size={15}/>
          </button>
        </div>

        <div style={{ padding: '18px 20px' }}>
          <Field label="Name">
            <input value={name} autoFocus onChange={e => setName(e.target.value)} placeholder="e.g. SoC discovery — Round 2"
              style={inputStyle}/>
          </Field>

          {/* Mode tabs */}
          <div style={{ display: 'flex', gap: 4, padding: 3, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, marginTop: 14 }}>
            {[
              { k: 'ai', label: 'Paste questions', icon: 'sparkles' },
              { k: 'manual', label: 'Build manually', icon: 'list' },
            ].map(t => (
              <button key={t.k} onClick={() => setMode(t.k)} style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                padding: '6px 10px', border: 'none', borderRadius: 5,
                background: mode === t.k ? 'var(--surface)' : 'transparent',
                boxShadow: mode === t.k ? '0 1px 2px rgba(0,0,0,0.2)' : 'none',
                color: mode === t.k ? 'var(--text)' : 'var(--text-3)',
                fontFamily: 'inherit', fontSize: 12, fontWeight: 500, cursor: 'pointer',
              }}>
                <Icon name={t.icon} size={12}/> {t.label}
              </button>
            ))}
          </div>

          {mode === 'ai' ? (
            <Field label="Questions" hint="Paste in any format — AI will organize them into categories." style={{ marginTop: 14 }}>
              <textarea value={paste} onChange={e => setPaste(e.target.value)}
                placeholder="Paste your questions here…"
                style={{ ...inputStyle, minHeight: 160, resize: 'vertical', lineHeight: 1.5 }}/>
            </Field>
          ) : (
            <Field label="Questions" hint="One per row. You can organize into categories later." style={{ marginTop: 14 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 220, overflow: 'auto' }}>
                {manualQs.map((q, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-3)', width: 18, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{i+1}.</span>
                    <input value={q} onChange={e => setManualQs(prev => prev.map((x, j) => j === i ? e.target.value : x))}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); setManualQs(prev => [...prev, '']); } }}
                      placeholder="Question text…" style={{ ...inputStyle, padding: '6px 8px' }}/>
                    {manualQs.length > 1 && (
                      <button onClick={() => setManualQs(prev => prev.filter((_, j) => j !== i))} style={{
                        width: 24, height: 24, border: 'none', background: 'transparent', color: 'var(--text-3)',
                        borderRadius: 4, cursor: 'pointer',
                      }}><Icon name="x" size={12}/></button>
                    )}
                  </div>
                ))}
                <button onClick={() => setManualQs(prev => [...prev, ''])} style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px',
                  border: '1px dashed var(--border-strong)', borderRadius: 6, background: 'transparent',
                  color: 'var(--text-3)', fontFamily: 'inherit', fontSize: 12, cursor: 'pointer', alignSelf: 'flex-start', marginLeft: 24,
                }}>
                  <Icon name="plus" size={11}/> Add row
                </button>
              </div>
            </Field>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', padding: '14px 20px', borderTop: '1px solid var(--border)', background: 'var(--surface-2)' }}>
          <Btn variant="subtle" onClick={onClose}>Cancel</Btn>
          <Btn variant="solid" onClick={submit} disabled={!canSubmit}>Create</Btn>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%', padding: '8px 10px', boxSizing: 'border-box',
  border: '1px solid var(--border)', borderRadius: 7,
  background: 'var(--surface-2)', color: 'var(--text)',
  fontSize: 12.5, fontFamily: 'inherit', outline: 'none',
};

const Field = ({ label, hint, children, style }) => (
  <div style={style}>
    <label style={{ display: 'block', fontSize: 11.5, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6, letterSpacing: 0.2 }}>{label}</label>
    {children}
    {hint && <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 6 }}>{hint}</div>}
  </div>
);

window.QuestionnaireDetail = QuestionnaireDetail;
window.CreateQuestionnaireModal = CreateQuestionnaireModal;
