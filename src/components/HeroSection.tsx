export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ height: '90vh', minHeight: 600, maxHeight: 900 }}
    >
      {/* Video background */}
      <video
        src="/background.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 40%',
        }}
      />

      {/* Base darkening layer */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(4,3,10,0.38)',
          zIndex: 1,
        }}
      />

      {/* Heavy vignette — corners + bottom-left for text contrast */}
      <div
        style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: `
            radial-gradient(ellipse 70% 60% at 62% 38%, transparent 40%, rgba(4,3,10,0.55) 100%),
            linear-gradient(to right, rgba(4,3,10,0.65) 0%, transparent 55%)
          `,
        }}
      />

      {/* Bottom fade into page bg */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 220,
          background: 'linear-gradient(to bottom, transparent, #07050F)',
          zIndex: 3,
        }}
      />

      {/* Content — bottom left */}
      <div
        className="absolute inset-0 flex flex-col justify-end px-8 md:px-14 lg:px-20 pb-16 md:pb-20"
        style={{ zIndex: 10 }}
      >
        <div className="flex items-end max-w-7xl w-full">

          {/* Left — headline + subtext */}
          <div style={{ maxWidth: 620 }}>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-7"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: 'rgba(240,238,248,0.6)',
                letterSpacing: '0.07em',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#8B5CF6' }} />
              NOW IN PUBLIC BETA
            </div>

            <h1
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(2.6rem, 6vw, 5rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                color: '#FFFFFF',
                marginBottom: '1.1rem',
              }}
            >
              Fast Backends for<br />
              Teams and Agents
            </h1>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '1.05rem',
                fontWeight: 400,
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.65,
                maxWidth: 460,
                marginBottom: '2rem',
              }}
            >
              A reactive TypeScript backend. Real-time by default.
              Zero boilerplate, zero infra headaches.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-6 mt-1">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg transition-all duration-200"
                style={{
                  background: '#6E56CF',
                  boxShadow: '0 0 0 1px rgba(110,86,207,0.5), 0 6px 24px rgba(110,86,207,0.35)',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#7C62D4' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#6E56CF' }}
              >
                Get started free
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-all duration-200"
                style={{
                  color: 'rgba(255,255,255,0.72)',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  backdropFilter: 'blur(8px)',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = '#fff'
                  ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.13)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.72)'
                  ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'
                }}
              >
                Read the docs
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
