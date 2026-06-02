export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero section" id="home">
      {/* Background Orbs */}
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="container">
        <div className="hero-grid">
          {/* Content */}
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I&apos;m
              <span className="hero-title-name">Muhammad Zahir</span>
              As-Sajjad
            </h1>

            <p className="hero-role">
              <span>Frontend Developer</span> &amp; UI/UX Designer
            </p>

            <p className="hero-description">
              Experienced in building responsive web and mobile applications using
              HTML, CSS, JavaScript, and Flutter. I specialize in crafting intuitive
              user interfaces from Figma designs, with solid backend skills in PHP,
              Laravel, and MySQL.
            </p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => { e.preventDefault(); handleScroll('#projects') }}
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => { e.preventDefault(); handleScroll('#contact') }}
              >
                Contact Me
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">2+</div>
                <div className="hero-stat-label">Years Experience</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">10+</div>
                <div className="hero-stat-label">Projects Completed</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">3</div>
                <div className="hero-stat-label">Awards Won</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">100+</div>
                <div className="hero-stat-label">Students Trained</div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="hero-visual">
            <div className="hero-avatar-wrap">
              {/* Spinning Ring */}
              <div className="hero-avatar-ring">
                <div className="hero-avatar-ring-inner" />
              </div>

              {/* Avatar */}
              <div className="hero-avatar">
                <img
                  src="/zahir.png"
                  alt="Muhammad Zahir As-Sajjad"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    position: 'relative',
                    zIndex: 2
                  }}
                />
              </div>

              {/* Floating Tags */}
              <div className="hero-float-tag">
                <span className="hero-float-tag-icon">⚡</span>
                Laravel
              </div>
              <div className="hero-float-tag">
                <span className="hero-float-tag-icon">🎨</span>
                UI/UX Design
              </div>
              <div className="hero-float-tag">
                <span className="hero-float-tag-icon">📱</span>
                Flutter
              </div>
              <div className="hero-float-tag">
                <span className="hero-float-tag-icon">🏆</span>
                Award Winner
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-scroll"
        onClick={() => handleScroll('#about')}
      >
        <div className="hero-scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}
