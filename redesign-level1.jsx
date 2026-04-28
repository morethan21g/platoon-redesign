// LEVEL 1 — Structure-only redesign
// Keeps the current dark/blue visual system
// Changes: messaging, hierarchy, shows real product in landing, makes home an upload-first workspace

const L1_TOKENS = {
  '--bg': 'oklch(16% 0.008 260)',
  '--surface': 'oklch(19% 0.01 260)',
  '--surface-2': 'oklch(22% 0.01 260)',
  '--surface-3': 'oklch(26% 0.012 260)',
  '--border': 'oklch(26% 0.01 260)',
  '--border-strong': 'oklch(34% 0.012 260)',
  '--text': 'oklch(95% 0.005 260)',
  '--text-2': 'oklch(72% 0.008 260)',
  '--text-3': 'oklch(55% 0.01 260)',
  '--accent': 'oklch(65% 0.16 245)',
  '--accent-2': 'oklch(70% 0.14 230)',
  '--accent-soft': 'color-mix(in oklch, oklch(65% 0.16 245) 14%, transparent)',
};

const l1Base = {
  ...L1_TOKENS,
  background: 'var(--bg)',
  color: 'var(--text)',
  fontFamily: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',
  fontFeatureSettings: '"cv11", "ss01"',
  letterSpacing: -0.1,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
};

