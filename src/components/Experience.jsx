import { useEffect, useRef } from 'react'
import './Experience.css'

const experiences = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'Self Stack',
    location: 'Calicut, Kerala',
    period: '2025 — 2026',
    type: 'Internship',
    bullets: [
      'Contributed to full-cycle MERN stack development, delivering 3+ production-ready web application features per sprint.',
      'Participated in code reviews and optimized backend REST API response times through efficient query refactoring and database indexing.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Brototype',
    location: 'Calicut, Kerala',
    period: '2022 — 2023',
    type: 'Training',
    bullets: [
      'Completed intensive training in React.js, Node.js, and Express.js, building 5+ hands-on projects covering DOM manipulation and async programming.',
      'Gained solid knowledge in MongoDB and MySQL including schema design and query optimization techniques.',
    ],
  },
]

const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Manipal University',
    location: 'Jaipur, India',
    period: '2024 — Present',
    icon: '🎓',
  },
  {
    degree: 'Higher Secondary Certificate — Computer Science',
    institution: 'GVHSS Cherpulassery',
    location: 'Palakkad, Kerala',
    period: '2020 — 2022',
    icon: '🏫',
  },
]

const achievements = [
  { icon: '🚀', text: 'Built and deployed multiple full-stack applications independently, spanning e-commerce, AI tools, and real-time platforms.' },
  { icon: '💳', text: 'Enforced real-time communication and payment systems in production-level projects using Socket.io and Razorpay.' },
  { icon: '☁️', text: 'Deployed applications on AWS EC2 and configured Nginx as a reverse proxy for stable production environments.' },
]

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref}>
      <div className="section">
        <p className="section-label">Career Path</p>
        <h2 className="section-title">Experience &amp; Education</h2>

        <div className="exp-layout">
          {/* Left: Experience + Education */}
          <div className="exp-left">
            <h3 className="exp-sub-title">Work Experience</h3>
            <div className="timeline">
              {experiences.map((exp, i) => (
                <div
                  key={exp.company}
                  className="timeline-item reveal"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <h4 className="exp-role">{exp.role}</h4>
                        <p className="exp-company">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <div className="exp-right">
                        <span className="exp-period">{exp.period}</span>
                        <span className="tag">{exp.type}</span>
                      </div>
                    </div>
                    <ul className="exp-bullets">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="exp-sub-title" style={{ marginTop: 48 }}>Education</h3>
            <div className="edu-list">
              {education.map((edu, i) => (
                <div
                  key={edu.institution}
                  className="edu-item reveal"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <span className="edu-icon">{edu.icon}</span>
                  <div>
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-inst">{edu.institution} · {edu.location}</p>
                    <p className="edu-period">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Achievements */}
          <div className="exp-right-col reveal">
            <h3 className="exp-sub-title">Key Achievements</h3>
            <div className="achievements">
              {achievements.map((a, i) => (
                <div key={i} className="achievement-card">
                  <span className="achievement-icon">{a.icon}</span>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>

            <div className="availability-card reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="avail-dot" />
              <div>
                <p className="avail-title">Available Now</p>
                <p className="avail-sub">Open to internships, full-time roles &amp; freelance. Immediate joining.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
