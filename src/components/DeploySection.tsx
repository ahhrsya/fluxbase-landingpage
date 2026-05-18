import { useEffect, useRef, useState } from 'react'

const STAGES = [
  { id: 'push', label: 'git push', desc: 'schema.ts · functions/', time: null, color: '#8B5CF6' },
  { id: 'validate', label: 'Validate schema', desc: 'types checked · no drift', time: '0.3s', color: '#6E56CF' },
  { id: 'build', label: 'Build functions', desc: 'edge runtime · tree-shaken', time: '0.8s', color: '#6E56CF' },
  { id: 'deploy', label: 'Atomic deploy', desc: 'schema + functions · together', time: '1.7s', color: '#14B8A6' },
  { id: 'live', label: 'Live', desc: 'global edge · all regions', time: '2.8s', color: '#14B8A6' },
]

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <circle cx="6" cy="6" r="5.5" fill={`${color}20`} stroke={color} strokeWidth="1" />
      <path d="M3.5 6L5 7.5L8.5 4" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SpinnerIcon({ color }: { color: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ animation: 'spin-stage 1s linear infinite' }}>
      <circle cx="6" cy="6" r="4.5" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
      <path d="M6 1.5 A4.5 4.5 0 0 1 10.5 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function PipelineCard({ played }: { played: boolean }) {
  const [step, setStep] = useState(-1)

  useEffect(() => {
    if (!played) return
    const timings = [0, 400, 900, 1600, 2600]
    const timers = timings.map((t, i) => setTimeout(() => setStep(i), t))
    return () => {
      timers.forEach(clearTimeout)
      setStep(-1)
    }
  }, [played])

  return (
    <div style={{
      borderRadius: 14,
      background: 'rgba(7,5,15,0.95)',
      border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 32px 80px rgba(0,0,0,0.55), 0 2px 0 rgba(255,255,255,0.04) inset',
      overflow: 'hidden',
    }}>
      {/* Window chrome */}
      <div style={{
        padding: '10px 14px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        background: 'rgba(255,255,255,0.02)',
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {['rgba(239,68,68,0.6)', 'rgba(251,191,36,0.6)', 'rgba(52,211,153,0.6)'].map((c, i) => (
            <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
          ))}
        </div>
        <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 10, color: 'rgba(153,148,184,0.4)' }}>
          fluxbase deploy
        </span>
        {step >= STAGES.length - 1 && (
          <div style={{
            marginLeft: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '2px 8px',
            borderRadius: 99,
            background: 'rgba(20,184,166,0.1)',
            border: '1px solid rgba(20,184,166,0.25)',
          }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#14B8A6', boxShadow: '0 0 6px rgba(20,184,166,0.8)', animation: 'live-pulse 1.4s ease-in-out infinite' }} />
            <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, color: '#14B8A6', fontWeight: 600 }}>LIVE</span>
          </div>
        )}
      </div>

      {/* Commit info */}
      <div style={{
        padding: '10px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <div style={{
          padding: '3px 8px',
          borderRadius: 5,
          background: 'rgba(110,86,207,0.1)',
          border: '1px solid rgba(110,86,207,0.2)',
          fontFamily: 'Geist Mono, monospace',
          fontSize: 9,
          color: '#8B5CF6',
        }}>
          a3f92cb
        </div>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: 'rgba(153,148,184,0.5)' }}>
          feat: add comments table + reactive sub
        </span>
        <div style={{
          marginLeft: 'auto',
          fontFamily: 'Geist Mono, monospace',
          fontSize: 9,
          color: 'rgba(153,148,184,0.25)',
        }}>
          {step >= 0 ? 'just now' : '—'}
        </div>
      </div>

      {/* Pipeline stages */}
      <div style={{ padding: '6px 0' }}>
        {STAGES.map((stage, i) => {
          const done = step > i
          const active = step === i
          const pending = step < i

          return (
            <div key={stage.id} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 16px',
              gap: 10,
              background: active ? 'rgba(110,86,207,0.05)' : 'transparent',
              borderLeft: active ? '2px solid rgba(110,86,207,0.5)' : done ? '2px solid rgba(20,184,166,0.3)' : '2px solid transparent',
              transition: 'all 0.3s',
            }}>
              {/* Status icon */}
              <div style={{ width: 16, display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
                {done && <CheckIcon color={stage.color} />}
                {active && <SpinnerIcon color={stage.color} />}
                {pending && (
                  <div style={{
                    width: 10, height: 10, borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }} />
                )}
              </div>

              {/* Stage info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 1 }}>
                  <span style={{
                    fontFamily: 'Geist Mono, monospace',
                    fontSize: 10,
                    fontWeight: 600,
                    color: done ? 'rgba(240,238,248,0.7)' : active ? '#F0EEF8' : 'rgba(153,148,184,0.25)',
                    transition: 'color 0.3s',
                  }}>{stage.label}</span>
                </div>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 9,
                  color: done || active ? 'rgba(153,148,184,0.45)' : 'rgba(153,148,184,0.2)',
                }}>{stage.desc}</span>
              </div>

              {/* Time */}
              <div style={{
                fontFamily: 'Geist Mono, monospace',
                fontSize: 9,
                color: done ? stage.color : 'rgba(153,148,184,0.2)',
                transition: 'color 0.3s',
                flexShrink: 0,
              }}>
                {done && stage.time ? stage.time : active ? '…' : stage.time ?? ''}
              </div>
            </div>
          )
        })}
      </div>

      {/* Total time footer */}
      <div style={{
        padding: '8px 16px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: 'rgba(153,148,184,0.3)' }}>
          Total deploy time
        </span>
        <span style={{
          fontFamily: 'Geist Mono, monospace',
          fontSize: 14,
          fontWeight: 700,
          color: step >= STAGES.length - 1 ? '#8B5CF6' : 'rgba(153,148,184,0.2)',
          textShadow: step >= STAGES.length - 1 ? '0 0 20px rgba(139,92,246,0.5)' : 'none',
          transition: 'color 0.5s, text-shadow 0.5s',
        }}>
          {step >= STAGES.length - 1 ? '2.8s' : '—'}
        </span>
      </div>
    </div>
  )
}

