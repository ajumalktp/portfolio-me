import { useEffect, useRef, useState } from 'react'
import './Projects.css'

const projects = [
  {
    title: 'GoFresh',
    subtitle: 'Intelligent MERN Grocery Platform',
    desc: 'Scalable grocery platform with multi-role dashboards (Users, Vendors, Delivery Partners, Admin) using RBAC architecture. Features an AI-powered meal planner generating personalized grocery recommendations.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'RabbitMQ', 'JWT', 'Tailwind CSS'],
    highlights: ['Multi-role RBAC architecture','AI-powered meal planner','Real-time messaging via Socket.io','Microservices with RabbitMQ'],
    emoji: '🛒', color: '#3b82f6',
    liveUrl: '#', githubUrl: 'https://github.com/ajumalktp',
    screenshot: null, featured: true,
  },
  {
    title: 'Ciazzzzz',
    subtitle: 'Full-Stack E-Commerce Platform',
    desc: 'A dynamic jersey-shopping platform with secure JWT authentication, Razorpay payment gateway with real-time transaction tracking, digital wallet, order tracking, and automated return/refund workflows.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bootstrap 5', 'Razorpay API'],
    highlights: ['Razorpay payment integration','Digital wallet system','Admin analytics dashboard','100% responsive design'],
    emoji: '👕', color: '#38bdf8',
    liveUrl: '#', githubUrl: 'https://github.com/ajumalktp',
    screenshot: null, featured: true,
  },
  {
    title: 'Resume Analyser',
    subtitle: 'AI-Driven Resume Evaluation Tool',
    desc: 'AI-powered tool evaluating ATS scores, identifying skill gaps, and predicting career paths. Includes a job recommendation engine with dynamic resume tailoring and CV generation based on job descriptions.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Adzuna API'],
    highlights: ['ATS score evaluation','Skill gap analysis','Career path prediction','Dynamic CV generation'],
    emoji: '🤖', color: '#3b82f6',
    liveUrl: '#', githubUrl: 'https://github.com/ajumalktp',
    screenshot: null, featured: true,
  },
  {
    title: 'BookHub',
    subtitle: 'Full-Stack E-Commerce Web App',
    desc: 'Complete online bookstore featuring product listings, search, cart management, and order processing with JWT authentication and full CRUD operations.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    emoji: '📚', color: '#38bdf8',
    liveUrl: '#', githubUrl: 'https://github.com/ajumalktp',
    screenshot: null, featured: true,
  },
  {
    title: 'Scoop Nest',
    subtitle: 'Responsive Ice Cream E-Commerce',
    desc: 'Responsive e-commerce site for browsing and purchasing ice creams across multiple flavors with shopping cart functionality and an intuitive UI.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    emoji: '🍦', color: '#3b82f6',
    liveUrl: '#', githubUrl: 'https://github.com/ajumalktp',
    screenshot: null, featured: true,
  },
  {
    title: 'Weather App',
    subtitle: 'Real-Time Weather Application',
    desc: 'Responsive weather app fetching live data via REST API with city-based search, dynamic weather icons, and real-time temperature updates.',
    tags: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    emoji: '🌤', color: '#38bdf8',
    liveUrl: '#', githubUrl: 'https://github.com/ajumalktp',
    screenshot: null, featured: false,
  },
]

