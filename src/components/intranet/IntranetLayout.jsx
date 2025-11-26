import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import IntranetDashboard from './IntranetDashboard'
import FirearmsSection from './FirearmsSection'
import RanksSection from './RanksSection'
import UsersSection from './UsersSection'
import ContactSection from './ContactSection'
import ReportsSection from './ReportsSection'
import FormBuilderSection from './FormBuilderSection'
import FormSubmissionsSection from './FormSubmissionsSection'
import '../../styles/intranet/IntranetLayout.css'

function IntranetLayout() {
  // Simulación de autenticación - más adelante conectar con sistema real
  const [isAuthenticated] = useState(true) // Cambiar a false para probar redirect
  const [activeSection, setActiveSection] = useState('dashboard')
  const [showFirearmsSubmenu, setShowFirearmsSubmenu] = useState(false)
  const [selectedLicenseType, setSelectedLicenseType] = useState(null)
  const navigate = useNavigate()

  // Si no está autenticado, redirigir a inicio
  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleLogout = () => {
    // Aquí se implementará la lógica de cierre de sesión
    // Por ahora redirige al inicio
    navigate('/')
  }

  const handleFirearmsClick = () => {
    setShowFirearmsSubmenu(!showFirearmsSubmenu)
    if (!showFirearmsSubmenu) {
      setActiveSection('firearms')
      setSelectedLicenseType(null)
    }
  }

  const handleLicenseTypeClick = (licenseType) => {
    setActiveSection('firearms')
    setSelectedLicenseType(licenseType)
  }

  const handleSectionClick = (section) => {
    setActiveSection(section)
    if (section !== 'firearms') {
      setShowFirearmsSubmenu(false)
      setSelectedLicenseType(null)
    }
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <IntranetDashboard />
      case 'firearms':
        return <FirearmsSection selectedLicenseType={selectedLicenseType} />
      case 'lost-weapons':
        return <div className="section-placeholder">Reportes de Armas Perdidas/Robadas</div>
      case 'reports':
        return <ReportsSection />
      case 'contact':
        return <ContactSection />
      case 'form-builder':
        return <FormBuilderSection />
      case 'form-submissions':
        return <FormSubmissionsSection />
      case 'users':
        return <UsersSection />
      case 'ranks':
        return <RanksSection />
      default:
        return <IntranetDashboard />
    }
  }

  return (
    <div className="intranet-layout">
      {/* Sidebar */}
      <aside className="intranet-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src="/assets/logo-sheriff.png" alt="LSCSD Logo" className="logo-img" />
            <span>LSCSD Intranet</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3>General</h3>
            <button 
              className={activeSection === 'dashboard' ? 'active' : ''}
              onClick={() => handleSectionClick('dashboard')}
            >
              <i className="fas fa-home"></i>
              <span>Dashboard</span>
            </button>
          </div>

          <div className="nav-section">
            <h3>Formularios Recibidos</h3>
            <button 
              className={`nav-item-with-submenu ${activeSection === 'firearms' ? 'active' : ''}`}
              onClick={handleFirearmsClick}
            >
              <i className="fas fa-gun"></i>
              <span>Licencias de Armas</span>
              <span className="badge">12</span>
              <i className={`fas fa-chevron-${showFirearmsSubmenu ? 'down' : 'right'} submenu-arrow`}></i>
            </button>
            
            {showFirearmsSubmenu && (
              <div className="submenu">
                <button 
                  className={selectedLicenseType === 'pf' ? 'active' : ''}
                  onClick={() => handleLicenseTypeClick('pf')}
                >
                  <i className="fas fa-circle"></i>
                  <span>Licencia PF</span>
                  <span className="badge-small">3</span>
                </button>
                <button 
                  className={selectedLicenseType === 'ccw' ? 'active' : ''}
                  onClick={() => handleLicenseTypeClick('ccw')}
                >
                  <i className="fas fa-circle"></i>
                  <span>Licencia CCW</span>
                  <span className="badge-small">5</span>
                </button>
                <button 
                  className={selectedLicenseType === 'gc' ? 'active' : ''}
                  onClick={() => handleLicenseTypeClick('gc')}
                >
                  <i className="fas fa-circle"></i>
                  <span>Licencia GC</span>
                  <span className="badge-small">2</span>
                </button>
                <button 
                  className={selectedLicenseType === 'leo-ccw' ? 'active' : ''}
                  onClick={() => handleLicenseTypeClick('leo-ccw')}
                >
                  <i className="fas fa-circle"></i>
                  <span>Licencia LEO CCW</span>
                  <span className="badge-small">1</span>
                </button>
                <button 
                  className={selectedLicenseType === 'hl' ? 'active' : ''}
                  onClick={() => handleLicenseTypeClick('hl')}
                >
                  <i className="fas fa-circle"></i>
                  <span>Licencia HL</span>
                  <span className="badge-small">1</span>
                </button>
              </div>
            )}

            <button 
              className={activeSection === 'form-submissions' ? 'active' : ''}
              onClick={() => handleSectionClick('form-submissions')}
            >
              <i className="fas fa-inbox"></i>
              <span>Respuestas de Formularios</span>
              <span className="badge">24</span>
            </button>
            <button 
              className={activeSection === 'lost-weapons' ? 'active' : ''}
              onClick={() => handleSectionClick('lost-weapons')}
            >
              <i className="fas fa-exclamation-triangle"></i>
              <span>Armas Perdidas/Robadas</span>
              <span className="badge">5</span>
            </button>
            <button 
              className={activeSection === 'reports' ? 'active' : ''}
              onClick={() => handleSectionClick('reports')}
            >
              <i className="fas fa-file-alt"></i>
              <span>Denuncias</span>
              <span className="badge">8</span>
            </button>
            <button 
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={() => handleSectionClick('contact')}
            >
              <i className="fas fa-envelope"></i>
              <span>Mensajes de Contacto</span>
              <span className="badge">15</span>
            </button>
          </div>

          <div className="nav-section">
            <h3>Administración</h3>
            <button 
              className={activeSection === 'form-builder' ? 'active' : ''}
              onClick={() => handleSectionClick('form-builder')}
            >
              <i className="fas fa-edit"></i>
              <span>Creador de Formularios</span>
            </button>
            <button 
              className={activeSection === 'users' ? 'active' : ''}
              onClick={() => handleSectionClick('users')}
            >
              <i className="fas fa-users"></i>
              <span>Usuarios Registrados</span>
            </button>
            <button 
              className={activeSection === 'ranks' ? 'active' : ''}
              onClick={() => handleSectionClick('ranks')}
            >
              <i className="fas fa-star"></i>
              <span>Asignación de Rangos</span>
            </button>
          </div>
        </nav>

        <div className="sidebar-footer">
          <button className="btn-logout" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="intranet-main">
        <div className="intranet-topbar">
          <h1>{getSectionTitle(activeSection)}</h1>
          <div className="topbar-user">
            <img src="/assets/default-avatar.jpg" alt="User" onError={(e) => e.target.src = 'https://via.placeholder.com/40'} />
            <div className="user-info">
              <span className="user-name">John Doe</span>
              <span className="user-rank">Sheriff</span>
            </div>
          </div>
        </div>

        <div className="intranet-content">
          {renderSection()}
        </div>

        <footer className="intranet-footer">
          <p>© 2025 Los Santos County Sheriff's Department</p>
        </footer>
      </main>
    </div>
  )
}

function getSectionTitle(section) {
  const titles = {
    dashboard: 'Dashboard',
    firearms: 'Solicitudes de Licencias de Armas',
    'lost-weapons': 'Reportes de Armas Perdidas/Robadas',
    reports: 'Denuncias Recibidas',
    contact: 'Mensajes de Contacto',
    'form-builder': 'Creador de Formularios Dinámicos',
    'form-submissions': 'Respuestas de Formularios',
    users: 'Usuarios Registrados',
    ranks: 'Asignación de Rangos'
  }
  return titles[section] || 'Dashboard'
}

export default IntranetLayout
