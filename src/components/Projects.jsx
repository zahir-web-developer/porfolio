const projects = [
  {
    image: '/student-council.png',
    title: 'Student Council Website',
    period: 'May 2025 – Jun 2025',
    description:
      'A fully responsive Student Council (OSIS) website built with Laravel to centralize school organization information and event announcements.',
    features: [
      'Centralized school org information & event announcements',
      'Dynamic and interactive UI with Blade template engine',
      'Announcement board, event schedules, structural data displays',
      'Backend logic & database config with PHP & MySQL',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/zahir-web-developer/pions-main',
  },
  {
    image: '/payroll.png',
    title: 'Payroll Service Web',
    period: 'May 2025',
    description:
      'A full-featured payroll and employee management web app using Laravel + Filament Admin, centralizing employee data, attendance tracking, and payroll processing.',
    features: [
      'Full employee data management & attendance tracking',
      'Automated payroll calculations reduced manual work by 60%',
      'Secure role-based access control for multi-level admin permissions',
      'Record management with comprehensive audit trails',
    ],
    stack: ['Laravel', 'PHP', 'Filament Admin', 'MySQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/zahir-web-developer/payroll',
  },
]

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-label">Projects</div>
        <h2 className="section-title">What I&apos;ve <span>Built</span></h2>
        <p className="section-subtitle">
          Real-world applications solving real problems — from school organizations to enterprise payroll systems.
        </p>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="glass-card project-card" key={i}>
              {/* Banner */}
              <div 
                className="project-banner" 
                style={{ 
                  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                  padding: '1.25rem 1.25rem 0 1.25rem',
                  height: '180px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative',
                  borderBottom: '1px solid var(--border-light)'
                }}
              >
                {project.image ? (
                  <div 
                    style={{
                      width: '100%',
                      height: '100%',
                      background: '#ffffff',
                      borderRadius: '8px 8px 0 0',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06), 0 1px 4px rgba(0, 0, 0, 0.04)',
                      border: '1px solid rgba(0, 0, 0, 0.08)',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    {/* Browser Header Mockup */}
                    <div 
                      style={{
                        height: '22px',
                        background: '#f1f5f9',
                        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 10px',
                        gap: '5px',
                        flexShrink: 0
                      }}
                    >
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                    </div>
                    {/* Image */}
                    <div className="project-screenshot-wrapper">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-screenshot-img"
                      />
                    </div>
                  </div>
                ) : (
                  <span style={{ fontSize: '4rem', position: 'relative', zIndex: 1 }}>
                    {project.emoji}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="project-content">
                <div className="project-title">{project.title}</div>
                <div className="project-period">📅 {project.period}</div>
                <p className="project-desc">{project.description}</p>

                <ul className="project-features">
                  {project.features.map((f, j) => (
                    <li key={j}>{f}</li>
                  ))}
                </ul>

                <div className="project-stack">
                  {project.stack.map((s) => (
                    <span className="tag" key={s}>{s}</span>
                  ))}
                </div>

                <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.5rem' }}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                    style={{ fontSize: '0.8rem', padding: '0.5rem 1.1rem', flex: 1, justifyContent: 'center' }}
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a
            href="https://github.com/zahir-web-developer"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            See More on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
