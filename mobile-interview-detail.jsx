// Mobile — Interview Detail screen (audio + transcript + summary)

const MobileInterviewDetail = () => {
  const { useState } = React;
  const [tab, setTab] = useState('summary');
  const [playing, setPlaying] = useState(false);

  const transcript = [
    { t: '00:00', s: 'Q', text: '오늘 시간 내주셔서 감사합니다. 먼저 한국 물류 시장의 구조부터 여쭤볼게요.' },
    { t: '00:18', s: 'A', text: '네, 한국 물류는 라스트마일보다 미들마일에서 마진이 납니다. 대기업 물량이 상위 3개사에 집중되어 있고요.', key: true },
    { t: '00:52', s: 'Q', text: '상위 3개사 점유율은 어느 정도로 보시나요?' },
    { t: '01:03', s: 'A', text: '합쳐서 60% 안팎으로 봅니다. 나머지는 중소 파편화 구간이고, 최근 2년간 M&A로 빠르게 통합 중이에요.', key: true },
    { t: '01:41', s: 'A', text: '진입 장벽은 라이선스보다 화주 네트워크입니다. 단가보다 신뢰가 선행해요.' },
  ];

  const highlights = [
    { t: '00:18', q: 'Korean logistics margin sits in the middle mile, not last mile.', tag: 'Market Structure' },
    { t: '01:03', q: 'Top 3 players hold ~60% share; consolidation has accelerated in the last 2 years.', tag: 'Competitive Landscape' },
    { t: '01:41', q: 'The real barrier to entry is the shipper network — trust precedes price.', tag: 'Entry Barriers' },
  ];

  return (
    <MobileApp>
      <MTopBar
        leading={<MIconBtn icon="chev-l" label="Back"/>}
        trailing={<><MIconBtn icon="share" label="Share"/><MIconBtn icon="more" label="More"/></>}
        title="CSO, 글로벌 물류 플랫폼 A사"
        subtitle="Project Meridian · Expert Interview · 1h 02m"
        compact
      />

      {/* Mini audio player — sticky under top bar */}
      <div style={{
        position: 'sticky', top: MOBILE_TOP_INSET + 48, zIndex: 4,
        background: 'var(--bg)', borderBottom: '1px solid var(--border)',
        padding: '12px 16px',
      }}>
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 14, padding: '12px 14px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <button onClick={() => setPlaying(v => !v)} style={{
            width: 40, height: 40, borderRadius: 20, border: 'none',
            background: 'var(--accent)', color: '#fff', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <MIcon name={playing ? 'pause' : 'play'} size={18}/>
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              height: 28, display: 'flex', alignItems: 'center', gap: 1.5,
              overflow: 'hidden',
            }}>
              {Array.from({ length: 64 }).map((_, i) => {
                const h = 4 + Math.abs(Math.sin(i * 0.7)) * 18 + ((i * 37) % 7);
                const passed = i < 18;
                return <div key={i} style={{
                  width: 2, height: Math.min(h, 22), borderRadius: 1,
                  background: passed ? 'var(--accent)' : 'var(--border-strong)',
                }}/>;
              })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--text-3)', marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>
              <span>17:42</span><span>1:02:15</span>
            </div>
          </div>
          <button style={{ width: 32, height: 32, borderRadius: 16, border: 'none', background: 'transparent', color: 'var(--text-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MIcon name="fwd-15" size={18}/>
          </button>
        </div>
      </div>

      {/* Tab bar for content */}
      <div style={{ padding: '14px 16px 6px', background: 'var(--bg)' }}>
        <MSegment value={tab} onChange={setTab} items={[
          { id: 'summary',    label: 'Summary' },
          { id: 'transcript', label: 'Transcript' },
          { id: 'details',    label: 'Details' },
        ]}/>
      </div>

      <div style={{ padding: '12px 16px 60px' }}>
        {tab === 'summary' && (
          <>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 0.8, textTransform: 'uppercase', margin: '12px 0 8px' }}>
              Key takeaways
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {highlights.map((h, i) => (
                <div key={i} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 12, padding: '12px 14px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <span style={{
                      fontSize: 10.5, fontWeight: 500, padding: '2px 7px', borderRadius: 999,
                      background: 'var(--accent-soft)', color: 'var(--accent)', fontVariantNumeric: 'tabular-nums',
                    }}>{h.t}</span>
                    <span style={{ fontSize: 10.5, fontWeight: 500, padding: '2px 7px', borderRadius: 999, background: 'var(--chip-bg)', color: 'var(--chip-fg)' }}>{h.tag}</span>
                  </div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--text)' }}>"{h.q}"</div>
                </div>
              ))}
            </div>

            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 0.8, textTransform: 'uppercase', margin: '22px 0 8px' }}>
              Auto summary
            </div>
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 12, padding: '14px', fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-2)',
            }}>
              The interviewee framed Korean logistics margin structure as concentrated in the middle mile. Top 3 players hold ~60% share and consolidation has accelerated. For new entrants, the real barrier is shipper-network trust rather than licensing or price.
            </div>
          </>
        )}

        {tab === 'transcript' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 8 }}>
            {transcript.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 10 }}>
                <div style={{ width: 42, flexShrink: 0, fontSize: 10.5, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums', paddingTop: 2 }}>{r.t}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 600, color: r.s === 'Q' ? 'var(--text-3)' : 'var(--accent)', letterSpacing: 0.5, marginBottom: 2 }}>
                    {r.s === 'Q' ? 'INTERVIEWER' : 'EXPERT'}
                  </div>
                  <div style={{
                    fontSize: 13.5, lineHeight: 1.55,
                    color: 'var(--text)',
                    background: r.key ? 'color-mix(in oklch, var(--accent) 8%, transparent)' : 'transparent',
                    padding: r.key ? '6px 8px' : 0,
                    borderRadius: 6,
                    marginLeft: r.key ? -8 : 0,
                    marginRight: r.key ? -8 : 0,
                  }}>{r.text}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'details' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 10 }}>
            {[
              { l: 'Project', v: 'Project Meridian' },
              { l: 'Work stream', v: 'Market Entry · Korea' },
              { l: 'Date', v: 'Today, 14:30' },
              { l: 'Duration', v: '1h 02m' },
              { l: 'Interviewer', v: 'Junhee W.' },
              { l: 'Expert', v: 'CSO, 글로벌 물류 플랫폼 A사' },
              { l: 'Language', v: 'Korean (auto-translated)' },
              { l: 'Sharing', v: 'Project team (4)' },
            ].map(r => (
              <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10 }}>
                <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{r.l}</span>
                <span style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{r.v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </MobileApp>
  );
};

Object.assign(window, { MobileInterviewDetail });
