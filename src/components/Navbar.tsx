import { useState, useEffect } from 'react'
import { Zap } from 'lucide-react'

const NAV_LINKS = ['Features', 'Docs', 'Pricing']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(7,5,15,0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6E56CF, #8B5CF6)' }}
          >
            <Zap size={12} className="text-white" fill="white" />
          </div>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: '0.95rem',
              color: '#F0EEF8',
              letterSpacing: '-0.02em',
            }}
          >
            Fluxbase
          </span>
        </a>

        {/* Nav links — center */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm transition-colors duration-150"
              style={{ color: 'rgba(153,148,184,0.8)', fontWeight: 500 }}
              onMouseEnter={e => (e.currentTarget.style.color = '#F0EEF8')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(153,148,184,0.8)')}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden md:block text-sm transition-colors duration-150"
            style={{ color: 'rgba(153,148,184,0.8)', fontWeight: 500 }}
            onMouseEnter={e => (e.currentTarget.style.color = '#F0EEF8')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(153,148,184,0.8)')}
          >
            Log in
          </a>
          <a
            href="#"
            className="inline-flex items-center px-4 py-1.5 rounded-lg text-sm font-semibold text-white transition-all duration-150"
            style={{ background: '#6E56CF', boxShadow: '0 0 0 1px rgba(110,86,207,0.5)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#7C62D4' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#6E56CF' }}
          >
            Get started
          </a>
        </div>
      </div>
    </nav>
  )
}
