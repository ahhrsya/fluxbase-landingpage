import { X, Check } from 'lucide-react'

const OLD_WAY = [
  'Set up and maintain a separate API server',
  'Hand-write TypeScript types for every endpoint',
  'Wire WebSockets for any real-time feature',
  'Manage separate deploy pipelines for backend',
  'Watch schema drift between dev and prod',
]

const FLUXBASE_WAY = [
  'Functions live in the schema — no API layer',
  'Types auto-generated from your schema',
  'Reactive by default — zero WebSocket config',
  'Push schema and functions — live in seconds',
  'Env-aware schema management built in',
]

export default function ProblemSolution() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-6"
          style={{ color: '#6E56CF', letterSpacing: '0.1em' }}
        >
          Why Fluxbase
        </p>

        {/* Neon-style headline: bold, with italic emphasis */}
        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: '#F0EEF8',
            marginBottom: '3.5rem',
            maxWidth: '640px',
          }}
        >
          Stop building plumbing.{' '}
          <em style={{ color: 'rgba(153,148,184,0.6)', fontStyle: 'italic', fontWeight: 700 }}>
            Start building product.
          </em>
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Old Way */}
          <div
            className="rounded-2xl p-8"
            style={{
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: 'rgba(153,148,184,0.5)', letterSpacing: '0.1em' }}
            >
              Before
            </p>
            <ul className="space-y-4">
              {OLD_WAY.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div
                    className="mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.18)' }}
                  >
                    <X size={9} style={{ color: '#F87171' }} />
                  </div>
                  <span className="text-sm leading-relaxed" style={{ color: 'rgba(153,148,184,0.7)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Fluxbase Way */}
          <div
            className="rounded-2xl p-8"
            style={{
              background: 'rgba(110,86,207,0.06)',
              border: '1px solid rgba(110,86,207,0.2)',
            }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: '#6E56CF', letterSpacing: '0.1em' }}
            >
              With Fluxbase
            </p>
            <ul className="space-y-4">
              {FLUXBASE_WAY.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div
                    className="mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(20,184,166,0.08)', border: '1px solid rgba(20,184,166,0.2)' }}
                  >
                    <Check size={9} style={{ color: '#14B8A6' }} />
                  </div>
                  <span className="text-sm leading-relaxed" style={{ color: '#F0EEF8' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
