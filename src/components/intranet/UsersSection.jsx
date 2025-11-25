import { useState } from 'react'
import '../../styles/intranet/UsersSection.css'

function UsersSection() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [filterRank, setFilterRank] = useState('all')

  const [users] = useState([
    {
      id: 1,
      name: 'Michael Torres',
      discordId: 'Torres#1234',
      email: 'mtorres@lscsd.gov',
      rank: 'Deputy',
      department: 'Patrol',
      status: 'active',
      joinDate: '2024-08-15',
      lastLogin: '2025-11-24 14:30',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      discordId: 'SJohnson#5678',
      email: 'sjohnson@lscsd.gov',
      rank: 'Senior Deputy',
      department: 'Investigations',
      status: 'active',
      joinDate: '2024-06-20',
      lastLogin: '2025-11-24 16:45',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 3,
      name: 'David Martinez',
      discordId: 'DMartinez#9012',
      email: 'dmartinez@lscsd.gov',
      rank: 'Corporal',
      department: 'Patrol',
      status: 'active',
      joinDate: '2024-03-10',
      lastLogin: '2025-11-24 18:20',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      discordId: 'ERodriguez#3456',
      email: 'erodriguez@lscsd.gov',
      rank: 'Deputy',
      department: 'Traffic',
      status: 'active',
      joinDate: '2024-09-05',
      lastLogin: '2025-11-24 12:15',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 5,
      name: 'James Wilson',
      discordId: 'JWilson#7890',
      email: 'jwilson@lscsd.gov',
      rank: 'Sergeant',
      department: 'Patrol',
      status: 'active',
      joinDate: '2024-01-12',
      lastLogin: '2025-11-24 10:00',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 6,
      name: 'Lisa Anderson',
      discordId: 'LAnderson#2345',
      email: 'landerson@lscsd.gov',
      rank: 'Deputy',
      department: 'Investigations',
      status: 'inactive',
      joinDate: '2024-10-18',
      lastLogin: '2025-11-15 09:30',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 7,
      name: 'Robert Brown',
      discordId: 'RBrown#6789',
      email: 'rbrown@lscsd.gov',
      rank: 'Lieutenant',
      department: 'Administration',
      status: 'active',
      joinDate: '2023-11-05',
      lastLogin: '2025-11-24 17:00',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 8,
      name: 'Jennifer Lee',
      discordId: 'JLee#0123',
      email: 'jlee@lscsd.gov',
      rank: 'Senior Deputy',
      department: 'Traffic',
      status: 'active',
      joinDate: '2024-07-22',
      lastLogin: '2025-11-24 15:45',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 9,
      name: 'Christopher Davis',
      discordId: 'CDavis#4567',
      email: 'cdavis@lscsd.gov',
      rank: 'Captain',
      department: 'Patrol',
      status: 'active',
      joinDate: '2023-08-30',
      lastLogin: '2025-11-24 13:20',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 10,
      name: 'Amanda Garcia',
      discordId: 'AGarcia#8901',
      email: 'agarcia@lscsd.gov',
      rank: 'Deputy',
      department: 'K9 Unit',
      status: 'active',
      joinDate: '2024-11-01',
      lastLogin: '2025-11-24 11:30',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 11,
      name: 'Daniel Clark',
      discordId: 'DClark#2468',
      email: 'dclark@lscsd.gov',
      rank: 'Corporal',
      department: 'SWAT',
      status: 'active',
      joinDate: '2024-04-15',
      lastLogin: '2025-11-24 19:10',
      avatar: 'https://via.placeholder.com/60'
    },
    {
      id: 12,
      name: 'Patricia Moore',
      discordId: 'PMoore#1357',
      email: 'pmoore@lscsd.gov',
      rank: 'Sergeant',
      department: 'Investigations',
      status: 'suspended',
      joinDate: '2024-02-28',
      lastLogin: '2025-11-10 08:45',
      avatar: 'https://via.placeholder.com/60'
    }
  ])

  const departments = ['all', 'Patrol', 'Traffic', 'Investigations', 'Administration', 'K9 Unit', 'SWAT']
  const ranks = ['all', 'Deputy', 'Senior Deputy', 'Corporal', 'Sergeant', 'Lieutenant', 'Captain', 'Commander', 'Sheriff']

  const filteredUsers = users.filter(user => {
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

  const activeUsers = users.filter(u => u.status === 'active').length
  const inactiveUsers = users.filter(u => u.status === 'inactive').length
  const suspendedUsers = users.filter(u => u.status === 'suspended').length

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
            <span className="stat-value">{users.length}</span>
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
