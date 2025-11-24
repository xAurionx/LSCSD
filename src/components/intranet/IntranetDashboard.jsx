import '../../styles/intranet/IntranetDashboard.css'

function IntranetDashboard() {
  const stats = [
    {
      icon: 'fas fa-gun',
      title: 'Licencias de Armas',
      count: 12,
      color: '#00a8e8',
      pending: 'Pendientes de revisión'
    },
    {
      icon: 'fas fa-exclamation-triangle',
      title: 'Armas Perdidas/Robadas',
      count: 5,
      color: '#dc3545',
      pending: 'Reportes nuevos'
    },
    {
      icon: 'fas fa-file-alt',
      title: 'Denuncias',
      count: 8,
      color: '#ffc107',
      pending: 'Sin revisar'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Mensajes de Contacto',
      count: 15,
      color: '#28a745',
      pending: 'Sin responder'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'firearms',
      user: 'Michael Torres',
      action: 'Solicitud de Licencia CCW',
      time: 'Hace 15 minutos',
      status: 'pending'
    },
    {
      id: 2,
      type: 'lost-weapon',
      user: 'Sarah Johnson',
      action: 'Reporte de arma robada',
      time: 'Hace 1 hora',
      status: 'new'
    },
    {
      id: 3,
      type: 'report',
      user: 'David Martinez',
      action: 'Denuncia de robo',
      time: 'Hace 2 horas',
      status: 'pending'
    },
    {
      id: 4,
      type: 'contact',
      user: 'Emily Rodriguez',
      action: 'Consulta sobre licencias',
      time: 'Hace 3 horas',
      status: 'pending'
    },
    {
      id: 5,
      type: 'user',
      user: 'James Wilson',
      action: 'Nuevo registro de usuario',
      time: 'Hace 5 horas',
      status: 'new'
    }
  ]

  const quickActions = [
    {
      icon: 'fas fa-user-plus',
      title: 'Agregar Usuario',
      description: 'Registrar nuevo usuario en el sistema'
    },
    {
      icon: 'fas fa-star',
      title: 'Asignar Rango',
      description: 'Modificar rangos de usuarios existentes'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Ver Reportes',
      description: 'Estadísticas y análisis del sistema'
    },
    {
      icon: 'fas fa-cog',
      title: 'Configuración',
      description: 'Ajustes del sistema y permisos'
    }
  ]

  return (
    <div className="dashboard">
      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderLeftColor: stat.color }}>
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              <i className={stat.icon}></i>
            </div>
            <div className="stat-info">
              <h3>{stat.title}</h3>
              <div className="stat-count">{stat.count}</div>
              <p className="stat-pending">{stat.pending}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        {/* Recent Activity */}
        <div className="activity-section">
          <div className="section-header">
            <h2><i className="fas fa-clock"></i> Actividad Reciente</h2>
            <button className="btn-view-all">Ver todo</button>
          </div>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {activity.type === 'firearms' && <i className="fas fa-gun"></i>}
                  {activity.type === 'lost-weapon' && <i className="fas fa-exclamation-triangle"></i>}
                  {activity.type === 'report' && <i className="fas fa-file-alt"></i>}
                  {activity.type === 'contact' && <i className="fas fa-envelope"></i>}
                  {activity.type === 'user' && <i className="fas fa-user"></i>}
                </div>
                <div className="activity-details">
                  <div className="activity-user">{activity.user}</div>
                  <div className="activity-action">{activity.action}</div>
                  <div className="activity-time">{activity.time}</div>
                </div>
                <div className="activity-status">
                  <span className={`status-badge ${activity.status}`}>
                    {activity.status === 'new' ? 'Nuevo' : 'Pendiente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-section">
          <div className="section-header">
            <h2><i className="fas fa-bolt"></i> Acciones Rápidas</h2>
          </div>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <div key={index} className="quick-action-card">
                <div className="quick-action-icon">
                  <i className={action.icon}></i>
                </div>
                <h3>{action.title}</h3>
                <p>{action.description}</p>
                <button className="btn-quick-action">
                  Ejecutar <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default IntranetDashboard
