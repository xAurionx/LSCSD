import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../styles/layout/Header.css'

function Header({ isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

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

  const handleServicesClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    navigate('/services')
  }

  const handleStationsClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    navigate('/stations')
  }

  const handleJoinClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    navigate('/join')
  }

  return (
    <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-main">
        <div className="container nav-container">
          <div className="logo">
            <Link to="/">
              <img src="/assets/logo.png" alt="LSSD Logo" onError={(e) => e.target.style.display = 'none'} />
            </Link>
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
              <li><Link to="/" onClick={() => setMenuOpen(false)}>TU LSCSD</Link></li>
              <li><a href="#servicios" onClick={handleServicesClick}>SERVICIOS</a></li>
              <li><a href="#estaciones" onClick={handleStationsClick}>ESTACIONES</a></li>
              <li><a href="#noticias" onClick={(e) => handleLinkClick(e, '#noticias')}>NOTICIAS</a></li>
              <li><a href="#joinlssd" onClick={handleJoinClick}>¡ESTAMOS CONTRATANDO!</a></li>
              <li><a href="#contacto" onClick={(e) => handleLinkClick(e, '#contacto')}>CONTÁCTANOS</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
