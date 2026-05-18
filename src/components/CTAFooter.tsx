import { ArrowRight, Zap } from 'lucide-react'

export default function CTAFooter() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* CTA block — Neon-style: grain background, centered, massive */}
      <section
        className="relative py-36 px-6 overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #07050F 0%, #0D0822 50%, #07050F 100%)',
        }}
      >
        {/* Grain texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
            opacity: 0.6,
          }}
        />

        {/* Purple orb */}
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 pointer-events-none"
          style={{
            width: 800, height: 400,
            background: 'radial-gradient(ellipse at top, rgba(110,86,207,0.18) 0%, transparent 65%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="max-w-3xl mx-auto text-center relative">
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.04em',
            color: '#F0EEF8',
            marginBottom: '1.25rem',
          }}>
            The world's most reactive{' '}
            <em style={{ color: '#8B5CF6', fontStyle: 'italic' }}>backend platform.</em>
          </h2>

          <p className="text-lg mb-12" style={{ color: 'rgba(153,148,184,0.65)', lineHeight: 1.7 }}>
            Trusted by developers. Ready for agents.<br />
            Build and scale applications faster with Fluxbase.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full sm:w-auto px-4 py-2.5 rounded-lg text-sm outline-none"
              style={{
                minWidth: 240,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#F0EEF8',
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={e => e.currentTarget.style.borderColor = 'rgba(110,86,207,0.5)'}
              onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
            <button
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white whitespace-nowrap"
              style={{ background: '#6E56CF', boxShadow: '0 0 0 1px rgba(110,86,207,0.5), 0 4px 24px rgba(110,86,207,0.25)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#7C62D4' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#6E56CF' }}
            >
              Get started free
              <ArrowRight size={14} />
            </button>
          </div>

          <p className="text-xs" style={{ color: 'rgba(153,148,184,0.3)' }}>
            No credit card required
          </p>
        </div>
      </section>

      {/* Footer nav — clean 4-col */}
      <div
        className="px-6 md:px-12 lg:px-24 py-14"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #6E56CF, #8B5CF6)' }}>
                  <Zap size={11} className="text-white" fill="white" />
                </div>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#F0EEF8', letterSpacing: '-0.02em' }}>
                  Fluxbase
                </span>
              </div>
              <p className="text-xs" style={{ color: 'rgba(153,148,184,0.35)', lineHeight: 1.7 }}>
                Reactive backend for TypeScript developers.
              </p>
            </div>

            {/* Link columns */}
            {[
              { heading: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
              { heading: 'Developers', links: ['Docs', 'API Reference', 'SDK', 'Status'] },
              { heading: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
            ].map(col => (
              <div key={col.heading}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-5"
                  style={{ color: 'rgba(153,148,184,0.35)', letterSpacing: '0.1em' }}>
                  {col.heading}
                </p>
                <ul className="space-y-3">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-xs transition-colors duration-150"
                        style={{ color: 'rgba(153,148,184,0.55)' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#F0EEF8'}
                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(153,148,184,0.55)'}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <p className="text-xs" style={{ color: 'rgba(153,148,184,0.25)' }}>
              © 2026 Fluxbase. A concept by Rasya.
            </p>
            <div className="flex items-center gap-4">
              {['GitHub', 'X.com', 'Discord'].map(link => (
                <a key={link} href="#" className="text-xs transition-colors duration-150"
                  style={{ color: 'rgba(153,148,184,0.3)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'rgba(153,148,184,0.7)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(153,148,184,0.3)'}>
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
