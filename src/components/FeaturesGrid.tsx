import { Shield, GitBranch, LayoutDashboard, Layers, RefreshCw, Lock } from 'lucide-react'

const FEATURES = [
  {
    icon: RefreshCw,
    title: 'Type-safe queries, end-to-end.',
    desc: 'Auto-generated TypeScript types from your schema. Zero runtime surprises between frontend and backend.',
  },
  {
    icon: Shield,
    title: 'Backend logic, no server.',
    desc: 'Write server-side mutations and actions that live close to the data. No separate API server to maintain.',
  },
  {
    icon: LayoutDashboard,
    title: 'Dev dashboard for real debugging.',
    desc: 'Query live data, monitor function logs, inspect schema diffs, manage dev/staging/prod from one UI.',
  },
  {
    icon: GitBranch,
    title: 'Env-aware schema management.',
    desc: 'Schema changes are environment-scoped. Ship to dev without affecting staging or prod.',
  },
  {
    icon: Layers,
    title: 'Instant restore, always.',
    desc: 'Roll back any schema change or data mutation to a point-in-time snapshot. No DR runbooks.',
  },
  {
    icon: Lock,
    title: 'Built-in auth.',
    desc: 'User authentication and session management built into the platform. No third-party auth vendor needed.',
  },
]

export default function FeaturesGrid() {
  return (
    <section
      className="py-28 px-6 md:px-12 lg:px-24 relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(ellipse, rgba(110,86,207,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-6"
            style={{ color: '#6E56CF', letterSpacing: '0.1em' }}>
            Platform
          </p>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: '#F0EEF8',
          }}>
            <strong>Production-grade features.</strong>{' '}
            <em style={{ color: 'rgba(153,148,184,0.5)', fontStyle: 'italic', fontWeight: 700 }}>
              Available to everyone.
            </em>
          </h2>
        </div>

        {/* Feature list — 2 cols */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-0">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="flex gap-5 py-7"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: 'rgba(110,86,207,0.1)', border: '1px solid rgba(110,86,207,0.2)' }}
                >
                  <Icon size={15} style={{ color: '#8B5CF6' }} />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-1.5"
                    style={{ color: '#F0EEF8', fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.015em' }}
                  >
                    {f.title}
                  </p>
                  <p className="text-sm" style={{ color: 'rgba(153,148,184,0.65)', lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom stat bar */}
        <div
          className="mt-16 grid grid-cols-3 gap-px rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.04)' }}
        >
          {[
            { value: '< 2s', label: 'Average deploy time' },
            { value: '0', label: 'Infrastructure to manage' },
            { value: '100%', label: 'TypeScript coverage' },
          ].map(s => (
            <div key={s.label} className="p-7" style={{ background: '#07050F' }}>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 800,
                fontSize: '2.25rem',
                letterSpacing: '-0.04em',
                color: '#F0EEF8',
                lineHeight: 1,
                marginBottom: '0.4rem',
              }}>
                {s.value}
              </div>
              <div className="text-sm" style={{ color: 'rgba(153,148,184,0.5)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
