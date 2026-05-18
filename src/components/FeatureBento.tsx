import { RefreshCw, GitBranch, Shield, Rocket, LayoutDashboard, Layers } from 'lucide-react'

const FEATURES = [
  {
    id: 'reactive',
    icon: RefreshCw,
    title: 'Reactive Data Engine',
    description: 'Auto-sync across all connected clients. No polling, no WebSocket management. It just works.',
    accent: '#8B5CF6',
    wide: false,
  },
  {
    id: 'schema',
    icon: GitBranch,
    title: 'Schema Builder',
    description: 'Visual node graph + code. The diagram IS the schema. Define models, relations, and types in one place.',
    accent: '#6E56CF',
    wide: false,
  },
  {
    id: 'types',
    icon: Shield,
    title: 'Type-Safe Queries',
    description: 'Auto-generated TypeScript types from your schema flow frontend to backend without breaking at the API boundary. Zero runtime surprises.',
    accent: '#F59E0B',
    wide: true,
  },
  {
    id: 'deploy',
    icon: Rocket,
    title: 'Instant Deploy',
    description: 'Push schema and functions — live in seconds. No Docker, no CI/CD, no infra config. Just ship.',
    accent: '#14B8A6',
    wide: true,
  },
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    title: 'Dev Dashboard',
    description: 'Inspect live data, run queries, monitor logs, track schema changes. Built for debugging, not just monitoring.',
    accent: '#8B5CF6',
    wide: false,
  },
  {
    id: 'logic',
    icon: Layers,
    title: 'Backend Logic Layer',
    description: 'Server-side mutations, queries, and actions co-located with your data. No separate server to maintain.',
    accent: '#6E56CF',
    wide: false,
  },
]

function BentoCard({ feature }: { feature: typeof FEATURES[0] }) {
  const Icon = feature.icon

  return (
    <div
      className={`group rounded-2xl p-7 flex flex-col gap-5 transition-all duration-200 ${
        feature.wide ? 'md:col-span-2' : ''
      }`}
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
      onMouseEnter={e => {
        ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(110,86,207,0.3)'
        ;(e.currentTarget as HTMLElement).style.background = 'rgba(110,86,207,0.04)'
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'
        ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.025)'
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center"
        style={{ background: `${feature.accent}14`, border: `1px solid ${feature.accent}28` }}
      >
        <Icon size={16} style={{ color: feature.accent }} />
      </div>

      <div className="flex-1">
        <h3
          className="font-semibold mb-2"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '1rem',
            color: '#F0EEF8',
            letterSpacing: '-0.02em',
          }}
        >
          {feature.title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: 'rgba(153,148,184,0.75)' }}>
          {feature.description}
        </p>
      </div>

      <span
        className="self-start text-xs font-mono px-2 py-0.5 rounded"
        style={{ color: feature.accent, background: `${feature.accent}10`, border: `1px solid ${feature.accent}20` }}
      >
        {feature.id}
      </span>
    </div>
  )
}

export default function FeatureBento() {
  return (
    <section
      id="features"
      className="py-32 px-6"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-6"
          style={{ color: '#6E56CF', letterSpacing: '0.1em' }}
        >
          Platform
        </p>

        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: '#F0EEF8',
            marginBottom: '1rem',
            maxWidth: '560px',
          }}
        >
          Everything your backend needs.{' '}
          <em style={{ color: 'rgba(153,148,184,0.5)', fontStyle: 'italic', fontWeight: 700 }}>
            Nothing it doesn't.
          </em>
        </h2>

        <p
          className="text-base mb-14"
          style={{ color: 'rgba(153,148,184,0.7)', maxWidth: '420px', lineHeight: 1.7 }}
        >
          Six product pillars. One platform. No boilerplate.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {FEATURES.slice(0, 2).map(f => <BentoCard key={f.id} feature={f} />)}
          <BentoCard feature={FEATURES[2]} />
          <BentoCard feature={FEATURES[3]} />
          {FEATURES.slice(4).map(f => <BentoCard key={f.id} feature={f} />)}
        </div>
      </div>
    </section>
  )
}
