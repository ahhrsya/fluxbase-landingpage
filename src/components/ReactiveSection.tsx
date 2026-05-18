import { useEffect, useState } from 'react'

const ROWS = [
  { key: 'orders', val: 2841, delta: +3 },
  { key: 'active_users', val: 1204, delta: +1 },
  { key: 'revenue_usd', val: 94720, delta: +120 },
  { key: 'queue_depth', val: 7, delta: -2 },
]

function LiveValue({ value, active }: { value: number; active: boolean }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (active) {
      const t = setTimeout(() => setDisplay(v => v + Math.floor(Math.random() * 5) + 1), 200)
      return () => clearTimeout(t)
    }
  }, [active, value])

  return <span>{display.toLocaleString()}</span>
}

function WindowCard({
  label,
  icon,
  offset,
  zIndex,
  activeRow,
  rotate,
}: {
  label: string
  icon: React.ReactNode
  offset: { x: number; y: number }
  zIndex: number
  activeRow: number
  rotate: number
}) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotate}deg)`,
        zIndex,
        borderRadius: 14,
        background: 'rgba(13,11,26,0.95)',
        border: '1px solid rgba(255,255,255,0.09)',
        boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 2px 0 rgba(255,255,255,0.04) inset',
        overflow: 'hidden',
        transition: 'box-shadow 0.4s',
      }}
    >
      {/* Window chrome */}
      <div style={{
        padding: '10px 14px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        background: 'rgba(255,255,255,0.02)',
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {['rgba(239,68,68,0.6)', 'rgba(251,191,36,0.6)', 'rgba(52,211,153,0.6)'].map((c, i) => (
            <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
          ))}
        </div>
        <div style={{
          flex: 1,
          height: 20,
          borderRadius: 6,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 8,
          gap: 5,
        }}>
          {icon}
          <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, color: 'rgba(153,148,184,0.45)' }}>
            {label}
          </span>
        </div>
        {/* Live indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%', background: '#14B8A6',
            boxShadow: '0 0 6px rgba(20,184,166,0.8)',
            animation: 'live-blink 1.4s ease-in-out infinite',
          }} />
          <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 8, color: '#14B8A6' }}>LIVE</span>
        </div>
      </div>

      {/* Data rows */}
      <div style={{ padding: '8px 0' }}>
        {ROWS.map((row, i) => {
          const isActive = i === activeRow
          return (
            <div key={row.key} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '6px 14px',
              gap: 10,
              background: isActive ? 'rgba(110,86,207,0.08)' : 'transparent',
              borderLeft: isActive ? '2px solid rgba(110,86,207,0.6)' : '2px solid transparent',
              transition: 'all 0.3s',
            }}>
              <span style={{
                fontFamily: 'Geist Mono, monospace',
                fontSize: 9,
                color: isActive ? 'rgba(240,238,248,0.75)' : 'rgba(153,148,184,0.4)',
                transition: 'color 0.3s',
                flex: 1,
              }}>{row.key}</span>
              <span style={{
                fontFamily: 'Geist Mono, monospace',
                fontSize: 10,
                fontWeight: 600,
                color: isActive ? '#8B5CF6' : 'rgba(153,148,184,0.3)',
                transition: 'color 0.3s',
              }}>
                <LiveValue value={row.val} active={isActive} />
              </span>
              {isActive && (
                <span style={{
                  fontFamily: 'Geist Mono, monospace',
                  fontSize: 8,
                  color: row.delta > 0 ? '#14B8A6' : '#F59E0B',
                  padding: '1px 4px',
                  borderRadius: 3,
                  background: row.delta > 0 ? 'rgba(20,184,166,0.1)' : 'rgba(245,158,11,0.1)',
                }}>
                  {row.delta > 0 ? '+' : ''}{row.delta}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom bar */}
      <div style={{
        margin: '4px 14px 10px',
        height: 1,
        background: 'rgba(255,255,255,0.04)',
      }} />
      <div style={{
        padding: '0 14px 10px',
        display: 'flex',
        gap: 6,
      }}>
        {[60, 40, 80, 30].map((w, i) => (
          <div key={i} style={{
            height: 3,
            borderRadius: 99,
            flex: w,
            background: i === 0 ? 'rgba(110,86,207,0.3)' : 'rgba(255,255,255,0.05)',
          }} />
        ))}
      </div>
    </div>
  )
}

const ICONS = {
  web: (
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
      <circle cx="4.5" cy="4.5" r="3.5" stroke="rgba(153,148,184,0.4)" strokeWidth="1"/>
      <path d="M4.5 1C4.5 1 3 3 3 4.5C3 6 4.5 8 4.5 8" stroke="rgba(153,148,184,0.4)" strokeWidth="0.8"/>
      <path d="M1 4.5h7" stroke="rgba(153,148,184,0.4)" strokeWidth="0.8"/>
    </svg>
  ),
  mobile: (
    <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
      <rect x="0.5" y="0.5" width="6" height="9" rx="1.5" stroke="rgba(153,148,184,0.4)" strokeWidth="0.8"/>
      <circle cx="3.5" cy="8" r="0.6" fill="rgba(153,148,184,0.4)"/>
    </svg>
  ),
  server: (
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
      <rect x="0.5" y="0.5" width="9" height="3" rx="1" stroke="rgba(153,148,184,0.4)" strokeWidth="0.8"/>
      <rect x="0.5" y="4.5" width="9" height="3" rx="1" stroke="rgba(153,148,184,0.4)" strokeWidth="0.8"/>
      <circle cx="8" cy="2" r="0.6" fill="rgba(153,148,184,0.4)"/>
      <circle cx="8" cy="6" r="0.6" fill="rgba(20,184,166,0.7)"/>
    </svg>
  ),
}

export default function ReactiveSection() {
  const [activeRow, setActiveRow] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActiveRow(r => (r + 1) % ROWS.length), 1600)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      className="py-28 px-6 md:px-12 lg:px-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <style>{`
        @keyframes live-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Left — text */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-6"
            style={{ color: '#6E56CF', letterSpacing: '0.1em', fontFamily: "'DM Sans', sans-serif" }}>
            Reactive Data Engine
          </p>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: '#F0EEF8',
            marginBottom: '1.25rem',
          }}>
            <strong>Reactive data, everywhere.</strong>{' '}
            <span style={{ color: 'rgba(153,148,184,0.55)', fontWeight: 600 }}>
              Every client in sync, always.
            </span>
          </h2>
          <p className="text-base mb-12" style={{ color: 'rgba(153,148,184,0.7)', lineHeight: 1.8, maxWidth: 400 }}>
            When data changes on the backend, every connected client — web, mobile, edge, agent — sees it instantly. No polling. No manual subscriptions. No WebSocket wiring.
          </p>

          <div className="space-y-6">
            {[
              { title: 'Zero-config real-time', desc: 'Reactive by default. No SDK setup, no subscription boilerplate required.' },
              { title: 'Sub-10ms propagation', desc: 'Data changes reach all clients faster than a single render cycle.' },
              { title: 'Works for agents too', desc: 'AI agents subscribe to live data exactly the same way your UI does.' },
            ].map(f => (
              <div key={f.title} className="flex gap-4">
                <div className="w-px rounded-full shrink-0 mt-1" style={{ background: 'rgba(110,86,207,0.45)', minHeight: 44, width: 2 }} />
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#F0EEF8', fontFamily: "'DM Sans', sans-serif" }}>{f.title}</p>
                  <p className="text-sm" style={{ color: 'rgba(153,148,184,0.6)', lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — stacked window mockups */}
        <div style={{ position: 'relative', height: 320 }}>
          {/* Back card — server */}
          <WindowCard
            label="fluxbase.io/api/live"
            icon={ICONS.server}
            offset={{ x: 28, y: 24 }}
            zIndex={1}
            activeRow={activeRow}
            rotate={2}
          />
          {/* Mid card — mobile */}
          <WindowCard
            label="mobile · fluxbase"
            icon={ICONS.mobile}
            offset={{ x: 14, y: 12 }}
            zIndex={2}
            activeRow={activeRow}
            rotate={-1}
          />
          {/* Front card — web */}
          <WindowCard
            label="app.fluxbase.io/dashboard"
            icon={ICONS.web}
            offset={{ x: 0, y: 0 }}
            zIndex={3}
            activeRow={activeRow}
            rotate={0}
          />

          {/* Label */}
          <div style={{
            position: 'absolute',
            bottom: -28,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: 'Geist Mono, monospace',
              fontSize: 10,
              color: 'rgba(153,148,184,0.35)',
              letterSpacing: '0.08em',
            }}>
              3 clients · 1 source of truth
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
