const capabilities = [
  { title: 'Frontend', items: ['HTML & CSS', 'JavaScript', 'Tailwind CSS', 'Angular', 'TypeScript'] },
  { title: 'Backend', items: ['Laravel (PHP 8.4)', 'Filament Admin v3', 'Django (Python)', 'REST APIs'] },
  { title: 'Mobile', items: ['Flutter', 'Dart', 'GetX State Mgmt', 'Cross-Platform'] },
  { title: 'Database & Tools', items: ['PostgreSQL', 'MySQL', 'Git & GitHub', 'Figma'] },
]

const experiences = [
  {
    period: 'Jul 2026 — Present',
    role: 'Web Developer',
    company: 'Kementrian Keuangan Republik Indonesia (BaTii)',
    location: 'Jakarta',
    description: 'Building Angular & TypeScript web applications and Django REST Framework APIs for nationwide fund distribution & PostgreSQL management.',
    stack: ['Angular', 'TypeScript', 'Django', 'PostgreSQL'],
  },
  {
    period: 'Feb 2026 — Present',
    role: 'Mobile Developer & UI/UX Designer',
    company: 'LSP Manajemen Kewirausahaan Cerdas',
    location: 'Bogor',
    description: 'Designed & prototyped UI/UX workflows in Figma. Built cross-platform mobile app using Flutter, Dart, & GetX.',
    stack: ['Flutter', 'Dart', 'GetX', 'Figma'],
  },
  {
    period: 'Dec 2025 — Present',
    role: 'Founder & Program Director',
    company: 'Codeat Course Online',
    location: 'Online',
    description: 'Founded online educational platform focusing on programming, logic, and UI/UX design. Managing mentors and syllabus.',
    stack: ['EdTech', 'UI/UX', 'Mentorship'],
  },
  {
    period: 'Dec 2025 — Present',
    role: 'Frontend Developer',
    company: 'BantuOnline (Digital Agency)',
    location: 'Bogor',
    description: 'Customizing Filament admin templates and building responsive landing pages with Tailwind CSS & Laravel.',
    stack: ['Tailwind CSS', 'Laravel', 'Filament Admin'],
  },
  {
    period: 'Jul 2025 — Present',
    role: 'UI/UX & Marketing Management',
    company: 'Teh Developer',
    location: 'Indonesia',
    description: 'UI/UX design for digital products, social media marketing strategies, and visual content creation.',
    stack: ['UI/UX', 'Figma', 'Marketing'],
  },
  {
    period: 'Oct 2024 — Present',
    role: 'Offline IT Trainer',
    company: 'Freelance / Various Institutions',
    location: 'Indonesia',
    description: 'Conducted 6 national training sessions for 100+ participants covering UI/UX Figma design & web programming.',
    stack: ['IT Training', 'Figma', 'HTML/CSS/JS'],
  },
]

const education = [
  {
    period: 'Jul 2024 — Jun 2027',
    role: 'Web Programming, Database & UI/UX Design',
    company: 'SMK IDN Boarding School',
  },
]

const awards = [
  {
    date: 'Feb 2026',
    title: '3rd Winner at Live Design Competition',
    issuer: 'Hackhit UNISMA Bekasi',
  },
  {
    date: 'Sep 2025',
    title: '1st Winner at Website Development Competition',
    issuer: 'IDNBS Hackathon',
  },
  {
    date: 'Feb 2025',
    title: '2nd Winner at Website Development Competition',
    issuer: 'IDNBS Web Dev Competition',
  },
]

const stats = [
  { val: '2+', label: 'Years Experience' },
  { val: '6+', label: 'Roles Held' },
  { val: '100+', label: 'Students Trained' },
  { val: '3', label: 'Awards Won' },
]

