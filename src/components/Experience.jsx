const experiences = [
  {
    icon: '🚀',
    role: 'Founder & Program Director',
    company: 'Codeat Course Online',
    location: 'Online',
    period: 'Dec 2025 – Present',
    bullets: [
      'Founded and established an online educational platform focusing on programming, programming logic, and UI/UX design.',
      'Led and managed a team of mentors, providing guidance on curriculum delivery, teaching methodologies, and student engagement strategies.',
      'Structured comprehensive learning paths and syllabus materials to ensure high-quality, industry-relevant training for students.',
      'Monitored class performance and coordinated with mentors to maintain high standards of teaching and student satisfaction.',
    ],
    stack: [],
  },
  {
    icon: '💻',
    role: 'Frontend Developer',
    company: 'BantuOnline (Digital Agency)',
    location: 'Bogor',
    period: 'Dec 2025 – Present',
    bullets: [
      'Developed and customized web-based admin panels by modifying Filament templates to match custom UI/UX specifications.',
      'Built highly responsive landing pages from scratch using Tailwind CSS for pixel-perfect design translation.',
      'Collaborated closely with the design team to implement intuitive UIs and maintain consistent styling across projects.',
      'Utilized HTML, CSS, JavaScript, and Laravel to deliver optimized and high-performing web solutions.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Laravel', 'Tailwind CSS', 'Filament'],
  },
  {
    icon: '🎨',
    role: 'UI/UX & Marketing Management',
    company: 'Teh Developer',
    location: 'Indonesia',
    period: 'Jul 2025 – Present',
    bullets: [
      'Designed intuitive UIs and optimized UX for digital products and platforms to ensure user satisfaction.',
      'Formulated and executed social media marketing strategies across multiple platforms to increase brand awareness.',
      'Created engaging visual content, promotional assets, and copy tailored for target audiences to drive user acquisition.',
      'Conducted market research and analyzed social media performance metrics to refine content strategies.',
    ],
    stack: ['Figma', 'Canva', 'UI/UX Design'],
  },
  {
    icon: '🎓',
    role: 'Offline Trainer IT',
    company: 'Freelance / Various Institutions',
    location: 'Indonesia',
    period: 'Oct 2024 – Present',
    bullets: [
      'Conducted 6 training sessions across Indonesia (2024–2026), reaching 100+ participants from high schools, Islamic boarding schools, colleges, and educators.',
      'Taught UI/UX design using Figma, poster design using Canva, and web programming fundamentals (HTML, CSS, JavaScript).',
      'Sessions at: PPTT Ibnu Mubarok Solo, SMKN 1 Cianjur, SDIT Al-Muzzammil Bekasi, SMA Future Gate Bekasi, SMPN 212 Jakarta, SMAN 17 Bekasi.',
    ],
    stack: ['Figma', 'Canva', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    icon: '📱',
    role: 'Mobile Developer & UI/UX Designer',
    company: 'LSP Manajemen Kewirausahaan Cerdas',
    location: 'Bogor',
    period: 'Feb 2026 – May 2026',
    bullets: [
      'Designed complete UI and UX workflows using Figma for intuitive onboarding, registration, and assessment journeys.',
      'Developed mobile app from scratch using Flutter and Dart with GetX for robust state management.',
      'Implemented candidate registration, digital document uploads, self-assessments, and integrated digital signature pad.',
      'Collaborated on API integration to connect the mobile frontend with back-office services for real-time updates.',
    ],
    stack: ['Flutter', 'Dart', 'GetX', 'Figma'],
  },
]

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-label">Work Experience</div>
        <h2 className="section-title">My <span>Journey</span></h2>
        <p className="section-subtitle">
          Building real products, leading teams, and sharing knowledge across Indonesia.
        </p>

        <div className="experience-timeline">
          {experiences.map((exp, i) => (
            <div className="exp-item" key={i}>
              <div className="exp-dot-wrap">
                <div className="exp-dot">{exp.icon}</div>
              </div>

              <div className="glass-card exp-card">
                <div className="exp-header">
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-period">{exp.period}</div>
                </div>

                <div className="exp-company-row">
                  <span className="exp-company">{exp.company}</span>
                  <span className="exp-location">{exp.location}</span>
                </div>

                <ul className="exp-bullets">
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>

                {exp.stack.length > 0 && (
                  <div className="exp-stack">
                    {exp.stack.map((s) => (
                      <span className="tag" key={s}>{s}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