/* ── Browser Mockup ── */
function BrowserMockup({ screenshot, emoji, color, title }) {
  const slug = title.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="browser-wrap">
      <div className="browser-chrome">
        <div className="browser-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="browser-addressbar">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
          <span>{slug}.vercel.app</span>
        </div>
        <div className="browser-dot-spacer" />
      </div>
      <div className="browser-screen">
        {screenshot ? (
          <img src={screenshot} alt={title} className="browser-img" />
        ) : (
          <div className="browser-placeholder" style={{ '--pc': color }}>
            <div className="bp-nav">
              <div className="bp-logo" style={{ background: color }} />
              <div className="bp-nav-links">
                <div className="bp-line w-8" /><div className="bp-line w-8" /><div className="bp-line w-8" />
                <div className="bp-pill" style={{ background: color }} />
              </div>
            </div>
            <div className="bp-hero">
              <div className="bp-emoji">{emoji}</div>
              <div className="bp-line w-55 h-big mb-sm" />
              <div className="bp-line w-75 mb-xs" />
              <div className="bp-line w-60 mb-md" />
              <div className="bp-cta-row">
                <div className="bp-cta" style={{ background: color }} />
                <div className="bp-cta-ghost" />
              </div>
            </div>
            <div className="bp-cards">
              {[0,1,2].map(i => (
                <div key={i} className="bp-card">
                  <div className="bp-card-img" style={{ opacity: 0.15 + i * 0.05, background: color }} />
                  <div className="bp-line w-70 mb-xs" />
                  <div className="bp-line w-90 mb-xxs" />
                  <div className="bp-line w-55" />
                </div>
              ))}
            </div>
            <div className="bp-hint">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
              Drop screenshot → src/assets/screenshots/{slug}.png
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Buttons ── */
function LiveBtn({ url, small }) {
  const hasUrl = url && url !== '#'
  if (hasUrl) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className={`proj-btn btn-live ${small ? 'btn-sm' : ''}`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        Live Demo
      </a>
    )
  }
  return (
    <span className={`proj-btn btn-live btn-disabled ${small ? 'btn-sm' : ''}`}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      Live Demo
    </span>
  )
}
function GithubBtn({ url, small }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className={`proj-btn btn-github ${small ? 'btn-sm' : ''}`}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
      GitHub
    </a>
  )
}

/* ── Landing Projects: top 5 ── */
export default function Projects({ onViewMore }) {
  const ref = useRef(null)
  const landingProjects = projects.slice(0, 5)
  const featured = landingProjects.filter(p => p.featured)
  const others   = landingProjects.filter(p => !p.featured)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.07 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref}>
      <div className="section">
        <p className="section-label">What I've Built</p>
        <h2 className="section-title">Featured Projects</h2>

        {/* Featured: big alternating cards */}
        <div className="featured-list">
          {featured.map((p, i) => (
            <div
              key={p.title}
              className={`featured-row reveal ${i % 2 !== 0 ? 'row-reverse' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="fr-visual">
                <BrowserMockup screenshot={p.screenshot} emoji={p.emoji} color={p.color} title={p.title} />
              </div>
              <div className="fr-info">
                <div className="fr-meta">
                  <span className="fr-num">0{i + 1}</span>
                  <span className="fr-emoji">{p.emoji}</span>
                </div>
                <h3 className="fr-title">{p.title}</h3>
                <p className="fr-subtitle">{p.subtitle}</p>
                <p className="fr-desc">{p.desc}</p>
                {p.highlights && (
                  <ul className="fr-highlights">
                    {p.highlights.map(h => (
                      <li key={h}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="fr-tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="fr-actions">
                  <LiveBtn url={p.liveUrl} />
                  <GithubBtn url={p.githubUrl} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other projects in grid (from the top-5 slice, non-featured) */}
        {others.length > 0 && (
          <>
            <div className="others-header">
              <p className="section-label" style={{ marginBottom: 0 }}>Other Projects</p>
            </div>
            <div className="others-grid">
              {others.map((p, i) => (
                <div
                  key={p.title}
                  className="other-card reveal"
                  style={{ transitionDelay: `${i * 0.09}s` }}
                >
                  <BrowserMockup screenshot={p.screenshot} emoji={p.emoji} color={p.color} title={p.title} />
                  <div className="oc-body">
                    <div className="oc-header">
                      <span className="oc-emoji">{p.emoji}</span>
                      <div className="oc-btns">
                        <LiveBtn url={p.liveUrl} small />
                        <GithubBtn url={p.githubUrl} small />
                      </div>
                    </div>
                    <h3 className="oc-title">{p.title}</h3>
                    <p className="oc-subtitle">{p.subtitle}</p>
                    <p className="oc-desc">{p.desc}</p>
                    <div className="oc-tags">
                      {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* View More Button */}
        <div className="view-more-wrap reveal" style={{ transitionDelay: '0.3s' }}>
          <div className="view-more-line" />
          <button className="view-more-btn" onClick={onViewMore}>
            <span>View All Projects</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            <span className="view-more-count">{projects.length} total</span>
          </button>
          <div className="view-more-line" />
        </div>
      </div>
    </section>
  )
}

/* ── All Projects Page ── */
export function AllProjectsPage({ onBack }) {
  const ref = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.07 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="all-projects-page" ref={ref}>
      {/* Back nav */}
      <div className="all-projects-nav">
        <div className="all-projects-nav-inner">
          <button className="back-btn" onClick={onBack}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            Back to Portfolio
          </button>
          <span className="all-projects-title-nav">
            <span className="logo-bracket">&lt;</span>Ajumal<span className="logo-bracket">/&gt;</span>
          </span>
        </div>
      </div>

      <div className="section" style={{ paddingTop: '120px' }}>
        <p className="section-label">Complete Work</p>
        <h2 className="section-title">All Projects</h2>

        <div className="all-projects-grid">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="all-proj-card reveal"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <BrowserMockup screenshot={p.screenshot} emoji={p.emoji} color={p.color} title={p.title} />
              <div className="apc-body">
                <div className="apc-top">
                  <div className="apc-emoji-wrap">{p.emoji}</div>
                  <div className="apc-btns">
                    <LiveBtn url={p.liveUrl} small />
                    <GithubBtn url={p.githubUrl} small />
                  </div>
                </div>
                <h3 className="apc-title">{p.title}</h3>
                <p className="apc-subtitle">{p.subtitle}</p>
                <p className="apc-desc">{p.desc}</p>
                {p.highlights && (
                  <ul className="apc-highlights">
                    {p.highlights.slice(0,2).map(h => (
                      <li key={h}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="apc-tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="back-home-wrap reveal">
          <button className="back-home-btn" onClick={onBack}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}
