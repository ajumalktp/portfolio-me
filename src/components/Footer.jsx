import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-logo">
            <span className="logo-bracket">&lt;</span>Ajumal<span className="logo-bracket">/&gt;</span>
          </span>
          <p>MERN Stack Developer · Ottapalam, Kerala, India</p>
        </div>
        <div className="footer-center">
          <p className="footer-copy">
            © {new Date().getFullYear()} Muhammed Ajumal T. All rights reserved.
          </p>
        </div>
        <div className="footer-right">
          <a href="https://github.com/ajumalktp" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/muhammed-ajumal-t-3b2a9725b/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:muhammedajumalt@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  )
}
