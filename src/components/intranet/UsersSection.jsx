import { useState, useEffect } from 'react'
import { usersAPI } from '../../services/api'
import '../../styles/intranet/UsersSection.css'

function UsersSection() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [filterRank, setFilterRank] = useState('all')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Cargar usuarios desde el backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        const data = await usersAPI.getAll()
        setUsers(data)
        setError(null)
      } catch (err) {
        console.error('Error loading users:', err)
        setError('Error al cargar los usuarios')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const departments = ['all', 'Patrol', 'Traffic', 'Investigations', 'Administration', 'K9 Unit', 'SWAT', 'Criminal Investigation Division']
  const ranks = ['all', 'Deputy', 'Senior Deputy', 'Corporal', 'Sergeant', 'Lieutenant', 'Captain', 'Commander', 'Sheriff', 'Detective']

  // Mapear usuarios del backend al formato del frontend
  const mappedUsers = users.map(user => ({
    id: user.id,
    name: user.discordUsername || 'Usuario',
    discordId: user.discordId,
    email: user.discordEmail || 'N/A',
    rank: user.rank || 'N/A',
    department: user.department || 'N/A',
    status: 'active', // Por ahora todos activos
    joinDate: user.createdAt ? new Date(user.createdAt).toISOString().split('T')[0] : 'N/A',
    lastLogin: user.updatedAt ? new Date(user.updatedAt).toLocaleString('es-ES') : 'N/A',
    avatar: user.discordAvatar ? `https://cdn.discordapp.com/avatars/${user.discordId}/${user.discordAvatar}.png` : 'https://via.placeholder.com/60',
    badgeNumber: user.badgeNumber || 'N/A',
    applicationRoles: user.applicationRoles || []
  }))

  const filteredUsers = mappedUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.discordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = filterDepartment === 'all' || user.department === filterDepartment
    const matchesRank = filterRank === 'all' || user.rank === filterRank
    return matchesSearch && matchesDepartment && matchesRank
  })

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#28a745'
      case 'inactive': return '#ffc107'
      case 'suspended': return '#dc3545'
      default: return '#6c757d'
    }
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'active': return 'Activo'
      case 'inactive': return 'Inactivo'
      case 'suspended': return 'Suspendido'
      default: return status
    }
  }

  const activeUsers = mappedUsers.filter(u => u.status === 'active').length
  const inactiveUsers = mappedUsers.filter(u => u.status === 'inactive').length
  const suspendedUsers = mappedUsers.filter(u => u.status === 'suspended').length

  if (loading) {
    return (
      <div className="users-section">
        <div className="loading-container">
          <i className="fas fa-spinner fa-spin fa-3x"></i>
          <p>Cargando usuarios...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="users-section">
        <div className="error-container">
          <i className="fas fa-exclamation-triangle fa-3x"></i>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="btn-retry">
            <i className="fas fa-redo"></i> Reintentar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="users-section">
      {/* Header con estadísticas */}
      <div className="users-header">
        <div className="header-info">
          <h2><i className="fas fa-users"></i> Gestión de Usuarios</h2>
          <p>Administra todos los usuarios registrados en el sistema</p>
        </div>
        <div className="header-stats">
          <div className="stat-box">
            <span className="stat-value">{mappedUsers.length}</span>
            <span className="stat-label">Total Usuarios</span>
          </div>
          <div className="stat-box active-stat">
            <span className="stat-value">{activeUsers}</span>
            <span className="stat-label">Activos</span>
          </div>
          <div className="stat-box inactive-stat">
            <span className="stat-value">{inactiveUsers}</span>
            <span className="stat-label">Inactivos</span>
          </div>
          <div className="stat-box suspended-stat">
            <span className="stat-value">{suspendedUsers}</span>
            <span className="stat-label">Suspendidos</span>
          </div>
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="filters-section">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text"
            placeholder="Buscar por nombre, Discord ID o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <select 
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todos los Departamentos</option>
            {departments.filter(d => d !== 'all').map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
          <select 
            value={filterRank}
            onChange={(e) => setFilterRank(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todos los Rangos</option>
            {ranks.filter(r => r !== 'all').map(rank => (
              <option key={rank} value={rank}>{rank}</option>
            ))}
          </select>
          <button className="btn-add-user">
            <i className="fas fa-user-plus"></i> Agregar Usuario
          </button>
        </div>
      </div>

      {/* Grid de usuarios */}
      <div className="users-grid">
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-card-header">
              <img src={user.avatar} alt={user.name} className="user-card-avatar" />
              <span 
                className="status-indicator" 
                style={{ backgroundColor: getStatusColor(user.status) }}
                title={getStatusText(user.status)}
              ></span>
            </div>
            
            <div className="user-card-body">
              <h3 className="user-card-name">{user.name}</h3>
              <p className="user-card-discord">{user.discordId}</p>
              <p className="user-card-email">{user.email}</p>
              
              <div className="user-card-info">
                <div className="info-item">
                  <i className="fas fa-star"></i>
                  <span>{user.rank}</span>
                </div>
                <div className="info-item">
                  <i className="fas fa-building"></i>
                  <span>{user.department}</span>
                </div>
              </div>

              <div className="user-card-dates">
                <div className="date-item">
                  <i className="fas fa-calendar"></i>
                  <span>Ingreso: {user.joinDate}</span>
                </div>
                <div className="date-item">
                  <i className="fas fa-clock"></i>
                  <span>Último: {user.lastLogin}</span>
                </div>
              </div>
            </div>

            <div className="user-card-footer">
              <button className="btn-user-action" title="Ver perfil">
                <i className="fas fa-eye"></i>
              </button>
              <button className="btn-user-action" title="Editar">
                <i className="fas fa-edit"></i>
              </button>
              <button className="btn-user-action danger" title="Suspender">
                <i className="fas fa-ban"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="no-results">
          <i className="fas fa-search"></i>
          <p>No se encontraron usuarios con los filtros seleccionados</p>
        </div>
      )}
    </div>
  )
}

export default UsersSection