export default function About() {
  return (
    <section id="about" className="ab-section">
      {/* ─── Two-Column Layout ─── */}
      <div className="ab-layout">

        {/* LEFT COLUMN: Sticky Photo + Marquee Brands */}
        <div className="ab-left-sticky">
          <div className="ab-photo-card">
            <img
              src="/zahir-photo.png?v=1004"
              alt="Muhammad Zahir As-Sajjad"
              className="ab-photo"
            />
          </div>

          <div className="ab-logo-card">
            <div className="ab-marquee-container">
              <div className="ab-marquee-track">
                {[
                  { src: '/logos/logo-bantuinonline.png?v=6', alt: 'BantuOnline' },
                  { src: '/logos/logo-codeat.png?v=6', alt: 'Codeat Course' },
                  { src: '/logos/logo-teh-developer.png?v=6', alt: 'Teh Developer' },
                  { src: '/logos/logo-lsp-mkc.png?v=6', alt: 'LSP MKC' },
                  { src: '/logos/logo-kemenkeu.png?v=6', alt: 'Ditjen Perbendaharaan Kemenkeu RI' },
                  /* Duplicated for seamless infinite loop */
                  { src: '/logos/logo-bantuinonline.png?v=6', alt: 'BantuOnline' },
                  { src: '/logos/logo-codeat.png?v=6', alt: 'Codeat Course' },
                  { src: '/logos/logo-teh-developer.png?v=6', alt: 'Teh Developer' },
                  { src: '/logos/logo-lsp-mkc.png?v=6', alt: 'LSP MKC' },
                  { src: '/logos/logo-kemenkeu.png?v=6', alt: 'Ditjen Perbendaharaan Kemenkeu RI' },
                ].map((logo, i) => (
                  <span key={i} className="ab-marquee-item">
                    <img src={logo.src} alt={logo.alt} className="ab-marquee-logo" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Scrollable Info Cards */}
        <div className="ab-right-scrollable">

          {/* Card 1: Bio */}
          <div className="ab-scroll-card">
            <span className="ab-card-badge">About Me</span>
            <h3 className="ab-card-headline">
              Muhammad Zahir As-Sajjad<br />
              <span className="ab-card-subheadline">Frontend &amp; Mobile Developer · UI/UX Designer</span>
            </h3>
            <p className="ab-card-desc">
              Frontend Developer experienced in building responsive web and mobile applications using HTML, CSS, JavaScript, Angular, and Flutter.
              Specializing in creating intuitive user interfaces from Figma designs, backed by solid backend integration experience (Laravel, PHP, Django, PostgreSQL)
              and proven track record as an IT Trainer.
            </p>
            <div className="ab-card-divider" />
            <ul className="ab-parentheses-facts">
              {[
                '(Web Developer at Kementrian Keuangan RI)',
                '(Mobile Developer & UI/UX at LSP MKC)',
                '(Founder & Director at Codeat Course)',
                '(Frontend Developer at BantuOnline)',
                '(Trained 100+ students across Indonesia)',
                '(Based in Bekasi, Indonesia)',
              ].map((f, i) => (
                <li key={i} className="ab-parentheses-fact">{f}</li>
              ))}
            </ul>
          </div>

          {/* Card 2: Capabilities & Skills */}
          <div className="ab-scroll-card">
            <span className="ab-card-badge">Skills &amp; Capabilities</span>
            <div className="ab-capabilities-grid">
              {capabilities.map((cap) => (
                <div key={cap.title} className="ab-cap-block">
                  <div className="ab-cap-title">{cap.title}</div>
                  <div className="ab-cap-items">
                    {cap.items.map((item) => (
                      <span className="tag" key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Work Experience */}
          <div className="ab-scroll-card">
            <span className="ab-card-badge">Work Experience</span>
            <div className="ab-experience-list">
              {experiences.map((exp, i) => (
                <div key={i} className="ab-exp-item">
                  <div className="ab-exp-period-row">
                    <span className="ab-exp-period">{exp.period}</span>
                    {exp.location && <span className="ab-exp-location">{exp.location}</span>}
                  </div>
                  <div className="ab-exp-role">{exp.role}</div>
                  <div className="ab-exp-company">{exp.company}</div>
                  <p className="ab-exp-desc">{exp.description}</p>
                  <div className="ab-exp-stack">
                    {exp.stack.map((s) => (
                      <span className="tag tag-sm" key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Honors & Awards */}
          <div className="ab-scroll-card">
            <span className="ab-card-badge">Honors &amp; Awards</span>
            <div className="ab-awards-list">
              {awards.map((award, i) => (
                <div key={i} className="ab-award-item">
                  <span className="ab-award-date">{award.date}</span>
                  <div className="ab-award-title">{award.title}</div>
                  <div className="ab-award-issuer">{award.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 5: Education & Stats */}
          <div className="ab-scroll-card">
            <span className="ab-card-badge">Education &amp; Stats</span>
            <div className="ab-education-block">
              {education.map((edu, i) => (
                <div key={i} className="ab-edu-item">
                  <div className="ab-edu-period">{edu.period}</div>
                  <div className="ab-edu-role">{edu.role}</div>
                  <div className="ab-edu-company">{edu.company}</div>
                </div>
              ))}
            </div>

            <div className="ab-card-divider" />

            <div className="ab-stats-grid">
              {stats.map((s) => (
                <div key={s.label} className="ab-stat-box">
                  <div className="ab-stat-number">{s.val}</div>
                  <div className="ab-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="ab-card-divider" />

            <a
              href="mailto:muhammadzahirassajjad@gmail.com"
              className="btn btn-ghost"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Get in Touch via Email ✉
            </a>
          </div>

        </div>

      </div>
    </section>
  )
}
