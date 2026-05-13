import { useEffect, useRef } from 'react'
import './Skills.css'

const skillGroups = [
  {
    label: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'JavaScript (ES6+)', level: 92 },
      { name: 'HTML5 / CSS3',      level: 95 },
      { name: 'Java',              level: 65 },
      { name: 'C',                 level: 60 },
    ],
  },
  {
    label: 'Frontend',
    icon: '⬡',
    skills: [
      { name: 'React.js',     level: 92 },
      { name: 'Redux',        level: 80 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Bootstrap 5',  level: 85 },
    ],
  },
  {
    label: 'Backend',
    icon: '⚙',
    skills: [
      { name: 'Node.js',    level: 88 },
      { name: 'Express.js', level: 88 },
      { name: 'REST APIs',  level: 90 },
      { name: 'Socket.io',  level: 78 },
    ],
  },
  {
    label: 'Databases',
    icon: '⬡',
    skills: [
      { name: 'MongoDB',       level: 85 },
      { name: 'MySQL',         level: 78 },
      { name: 'Schema Design', level: 80 },
    ],
  },
  {
    label: 'Tools & Cloud',
    icon: '☁',
    skills: [
      { name: 'Git / GitHub',  level: 88 },
      { name: 'AWS EC2 / Nginx', level: 72 },
      { name: 'RabbitMQ',      level: 70 },
      { name: 'Razorpay API',  level: 78 },
    ],
  },
  {
    label: 'AI & Dev Tools',
    icon: '✦',
    skills: [
      { name: 'Cursor',          level: 82 },
      { name: 'Claude Code',     level: 80 },
      { name: 'Firebase Studio', level: 72 },
      { name: 'Genspark AI',     level: 70 },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )
    const cards = ref.current?.querySelectorAll('.reveal')
    cards?.forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref}>
      <div className="section">
        <p className="section-label">Technical Arsenal</p>
        <h2 className="section-title">Skills &amp; Technologies</h2>

        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <div
              key={group.label}
              className="skill-card reveal"
              style={{ transitionDelay: `${gi * 0.08}s` }}
            >
              <div className="skill-card-header">
                <span className="skill-icon">{group.icon}</span>
                <span className="skill-group-label">{group.label}</span>
              </div>
              <div className="skill-list">
                {group.skills.map((s) => (
                  <div key={s.name} className="skill-item">
                    <div className="skill-meta">
                      <span className="skill-name">{s.name}</span>
                      <span className="skill-pct">{s.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{ '--target': `${s.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
