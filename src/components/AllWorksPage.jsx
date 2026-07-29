import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const allProjects = [
  {
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1000&q=80',
    title: 'Student Council Website',
    tags: ['Laravel', 'Web Design'],
    description: 'Full-stack website for student council operations including event management, announcements, and member portal.',
    githubUrl: 'https://github.com/zahir-web-developer/pions-main',
    year: '2024',
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80',
    title: 'Payroll Service Web',
    tags: ['SaaS', 'Dashboard'],
    description: 'Enterprise payroll management SaaS with role-based access, automated calculations, and reporting dashboard.',
    githubUrl: 'https://github.com/zahir-web-developer/payroll',
    year: '2024',
  },
  {
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&q=80',
    title: 'LSP Mobile App',
    tags: ['Mobile App', 'Flutter UI'],
    description: 'Certification management mobile application built with Flutter, featuring exam scheduling and certification tracking.',
    githubUrl: 'https://github.com/zahir-web-developer',
    year: '2023',
  },
  {
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80',
    title: 'Codeat Platform',
    tags: ['EdTech', 'Web Design'],
    description: 'E-learning platform for coding education with course management, video lectures, and progress tracking.',
    githubUrl: 'https://github.com/zahir-web-developer',
    year: '2023',
  },
  {
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1000&q=80',
    title: 'Finance Tracker App',
    tags: ['React', 'UI/UX Design'],
    description: 'Personal finance tracking application with expense categorization, budget goals, and visual analytics.',
    githubUrl: 'https://github.com/zahir-web-developer',
    year: '2023',
  },
  {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80',
    title: 'Admin Dashboard UI',
    tags: ['UI Design', 'Figma'],
    description: 'Comprehensive admin panel UI kit designed in Figma with 50+ components, dark and light mode support.',
    githubUrl: 'https://github.com/zahir-web-developer',
    year: '2022',
  },
  {
    image: 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=1000&q=80',
    title: 'E-Commerce Store',
    tags: ['Laravel', 'MySQL'],
    description: 'Full-featured online store with product catalog, cart system, payment integration, and order management.',
    githubUrl: 'https://github.com/zahir-web-developer',
    year: '2022',
  },
  {
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1000&q=80',
    title: 'Social Media Dashboard',
    tags: ['React', 'API Integration'],
    description: 'Multi-platform social media analytics dashboard aggregating metrics from various social networks in real-time.',
    githubUrl: 'https://github.com/zahir-web-developer',
    year: '2022',
  },
]

export default function AllWorksPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
    document.title = 'All Works | Muhammad Zahir As-Sajjad'
    return () => {
      document.title = 'Muhammad Zahir As-Sajjad | Frontend Developer & UI/UX Designer'
    }
  }, [])

  return (
    <div className="aw-page">

      {/* ── Top Bar ── */}
      <div className="aw-topbar">
        <Link to="/" className="aw-back-btn">
          <span className="aw-back-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </span>
          <span className="aw-back-text">Back to Home</span>
        </Link>

        <span className="aw-topbar-logo">
          Moezzz<span className="aw-topbar-star">*</span>
        </span>
      </div>

      {/* ── Hero ── */}
      <div className="aw-hero">
        <p className="aw-hero-label">Portfolio</p>
        <h1 className="aw-hero-title">All Works</h1>
        <p className="aw-hero-sub">A collection of projects spanning web development, mobile apps, and UI/UX design.</p>
      </div>

      {/* ── Grid ── */}
      <div className="aw-grid">
        {allProjects.map((proj, i) => (
          <a
            key={i}
            href={proj.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="aw-card"
          >
            <div className="aw-card-img-wrap">
              <img src={proj.image} alt={proj.title} className="aw-card-img" />
              <div className="aw-card-overlay" />
            </div>
            <div className="aw-card-body">
              <div className="aw-card-meta">
                <div className="aw-card-tags">
                  {proj.tags.map(tag => (
                    <span className="aw-tag-pill" key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="aw-card-year">{proj.year}</span>
              </div>
              <h3 className="aw-card-title">{proj.title}</h3>
              <p className="aw-card-desc">{proj.description}</p>
              <span className="aw-card-link">
                View Project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* ── Footer strip ── */}
      <div className="aw-footer">
        <p>© 2024 Muhammad Zahir As-Sajjad · All rights reserved</p>
        <Link to="/" className="aw-back-btn">
          <span className="aw-back-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </span>
          <span className="aw-back-text">Back to Home</span>
        </Link>
      </div>
    </div>
  )
}