// ====================================================================
// LEVEL 1 — LANDING (Pre-login)
// ====================================================================
const L1Landing = () => {
  return (
    <div style={l1Base}>
      {/* Top bar */}
      <header style={{
        height: 60, padding: '0 40px', display: 'flex', alignItems: 'center',
        borderBottom: '1px solid var(--border)', flexShrink: 0,
      }}>
        <PlatoonMark size={22}/>
        <span style={{
          marginLeft: 10, padding: '3px 8px', fontSize: 10.5, fontWeight: 600,
          letterSpacing: 0.4, textTransform: 'uppercase',
          color: 'var(--accent)', background: 'var(--accent-soft)', borderRadius: 4,
        }}>For Strategy Consultants</span>
        <div style={{ flex: 1 }}/>
        <div style={{ display: 'flex', gap: 24, fontSize: 13, color: 'var(--text-2)' }}>
          <span>How it works</span>
          <span>Security</span>
          <span>Pricing</span>
        </div>
        <div style={{ marginLeft: 24, display: 'flex', gap: 8 }}>
          <Btn variant="ghost" size="md">Sign in</Btn>
          <Btn variant="solid" size="md">Start free</Btn>
        </div>
      </header>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Hero */}
        <section style={{ padding: '72px 40px 40px', maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 56, alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                <span style={{ width: 6, height: 6, borderRadius: 3, background: 'oklch(72% 0.14 150)' }}/>
                <span style={{ fontSize: 12, color: 'var(--text-2)', letterSpacing: 0.2 }}>
                  컨설팅펌 882명이 이번 달 9,240건의 인터뷰를 올렸어요
                </span>
              </div>
              <h1 style={{
                fontSize: 56, fontWeight: 600, lineHeight: 1.05, letterSpacing: -1.2,
                margin: 0, marginBottom: 20,
              }}>
                미팅이 끝나면,<br/>
                <span style={{ color: 'var(--accent)' }}>케이스 팀에</span><br/>
                바로 공유할 수 있는 노트.
              </h1>
              <p style={{ fontSize: 17, lineHeight: 1.5, color: 'var(--text-2)', margin: 0, marginBottom: 32, maxWidth: 520 }}>
                Expert Interview와 클라이언트 미팅을 녹음에서 공유 가능한 메모로.<br/>
                Partner/EM이 바로 읽을 수 있는 구조, 인용구, 근거까지.
              </p>
              <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
                <Btn variant="solid" size="lg" iconRight="chevron-right">구글 계정으로 시작</Btn>
                <Btn variant="outline" size="lg">샘플 노트 먼저 보기</Btn>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
                SSO · 2-min setup · 첫 5건 무료
              </div>
            </div>

            {/* Product preview — not a generic hero, but actual output */}
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
              padding: 18, boxShadow: '0 30px 60px -20px rgba(0,0,0,0.5)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                <Icon name="file-text" size={14}/>
                <span style={{ fontSize: 12.5, fontWeight: 500 }}>CSO, 글로벌 물류 플랫폼 A사</span>
                <Chip tone="blue" size="xs">Expert Interview</Chip>
                <div style={{ flex: 1 }}/>
                <span style={{ fontSize: 11, color: 'var(--text-3)' }}>3분 전 생성됨</span>
              </div>
              <div style={{ padding: '14px 2px 2px', fontSize: 12.5, lineHeight: 1.6 }}>
                <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 8 }}>Key Takeaways</div>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-2)' }}>
                  <li style={{ marginBottom: 6 }}>한국 시장의 수익은 <b style={{ color: 'var(--text)' }}>미들마일</b>에서 발생 — 라스트마일은 출혈 경쟁 중</li>
                  <li style={{ marginBottom: 6 }}>상위 3사 중 2사가 2024년 <b style={{ color: 'var(--text)' }}>가격 인상 실패</b>, 계약 구조 문제로 추정</li>
                  <li>Phase 1 진입 시 <b style={{ color: 'var(--text)' }}>자체 풀필먼트</b> 없이는 BEP 도달 불가</li>
                </ul>
                <div style={{ marginTop: 14, padding: 12, background: 'var(--surface-2)', borderRadius: 8, borderLeft: '2px solid var(--accent)' }}>
                  <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginBottom: 4 }}>인용 · 00:34:12</div>
                  <div style={{ fontStyle: 'italic', color: 'var(--text)' }}>
                    "한국 시장은 라스트마일이 아니라 미들마일에서 수익이 나요. 그걸 놓치면 3년 내 적자입니다."
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
                  <Chip tone="neutral" size="xs">#라스트마일</Chip>
                  <Chip tone="neutral" size="xs">#수익구조</Chip>
                  <Chip tone="neutral" size="xs">#경쟁사</Chip>
                  <div style={{ flex: 1 }}/>
                  <span style={{ fontSize: 11, color: 'var(--text-3)' }}>Partner에게 공유 →</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logo row */}
        <section style={{ padding: '32px 40px', maxWidth: 1240, margin: '0 auto', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 16 }}>
            Used by consulting teams at
          </div>
          <div style={{ display: 'flex', gap: 40, alignItems: 'center', opacity: 0.75 }}>
            {COMPETITOR_LOGOS.map(name => (
              <span key={name} style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-2)', letterSpacing: -0.3 }}>{name}</span>
            ))}
          </div>
        </section>

        {/* Comparison — this is the differentiator */}
        <section style={{ padding: '72px 40px', maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 32 }}>
            <h2 style={{ fontSize: 32, fontWeight: 600, letterSpacing: -0.6, margin: 0 }}>
              왜 범용 AI 노트로는 부족한가
            </h2>
            <span style={{ fontSize: 13, color: 'var(--text-3)' }}>vs. Granola, Otter, Fireflies</span>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden',
          }}>
            {/* Header row */}
            <div style={{ padding: '14px 20px', background: 'var(--surface-2)', fontSize: 12, color: 'var(--text-3)', letterSpacing: 0.3, textTransform: 'uppercase' }}>Capability</div>
            <div style={{ padding: '14px 20px', background: 'var(--surface-2)', fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)', borderLeft: '1px solid var(--border)' }}>범용 AI 노트</div>
            <div style={{ padding: '14px 20px', background: 'var(--accent-soft)', fontSize: 12.5, fontWeight: 600, color: 'var(--accent)', borderLeft: '1px solid var(--border)' }}>Platoon</div>

            {[
              { k: '인용구 타임스탬프 추출', a: '부분적', b: '문장 단위, 자동' },
              { k: '컨설팅 용어 (MECE, SOW, Hypothesis)', a: '×', b: '학습됨' },
              { k: 'Case별 인터뷰 누적 인사이트', a: '×', b: '○' },
              { k: 'Partner-ready 포맷', a: '직접 편집 필요', b: 'Default 출력' },
              { k: '보안 (SOC 2, DPA, 한국 리전)', a: '일부', b: '전체' },
            ].map((r, i) => (
              <React.Fragment key={i}>
                <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)', fontSize: 13 }}>{r.k}</div>
                <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)', borderLeft: '1px solid var(--border)', fontSize: 13, color: 'var(--text-3)' }}>{r.a}</div>
                <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)', borderLeft: '1px solid var(--border)', fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{r.b}</div>
              </React.Fragment>
            ))}
          </div>
        </section>

        <section style={{ padding: '48px 40px 96px', maxWidth: 1240, margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.5, margin: 0, marginBottom: 12 }}>
            다음 Expert Interview부터 시작해보세요
          </h3>
          <p style={{ fontSize: 14, color: 'var(--text-2)', margin: 0, marginBottom: 24 }}>
            설정 2분. 첫 5건 무료. 팀 플랜은 Partner 승인 후.
          </p>
          <Btn variant="solid" size="lg" iconRight="chevron-right">구글 계정으로 시작</Btn>
        </section>
      </div>
    </div>
  );
};

