const INTEGRATIONS = [
  {
    name: 'Zapier',
    bg: '#FFF3E0',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path d="M20 6L24.5 17H36L27 24.5L30.5 36L20 29L9.5 36L13 24.5L4 17H15.5L20 6Z" fill="#FF4A00"/>
      </svg>
    ),
  },
  {
    name: 'Stripe',
    bg: '#EEF2FF',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path d="M9 14.5C9 11.5 11.5 9.5 15.5 9.5C18 9.5 20.5 10.3 22.5 11.5V16.5C20.8 15.3 18.5 14.5 16 14.5C14.5 14.5 13.5 15 13.5 16C13.5 17.2 14.8 17.7 17.5 18.5C21.5 19.7 24 21.5 24 25.5C24 28.7 21.3 30.5 17 30.5C14.2 30.5 11.5 29.5 9.5 28V22.8C11.5 24.2 14 25.2 17 25.2C18.8 25.2 19.8 24.7 19.8 23.5C19.8 22.2 18.3 21.7 15.5 20.8C11.8 19.7 9 17.8 9 14.5Z" fill="#635BFF"/>
        <path d="M28 10H32V30H28V10Z" fill="#635BFF"/>
      </svg>
    ),
  },
  {
    name: 'Notion',
    bg: '#F5F5F0',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path d="M8 9.5L26 8L32 8.5V10.5L29 11V32L26 32.5L8 31V9.5Z" fill="#F7F6F3"/>
        <path d="M26 8L32 8.5L29 10L8 9.5L26 8Z" fill="#E8E8E3"/>
        <path d="M14 14H22M14 19H22M14 24H19" stroke="#37352F" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Linear',
    bg: '#F0EEFF',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <circle cx="20" cy="20" r="12" fill="url(#linearGrad)"/>
        <path d="M13 27L27 13" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M13 20L20 13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <defs>
          <linearGradient id="linearGrad" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5E6AD2"/>
            <stop offset="1" stopColor="#7C3AED"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: 'Vercel',
    bg: '#F5F5F5',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path d="M20 9L32 31H8L20 9Z" fill="#000000"/>
      </svg>
    ),
  },
  {
    name: 'Figma',
    bg: '#FFF0EB',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <rect x="12" y="8" width="8" height="8" rx="2" fill="#F24E1E"/>
        <rect x="20" y="8" width="8" height="8" rx="4" fill="#FF7262"/>
        <rect x="12" y="16" width="8" height="8" rx="2" fill="#A259FF"/>
        <rect x="12" y="24" width="8" height="8" rx="4" fill="#0ACF83"/>
        <circle cx="24" cy="20" r="4" fill="#1ABCFE"/>
      </svg>
    ),
  },
  {
    name: 'Slack',
    bg: '#FFF8F0',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <rect x="8" y="18" width="12" height="5" rx="2.5" fill="#E01E5A"/>
        <rect x="20" y="8" width="5" height="12" rx="2.5" fill="#36C5F0"/>
        <rect x="20" y="22" width="12" height="5" rx="2.5" fill="#2EB67D"/>
        <rect x="15" y="20" width="5" height="12" rx="2.5" fill="#ECB22E"/>
        <circle cx="11.5" cy="28.5" r="2.5" fill="#E01E5A"/>
        <circle cx="28.5" cy="11.5" r="2.5" fill="#36C5F0"/>
        <circle cx="28.5" cy="24.5" r="2.5" fill="#2EB67D"/>
        <circle cx="17.5" cy="28.5" r="2.5" fill="#ECB22E"/>
      </svg>
    ),
  },
  {
    name: 'GitHub',
    bg: '#F0F0F0',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path fillRule="evenodd" clipRule="evenodd" d="M20 8C13.37 8 8 13.37 8 20C8 25.3 11.44 29.79 16.21 31.45C16.81 31.56 17.03 31.19 17.03 30.87C17.03 30.58 17.02 29.77 17.02 28.73C14 29.23 13.23 27.97 13 27.31C12.87 26.97 12.3 25.92 11.81 25.63C11.41 25.4 10.81 24.9 11.8 24.89C12.73 24.87 13.4 25.7 13.61 26.05C14.67 27.84 16.39 27.33 17.08 27.02C17.18 26.25 17.49 25.74 17.84 25.45C15.17 25.16 12.38 24.13 12.38 19.56C12.38 18.25 12.87 17.17 13.64 16.32C13.52 16.02 13.08 14.79 13.76 13.14C13.76 13.14 14.74 12.82 17.03 14.37C18 14.1 19.02 13.96 20.04 13.96C21.06 13.96 22.08 14.1 23.05 14.37C25.34 12.81 26.32 13.14 26.32 13.14C27 14.79 26.56 16.02 26.44 16.32C27.21 17.17 27.7 18.24 27.7 19.56C27.7 24.14 24.9 25.16 22.23 25.45C22.67 25.81 23.05 26.5 23.05 27.58C23.05 29.12 23.04 30.36 23.04 30.87C23.04 31.19 23.26 31.57 23.87 31.45C26.25 30.61 28.31 29.06 29.76 27.03C31.21 25 31.99 22.54 32 20C32 13.37 26.63 8 20 8Z" fill="#24292F"/>
      </svg>
    ),
  },
  {
    name: 'HubSpot',
    bg: '#FFF3EE',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <circle cx="26" cy="14" r="4" fill="#FF7A59"/>
        <path d="M26 18V24M22 20H30" stroke="#FF7A59" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M18 24V16M14 20H22" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
        <circle cx="20" cy="28" r="3" fill="#FF7A59" opacity="0.7"/>
      </svg>
    ),
  },
  {
    name: 'Intercom',
    bg: '#EEF6FF',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <rect x="8" y="8" width="24" height="20" rx="4" fill="#1F8DED"/>
        <circle cx="14" cy="18" r="2" fill="white"/>
        <circle cx="20" cy="18" r="2" fill="white"/>
        <circle cx="26" cy="18" r="2" fill="white"/>
        <path d="M12 28L10 32H20L18 28" fill="#1F8DED"/>
      </svg>
    ),
  },
  {
    name: 'Twilio',
    bg: '#FFF0F0',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <circle cx="20" cy="20" r="12" fill="#F22F46"/>
        <circle cx="16" cy="16" r="2.5" fill="white"/>
        <circle cx="24" cy="16" r="2.5" fill="white"/>
        <circle cx="16" cy="24" r="2.5" fill="white"/>
        <circle cx="24" cy="24" r="2.5" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'Supabase',
    bg: '#EDFAF3',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path d="M21.5 8L10 24H20.5L18.5 32L30 16H19.5L21.5 8Z" fill="#3ECF8E"/>
      </svg>
    ),
  },
  {
    name: 'Resend',
    bg: '#F5F0FF',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path d="M8 14L20 22L32 14" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round"/>
        <rect x="8" y="12" width="24" height="18" rx="3" stroke="#7C3AED" strokeWidth="2" fill="none"/>
        <path d="M8 14L20 22L32 14" fill="#E9D5FF" opacity="0.3"/>
      </svg>
    ),
  },
  {
    name: 'Datadog',
    bg: '#FFF8E8',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="26" height="26">
        <path d="M10 28L20 10L24 18L28 14L32 28H10Z" fill="#774AA4" opacity="0.3"/>
        <path d="M10 28L20 10L24 18L28 14L32 28" stroke="#774AA4" strokeWidth="2" strokeLinejoin="round" fill="none"/>
        <circle cx="20" cy="10" r="2" fill="#F5A623"/>
        <circle cx="28" cy="14" r="2" fill="#F5A623"/>
      </svg>
    ),
  },
]

