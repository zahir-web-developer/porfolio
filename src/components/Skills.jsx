const skillCategories = [
  {
    icon: '⚙️',
    name: 'Backend',
    level: 'Intermediate',
    levelClass: 'skill-level-intermediate',
    skills: ['Laravel (PHP 8.4)', 'Filament Admin v3', 'PHP', 'REST API'],
  },
  {
    icon: '🎨',
    name: 'Frontend',
    level: 'Intermediate',
    levelClass: 'skill-level-intermediate',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Flutter', 'Dart'],
  },
  {
    icon: '🗄️',
    name: 'Database',
    level: 'Beginner',
    levelClass: 'skill-level-beginner',
    skills: ['MySQL', 'SQL'],
  },
  {
    icon: '🛠️',
    name: 'Tools & Dev',
    level: 'Intermediate',
    levelClass: 'skill-level-intermediate',
    skills: ['Git', 'GitHub', 'Figma', 'VS Code', 'GetX'],
  },
  {
    icon: '✨',
    name: 'Other Skills',
    level: 'Intermediate',
    levelClass: 'skill-level-intermediate',
    skills: ['Canva', 'Capcut', 'Video Editing', 'Social Media Marketing', 'Teaching / Training'],
  },
]

const languages = [
  { name: 'Indonesian', level: 'Native proficiency' },
  { name: 'English', level: 'Professional working proficiency' },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-label">Skills</div>
        <h2 className="section-title">My <span>Toolkit</span></h2>
        <p className="section-subtitle">
          Technologies and tools I use to bring ideas to life — from design to deployment.
        </p>

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div className="glass-card skill-category-card" key={cat.name}>
              <div className="skill-category-header">
                <div className="skill-category-icon">{cat.icon}</div>
                <div>
                  <div className="skill-category-name">{cat.name}</div>
                  <span className={`skill-level ${cat.levelClass}`}>
                    {cat.level}
                  </span>
                </div>
              </div>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div style={{ marginTop: '2.5rem' }}>
          <div className="section-label" style={{ marginBottom: '1rem' }}>Languages</div>
          <div className="languages-row">
            {languages.map((lang) => (
              <div className="glass-card language-card" key={lang.name}>
                <div className="language-flag">{lang.flag}</div>
                <div>
                  <div className="language-name">{lang.name}</div>
                  <div className="language-level">{lang.level}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
