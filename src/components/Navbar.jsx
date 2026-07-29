import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home',    num: '01', href: '#home' },
  { label: 'Work',    num: '02', href: '#projects' },
  { label: 'About',   num: '03', href: '#about' },
  { label: 'Contact', num: '04', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    // Track scroll state for navbar background
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Use IntersectionObserver for accurate active section detection
    const sectionIds = navLinks.map(l => l.href.slice(1))
    const observers = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id)
          }
        },
        {
          // Trigger when section top crosses the upper 40% of viewport
          rootMargin: '-10% 0px -55% 0px',
          threshold: 0,
        }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observers.forEach(o => o.disconnect())
    }
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">

          {/* ── Logo ── */}
          <span
            className="navbar-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Moezzz<span className="navbar-logo-star">*</span>
          </span>

          {/* ── Center Links ── */}
          <ul className="navbar-links">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeSection === link.href.slice(1) ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                >
                  {link.label}
                  <sup className="navbar-link-num">{link.num}</sup>
                </a>
              </li>
            ))}
          </ul>

          {/* ── CTA ── */}
          <a
            href="#contact"
            className="navbar-cta-pill"
            onClick={(e) => { e.preventDefault(); handleNav('#contact') }}
          >
            <span className="navbar-cta-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
            <span className="navbar-cta-text">Get in touch</span>
          </a>

          {/* ── Hamburger (mobile) ── */}
          <button
            className={`menu-btn ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>

        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            style={{ animationDelay: `${i * 0.07}s` }}
            onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
}
