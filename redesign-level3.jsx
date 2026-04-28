// LEVEL 3 — Editorial / Document aesthetic
// Off-white, serif headlines, generous whitespace, monospace detail type
// Accent: single deep color (burgundy/ink). Feels like a McKinsey/Bain report.
// This is the most divergent direction — completely new visual identity.

const L3_TOKENS = {
  '--bg': 'oklch(97% 0.008 85)',         // warm off-white (paper)
  '--surface': 'oklch(99% 0.004 85)',
  '--surface-2': 'oklch(94% 0.01 85)',
  '--surface-3': 'oklch(91% 0.012 85)',
  '--ink': 'oklch(22% 0.015 60)',        // near-black ink, warm
  '--ink-2': 'oklch(40% 0.015 60)',
  '--ink-3': 'oklch(58% 0.012 70)',
  '--rule': 'oklch(85% 0.01 80)',
  '--rule-strong': 'oklch(70% 0.015 75)',
  '--accent': 'oklch(36% 0.12 25)',       // deep burgundy
  '--accent-2': 'oklch(50% 0.14 30)',
  '--accent-soft': 'color-mix(in oklch, oklch(36% 0.12 25) 8%, transparent)',
};

const serif = '"Tiempos Headline", "GT Sectra", "Source Serif Pro", "Noto Serif KR", Georgia, serif';
const sans = '"Söhne", "Inter", "SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", sans-serif';
const mono = '"Söhne Mono", "IBM Plex Mono", "JetBrains Mono", ui-monospace, monospace';

const l3Base = {
  ...L3_TOKENS,
  background: 'var(--bg)', color: 'var(--ink)',
  fontFamily: sans, letterSpacing: -0.1,
  width: '100%', height: '100%', overflow: 'hidden',
  display: 'flex', flexDirection: 'column',
};

// Small paper-lining SVG texture so it doesn't look like Figma default
const PaperLines = () => (
  <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4 }}>
    <defs>
      <pattern id="pl" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.4" fill="var(--rule)"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#pl)"/>
  </svg>
);

