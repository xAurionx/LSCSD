import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import IntranetDashboard from './IntranetDashboard'
import '../../styles/intranet/IntranetLayout.css'

function IntranetLayout() {
  // Simulación de autenticación - más adelante conectar con sistema real
  const [isAuthenticated] = useState(true) // Cambiar a false para probar redirect
  const [activeSection, setActiveSection] = useState('dashboard')

  // Si no está autenticado, redirigir a inicio
  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <IntranetDashboard />
      case 'firearms':
        return <div className="section-placeholder">Solicitudes de Licencias de Armas</div>
      case 'lost-weapons':
        return <div className="section-placeholder">Reportes de Armas Perdidas/Robadas</div>
      case 'reports':
        return <div className="section-placeholder">Denuncias Recibidas</div>
      case 'contact':
        return <div className="section-placeholder">Mensajes de Contacto</div>
      case 'users':
        return <div className="section-placeholder">Usuarios Registrados</div>
      case 'ranks':
        return <div className="section-placeholder">Asignación de Rangos</div>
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
            <i className="fas fa-shield-alt"></i>
            <span>LSCSD Intranet</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3>General</h3>
            <button 
              className={activeSection === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveSection('dashboard')}
            >
              <i className="fas fa-home"></i>
              <span>Dashboard</span>
            </button>
          </div>

          <div className="nav-section">
            <h3>Formularios Recibidos</h3>
            <button 
              className={activeSection === 'firearms' ? 'active' : ''}
              onClick={() => setActiveSection('firearms')}
            >
              <i className="fas fa-gun"></i>
              <span>Licencias de Armas</span>
              <span className="badge">12</span>
            </button>
            <button 
              className={activeSection === 'lost-weapons' ? 'active' : ''}
              onClick={() => setActiveSection('lost-weapons')}
            >
              <i className="fas fa-exclamation-triangle"></i>
              <span>Armas Perdidas/Robadas</span>
              <span className="badge">5</span>
            </button>
            <button 
              className={activeSection === 'reports' ? 'active' : ''}
              onClick={() => setActiveSection('reports')}
            >
              <i className="fas fa-file-alt"></i>
              <span>Denuncias</span>
              <span className="badge">8</span>
            </button>
            <button 
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={() => setActiveSection('contact')}
            >
              <i className="fas fa-envelope"></i>
              <span>Mensajes de Contacto</span>
              <span className="badge">15</span>
            </button>
          </div>

          <div className="nav-section">
            <h3>Administración</h3>
            <button 
              className={activeSection === 'users' ? 'active' : ''}
              onClick={() => setActiveSection('users')}
            >
              <i className="fas fa-users"></i>
              <span>Usuarios Registrados</span>
            </button>
            <button 
              className={activeSection === 'ranks' ? 'active' : ''}
              onClick={() => setActiveSection('ranks')}
            >
              <i className="fas fa-star"></i>
              <span>Asignación de Rangos</span>
            </button>
          </div>
        </nav>

        <div className="sidebar-footer">
          <button className="btn-logout">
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
    users: 'Usuarios Registrados',
    ranks: 'Asignación de Rangos'
  }
  return titles[section] || 'Dashboard'
}

export default IntranetLayout
