import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

// ─── Palette (matches site) ────────────────────────────────────────────────────
const C = {
  surface:    'rgba(13,11,26,0.9)',
  win:        'rgba(7,5,15,0.95)',
  border:     'rgba(255,255,255,0.08)',
  winBorder:  'rgba(255,255,255,0.07)',
  rowBorder:  'rgba(255,255,255,0.035)',
  accent:     '#6E56CF',
  bright:     '#8B5CF6',
  accentSub:  'rgba(110,86,207,0.13)',
  accentLine: 'rgba(110,86,207,0.5)',
  text:       '#F0EEF8',
  muted:      'rgba(153,148,184,0.55)',
  dim:        'rgba(153,148,184,0.3)',
  faint:      'rgba(153,148,184,0.16)',
  pos:        '#14B8A6',
  posSub:     'rgba(20,184,166,0.11)',
  warn:       '#F59E0B',
  warnSub:    'rgba(245,158,11,0.1)',
}

// Dot-grid texture
const dots: React.CSSProperties = {
  backgroundImage: 'radial-gradient(circle, rgba(153,148,184,0.07) 1px, transparent 1px)',
  backgroundSize: '18px 18px',
}

const CHROME_DOTS = ['rgba(239,68,68,0.5)', 'rgba(251,191,36,0.5)', 'rgba(52,211,153,0.5)']

// ─── Shared window chrome ──────────────────────────────────────────────────────
function Chrome({ title, right }: { title?: string; right?: React.ReactNode }) {
  return (
    <div style={{
      padding: '8px 12px',
      borderBottom: `1px solid ${C.winBorder}`,
      display: 'flex', alignItems: 'center', gap: 7,
      background: 'rgba(255,255,255,0.02)',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', gap: 4 }}>
        {CHROME_DOTS.map((c, i) => (
          <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />
        ))}
      </div>
      {title && (
        <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, color: C.dim }}>{title}</span>
      )}
      {right && <div style={{ marginLeft: 'auto' }}>{right}</div>}
    </div>
  )
}

// ─── SCHEMA BUILDER ────────────────────────────────────────────────────────────
const TABLES = [
  {
    name: 'users', color: '#6E56CF',
    fields: [
      { n: 'id', t: 'uuid', mark: 'PK' },
      { n: 'email', t: 'string', mark: '' },
      { n: 'created_at', t: 'timestamp', mark: '' },
    ],
  },
  {
    name: 'posts', color: '#8B5CF6',
    fields: [
      { n: 'id', t: 'uuid', mark: 'PK' },
      { n: 'title', t: 'string', mark: '' },
      { n: 'author_id', t: 'users.id', mark: 'FK' },
    ],
  },
  {
    name: 'comments', color: '#14B8A6',
    fields: [
      { n: 'id', t: 'uuid', mark: 'PK' },
      { n: 'post_id', t: 'posts.id', mark: 'FK' },
      { n: 'user_id', t: 'users.id', mark: 'FK' },
    ],
  },
]
// Positions within a 340×192 coordinate space — centered via wrapper
const TABLE_POS = [
  { top: 4,   left: 0   },   // users
  { top: 4,   left: 182 },   // posts
  { top: 116, left: 91  },   // comments
]