const ROW1 = INTEGRATIONS.slice(0, 7)
const ROW2 = INTEGRATIONS.slice(7, 14)

function LogoCard({ name, icon, bg, faded = false }: { name: string; icon: React.ReactNode; bg: string; faded?: boolean }) {
  return (
    <div
      title={name}
      className="flex items-center justify-center rounded-2xl transition-all duration-300"
      style={{
        width: 80,
        height: 80,
        flexShrink: 0,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        opacity: faded ? 0.35 : 1,
        boxShadow: faded ? 'none' : '0 2px 12px rgba(0,0,0,0.3)',
      }}
    >
      <div
        className="flex items-center justify-center rounded-xl"
        style={{ width: 52, height: 52, background: bg, borderRadius: 14 }}
      >
        {icon}
      </div>
    </div>
  )
}

export default function IntegrationsSection() {
  return (
    <section
      className="py-28 px-6 relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Ambient glow centre */}
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        style={{ zIndex: 0 }}
      >
        <div style={{
          width: 700,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(110,86,207,0.10) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
      </div>

      {/* Logo grid */}
      <div className="relative mb-20" style={{ zIndex: 1 }}>
        {/* Row 1 */}
        <div className="flex justify-center gap-3 mb-3">
          {ROW1.map((item, i) => (
            <LogoCard key={item.name} {...item} faded={i === 0 || i === ROW1.length - 1} />
          ))}
        </div>
        {/* Row 2 */}
        <div className="flex justify-center gap-3">
          {ROW2.map((item, i) => (
            <LogoCard key={item.name} {...item} faded={i === 0 || i === ROW2.length - 1} />
          ))}
        </div>
      </div>

      {/* Text block */}
      <div className="relative text-center max-w-2xl mx-auto" style={{ zIndex: 1 }}>
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full"
          style={{
            background: 'rgba(110,86,207,0.10)',
            border: '1px solid rgba(110,86,207,0.22)',
          }}>
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M3 7H11M7 3V11" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="7" cy="7" r="6" stroke="#8B5CF6" strokeWidth="1.2" opacity="0.4"/>
          </svg>
          <span style={{ color: '#9B7FFA', fontSize: 12, fontWeight: 600, letterSpacing: '0.02em' }}>
            Integration
          </span>
        </div>

        {/* Heading */}
        <h2 style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(2rem, 4vw, 3.25rem)',
          lineHeight: 1.1,
          letterSpacing: '-0.035em',
          color: '#F0EEF8',
          marginBottom: '1rem',
        }}>
          Integrate with 100+ Platforms
        </h2>

        {/* Subtext */}
        <p style={{
          color: 'rgba(153,148,184,0.6)',
          fontSize: '1rem',
          lineHeight: 1.7,
          maxWidth: 460,
          margin: '0 auto',
        }}>
          Connect your data layer to the tools your team already uses.
          Sync, trigger, and react — without writing glue code.
        </p>
      </div>
    </section>
  )
}
