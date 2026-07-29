export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-wrap" id="home">

      {/* ─── Full-screen Photo Hero ─── */}
      <div className="hero-photo-section">

        {/* Background photo */}
        <div className="hero-photo-bg">
          <img src="/hero-bg.png" alt="Muhammad Zahir" className="hero-photo-img" />
          <div className="hero-photo-overlay" />
        </div>

        {/* Bottom content layer */}
        <div className="hero-photo-bottom page-pad">

          {/* Bottom Left: copyright + big name */}
          <div className="hero-photo-left">
            <span className="hero-copyright">©2026</span>
            <h1 className="hero-big-name">
              Zahir<span className="hero-name-asterisk">*</span>
            </h1>
          </div>

          {/* Bottom Right: globe icon + bio + scroll cta */}
          <div className="hero-photo-right">
            <div className="hero-bio-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <p className="hero-bio-text">
              Hi, I am Zahir® I'm a Frontend Developer &amp; UI/UX Designer building
              pixel-perfect interfaces with over a year of experience in the field.
            </p>
            <button
              className="hero-scroll-cta"
              onClick={() => scrollTo('projects')}
              aria-label="Scroll to explore"
            >
              <span>Scroll to explore</span>
              <span className="hero-scroll-arrow">↓</span>
            </button>
          </div>

        </div>
      </div>

    </section>
  )
}
