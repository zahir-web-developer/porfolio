const experiences = [
  {
    period: 'Dec 2025 — Now',
    role: 'Founder & Program Director',
    company: 'Codeat Course Online',
  },
  {
    period: 'Dec 2025 — Now',
    role: 'Frontend Developer',
    company: 'BantuOnline (Digital Agency)',
  },
  {
    period: 'Jul 2025 — Now',
    role: 'UI/UX & Marketing Management',
    company: 'Teh Developer',
  },
  {
    period: 'Feb 2026 — May 2026',
    role: 'Mobile Developer & UI/UX Designer',
    company: 'LSP Manajemen Kewirausahaan Cerdas',
  },
  {
    period: 'Oct 2024 — Now',
    role: 'Offline IT Trainer',
    company: 'Freelance / Various Institutions',
  },
]

const education = [
  {
    period: 'Jul 2024 — Jun 2027',
    role: 'Web Programming & UI/UX Design',
    company: 'SMK IDN Boarding School',
  },
]

export default function Experience() {
  return (
    <section id="experience">
      {/* ─── Two Column ─── */}
      <div className="ex-layout">
        {/* Left — Experience List */}
        <div className="ex-col page-pad">
          <div className="ex-col-label">Work Experience</div>
          <div className="ex-list">
            {experiences.map((exp, i) => (
              <div key={i} className="ex-item">
                <div className="ex-item-line" />
                <div className="ex-item-body">
                  <div className="ex-item-period">{exp.period}</div>
                  <div className="ex-item-role">{exp.role}</div>
                  <div className="ex-item-company">{exp.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Vertical Rule ─── */}
        <div className="ex-vrule" />

        {/* Right — Education + Stats */}
        <div className="ex-col page-pad">
          <div className="ex-col-label">Education</div>
          <div className="ex-list">
            {education.map((edu, i) => (
              <div key={i} className="ex-item">
                <div className="ex-item-line" />
                <div className="ex-item-body">
                  <div className="ex-item-period">{edu.period}</div>
                  <div className="ex-item-role">{edu.role}</div>
                  <div className="ex-item-company">{edu.company}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-rule" style={{ margin: '2.5rem 0' }} />

          {/* Stats */}
          <div className="ex-col-label">By The Numbers</div>
          <div className="ex-stats">
            {[
              { val: '2+',   label: 'Years Experience' },
              { val: '10+',  label: 'Projects Built' },
              { val: '100+', label: 'Students Trained' },
              { val: '3',    label: 'Awards Won' },
            ].map((s) => (
              <div key={s.label} className="ex-stat">
                <div className="ex-stat-val">{s.val}</div>
                <div className="ex-stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="section-rule" style={{ margin: '2.5rem 0' }} />

          {/* Download CV */}
          <a
            href="/zahir-cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost ex-cv-btn"
          >
            Download CV ↓
          </a>
        </div>
      </div>
    </section>
  )
}
