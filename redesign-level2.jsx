// LEVEL 2 — Concept reframe
// "Note tool" → "Interview archive + insight layer"
// Case-centric, timeline home, quote-first cards
// Still dark but slightly evolved: warmer accent, more density, editorial hierarchy

const L2_TOKENS = {
  '--bg': 'oklch(15% 0.006 250)',
  '--surface': 'oklch(18% 0.008 250)',
  '--surface-2': 'oklch(21% 0.008 250)',
  '--surface-3': 'oklch(25% 0.01 250)',
  '--border': 'oklch(24% 0.008 250)',
  '--border-strong': 'oklch(32% 0.01 250)',
  '--text': 'oklch(96% 0.004 250)',
  '--text-2': 'oklch(75% 0.006 250)',
  '--text-3': 'oklch(58% 0.008 250)',
  '--accent': 'oklch(78% 0.13 75)',  // warm amber — editorial feel
  '--accent-2': 'oklch(70% 0.14 45)',
  '--accent-soft': 'color-mix(in oklch, oklch(78% 0.13 75) 16%, transparent)',
};

const l2Base = {
  ...L2_TOKENS,
  background: 'var(--bg)', color: 'var(--text)',
  fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
  letterSpacing: -0.1,
  width: '100%', height: '100%', overflow: 'hidden',
  display: 'flex', flexDirection: 'column',
};

