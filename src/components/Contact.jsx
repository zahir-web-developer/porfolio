export default function Contact() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="ft-section-wrap">
      {/* ── Full Width Container ── */}
      <div className="ft-container">

        {/* Top CTA Area */}
        <div className="ft-top-cta">
          {/* Web Logo (Moezzz*) */}
          <span
            className="ft-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Moezzz<span className="ft-logo-star">*</span>
          </span>

          {/* Heading */}
          <h2 className="ft-headline">
            <span className="ft-headline-muted">Have a project in mind?</span> Let&apos;s build it together
          </h2>

          {/* Pill Button (Navbar Style) */}
          <a
            href="mailto:muhammadzahirassajjad@gmail.com"
            className="navbar-cta-pill"
          >
            <span className="navbar-cta-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
            <span className="navbar-cta-text">Get in touch</span>
          </a>
        </div>

        {/* ── Middle Nav Links (3 Columns) ── */}
        <div className="ft-links-grid">
          {/* Col 1: Navigation */}
          <div className="ft-col">
            <span className="ft-col-title">Navigation</span>
            <ul className="ft-link-list">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>Home</a></li>
              <li><a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects') }}>Works</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>About</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Contact</a></li>
            </ul>
          </div>

          {/* Col 2: Connect */}
          <div className="ft-col">
            <span className="ft-col-title">Connect</span>
            <ul className="ft-link-list">
              <li>
                <a href="https://github.com/zahir-web-developer" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/muhammad-zahir-as-sajjad-a90443380" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://wa.me/6285283053900" target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="ft-col">
            <span className="ft-col-title">Services</span>
            <ul className="ft-link-list">
              <li><span>Web Development</span></li>
              <li><span>UI/UX Design</span></li>
              <li><span>Mobile Development</span></li>
              <li><span>IT Training &amp; Mentoring</span></li>
            </ul>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="ft-bottom-bar">
          <span className="ft-copy">
            © Zahir Studio {new Date().getFullYear()}. All rights reserved.
          </span>
          <div className="ft-credits">
            <span>Designed &amp; Developed by <strong>Muhammad Zahir</strong></span>
          </div>
        </div>

      </div>
    </footer>
  )
}
