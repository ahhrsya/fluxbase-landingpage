import { Check } from 'lucide-react'

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    for: 'Side projects & prototypes',
    highlight: false,
    features: ['1 project', '10k operations/day', 'Schema builder', 'TypeScript types', 'Community support'],
    cta: 'Start for free',
  },
  {
    name: 'Pro',
    price: '$20',
    period: '/month',
    for: 'Indie hackers & solo founders',
    highlight: true,
    badge: 'Most popular',
    features: ['5 projects', '1M operations/day', 'All Free features', 'Custom domains', 'Priority support', 'Advanced dashboard'],
    cta: 'Start Pro',
  },
  {
    name: 'Team',
    price: '$99',
    period: '/month',
    for: 'Small teams up to 10',
    highlight: false,
    features: ['Unlimited projects', 'Unlimited operations', 'All Pro features', 'SSO / SAML', 'Audit logs', 'Dedicated support'],
    cta: 'Contact us',
  },
]

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-32 px-6"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-6"
          style={{ color: '#6E56CF', letterSpacing: '0.1em' }}
        >
          Pricing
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
          }}
        >
          No platform fees.{' '}
          <em style={{ color: 'rgba(153,148,184,0.5)', fontStyle: 'italic' }}>
            No surprises.
          </em>
        </h2>

        <p
          className="text-base mb-14"
          style={{ color: 'rgba(153,148,184,0.7)', maxWidth: '380px', lineHeight: 1.7 }}
        >
          Start free. Scale when you ship.
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="relative rounded-2xl p-7 flex flex-col gap-6 transition-all duration-200"
              style={
                plan.highlight
                  ? {
                      background: 'rgba(110,86,207,0.08)',
                      border: '1px solid rgba(110,86,207,0.35)',
                    }
                  : {
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }
              }
            >
              {plan.badge && (
                <div
                  className="absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: '#6E56CF', color: '#fff' }}
                >
                  {plan.badge}
                </div>
              )}

              <div>
                <p
                  className="text-sm font-semibold mb-4"
                  style={{ color: plan.highlight ? '#8B5CF6' : 'rgba(153,148,184,0.6)' }}
                >
                  {plan.name}
                </p>
                <div className="flex items-end gap-1 mb-1.5">
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 800,
                      fontSize: '2.5rem',
                      color: '#F0EEF8',
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                    }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-sm mb-1" style={{ color: 'rgba(153,148,184,0.5)' }}>{plan.period}</span>
                </div>
                <p className="text-xs" style={{ color: 'rgba(153,148,184,0.5)' }}>{plan.for}</p>
              </div>

              <div style={{ height: '1px', background: plan.highlight ? 'rgba(110,86,207,0.2)' : 'rgba(255,255,255,0.05)' }} />

              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <div
                      className="w-4 h-4 rounded flex items-center justify-center shrink-0"
                      style={{
                        background: plan.highlight ? 'rgba(110,86,207,0.12)' : 'rgba(255,255,255,0.04)',
                        border: plan.highlight ? '1px solid rgba(110,86,207,0.3)' : '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <Check size={9} style={{ color: plan.highlight ? '#8B5CF6' : 'rgba(153,148,184,0.6)' }} />
                    </div>
                    <span className="text-sm" style={{ color: 'rgba(153,148,184,0.75)' }}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-150"
                style={
                  plan.highlight
                    ? { background: '#6E56CF', color: '#fff', boxShadow: '0 0 0 1px rgba(110,86,207,0.5)' }
                    : { background: 'rgba(255,255,255,0.05)', color: 'rgba(153,148,184,0.8)', border: '1px solid rgba(255,255,255,0.07)' }
                }
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