// ====================================================================
// LEVEL 3 — LANDING — "The Consultant's Archive"
// ====================================================================
const L3Landing = () => {
  return (
    <div style={l3Base}>
      {/* Thin top rule */}
      <header style={{
        height: 60, padding: '0 48px', display: 'flex', alignItems: 'center',
        borderBottom: '1px solid var(--rule)', flexShrink: 0, background: 'var(--bg)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="2" fill="var(--ink)"/>
            <path d="M7 7h7a3 3 0 0 1 0 6h-4v4h-3z" fill="var(--bg)"/>
          </svg>
          <span style={{ fontSize: 16, fontWeight: 500, letterSpacing: -0.3, fontFamily: serif }}>Platoon</span>
          <span style={{ fontSize: 10.5, fontFamily: mono, color: 'var(--ink-3)', letterSpacing: 0.6, textTransform: 'uppercase', borderLeft: '1px solid var(--rule)', paddingLeft: 14 }}>
            VOL. 01 / EST. 2024
          </span>
        </div>
        <div style={{ flex: 1 }}/>
        <div style={{ display: 'flex', gap: 28, fontSize: 12.5, color: 'var(--ink-2)', fontFamily: mono, letterSpacing: 0.2 }}>
          <span>The Archive</span>
          <span>Method</span>
          <span>Clients</span>
          <span>Security</span>
        </div>
        <div style={{ marginLeft: 28, display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 12.5, fontFamily: mono }}>Sign in</span>
          <button style={{
            padding: '9px 16px', fontSize: 12.5, fontFamily: mono, letterSpacing: 0.5,
            background: 'var(--ink)', color: 'var(--bg)', border: 'none', borderRadius: 2,
            cursor: 'pointer', textTransform: 'uppercase', fontWeight: 500,
          }}>Request Access →</button>
        </div>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
        {/* Masthead */}
        <section style={{ padding: '64px 48px 40px', maxWidth: 1280, margin: '0 auto', borderBottom: '1px solid var(--rule)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 40, fontFamily: mono, fontSize: 11, color: 'var(--ink-3)', letterSpacing: 0.5, textTransform: 'uppercase' }}>
            <span>№ 01</span>
            <span style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
            <span>An interview workspace for strategy consultants</span>
            <span style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
            <span>April MMXXVI</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 80, alignItems: 'start' }}>
            <div>
              <h1 style={{
                fontSize: 76, fontWeight: 400, lineHeight: 1.0, letterSpacing: -2.2,
                margin: 0, marginBottom: 28, fontFamily: serif, color: 'var(--ink)',
              }}>
                The notes<br/>
                your <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Partner</span><br/>
                actually reads.
              </h1>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--ink-2)', maxWidth: 460, margin: 0, marginBottom: 32 }}>
                Expert Interview와 Client Meeting이 끝나자마자, Partner와 EM이 그대로 읽을 수 있는 케이스 노트를 만들어 드립니다. 인용구, 타임스탬프, 가설 연결까지. 편집 없이 공유 가능.
              </p>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', fontFamily: mono, fontSize: 12 }}>
                <button style={{
                  padding: '14px 22px', fontSize: 12, fontFamily: mono, letterSpacing: 0.6,
                  background: 'var(--accent)', color: 'var(--bg)', border: 'none', borderRadius: 2,
                  cursor: 'pointer', textTransform: 'uppercase', fontWeight: 500,
                }}>Begin a Case →</button>
                <span style={{ color: 'var(--ink-3)' }}>│</span>
                <span style={{ color: 'var(--ink-2)' }}>Read a sample note ↗</span>
              </div>
            </div>

            {/* Right column — tall sample note (like the cover page of a report) */}
            <aside style={{
              background: 'var(--surface)', border: '1px solid var(--rule-strong)',
              padding: '28px 28px 24px', position: 'relative',
              boxShadow: '0 1px 0 var(--rule-strong), 8px 8px 0 -1px var(--rule)',
            }}>
              <div style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 4 }}>
                Interview Note · Exhibit 03
              </div>
              <div style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink-3)', letterSpacing: 0.4, marginBottom: 18, paddingBottom: 14, borderBottom: '1px solid var(--rule)' }}>
                Project Meridian / Week 4 / 2026-04-23 14:30 KST
              </div>
              <div style={{ fontSize: 13, fontFamily: mono, color: 'var(--ink-3)', letterSpacing: 0.3, marginBottom: 6 }}>SUBJECT</div>
              <div style={{ fontSize: 20, fontFamily: serif, fontWeight: 500, letterSpacing: -0.4, marginBottom: 22, lineHeight: 1.25 }}>
                CSO, 글로벌 물류 플랫폼 A사
              </div>

              <div style={{ fontSize: 13, fontFamily: mono, color: 'var(--ink-3)', letterSpacing: 0.3, marginBottom: 10 }}>KEY TAKEAWAY</div>
              <div style={{
                fontSize: 17, lineHeight: 1.4, fontFamily: serif, color: 'var(--ink)',
                marginBottom: 20, paddingLeft: 14, borderLeft: '2px solid var(--accent)',
                fontStyle: 'italic',
              }}>
                "한국 시장은 라스트마일이 아니라 미들마일에서 수익이 나요. 그걸 놓치면 3년 내 적자입니다."
              </div>
              <div style={{ fontSize: 11, fontFamily: mono, color: 'var(--ink-3)', marginBottom: 22 }}>
                — Timestamp 00:34:12
              </div>

              <div style={{ fontSize: 13, fontFamily: mono, color: 'var(--ink-3)', letterSpacing: 0.3, marginBottom: 8 }}>CONNECTED TO</div>
              <div style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)' }}>
                ↳ <u>Hypothesis 2</u> (challenged) · <u>Interview 03, VP Ops</u> (agrees) · <u>Steerco Q1</u> (tension)
              </div>

              <div style={{
                position: 'absolute', top: 24, right: 24,
                fontFamily: mono, fontSize: 9, color: 'var(--ink-3)',
                writingMode: 'vertical-rl', letterSpacing: 1,
              }}>
                INTERNAL ONLY
              </div>
            </aside>
          </div>
        </section>

        {/* Client strip */}
        <section style={{ padding: '28px 48px', maxWidth: 1280, margin: '0 auto', borderBottom: '1px solid var(--rule)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
            <span style={{ fontSize: 10.5, fontFamily: mono, color: 'var(--ink-3)', letterSpacing: 0.5, textTransform: 'uppercase' }}>Consulting teams using Platoon</span>
            <div style={{ flex: 1, display: 'flex', gap: 40, alignItems: 'center' }}>
              {COMPETITOR_LOGOS.map(n => (
                <span key={n} style={{ fontSize: 14, fontFamily: serif, fontStyle: 'italic', color: 'var(--ink-2)' }}>{n}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Method — numbered like a chapter TOC */}
        <section style={{ padding: '72px 48px', maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 64 }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 10 }}>§ Method</div>
              <h2 style={{ fontSize: 32, fontFamily: serif, fontWeight: 400, letterSpacing: -0.8, margin: 0, lineHeight: 1.1 }}>
                The case,<br/><span style={{ fontStyle: 'italic' }}>in three acts.</span>
              </h2>
            </div>
            <div>
              {[
                { n: 'I', t: 'The Capture', d: '미팅이 끝나면 업로드. 컨설팅 용어 사전과 한/영 코드스위칭에 특화된 STT가 3분 안에 인용구 단위로 전사합니다.' },
                { n: 'II', t: 'The Connection', d: '같은 케이스 안의 모든 인터뷰와 자동으로 묶입니다. 가설이 어디서 나왔고, 누가 뭐라 했는지, 무엇이 반박되었는지 추적.' },
                { n: 'III', t: 'The Delivery', d: 'Partner가 그대로 읽을 수 있는 포맷. 인용구와 타임스탬프가 살아있는 채로 Deck, Notion, Word로 내보내기.' },
              ].map((r, i) => (
                <div key={r.n} style={{
                  display: 'grid', gridTemplateColumns: '60px 1fr', gap: 28,
                  padding: '28px 0',
                  borderTop: i === 0 ? '1px solid var(--rule-strong)' : '1px solid var(--rule)',
                  ...(i === 2 ? { borderBottom: '1px solid var(--rule-strong)' } : {}),
                }}>
                  <div style={{ fontFamily: serif, fontSize: 36, fontStyle: 'italic', color: 'var(--accent)', lineHeight: 1 }}>{r.n}</div>
                  <div>
                    <h3 style={{ fontFamily: serif, fontSize: 22, fontWeight: 500, letterSpacing: -0.4, margin: 0, marginBottom: 8 }}>{r.t}</h3>
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink-2)', margin: 0, maxWidth: 540 }}>{r.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer CTA — newspaper colophon */}
        <section style={{ padding: '72px 48px 96px', maxWidth: 1280, margin: '0 auto', textAlign: 'center', borderTop: '1px solid var(--rule)' }}>
          <div style={{ fontFamily: mono, fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 18 }}>
            ─── Colophon ───
          </div>
          <h3 style={{ fontSize: 40, fontFamily: serif, fontWeight: 400, fontStyle: 'italic', letterSpacing: -1, margin: 0, marginBottom: 20 }}>
            Begin with one interview.
          </h3>
          <p style={{ fontSize: 14, color: 'var(--ink-2)', maxWidth: 520, margin: '0 auto 28px' }}>
            첫 5건의 노트는 무료. 팀 플랜은 Partner 승인 후 활성화됩니다.
          </p>
          <button style={{
            padding: '14px 28px', fontSize: 12, fontFamily: mono, letterSpacing: 0.6,
            background: 'var(--ink)', color: 'var(--bg)', border: 'none', borderRadius: 2,
            cursor: 'pointer', textTransform: 'uppercase', fontWeight: 500,
          }}>Request Access →</button>
        </section>
      </div>
    </div>
  );
};

// ====================================================================
// LEVEL 3 — HOME — "The Desk"
// ====================================================================
const L3Home = () => {
  const [dragOver, setDragOver] = React.useState(false);

  return (
    <div style={l3Base}>
      {/* Slim top chrome */}
      <header style={{
        height: 48, padding: '0 28px', display: 'flex', alignItems: 'center', gap: 14,
        borderBottom: '1px solid var(--rule)', flexShrink: 0, background: 'var(--bg)',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="2" fill="var(--ink)"/>
          <path d="M7 7h7a3 3 0 0 1 0 6h-4v4h-3z" fill="var(--bg)"/>
        </svg>
        <span style={{ fontFamily: mono, fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: 0.5, textTransform: 'uppercase' }}>
          Platoon / Desk / junhee woo
        </span>
        <div style={{ flex: 1 }}/>
        <div style={{
          width: 260, height: 26, border: '1px solid var(--rule)', borderRadius: 2,
          display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px',
          fontSize: 11.5, color: 'var(--ink-3)', fontFamily: mono,
        }}>
          <Icon name="search" size={11}/>
          <span style={{ flex: 1 }}>Search archive</span>
          <span>⌘K</span>
        </div>
        <Btn variant="ghost" size="sm" icon="gear"/>
      </header>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '40px 48px 80px' }}>

          {/* Issue header */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 18, fontFamily: mono, fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: 0.5, textTransform: 'uppercase' }}>
            <span>The Desk</span>
            <span style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
            <span>Thursday · April 23 · 2026</span>
            <span style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
            <span>Week 17 / Issue 81</span>
          </div>

          <h1 style={{
            fontSize: 56, fontFamily: serif, fontWeight: 400, letterSpacing: -1.6,
            margin: 0, marginBottom: 12, lineHeight: 1.0,
          }}>
            Good morning, Junhee.
          </h1>
          <p style={{ fontSize: 16, fontFamily: serif, fontStyle: 'italic', color: 'var(--ink-2)', margin: 0, marginBottom: 40, letterSpacing: -0.2 }}>
            방금 처리된 노트 1건이 공유를 기다리고, 오늘 인터뷰 2건이 Meridian에 예정되어 있습니다.
          </p>

          {/* Two-column: left = upload + today's synthesis; right = recent archive */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 48 }}>

            <div>
              {/* Upload — drawn like a form */}
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => { e.preventDefault(); setDragOver(false); }}
                style={{
                  border: `1px ${dragOver ? 'solid var(--accent)' : 'dashed var(--rule-strong)'}`,
                  background: dragOver ? 'var(--accent-soft)' : 'var(--surface)',
                  padding: '26px 26px', marginBottom: 40, position: 'relative',
                }}
              >
                <div style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 10 }}>
                  Form 01 — File a new interview
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: serif, fontSize: 24, fontWeight: 500, letterSpacing: -0.4, marginBottom: 4 }}>
                      Drop a recording, or pick from calendar.
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontFamily: mono }}>
                      MP3 · M4A · WAV · MP4 — up to 3h · Zoom · Teams · Meet
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button style={{
                      padding: '10px 16px', fontSize: 11.5, fontFamily: mono, letterSpacing: 0.5, textTransform: 'uppercase',
                      background: 'transparent', color: 'var(--ink)', border: '1px solid var(--ink)', borderRadius: 2, cursor: 'pointer',
                    }}>From Calendar</button>
                    <button style={{
                      padding: '10px 16px', fontSize: 11.5, fontFamily: mono, letterSpacing: 0.5, textTransform: 'uppercase',
                      background: 'var(--accent)', color: 'var(--bg)', border: 'none', borderRadius: 2, cursor: 'pointer',
                    }}>Select File</button>
                  </div>
                </div>
              </div>

              {/* Today's synthesis — feature article */}
              <div style={{ marginBottom: 40 }}>
                <div style={{ fontFamily: mono, fontSize: 10.5, color: 'var(--accent)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 10 }}>
                  § Today's Synthesis — Project Meridian
                </div>
                <h2 style={{
                  fontSize: 36, fontFamily: serif, fontWeight: 400, letterSpacing: -0.9, margin: 0, marginBottom: 14, lineHeight: 1.1,
                }}>
                  Three of four experts now challenge <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>last-mile profitability</span>.
                </h2>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--ink-2)', margin: 0, marginBottom: 16, maxWidth: 620 }}>
                  오늘 새로 들어온 CSO 인터뷰는 이전 VP Ops의 주장과 일치하며, 미들마일 중심의 수익 모델이 Hypothesis 2를 대체할 가능성을 시사합니다. 반면 Client Steerco는 Phase 1 데드라인에 민감 — 백캐스팅 필요.
                </p>
                <div style={{ display: 'flex', gap: 24, fontSize: 12, fontFamily: mono, color: 'var(--ink-3)', paddingTop: 14, borderTop: '1px solid var(--rule)' }}>
                  <span>4 interviews synthesized</span>
                  <span>· 2 hypotheses affected</span>
                  <span>· Partner view →</span>
                </div>
              </div>
            </div>

            {/* Right rail — recent archive */}
            <div>
              <div style={{ fontFamily: mono, fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 14, borderBottom: '1px solid var(--rule-strong)', paddingBottom: 10 }}>
                Recent in Archive
              </div>
              {SAMPLE_INTERVIEWS.slice(0, 4).map((iv, i) => (
                <div key={iv.id} style={{ padding: '16px 0', borderBottom: i < 3 ? '1px solid var(--rule)' : 'none' }}>
                  <div style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink-3)', letterSpacing: 0.3, marginBottom: 4, textTransform: 'uppercase' }}>
                    {iv.when} · {iv.kind} · {iv.duration}
                  </div>
                  <div style={{ fontSize: 15, fontFamily: serif, fontWeight: 500, letterSpacing: -0.3, marginBottom: 6 }}>
                    {iv.title}
                  </div>
                  <div style={{
                    fontSize: 13, lineHeight: 1.45, color: 'var(--ink-2)', fontStyle: 'italic', fontFamily: serif,
                    paddingLeft: 10, borderLeft: '2px solid var(--rule-strong)', marginBottom: 4,
                  }}>
                    {iv.quote}
                  </div>
                  <div style={{ fontSize: 11, fontFamily: mono, color: 'var(--ink-3)' }}>
                    — {iv.case.split(' · ')[0]}
                  </div>
                </div>
              ))}
              <div style={{ fontFamily: mono, fontSize: 11, color: 'var(--ink-3)', letterSpacing: 0.4, textTransform: 'uppercase', marginTop: 18, textAlign: 'right' }}>
                Browse full archive →
              </div>
            </div>
          </div>

          {/* Active cases strip, at bottom */}
          <div style={{ marginTop: 60, paddingTop: 28, borderTop: '1px solid var(--rule-strong)' }}>
            <div style={{ fontFamily: mono, fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 18 }}>
              Active Cases
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
              {SAMPLE_CASES.map(c => (
                <div key={c.id} style={{ borderTop: '2px solid var(--ink)', paddingTop: 14 }}>
                  <div style={{ fontFamily: mono, fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 4 }}>
                    {c.client} / {c.status}
                  </div>
                  <div style={{ fontFamily: serif, fontSize: 22, fontWeight: 500, letterSpacing: -0.4, marginBottom: 8 }}>
                    {c.name}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-2)', marginBottom: 8 }}>{c.stream}</div>
                  <div style={{ fontFamily: mono, fontSize: 11, color: 'var(--ink-3)' }}>
                    {c.interviews} interviews · Partner: S. Kim
                  </div>
                </div>
              ))}
              <div style={{ borderTop: '2px dashed var(--rule-strong)', paddingTop: 14, color: 'var(--ink-3)' }}>
                <div style={{ fontFamily: serif, fontSize: 20, fontStyle: 'italic', letterSpacing: -0.4 }}>+ Open a new case</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { L3Landing, L3Home });
