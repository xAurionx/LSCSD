import { useState } from 'react'
import '../styles/Header.css'

function Header({ isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const handleLinkClick = (e, targetId) => {
    e.preventDefault()
    setMenuOpen(false)
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-main">
        <div className="container nav-container">
          <div className="logo">
            <img src="/assets/logo.png" alt="LASD Logo" onError={(e) => e.target.style.display = 'none'} />
          </div>
          <nav className="main-nav">
            <button 
              className="mobile-menu-toggle" 
              aria-label="Toggle menu"
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
              <li><a href="#inicio" onClick={(e) => handleLinkClick(e, '#inicio')}>Inicio</a></li>
              <li><a href="#servicios" onClick={(e) => handleLinkClick(e, '#servicios')}>Servicios</a></li>
              <li><a href="#carreras" onClick={(e) => handleLinkClick(e, '#carreras')}>Carreras</a></li>
              <li><a href="#transparencia" onClick={(e) => handleLinkClick(e, '#transparencia')}>Transparencia</a></li>
              <li><a href="#noticias" onClick={(e) => handleLinkClick(e, '#noticias')}>Noticias</a></li>
              <li><a href="#contacto" onClick={(e) => handleLinkClick(e, '#contacto')}>Contacto</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
