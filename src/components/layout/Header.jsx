import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import CharacterSelector from './CharacterSelector'
import api from '../../services/api'
import '../../styles/layout/Header.css'

function Header({ isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [characterSelectorOpen, setCharacterSelectorOpen] = useState(false)
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const navigate = useNavigate()
  const { user, isAuthenticated, logout, checkAuth, isOfficer } = useAuth()

  const isLoggedIn = isAuthenticated()
  const userData = user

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
    setUserMenuOpen(false)
    navigate('/login')
  }

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    navigate('/')
  }

  const handleIntranet = () => {
    setUserMenuOpen(false)
    navigate('/intranet')
  }

  const handleAccountSettings = () => {
    setUserMenuOpen(false)
    window.location.href = '#settings'
  }

  const handleChangeCharacter = () => {
    setUserMenuOpen(false)
    setCharacterSelectorOpen(true)
  }

  const handleCharacterSelect = async (character) => {
    try {
      console.log('Personaje seleccionado:', character)
      
      // Llamar al endpoint para seleccionar personaje
      const response = await api.post('/auth/select-character', {
        characterId: character.id
      })
      
      if (response.data.success) {
        const newAuthData = response.data.data
        
        // Actualizar el token en localStorage
        localStorage.setItem('token', newAuthData.token)
        localStorage.setItem('authToken', newAuthData.token)
        
        // Actualizar los roles del personaje
        if (newAuthData.applicationRoles) {
          localStorage.setItem('applicationRoles', JSON.stringify(newAuthData.applicationRoles))
        }
        
        // Actualizar el personaje seleccionado
        setSelectedCharacter(character)
        localStorage.setItem('selectedCharacter', JSON.stringify(character))
        
        // Forzar actualización del contexto de autenticación
        checkAuth()
        
        console.log('Personaje seleccionado exitosamente, roles:', newAuthData.applicationRoles)
      }
    } catch (error) {
      console.error('Error al seleccionar personaje:', error)
    }
  }

  // Cargar personaje seleccionado desde localStorage al montar el componente
  useEffect(() => {
    const savedCharacter = localStorage.getItem('selectedCharacter')
    if (savedCharacter) {
      try {
        setSelectedCharacter(JSON.parse(savedCharacter))
      } catch (error) {
        console.error('Error al cargar personaje guardado:', error)
      }
    }
  }, [])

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
                      {isOfficer() && (
                        <li onClick={handleIntranet}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor"/>
                          </svg>
                          Ir a Intranet
                          <span className="test-badge">Solo Test</span>
                        </li>
                      )}
                      <li onClick={handleChangeCharacter}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        Seleccionar Personaje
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
                        <span className="character-name">
                          {selectedCharacter 
                            ? `${selectedCharacter.characterName} ${selectedCharacter.characterLastName}`
                            : 'Sin personaje seleccionado'
                          }
                        </span>
                      </div>
                    </div>
                    <ul className="user-menu-options">
                      {isOfficer() && (
                        <li onClick={handleIntranet}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor"/>
                          </svg>
                          Ir a Intranet
                          <span className="test-badge">Privado</span>
                        </li>
                      )}
                      <li onClick={() => { setUserMenuOpen(false); navigate('/my-applications'); }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" fill="currentColor"/>
                        </svg>
                        Mis Solicitudes
                      </li>
                      <li onClick={handleChangeCharacter}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/>
                        </svg>
                        Seleccionar Personaje
                      </li>
                      <li onClick={() => { setUserMenuOpen(false); navigate('/create-character'); }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                        </svg>
                        Crear Personaje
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

      <CharacterSelector 
        isOpen={characterSelectorOpen}
        onClose={() => setCharacterSelectorOpen(false)}
        onCharacterSelect={handleCharacterSelect}
      />
    </header>
  )
}

export default Header
