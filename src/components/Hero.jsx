import { useEffect, useRef, useState } from 'react'
import './Hero.css'
import profileImg from '../assets/profile.jpg'

const roles = [
  'Full Stack Developer',
  'MERN Stack Developer',
  'React.js Engineer',
  'Node.js Developer',
  'Problem Solver',
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = roles[roleIdx]
    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeoutRef.current)
  }, [displayed, deleting, roleIdx])

  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="hero-section">
      <div className="hero-inner">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Available for opportunities
          </div>

          <h1 className="hero-name">
            Muhammed<br />
            <span className="hero-name-accent">Ajumal T</span>
          </h1>

          <div className="hero-role">
            <span className="role-prefix">I&apos;m a&nbsp;</span>
            <span className="role-typed">{displayed}</span>
            <span className="cursor">|</span>
          </div>

          <p className="hero-bio">
            Dedicated software developer with expertise in building scalable full‑stack
            applications. Proficient in the MERN stack — creating real‑time systems,
            payment integrations, and role‑based platforms that solve real‑world problems.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">5+</span>
              <span className="stat-label">Projects Shipped</span>
            </div>
            <div className="stat-div" />
            <div className="stat">
              <span className="stat-num">2+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-div" />
            <div className="stat">
              <span className="stat-num">10+</span>
              <span className="stat-label">Tech Skills</span>
            </div>
          </div>

          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToContact}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              Get In Touch
            </button>
            <button className="btn-secondary" onClick={scrollToProjects}>
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>

          <div className="hero-socials">
            <a href="https://linkedin.com/in/muhammed-ajumal-t-3b2a9725b/" target="_blank" rel="noreferrer" className="social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
            <a href="https://github.com/ajumalktp" target="_blank" rel="noreferrer" className="social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
              GitHub
            </a>
            <a href="mailto:muhammedajumalt@gmail.com" className="social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Email
            </a>
          </div>
        </div>

        {/* Right — Photo */}
        <div className="hero-photo-wrap">
          <div className="photo-frame">
            <div className="photo-glow" />
            <img src={profileImg} alt="Muhammed Ajumal T" className="photo-img" />
            <div className="photo-border" />
          </div>
          <div className="photo-badge badge-top">
            <span className="badge-icon">⚡</span>
            React.js
          </div>
          <div className="photo-badge badge-bottom">
            <span className="badge-icon">🛠</span>
            Node.js
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