// ====================================================================
// LEVEL 2 — LANDING — "A day in the case"
// ====================================================================
const L2Landing = () => {
  return (
    <div style={l2Base}>
      <header style={{
        height: 64, padding: '0 44px', display: 'flex', alignItems: 'center',
        borderBottom: '1px solid var(--border)', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PlatoonMark size={22}/>
          <span style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.5 }}>/ INTERVIEW WORKSPACE FOR STRATEGY CONSULTANTS</span>
        </div>
        <div style={{ flex: 1 }}/>
        <div style={{ display: 'flex', gap: 28, fontSize: 13, color: 'var(--text-2)' }}>
          <span>The Case Workflow</span>
          <span>Why consultants</span>
          <span>Security</span>
          <span>Changelog</span>
        </div>
        <div style={{ marginLeft: 28 }}>
          <Btn variant="outline" size="md" iconRight="chevron-right">Sign in</Btn>
        </div>
      </header>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Hero — editorial left, timeline right */}
        <section style={{ padding: '64px 44px 32px', maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 64, alignItems: 'center' }}>
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '5px 10px', fontSize: 11, letterSpacing: 0.4, textTransform: 'uppercase',
                color: 'var(--accent)', border: '1px solid color-mix(in oklch, var(--accent) 40%, transparent)',
                borderRadius: 999, marginBottom: 24,
              }}>
                <span style={{ width: 5, height: 5, borderRadius: 3, background: 'var(--accent)' }}/>
                The Case Workflow
              </div>
              <h1 style={{
                fontSize: 60, fontWeight: 500, lineHeight: 1.0, letterSpacing: -1.8,
                margin: 0, marginBottom: 24,
                fontFamily: '"Söhne", "SF Pro Display", -apple-system, serif',
              }}>
                한 케이스의<br/>
                <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>모든 대화</span>가<br/>
                한 곳에서 자라요.
              </h1>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--text-2)', margin: 0, marginBottom: 36, maxWidth: 500 }}>
                Expert Interview 12건, Client Meeting 5건, Internal Sync 8건.<br/>
                Platoon은 이 대화들을 <b style={{ color: 'var(--text)' }}>하나의 케이스</b>로 꿰매서, <br/>
                가설이 어디서 나왔고 누가 뭐라 말했는지를 추적합니다.
              </p>
              <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                <Btn variant="solid" size="lg">Partner에게 공유할 샘플 보기</Btn>
                <Btn variant="ghost" size="lg" iconRight="chevron-right">2분 데모 영상</Btn>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
                컨설팅펌 882명 · 케이스 2,340개 · 매일 140+ 인터뷰 처리
              </div>
            </div>

            {/* Case timeline preview */}
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16,
              padding: 20, boxShadow: '0 40px 80px -30px rgba(0,0,0,0.6)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 14, borderBottom: '1px solid var(--border)' }}>
                <Icon name="grid" size={14}/>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Project Meridian</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>· Logistics Co. · Market Entry</span>
                <div style={{ flex: 1 }}/>
                <Chip tone="amber" size="xs">Week 4 of 8</Chip>
              </div>

              <div style={{ padding: '16px 4px 4px', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 10, top: 24, bottom: 12, width: 1, background: 'var(--border)' }}/>
                {[
                  { when: 'Today 14:30', who: 'CSO, 물류 A사', kind: 'Expert', q: '"미들마일에서 수익이 나요."', hot: true },
                  { when: 'Today 09:00', who: 'Client Steerco', kind: 'Client', q: '"Phase 1은 Q3까지 끝내야 해요."' },
                  { when: '어제', who: 'VP Ops, 경쟁사 B', kind: 'Expert', q: '"자동화 ROI는 2년차부터."' },
                  { when: '2일 전', who: '산업운영본부장', kind: 'Expert', q: '"조직 저항이 가장 컸어요."' },
                ].map((it, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 16, position: 'relative' }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: 10,
                      background: it.hot ? 'var(--accent)' : 'var(--surface-3)',
                      border: `2px solid var(--surface)`, flexShrink: 0, zIndex: 1,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 9, color: it.hot ? 'var(--bg)' : 'var(--text-3)', fontWeight: 700,
                    }}>{it.kind[0]}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 2 }}>{it.when} · {it.who}</div>
                      <div style={{ fontSize: 13, color: 'var(--text)', fontStyle: 'italic', lineHeight: 1.45 }}>{it.q}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: 4, padding: 14, background: 'var(--surface-2)', borderRadius: 10,
                border: '1px solid var(--border)',
              }}>
                <div style={{ fontSize: 10.5, letterSpacing: 0.4, textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, marginBottom: 6 }}>
                  Synthesized across 4 interviews
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--text)' }}>
                  3명의 Expert가 <b>라스트마일 수익성</b>에 회의적. 1명은 미들마일이 대안이라 언급. Client Steerco는 Phase 1 데드라인에 민감. <span style={{ color: 'var(--accent)' }}>→ Hypothesis 2 재검토 필요</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial workflow strip */}
        <section style={{ padding: '80px 44px', maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 40 }}>
            ─── THREE LAYERS, ONE WORKSPACE
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 44 }}>
            {[
              { n: '01', t: 'Capture', d: '미팅이 끝나자마자 드롭. Zoom/Teams 연동. 3분 안에 인용구 단위로 전사.', ex: 'Lossless STT · 컨설팅 용어 사전 · 한/영 코드스위칭' },
              { n: '02', t: 'Connect', d: '같은 케이스의 다른 인터뷰, 가설, 산출물과 자동으로 묶임. 누가 무엇에 동의했는지 추적.', ex: 'Hypothesis Linking · Cross-interview Synthesis' },
              { n: '03', t: 'Share', d: 'Partner-ready 포맷. 인용구 + 타임스탬프 + 근거. 편집 없이 그대로 보고서 초안으로.', ex: 'Deck Export · Notion · Word · SOW reference' },
            ].map(s => (
              <div key={s.n}>
                <div style={{
                  fontSize: 13, fontWeight: 600, color: 'var(--accent)',
                  marginBottom: 14, fontFamily: 'ui-monospace, monospace', letterSpacing: 0.5,
                }}>{s.n}</div>
                <h3 style={{
                  fontSize: 28, fontWeight: 500, letterSpacing: -0.6, margin: 0, marginBottom: 12,
                  fontFamily: '"Söhne", "SF Pro Display", serif',
                }}>{s.t}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-2)', margin: 0, marginBottom: 14 }}>{s.d}</p>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace, monospace' }}>{s.ex}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Quote wall — real statements from consultants */}
        <section style={{ padding: '60px 44px 100px', maxWidth: 1320, margin: '0 auto', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 28 }}>
            Users · Engagement Managers, Associates, Partners
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
            {[
              { q: '"케이스 마지막 주에 40개 인터뷰 뒤지지 않아도 됨. 단일 쿼리로 끝."', who: 'EM · Tier-1 펌' },
              { q: '"Junior가 노트 정리에 쓰던 시간이 주 8시간 → 1시간."', who: 'Partner · Boutique' },
              { q: '"Expert Network 비용 대비 ROI를 처음으로 측정 가능해짐."', who: 'Associate · MBB' },
            ].map((t, i) => (
              <div key={i} style={{
                background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
                padding: '24px 22px',
              }}>
                <div style={{
                  fontSize: 18, lineHeight: 1.45, fontWeight: 400, color: 'var(--text)',
                  letterSpacing: -0.3, marginBottom: 16,
                  fontFamily: '"Söhne", "SF Pro Display", serif',
                }}>{t.q}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 0.2 }}>{t.who}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

// ====================================================================
// LEVEL 2 — HOME — "Today's Case Desk"
// ====================================================================
const L2Home = () => {
  const [dragOver, setDragOver] = React.useState(false);

  return (
    <div style={l2Base}>
      {/* Sidebar + content */}
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {/* Case-centric sidebar */}
        <aside style={{
          width: 240, flexShrink: 0, background: 'oklch(13% 0.006 250)',
          borderRight: '1px solid var(--border)', padding: '18px 14px',
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <PlatoonMark size={18}/>
          </div>

          <div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', padding: '0 6px 8px' }}>Active Cases</div>
            {SAMPLE_CASES.map((c, i) => (
              <div key={c.id} style={{
                padding: '10px 10px', borderRadius: 8, marginBottom: 2,
                background: i === 0 ? 'var(--accent-soft)' : 'transparent',
                border: i === 0 ? '1px solid color-mix(in oklch, var(--accent) 30%, transparent)' : '1px solid transparent',
                cursor: 'pointer',
              }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: i === 0 ? 'var(--accent)' : 'var(--text)', marginBottom: 2 }}>{c.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{c.client} · {c.interviews} interviews</div>
              </div>
            ))}
            <div style={{ padding: '8px 10px', fontSize: 12, color: 'var(--text-3)', cursor: 'pointer' }}>+ New Case</div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)', letterSpacing: 0.4, textTransform: 'uppercase', padding: '0 6px 8px' }}>Workspace</div>
            {[
              { icon: 'home', label: 'Today', active: true },
              { icon: 'mic', label: 'All Interviews' },
              { icon: 'sparkles', label: 'Synthesis' },
              { icon: 'users', label: 'Experts' },
              { icon: 'tag', label: 'Hypotheses' },
            ].map(it => (
              <div key={it.label} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px',
                borderRadius: 6, fontSize: 13,
                background: it.active ? 'var(--surface-2)' : 'transparent',
                color: it.active ? 'var(--text)' : 'var(--text-2)',
                fontWeight: it.active ? 600 : 450, cursor: 'pointer',
              }}>
                <Icon name={it.icon} size={14}/>
                <span>{it.label}</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1 }}/>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 6px', fontSize: 12, color: 'var(--text-2)' }}>
            <div style={{ width: 24, height: 24, borderRadius: 12, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'oklch(18% 0.01 250)' }}>JW</div>
            <span>junhee woo</span>
          </div>
        </aside>

        <main style={{ flex: 1, overflowY: 'auto', padding: '32px 40px 80px' }}>
          <div style={{ maxWidth: 920, margin: '0 auto' }}>

            {/* Today header — editorial */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8 }}>
                THURSDAY · APRIL 23 · WEEK 17
              </div>
              <h1 style={{
                fontSize: 34, fontWeight: 500, letterSpacing: -0.8, margin: 0, marginBottom: 12,
                fontFamily: '"Söhne", "SF Pro Display", serif',
              }}>
                Today's Case Desk
              </h1>
              <div style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.5 }}>
                2건의 인터뷰가 예정되어 있고, 방금 처리된 노트 1건이 팀에 공유되길 기다리고 있어요.
              </div>
            </div>

            {/* Upload bar */}
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); }}
              style={{
                border: `1.5px dashed ${dragOver ? 'var(--accent)' : 'var(--border-strong)'}`,
                background: dragOver ? 'var(--accent-soft)' : 'transparent',
                borderRadius: 12, padding: '18px 20px', marginBottom: 36,
                display: 'flex', alignItems: 'center', gap: 14,
              }}
            >
              <Icon name="file-audio" size={18}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 2 }}>방금 끝난 미팅이 있나요?</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)' }}>드롭 · Zoom 자동연동 · iOS 앱에서 푸시</div>
              </div>
              <Btn variant="subtle" size="md">회의 연동</Btn>
              <Btn variant="solid" size="md" icon="plus">업로드</Btn>
            </div>

            {/* Today's synthesis card */}
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
              padding: 22, marginBottom: 36,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <Icon name="sparkles" size={14} style={{ color: 'var(--accent)' }}/>
                <span style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: 0.5, textTransform: 'uppercase', fontWeight: 600 }}>
                  This Week's Synthesis · Project Meridian
                </span>
                <div style={{ flex: 1 }}/>
                <span style={{ fontSize: 11, color: 'var(--text-3)' }}>across 4 interviews</span>
              </div>
              <div style={{ fontSize: 19, lineHeight: 1.5, color: 'var(--text)', letterSpacing: -0.3, fontFamily: '"Söhne", "SF Pro Display", serif' }}>
                3명의 Expert가 <b>라스트마일 수익성</b>에 회의적. 미들마일이 대안이라는 의견 1건. Client Steerco는 Phase 1 데드라인에 민감.
              </div>
              <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Chip tone="amber" size="sm">→ Hypothesis 2 재검토</Chip>
                <Chip tone="neutral" size="sm">→ 미들마일 심층 리서치 필요</Chip>
                <Chip tone="neutral" size="sm">→ Q3 백캐스팅 Workplan</Chip>
              </div>
            </div>

            {/* Timeline of interviews */}
            <div style={{ marginBottom: 20, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.2, margin: 0 }}>Recent across all cases</h2>
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Last 7 days</div>
            </div>

            <div style={{ position: 'relative', paddingLeft: 22 }}>
              <div style={{ position: 'absolute', left: 7, top: 4, bottom: 4, width: 1, background: 'var(--border)' }}/>
              {SAMPLE_INTERVIEWS.map((iv, i) => (
                <div key={iv.id} style={{ marginBottom: 22, position: 'relative' }}>
                  <div style={{
                    position: 'absolute', left: -21, top: 6,
                    width: 15, height: 15, borderRadius: 8,
                    background: i === 0 ? 'var(--accent)' : 'var(--surface-3)',
                    border: '3px solid var(--bg)',
                  }}/>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 6, letterSpacing: 0.2 }}>
                    {iv.when.toUpperCase()} · {iv.duration} · {iv.case}
                  </div>
                  <div style={{
                    background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
                    padding: '16px 18px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 600 }}>{iv.title}</span>
                      <Chip tone={iv.kind === 'Client Meeting' ? 'amber' : iv.kind === 'Expert Interview' ? 'blue' : 'neutral'} size="xs">{iv.kind}</Chip>
                    </div>
                    <div style={{
                      fontSize: 15, lineHeight: 1.5, color: 'var(--text)', fontStyle: 'italic',
                      letterSpacing: -0.2, fontFamily: '"Söhne", "SF Pro Display", serif',
                      borderLeft: '2px solid var(--accent)', paddingLeft: 12, marginBottom: 10,
                    }}>{iv.quote}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11.5, color: 'var(--text-3)' }}>
                      <span>{iv.participants.slice(0, 2).join(' · ')}</span>
                      <span>·</span>
                      <span>{iv.tags.map(t => '#' + t).join(' ')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

Object.assign(window, { L2Landing, L2Home });
