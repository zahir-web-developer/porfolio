const awards = [
  {
    rank: 1,
    medal: '🥇',
    medalClass: 'award-medal-1',
    title: '1st Winner — Website Development Competition',
    org: 'IDNBS (Informatics Development Network Boarding School)',
    date: 'Sep 2025',
    description:
      'Achieved 1st place out of numerous competing teams in a fast-paced website development hackathon organized by IDNBS. Responsible for translating complex user requirements into clean, structured frontend code and dynamic interactive elements. Demonstrated strong engineering logic, efficient problem-solving under tight deadlines, and strict adherence to modern design principles.',
  },
  {
    rank: 2,
    medal: '🥈',
    medalClass: 'award-medal-2',
    title: '2nd Winner — Website Development Competition',
    org: 'IDNBS (Informatics Development Network Boarding School)',
    date: 'Feb 2025',
    description:
      'Achieved 2nd place by developing a modern web application tailored to the competition\'s theme. Responsible for crafting the application\'s visual hierarchy and layout using advanced web technologies, ensuring cross-browser compatibility and structural code efficiency. Demonstrated strong problem-solving skills, architectural logic, and effective time management during the development lifecycle.',
  },
  {
    rank: 3,
    medal: '🥉',
    medalClass: 'award-medal-3',
    title: '3rd Winner — Live Design Competition',
    org: 'Hackhit at UNISMA Bekasi',
    date: 'Feb 2026',
    description:
      'Secured 3rd place in a live digital design hackathon organized by Hackhit at UNISMA Bekasi. Tasked with solving complex user problems through rapid prototyping and UI/UX design exploration under a tight deadline. Successfully delivered a comprehensive, visually appealing, and functional interface concept while showcasing adaptability and strong design principles.',
  },
]

export default function Awards() {
  return (
    <section className="section" id="awards">
      <div className="container">
        <div className="section-label">Awards & Achievements</div>
        <h2 className="section-title">Recognition & <span>Wins</span></h2>
        <p className="section-subtitle">
          Competing and winning across web development and UI/UX design competitions in Indonesia.
        </p>

        <div className="awards-list">
          {awards.map((award, i) => (
            <div className="glass-card award-card" key={i}>
              <div className={`award-medal ${award.medalClass}`}>
                {award.medal}
              </div>

              <div className="award-content">
                <div className="award-title">{award.title}</div>
                <div className="award-org">{award.org}</div>
                <p className="award-desc">{award.description}</p>
              </div>

              <div className="award-date">📅 {award.date}</div>
            </div>
          ))}
        </div>

        {/* Summary banner */}
        <div
          className="glass-card"
          style={{
            marginTop: '2rem',
            padding: '1.75rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: '1.5rem',
            background: 'var(--bg-dark)',
            borderColor: 'var(--bg-dark)',
          }}
        >
          {[
            { val: '3', label: 'Total Awards' },
            { val: '1st', label: 'Best Placement' },
            { val: '2025–2026', label: 'Active Period' },
            { val: 'National', label: 'Competition Level' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.8rem',
                fontWeight: 800,
                color: '#ffffff',
              }}>
                {stat.val}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.2rem', fontWeight: 500 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