function SchemaIllustration() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % 3), 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{ height: 192, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {/* Fixed-width wrapper — centers the 340px-wide diagram */}
      <div style={{ position: 'relative', width: 340, height: 170 }}>

        {/* Relation SVG lines (same coordinate space as table nodes) */}
        <svg
          viewBox="0 0 340 170"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <path d="M 130,42 C 165,42 182,52 182,52"
            stroke="rgba(110,86,207,0.3)" strokeWidth="1" fill="none" strokeDasharray="3 3" />
          <path d="M 252,116 C 252,134 214,140 212,142"
            stroke="rgba(139,92,246,0.25)" strokeWidth="1" fill="none" strokeDasharray="3 3" />
          <path d="M 70,94 C 70,128 128,144 148,146"
            stroke="rgba(20,184,166,0.2)" strokeWidth="1" fill="none" strokeDasharray="3 3" />
        </svg>

        {TABLES.map((t, i) => {
          const pos = TABLE_POS[i]
          const isActive = i === active
          return (
            <div key={t.name} style={{
              position: 'absolute', top: pos.top, left: pos.left, width: 152,
              borderRadius: 8,
              background: isActive ? 'rgba(110,86,207,0.07)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${isActive ? 'rgba(110,86,207,0.4)' : 'rgba(255,255,255,0.07)'}`,
              boxShadow: isActive ? '0 0 20px rgba(110,86,207,0.14)' : 'none',
              transition: 'all 0.45s ease',
              overflow: 'hidden',
            }}>
              <div style={{
                padding: '5px 8px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', gap: 6,
                background: isActive ? 'rgba(110,86,207,0.05)' : 'rgba(255,255,255,0.02)',
              }}>
                <div style={{ width: 6, height: 6, borderRadius: 1.5, background: t.color }} />
                <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 10, fontWeight: 600, color: isActive ? C.text : C.dim }}>
                  {t.name}
                </span>
                <span style={{ marginLeft: 'auto', fontFamily: 'Geist Mono, monospace', fontSize: 8, color: C.faint }}>{t.fields.length}f</span>
              </div>
              {t.fields.map(f => (
                <div key={f.n} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 8px', borderBottom: '1px solid rgba(255,255,255,0.025)' }}>
                  <span style={{ width: 14, fontFamily: 'Geist Mono, monospace', fontSize: 7, color: f.mark === 'PK' ? C.warn : f.mark === 'FK' ? C.accent : 'transparent', opacity: 0.85 }}>{f.mark}</span>
                  <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, color: C.muted, flex: 1 }}>{f.n}</span>
                  <span style={{
                    fontFamily: 'Geist Mono, monospace', fontSize: 8,
                    color: f.mark === 'FK' ? C.bright : C.warn,
                    padding: '0px 4px', borderRadius: 2,
                    background: f.mark === 'FK' ? C.accentSub : C.warnSub,
                  }}>{f.t}</span>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      {/* Status strip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
        <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.pos }} />
        <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 8, color: C.faint }}>
          3 tables · 10 fields · 3 relations · types synced
        </span>
      </div>
    </div>
  )
}

// ─── REACTIVE DATA — broadcast topology ────────────────────────────────────────
const R_CLIENTS = [
  { id: 'web',    cx: 56,  cy: 42,  label: 'web'    },
  { id: 'mobile', cx: 284, cy: 42,  label: 'mobile' },
  { id: 'edge',   cx: 56,  cy: 150, label: 'edge'   },
  { id: 'agent',  cx: 284, cy: 150, label: 'agent'  },
]
const R_DB = { cx: 170, cy: 96 }

function ReactiveIllustration() {
  const [tick, setTick] = useState(0)
  const [lit, setLit] = useState<number | null>(null)

  useEffect(() => {
    const id = setInterval(() => {
      setTick(t => t + 1)
      let i = 0
      const seq = setInterval(() => {
        setLit(i % 4)
        i++
        if (i >= 4) { clearInterval(seq); setTimeout(() => setLit(null), 400) }
      }, 180)
    }, 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{ height: 192, position: 'relative' }}>
      <svg viewBox="0 0 340 192" style={{ width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id="rg-dbglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rg-dbstroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient id="rg-clientstroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6E56CF" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          {R_CLIENTS.map(cl => (
            <linearGradient
              key={`lg-${cl.id}`}
              id={`rg-l-${cl.id}`}
              gradientUnits="userSpaceOnUse"
              x1={R_DB.cx} y1={R_DB.cy} x2={cl.cx} y2={cl.cy}
            >
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.45" />
            </linearGradient>
          ))}
          <filter id="rg-glow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Ghost concentric rings */}
        {[38, 58, 78].map((r, i) => (
          <circle key={i} cx={R_DB.cx} cy={R_DB.cy} r={r}
            fill="none" stroke="rgba(110,86,207,0.06)" strokeWidth="1" />
        ))}

        {/* DB ambient glow */}
        <circle cx={R_DB.cx} cy={R_DB.cy} r={52} fill="url(#rg-dbglow)" />

        {/* Pulse rings — keyed to tick so they restart each cycle */}
        {[0, 0.55, 1.1].map((delay, i) => (
          <circle key={`pr-${tick}-${i}`}
            cx={R_DB.cx} cy={R_DB.cy}
            fill="none" stroke="rgba(139,92,246,0.45)" strokeWidth="1"
            style={{ animation: `fb-ring 1.8s ${delay}s ease-out 1 forwards` }}
          />
        ))}

        {/* Connection lines — gradient when lit */}
        {R_CLIENTS.map((cl, i) => (
          <line key={cl.id}
            x1={R_DB.cx} y1={R_DB.cy} x2={cl.cx} y2={cl.cy}
            stroke={lit === i ? `url(#rg-l-${cl.id})` : 'rgba(110,86,207,0.14)'}
            strokeWidth={lit === i ? 1.5 : 1}
            strokeDasharray="4 3"
            style={{ transition: 'stroke-width 0.2s' }}
          />
        ))}

        {/* DB node with gradient stroke + glow */}
        <circle cx={R_DB.cx} cy={R_DB.cy} r={26}
          fill="rgba(7,5,15,0.95)"
          stroke="url(#rg-dbstroke)" strokeWidth="1.5"
          filter="url(#rg-glow)"
        />
        {/* DB cylinder icon */}
        <ellipse cx={R_DB.cx} cy={R_DB.cy - 6} rx={9} ry={3}
          fill="none" stroke="rgba(139,92,246,0.75)" strokeWidth="1" />
        <line x1={R_DB.cx - 9} y1={R_DB.cy - 6} x2={R_DB.cx - 9} y2={R_DB.cy + 5}
          stroke="rgba(139,92,246,0.75)" strokeWidth="1" />
        <line x1={R_DB.cx + 9} y1={R_DB.cy - 6} x2={R_DB.cx + 9} y2={R_DB.cy + 5}
          stroke="rgba(139,92,246,0.75)" strokeWidth="1" />
        <ellipse cx={R_DB.cx} cy={R_DB.cy + 5} rx={9} ry={3}
          fill="none" stroke="rgba(139,92,246,0.75)" strokeWidth="1" />

        {/* sub-10ms badge above DB */}
        <rect x={R_DB.cx - 28} y={R_DB.cy - 48} width={56} height={14} rx={7}
          fill="rgba(20,184,166,0.1)" stroke="rgba(20,184,166,0.35)" strokeWidth="0.75" />
        <text x={R_DB.cx} y={R_DB.cy - 37.5} textAnchor="middle"
          fontFamily="Geist Mono, monospace" fontSize="7.5" fill="#14B8A6">sub-10ms</text>

        {/* Client nodes — gradient stroke when lit */}
        {R_CLIENTS.map((cl, i) => {
          const isLit = lit === i
          return (
            <g key={cl.id}>
              {/* Ghost outer ring when active */}
              {isLit && (
                <circle cx={cl.cx} cy={cl.cy} r={24}
                  fill="none" stroke="rgba(139,92,246,0.18)" strokeWidth="1" />
              )}
              <circle cx={cl.cx} cy={cl.cy} r={17}
                fill={isLit ? 'rgba(110,86,207,0.16)' : 'rgba(7,5,15,0.9)'}
                stroke={isLit ? 'url(#rg-clientstroke)' : 'rgba(110,86,207,0.22)'}
                strokeWidth="1.2"
                style={{ transition: 'fill 0.25s' }}
              />
              <text x={cl.cx} y={cl.cy + 3.5} textAnchor="middle"
                fontFamily="Geist Mono, monospace" fontSize="7.5"
                fill={isLit ? '#F0EEF8' : 'rgba(153,148,184,0.4)'}
                style={{ transition: 'fill 0.25s' }}>
                {cl.label}
              </text>
              {/* Live dot */}
              <circle cx={cl.cx + 14} cy={cl.cy - 13} r={3}
                fill={isLit ? '#14B8A6' : 'rgba(20,184,166,0.22)'}
                style={{ transition: 'fill 0.25s' }} />
            </g>
          )
        })}

        <text x={R_DB.cx} y={R_DB.cy + 44} textAnchor="middle"
          fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.18)">
          zero config · no polling
        </text>
      </svg>
    </div>
  )
}

// ─── INSTANT DEPLOY ────────────────────────────────────────────────────────────
const DEPLOY_STAGES = [
  { label: 'git push',        desc: 'schema.ts · functions/', time: null,  color: '#8B5CF6' },
  { label: 'Validate schema', desc: 'no drift · types ok',    time: '0.3s', color: '#6E56CF' },
  { label: 'Build functions', desc: 'edge runtime · shaken',  time: '0.8s', color: '#6E56CF' },
  { label: 'Atomic deploy',   desc: 'schema + functions',     time: '1.7s', color: '#14B8A6' },
  { label: 'Live',            desc: 'global edge · all regions', time: '2.8s', color: '#14B8A6' },
]

function DeployIllustration({ played }: { played: boolean }) {
  const [step, setStep] = useState(-1)

  useEffect(() => {
    if (!played) return
    const delays = [500, 1000, 1500, 2200, 3100]
    const timers = delays.map((d, i) => window.setTimeout(() => setStep(i), d))
    return () => {
      timers.forEach(clearTimeout)
      setStep(-1)
    }
  }, [played])

  return (
    <div style={{ height: 192, display: 'flex', flexDirection: 'column', borderRadius: 10, background: C.win, border: `1px solid ${C.winBorder}`, overflow: 'hidden' }}>
      <Chrome
        title="fluxbase deploy"
        right={step >= 4 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '2px 7px', borderRadius: 99, background: C.posSub, border: '1px solid rgba(20,184,166,0.25)' }}>
            <div style={{ width: 4, height: 4, borderRadius: '50%', background: C.pos, animation: 'fb-blink 1.4s infinite' }} />
            <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 7, color: C.pos, fontWeight: 600 }}>LIVE</span>
          </div>
        ) : undefined}
      />

      {/* Commit row */}
      <div style={{ padding: '6px 12px', borderBottom: `1px solid ${C.rowBorder}`, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 8, color: C.bright, padding: '1px 6px', borderRadius: 3, background: C.accentSub, border: '1px solid rgba(110,86,207,0.2)' }}>
          a3f92cb
        </span>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: C.dim }}>add comments table + reactive sub</span>
      </div>

      {/* Pipeline stages */}
      <div style={{ flex: 1 }}>
        {DEPLOY_STAGES.map((s, i) => {
          const done = step > i
          const active = step === i
          return (
            <div key={s.label} style={{
              display: 'flex', alignItems: 'center',
              padding: '5px 12px', gap: 8,
              background: active ? 'rgba(110,86,207,0.05)' : 'transparent',
              borderLeft: active ? `2px solid ${C.accentLine}` : done ? `2px solid ${C.pos}44` : '2px solid transparent',
              transition: 'all 0.3s',
            }}>
              <div style={{ width: 14, display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
                {done ? (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <circle cx="5" cy="5" r="4.5" fill={`${s.color}22`} stroke={s.color} strokeWidth="0.8" />
                    <path d="M3 5L4.2 6.2L7 3.5" stroke={s.color} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : active ? (
                  <div style={{ width: 9, height: 9, borderRadius: '50%', border: `1.5px solid ${s.color}`, borderTopColor: 'transparent', animation: 'fb-spin 0.7s linear infinite' }} />
                ) : (
                  <div style={{ width: 9, height: 9, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)' }} />
                )}
              </div>
              <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, color: done ? C.muted : active ? C.text : C.faint, flex: 1, transition: 'color 0.3s' }}>{s.label}</span>
              <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 8, color: done ? s.color : C.faint, transition: 'color 0.3s' }}>
                {done && s.time ? s.time : active ? '…' : ''}
              </span>
            </div>
          )
        })}
      </div>

      {/* Total time */}
      <div style={{ padding: '5px 12px', borderTop: `1px solid ${C.rowBorder}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 8, color: C.faint }}>Total deploy time</span>
        <span style={{
          fontFamily: 'Geist Mono, monospace', fontSize: 13, fontWeight: 700,
          color: step >= 4 ? C.bright : C.faint,
          textShadow: step >= 4 ? '0 0 16px rgba(139,92,246,0.45)' : 'none',
          transition: 'all 0.5s',
        }}>
          {step >= 4 ? '2.8s' : '—'}
        </span>
      </div>
    </div>
  )
}

// ─── BRANCH ENVIRONMENTS — layered env pipeline ────────────────────────────────
function BranchIllustration() {
  return (
    <div style={{ height: 192, position: 'relative' }}>
      <svg viewBox="0 0 340 192" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="br-devstroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#6E56CF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.8" />
          </linearGradient>
          <filter id="br-devglow" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* ── DEV bar ── */}
        <rect x="16" y="14" width="308" height="50" rx="8"
          fill="rgba(110,86,207,0.07)" />
        <rect x="16" y="14" width="308" height="50" rx="8"
          fill="none" stroke="url(#br-devstroke)" strokeWidth="1.2"
          filter="url(#br-devglow)" />
        {/* Env label */}
        <text x="32" y="37" fontFamily="Geist Mono, monospace" fontSize="9" fontWeight="700" fill="#8B5CF6">dev</text>
        <text x="32" y="52" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.32)">v0.4.2</text>
        {/* Table pills */}
        <rect x="88" y="30" width="38" height="16" rx="4"
          fill="rgba(110,86,207,0.18)" stroke="rgba(110,86,207,0.38)" strokeWidth="0.75" />
        <circle cx="97" cy="38" r="2.5" fill="#6E56CF" />
        <text x="103" y="41.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.6)">users</text>

        <rect x="130" y="30" width="38" height="16" rx="4"
          fill="rgba(139,92,246,0.14)" stroke="rgba(139,92,246,0.32)" strokeWidth="0.75" />
        <circle cx="139" cy="38" r="2.5" fill="#8B5CF6" />
        <text x="145" y="41.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.6)">posts</text>

        <rect x="172" y="30" width="53" height="16" rx="4"
          fill="rgba(20,184,166,0.1)" stroke="rgba(20,184,166,0.28)" strokeWidth="0.75" />
        <circle cx="181" cy="38" r="2.5" fill="#14B8A6" />
        <text x="187" y="41.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.6)">comments</text>

        <rect x="229" y="30" width="55" height="16" rx="4"
          fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.52)" strokeWidth="0.75" />
        <circle cx="238" cy="38" r="2.5" fill="#F59E0B" />
        <text x="244" y="41.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="#F59E0B" fontWeight="600">analytics</text>

        {/* +1 new badge — top-right corner of bar */}
        <rect x="285" y="16" width="34" height="13" rx="6"
          fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.45)" strokeWidth="0.75" />
        <text x="302" y="25.5" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="6.5" fill="#F59E0B" fontWeight="700">+1 new</text>

        {/* ── Promote arrow 1 ── */}
        <line x1="36" y1="64" x2="36" y2="80"
          stroke="rgba(153,148,184,0.12)" strokeWidth="1" strokeDasharray="2 2" />
        <text x="46" y="76" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.2)">↓ promote</text>

        {/* ── STAGING bar ── */}
        <rect x="16" y="82" width="308" height="40" rx="8"
          fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <text x="32" y="100" fontFamily="Geist Mono, monospace" fontSize="9" fontWeight="700" fill="rgba(153,148,184,0.55)">staging</text>
        <text x="32" y="113" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.22)">v0.3.8</text>
        {/* staging: dots + labels */}
        <circle cx="100" cy="101" r="2.5" fill="rgba(110,86,207,0.55)" />
        <text x="107" y="104.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.4)">users</text>
        <circle cx="148" cy="101" r="2.5" fill="rgba(139,92,246,0.55)" />
        <text x="155" y="104.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.4)">posts</text>
        <circle cx="196" cy="101" r="2.5" fill="rgba(20,184,166,0.45)" />
        <text x="203" y="104.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.4)">comments</text>
        {/* SYNCED badge */}
        <rect x="270" y="95" width="44" height="13" rx="5"
          fill="rgba(20,184,166,0.1)" stroke="rgba(20,184,166,0.25)" strokeWidth="0.75" />
        <text x="292" y="105" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="6.5" fill="#14B8A6" fontWeight="700">SYNCED</text>

        {/* ── Promote arrow 2 ── */}
        <line x1="36" y1="122" x2="36" y2="137"
          stroke="rgba(153,148,184,0.08)" strokeWidth="1" strokeDasharray="2 2" />
        <text x="46" y="133" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.15)">↓ promote</text>

        {/* ── PROD bar ── */}
        <rect x="16" y="139" width="308" height="32" rx="8"
          fill="rgba(255,255,255,0.012)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <text x="32" y="159" fontFamily="Geist Mono, monospace" fontSize="9" fontWeight="700" fill="rgba(153,148,184,0.3)">prod</text>
        {/* prod: very muted dots */}
        <circle cx="100" cy="155" r="2.5" fill="rgba(110,86,207,0.3)" />
        <text x="107" y="158.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.22)">users</text>
        <circle cx="148" cy="155" r="2.5" fill="rgba(139,92,246,0.3)" />
        <text x="155" y="158.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.22)">posts</text>
        <circle cx="196" cy="155" r="2.5" fill="rgba(20,184,166,0.25)" />
        <text x="203" y="158.5" fontFamily="Geist Mono, monospace" fontSize="7" fill="rgba(153,148,184,0.22)">comments</text>
        {/* STABLE badge */}
        <rect x="270" y="147" width="40" height="13" rx="5"
          fill="rgba(153,148,184,0.05)" stroke="rgba(153,148,184,0.1)" strokeWidth="0.75" />
        <text x="290" y="157" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="6.5" fill="rgba(153,148,184,0.28)" fontWeight="700">STABLE</text>
      </svg>
    </div>
  )
}

// ─── Card text block ───────────────────────────────────────────────────────────
function CardText({ label, title, desc }: { label: string; title: string; desc: string }) {
  return (
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '18px 20px 22px' }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center',
        padding: '3px 10px', borderRadius: 99,
        background: C.accentSub, border: '1px solid rgba(110,86,207,0.22)',
        marginBottom: 10,
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 600, color: C.bright, letterSpacing: '0.02em' }}>
          {label}
        </span>
      </div>
      <h3 style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700, fontSize: '1.05rem',
        letterSpacing: '-0.02em', color: C.text,
        lineHeight: 1.25, marginBottom: 6,
      }}>{title}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.82rem', color: C.muted, lineHeight: 1.65 }}>{desc}</p>
    </div>
  )
}

// ─── Bento card wrapper ────────────────────────────────────────────────────────
function BentoCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        borderRadius: 16,
        background: C.surface,
        border: `1px solid ${C.border}`,
        boxShadow: '0 2px 0 rgba(255,255,255,0.04) inset, 0 20px 48px rgba(0,0,0,0.35)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {children}
    </motion.div>
  )
}

// ─── Main export ───────────────────────────────────────────────────────────────
export default function BentoFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const deployInView = useInView(sectionRef, { once: true, amount: 0.18 })

  return (
    <section
      ref={sectionRef}
      className="py-28 px-6 md:px-12 lg:px-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <style>{`
        @keyframes fb-blink { 0%,100%{opacity:1} 50%{opacity:0.25} }
        @keyframes fb-spin  { to{transform:rotate(360deg)} }
        @keyframes fb-ring  { 0%{r:22;opacity:0.55} 100%{r:100;opacity:0} }
      `}</style>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p style={{
            color: C.accent, fontSize: 11, fontWeight: 700,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            fontFamily: "'DM Sans', sans-serif", marginBottom: 14,
          }}>Platform</p>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: C.text,
          }}>
            Everything your backend needs.{' '}
            <span style={{ color: 'rgba(153,148,184,0.4)', fontWeight: 700 }}>Nothing you don't.</span>
          </h2>
        </motion.div>

        {/* 2 × 2 Bento grid */}
        <div className="grid md:grid-cols-2 gap-3">

          {/* Schema Builder */}
          <BentoCard delay={0.05}>
            <div style={{ ...dots, padding: '20px 20px 14px', flex: 1 }}>
              <SchemaIllustration />
            </div>
            <CardText
              label="Schema Builder"
              title="The diagram is the schema."
              desc="Visual or TypeScript — both stay in sync. Full types generated automatically, end-to-end."
            />
          </BentoCard>

          {/* Reactive Data */}
          <BentoCard delay={0.13}>
            <div style={{ ...dots, padding: '20px 20px 14px', flex: 1 }}>
              <ReactiveIllustration />
            </div>
            <CardText
              label="Reactive Data"
              title="Every client in sync, always."
              desc="No polling. No WebSocket boilerplate. Sub-10ms propagation across web, mobile, and edge."
            />
          </BentoCard>

          {/* Instant Deploy */}
          <BentoCard delay={0.21}>
            <div style={{ ...dots, padding: '20px 20px 14px', flex: 1 }}>
              <DeployIllustration played={deployInView} />
            </div>
            <CardText
              label="Instant Deploy"
              title="Schema to prod in seconds."
              desc="git push → live in 2.8s. No Docker, no YAML, no infra to configure. Ever."
            />
          </BentoCard>

          {/* Branch Environments */}
          <BentoCard delay={0.29}>
            <div style={{ ...dots, padding: '20px 20px 14px', flex: 1 }}>
              <BranchIllustration />
            </div>
            <CardText
              label="Branch Environments"
              title="Dev, staging, prod — zero drift."
              desc="Schema changes are env-scoped. Promote from dev to prod safely. Roll back in one command."
            />
          </BentoCard>

        </div>
      </div>
    </section>
  )
}
