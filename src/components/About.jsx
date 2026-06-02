export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-label">About Me</div>
        <h2 className="section-title">Who I <span>Am</span></h2>
        <p className="section-subtitle">
          A passionate developer and designer from Bekasi, Indonesia — building digital experiences that matter.
        </p>

        <div className="about-grid">
          {/* Left: Personal Info */}
          <div>
            <div className="glass-card about-info-card">
              {[
                { icon: '/locati.png', label: 'Location', value: 'Bekasi, Indonesia' },
                { icon: '/mail.png', label: 'Email', value: <a href="mailto:muhammadzahirassajjad@gmail.com">muhammadzahirassajjad@gmail.com</a> },
                { icon: '/icon-phone.png', label: 'Phone', value: <a href="tel:+6285283053900">+62 85283053900</a> },
                { icon: '/git.png', label: 'GitHub', value: <a href="https://github.com/zahir-web-developer" target="_blank" rel="noreferrer">github.com/zahir-web-developer</a> },
                { icon: '/icon-linkedin.png', label: 'LinkedIn', value: <a href="https://linkedin.com/in/muhammad-zahir-as-sajjad-a90443380" target="_blank" rel="noreferrer">muhammad-zahir-as-sajjad</a> },
                { icon: '🌐', label: 'Languages', value: 'Indonesian (Native) · English (Professional)' },
              ].map((item) => (
                <div className="about-info-item" key={item.label}>
                  <div className="about-info-icon">
                    {item.icon.startsWith('/') ? (
                      <img src={item.icon} alt={item.label} style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                    ) : item.icon}
                  </div>
                  <div>
                    <div className="about-info-label">{item.label}</div>
                    <div className="about-info-value">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Description + Education */}
          <div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              I&apos;m a <strong style={{ color: 'var(--text-primary)' }}>Frontend Developer & UI/UX Designer</strong> with
              hands-on experience building responsive web and mobile applications. I specialize in translating
              Figma designs into clean, pixel-perfect interfaces using HTML, CSS, JavaScript, and Tailwind CSS.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
              Beyond frontend, I also work with <strong style={{ color: 'var(--text-primary)' }}>PHP, Laravel & MySQL</strong> for
              backend development, and <strong style={{ color: 'var(--text-primary)' }}>Flutter & Dart</strong> for
              cross-platform mobile apps. As an IT Trainer, I&apos;ve reached 100+ students across Indonesia — combining
              strong technical depth with clear communication.
            </p>

            {/* Education */}
            <div className="about-education">
              <div className="section-label" style={{ marginBottom: '1rem' }}>Education</div>
              <div className="glass-card about-edu-card">
                <div className="about-edu-school">🏫 SMK IDN Boarding School</div>
                <div className="about-edu-degree">
                  Focused on Web Programming, Database Management & UI/UX Design
                </div>
                <div className="about-edu-period">
                  📅 Jul 2024 – Jun 2027
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
