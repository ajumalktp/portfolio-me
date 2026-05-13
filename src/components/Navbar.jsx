import { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (href) => {
    setActive(href)
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo" onClick={() => handleClick('#hero')}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-name">Ajumal</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <button
              key={l.href}
              className={`nav-link ${active === l.href ? 'active' : ''}`}
              onClick={() => handleClick(l.href)}
            >
              {l.label}
            </button>
          ))}
          <a
            href="mailto:muhammedajumalt@gmail.com"
            className="nav-cta"
          >
            Hire Me
          </a>
        </div>

        <button className={`hamburger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
