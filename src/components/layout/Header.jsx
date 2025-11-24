import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../styles/layout/Header.css'

function Header({ isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userData, setUserData] = useState(null)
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

  const handleNewsClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    navigate('/news')
  }

  const handleContactClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    navigate('/contact')
  }

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen)
  }

  const handleDiscordLogin = () => {
    // Simulación de login con Discord
    // En producción aquí iría la integración real con Discord OAuth
    setIsLoggedIn(true)
    setUserData({
      username: 'Usuario#1234',
      avatar: '/assets/no-avatar.png',
      discriminator: '1234'
    })
    setUserMenuOpen(false)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserData(null)
    setUserMenuOpen(false)
  }

  const handleIntranet = () => {
    setUserMenuOpen(false)
    navigate('/intranet')
  }

  const handleAccountSettings = () => {
    setUserMenuOpen(false)
    // Navegar a configuración
    window.location.href = '#settings'
  }

  const handleChangeCharacter = () => {
    setUserMenuOpen(false)
    navigate('/create-character')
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
              <li><a href="#noticias" onClick={handleNewsClick}>NOTICIAS</a></li>
              <li><a href="#joinlssd" onClick={handleJoinClick}>¡ESTAMOS CONTRATANDO!</a></li>
              <li><a href="#contacto" onClick={handleContactClick}>CONTÁCTANOS</a></li>
            </ul>
          </nav>

          {/* User Profile Menu */}
          <div className="user-profile-container">
            <div className="user-avatar" onClick={toggleUserMenu}>
              <img 
                src={isLoggedIn && userData ? userData.avatar : '/assets/no-avatar.png'} 
                alt="User Avatar"
                onError={(e) => e.target.src = '/assets/no-avatar.png'}
              />
            </div>

            {userMenuOpen && (
              <div className="user-dropdown-menu">
                {!isLoggedIn ? (
                  <div className="user-menu-content">
                    <div className="user-menu-header">
                      <p>Personaje no seleccionado</p>
                      <span className="convert-text">Usuario</span>
                    </div>
                    <ul className="user-menu-options">
                      <li onClick={handleIntranet}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor"/>
                        </svg>
                        Ir a Intranet
                        <span className="test-badge">Solo Test</span>
                      </li>
                      <li onClick={handleChangeCharacter}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                        </svg>
                        Crear Personaje
                        <span className="test-badge">Solo Test</span>
                      </li>
                    </ul>
                    <button className="discord-login-btn" onClick={handleDiscordLogin}>
                      <svg width="20" height="20" viewBox="0 0 71 55" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.9 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.9 37.3253 47.3178 37.3253Z" fill="currentColor"/>
                      </svg>
                      Registrarse con Discord
                    </button>
                  </div>
                ) : (
                  <div className="user-menu-content">
                    <div className="user-menu-header logged-in">
                      <img src={userData.avatar} alt={userData.username} />
                      <div className="user-info">
                        <p className="username">{userData.username}</p>
                        <span className="character-name">Personaje seleccionado</span>
                      </div>
                    </div>
                    <ul className="user-menu-options">
                      <li onClick={handleIntranet}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor"/>
                        </svg>
                        Ir a Intranet
                        <span className="test-badge">Solo Test</span>
                      </li>
                      <li onClick={handleChangeCharacter}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                        </svg>
                        Crear Personaje
                        <span className="test-badge">Solo Test</span>
                      </li>
                      <li onClick={handleAccountSettings}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" fill="currentColor"/>
                        </svg>
                        Configuración de Cuenta
                      </li>
                      <li onClick={handleChangeCharacter}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                        </svg>
                        Cambiar Personaje
                      </li>
                      <li className="logout" onClick={handleLogout}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" fill="currentColor"/>
                        </svg>
                        Cerrar Sesión
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