// ====================================================================
// LEVEL 1 — HOME (Logged in)
// ====================================================================
const L1Home = () => {
  const [dragOver, setDragOver] = React.useState(false);
  return (
    <div style={l1Base}>
      {/* Minimal top bar */}
      <header style={{
        height: 56, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 16,
        borderBottom: '1px solid var(--border)', flexShrink: 0,
      }}>
        <PlatoonMark size={20}/>
        <div style={{
          width: 360, height: 30, borderRadius: 8, background: 'var(--surface-2)',
          border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8,
          padding: '0 10px', color: 'var(--text-3)', fontSize: 12.5,
        }}>
          <Icon name="search" size={13}/>
          <span style={{ flex: 1 }}>인터뷰, 케이스, 인용구 검색</span>
          <span style={{ fontSize: 10.5, fontFamily: 'ui-monospace, monospace' }}>⌘K</span>
        </div>
        <div style={{ flex: 1 }}/>
        <Btn variant="ghost" size="md" icon="gear"/>
        <div style={{
          width: 28, height: 28, borderRadius: 14,
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 600,
        }}>JW</div>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', padding: '32px 32px 80px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>

          {/* Greeting + upload-first CTA */}
          <div style={{ marginBottom: 10, display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, margin: 0 }}>
              안녕하세요, 준희님
            </h1>
            <span style={{ fontSize: 13, color: 'var(--text-3)' }}>
              오늘 예정된 인터뷰 <b style={{ color: 'var(--text-2)' }}>2건</b> · 처리 대기 <b style={{ color: 'var(--text-2)' }}>0건</b>
            </span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 22 }}>
            방금 끝난 미팅이 있나요? 아래에 파일을 드롭하면 바로 처리 시작해요.
          </div>

          {/* Upload zone — hero of the home */}
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); }}
            style={{
              border: `1.5px dashed ${dragOver ? 'var(--accent)' : 'var(--border-strong)'}`,
              background: dragOver ? 'var(--accent-soft)' : 'var(--surface)',
              borderRadius: 14, padding: '28px 24px', marginBottom: 40,
              display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'center',
              transition: 'all 160ms ease',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <Icon name="file-audio" size={18} stroke={1.8}/>
                <span style={{ fontSize: 15, fontWeight: 600 }}>인터뷰 녹음 업로드</span>
                <Chip tone="blue" size="xs">MP3 · M4A · WAV · MP4 · 최대 3시간</Chip>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-2)' }}>
                파일 드롭 · Zoom/Teams/Google Meet 연동 · iOS 앱에서 실시간 업로드
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn variant="outline" size="lg" icon="calendar">회의 연동</Btn>
              <Btn variant="solid" size="lg" icon="plus">파일 선택</Btn>
            </div>
          </div>

          {/* Quick cases pulse */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 40 }}>
            {SAMPLE_CASES.map(c => (
              <div key={c.id} style={{
                background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
                padding: 16,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="grid" size={14}/>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{c.name}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-3)' }}>· {c.client}</span>
                  </div>
                  <Chip tone="neutral" size="xs">{c.status}</Chip>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-2)', marginBottom: 12 }}>{c.stream}</div>
                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-3)' }}>
                  <span><b style={{ color: 'var(--text)' }}>{c.interviews}</b> interviews</span>
                  <span>Last sync 2h ago</span>
                </div>
              </div>
            ))}
          </div>

          {/* Recent interviews — content-rich, not title-only */}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
            <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.3, margin: 0 }}>최근 인터뷰</h2>
            <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-3)' }}>
              <span style={{ color: 'var(--text)', fontWeight: 500 }}>All</span>
              <span>My</span>
              <span>Team</span>
              <span>Shared with me</span>
            </div>
          </div>

          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden',
          }}>
            {SAMPLE_INTERVIEWS.map((iv, i) => (
              <div key={iv.id} style={{
                padding: '16px 18px',
                borderBottom: i < SAMPLE_INTERVIEWS.length - 1 ? '1px solid var(--border)' : 'none',
                display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, alignItems: 'start',
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2 }}>{iv.title}</span>
                    <Chip tone={iv.kind === 'Client Meeting' ? 'amber' : iv.kind === 'Expert Interview' ? 'blue' : 'neutral'} size="xs">{iv.kind}</Chip>
                    <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>· {iv.case}</span>
                  </div>
                  <div style={{
                    fontSize: 12.5, color: 'var(--text-2)', fontStyle: 'italic',
                    marginBottom: 8, lineHeight: 1.45,
                  }}>{iv.quote}</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {iv.tags.map(t => <Chip key={t} tone="neutral" size="xs">#{t}</Chip>)}
                  </div>
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span>{iv.when} · {iv.duration}</span>
                  <span>{iv.participants.join(' · ')}</span>
                  <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end', marginTop: 4 }}>
                    <Btn variant="ghost" size="sm" icon="share"/>
                    <Btn variant="subtle" size="sm" iconRight="chevron-right">열기</Btn>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

Object.assign(window, { L1Landing, L1Home });
