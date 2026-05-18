const LOGOS = [
  'Vercel', 'Linear', 'Stripe', 'Notion', 'Resend',
  'Loom', 'Supabase', 'Railway', 'Planetscale', 'Trigger.dev',
  'Turso', 'Clerk', 'Upstash', 'Inngest',
]

export default function LogoMarquee() {
  const doubled = [...LOGOS, ...LOGOS]

  return (
    <section
      className="py-10 overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <p
        className="text-center text-xs font-medium mb-7 uppercase tracking-widest"
        style={{ color: 'rgba(153,148,184,0.5)', letterSpacing: '0.12em' }}
      >
        Trusted by developers at
      </p>

      <div className="relative flex overflow-hidden">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 z-10 w-32 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #07050F, transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 z-10 w-32 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #07050F, transparent)' }}
        />

        <div className="flex marquee-track whitespace-nowrap">
          {doubled.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="inline-flex items-center px-8 shrink-0"
            >
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: 'rgba(153,148,184,0.45)',
                  letterSpacing: '-0.01em',
                }}
              >
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