export default function DeploySection() {
  const [played, setPlayed] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setPlayed(true) },
      { threshold: 0.3 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-28 px-6 md:px-12 lg:px-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <style>{`
        @keyframes spin-stage { to { transform: rotate(360deg); } }
        @keyframes live-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      `}</style>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* Left — text */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-6"
            style={{ color: '#6E56CF', letterSpacing: '0.1em', fontFamily: "'DM Sans', sans-serif" }}>
            Instant Deploy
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
            <strong>Schema to production</strong>{' '}
            <em style={{ color: 'rgba(153,148,184,0.5)', fontStyle: 'italic', fontWeight: 700 }}>
              in seconds.
            </em>
          </h2>
          <p className="text-base mb-12" style={{ color: 'rgba(153,148,184,0.7)', lineHeight: 1.8, maxWidth: 400 }}>
            No Docker. No CI/CD pipeline. No infra config. Push your schema and functions — they're live. Every time, in under 3 seconds.
          </p>

          <div className="space-y-6">
            {[
              { title: 'No infra to configure', desc: 'Zero servers to provision. Zero Dockerfiles. Zero YAML.' },
              { title: 'Atomic deployments', desc: 'Schema and functions deploy together. No partial states, no drift.' },
              { title: 'Instant rollback', desc: 'One command to revert to any previous schema + function snapshot.' },
            ].map(f => (
              <div key={f.title} className="flex gap-4">
                <div style={{ width: 2, minHeight: 44, background: 'rgba(110,86,207,0.45)', borderRadius: 99, flexShrink: 0, marginTop: 4 }} />
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#F0EEF8', fontFamily: "'DM Sans', sans-serif" }}>{f.title}</p>
                  <p className="text-sm" style={{ color: 'rgba(153,148,184,0.6)', lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — pipeline UI mockup */}
        <div>
          <PipelineCard played={played} />
          <div style={{
            marginTop: 12,
            display: 'flex',
            justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: 'Geist Mono, monospace',
              fontSize: 10,
              color: 'rgba(153,148,184,0.25)',
            }}>
              vs 45min traditional · 3min other BaaS
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}
