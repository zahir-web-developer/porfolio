import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1000&q=80',
    title: 'Student Council Website',
    category: 'Laravel Website',
    description: 'Full-stack platform built for student council operations, featuring event scheduling, announcements, and member portal.',
    githubUrl: 'https://github.com/zahir-web-developer/pions-main',
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80',
    title: 'Payroll Service Web',
    category: 'SaaS Platform',
    description: 'Enterprise payroll management dashboard with automated tax calculations, employee management, and report generation.',
    githubUrl: 'https://github.com/zahir-web-developer/payroll',
  },
  {
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&q=80',
    title: 'LSP Mobile App',
    category: 'Mobile App',
    description: 'Professional certification management app built with Flutter, allowing users to register for exams and manage certificates.',
    githubUrl: 'https://github.com/zahir-web-developer',
  },
  {
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80',
    title: 'Codeat Platform',
    category: 'EdTech Platform',
    description: 'Interactive coding e-learning platform with course management, live coding playground, and student progress tracking.',
    githubUrl: 'https://github.com/zahir-web-developer',
  },
]

export default function Projects() {
  const introRef = useRef(null)
  const [introOpacity, setIntroOpacity] = useState(1)
  const [introScale, setIntroScale] = useState(1)

  // Only JS needed: intro text fade — background is pure CSS sticky
  useEffect(() => {
    const handleScroll = () => {
      const intro = introRef.current
      if (!intro) return
      const introRect = intro.getBoundingClientRect()
      const vh = window.innerHeight
      const introCenter = introRect.top + introRect.height / 2
      const distancePastCenter = vh / 2 - introCenter
      const fadeRange = vh * 0.45
      const rawOpacity = 1 - Math.max(0, distancePastCenter / fadeRange)
      setIntroOpacity(Math.min(1, Math.max(0, rawOpacity)))
      setIntroScale(1 - (1 - Math.min(1, Math.max(0, rawOpacity))) * 0.06)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="projects" className="fw-section">

      {/*
        ── CSS Sticky Background Technique ──
        fw-bg-wrapper: position:absolute inset:0 overflow:CLIP
          ↳ "clip" clips children to section bounds but does NOT break sticky
          ↳ "hidden" would break sticky — that's why we use "clip"
        fw-bg-sticky: position:sticky top:0 height:100vh
          ↳ sticks relative to the viewport (the real scroll container)
          ↳ gets clipped by fw-bg-wrapper at section edges → no bleed-through
        Zero JavaScript — zero jitter — perfectly smooth
      */}
      <div className="fw-bg-wrapper">
        <div className="fw-bg-sticky" />
      </div>

      <div className="fw-container">

        {/* ─── Fading Intro Header ─── */}
        <div
          className="fw-intro"
          ref={introRef}
          style={{
            opacity: introOpacity,
            transform: `scale(${introScale})`,
          }}
        >
          <span className="fw-intro-tag">Featured Works</span>
          <h2 className="fw-intro-title">
            Real projects <br /> built with precision.
          </h2>
          <p className="fw-intro-sub">
            A collection of recent projects where clarity, strong design, and real results come together.
          </p>
          <Link to="/works" className="navbar-cta-pill fw-see-all-btn">
            <span className="navbar-cta-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
            <span className="navbar-cta-text">See All Work</span>
          </Link>
        </div>

        {/* ─── Stacked Wide Project Cards ─── */}
        <div className="fw-cards-stack">
          {projects.map((proj, i) => (
            <FadeInCard key={i} delay={i * 60}>
              <div className="fw-wide-card">
                <div className="fw-card-left">
                  <span className="fw-card-category-pill">{proj.category}</span>
                  <h3 className="fw-card-heading">{proj.title}</h3>
                  <p className="fw-card-description">{proj.description}</p>
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="fw-card-action-btn">
                    <span>View Project</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </a>
                </div>
                <div className="fw-card-right">
                  <div className="fw-card-img-container">
                    <img src={proj.image} alt={proj.title} className="fw-card-photo" />
                  </div>
                </div>
              </div>
            </FadeInCard>
          ))}
        </div>

      </div>
    </section>
  )
}

function FadeInCard({ children, delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="fw-card-reveal"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(48px)',
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(0.25,1,0.5,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
