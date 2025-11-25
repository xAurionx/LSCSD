import { useState } from 'react'
import '../../styles/intranet/RanksSection.css'

function RanksSection() {
  const [selectedUser, setSelectedUser] = useState(null)
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [selectedRank, setSelectedRank] = useState('')
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Michael Torres',
      discordId: 'Torres#1234',
      currentRank: 'Deputy',
      department: 'Patrol',
      joinDate: '2024-08-15',
      avatar: 'https://via.placeholder.com/50'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      discordId: 'SJohnson#5678',
      currentRank: 'Senior Deputy',
      department: 'Investigations',
      joinDate: '2024-06-20',
      avatar: 'https://via.placeholder.com/50'
    },
    {
      id: 3,
      name: 'David Martinez',
      discordId: 'DMartinez#9012',
      currentRank: 'Corporal',
      department: 'Patrol',
      joinDate: '2024-03-10',
      avatar: 'https://via.placeholder.com/50'
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      discordId: 'ERodriguez#3456',
      currentRank: 'Deputy',
      department: 'Traffic',
      joinDate: '2024-09-05',
      avatar: 'https://via.placeholder.com/50'
    },
    {
      id: 5,
      name: 'James Wilson',
      discordId: 'JWilson#7890',
      currentRank: 'Sergeant',
      department: 'Patrol',
      joinDate: '2024-01-12',
      avatar: 'https://via.placeholder.com/50'
    },
    {
      id: 6,
      name: 'Lisa Anderson',
      discordId: 'LAnderson#2345',
      currentRank: 'Deputy',
      department: 'Investigations',
      joinDate: '2024-10-18',
      avatar: 'https://via.placeholder.com/50'
    },
    {
      id: 7,
      name: 'Robert Brown',
      discordId: 'RBrown#6789',
      currentRank: 'Lieutenant',
      department: 'Administration',
      joinDate: '2023-11-05',
      avatar: 'https://via.placeholder.com/50'
    },
    {
      id: 8,
      name: 'Jennifer Lee',
      discordId: 'JLee#0123',
      currentRank: 'Senior Deputy',
      department: 'Traffic',
      joinDate: '2024-07-22',
      avatar: 'https://via.placeholder.com/50'
    }
  ])

  const ranks = [
    { id: 'deputy', name: 'Deputy', level: 1, color: '#6c757d' },
    { id: 'senior-deputy', name: 'Senior Deputy', level: 2, color: '#17a2b8' },
    { id: 'corporal', name: 'Corporal', level: 3, color: '#ffc107' },
    { id: 'sergeant', name: 'Sergeant', level: 4, color: '#fd7e14' },
    { id: 'lieutenant', name: 'Lieutenant', level: 5, color: '#dc3545' },
    { id: 'captain', name: 'Captain', level: 6, color: '#e83e8c' },
    { id: 'commander', name: 'Commander', level: 7, color: '#6f42c1' },
    { id: 'assistant-sheriff', name: 'Assistant Sheriff', level: 8, color: '#007bff' },
    { id: 'sheriff', name: 'Sheriff', level: 9, color: '#FFD700' }
  ]

  const departments = ['Patrol', 'Traffic', 'Investigations', 'Administration', 'K9 Unit', 'SWAT']

  const handleAssignRank = (user) => {
    setSelectedUser(user)
    setSelectedRank(user.currentRank)
    setShowAssignModal(true)
  }

  const handleSaveRank = () => {
    if (selectedUser && selectedRank) {
      setUsers(users.map(user => 
        user.id === selectedUser.id 
          ? { ...user, currentRank: selectedRank }
          : user
      ))
      setShowAssignModal(false)
      setSelectedUser(null)
      setSelectedRank('')
    }
  }

  const handleCloseModal = () => {
    setShowAssignModal(false)
    setSelectedUser(null)
    setSelectedRank('')
  }

  const getRankColor = (rankName) => {
    const rank = ranks.find(r => r.name === rankName)
    return rank ? rank.color : '#6c757d'
  }

  return (
    <div className="ranks-section">
      <div className="section-header">
        <div className="header-info">
          <h2><i className="fas fa-star"></i> Gestión de Rangos</h2>
          <p>Administra los rangos de todos los miembros del departamento</p>
        </div>
        <div className="header-stats">
          <div className="stat-box">
            <span className="stat-value">{users.length}</span>
            <span className="stat-label">Total Usuarios</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{departments.length}</span>
            <span className="stat-label">Departamentos</span>
          </div>
        </div>
      </div>

      <div className="ranks-legend">
        <h3>Rangos Disponibles</h3>
        <div className="ranks-grid">
          {ranks.map((rank) => (
            <div key={rank.id} className="rank-badge-item" style={{ borderLeftColor: rank.color }}>
              <div className="rank-level" style={{ backgroundColor: rank.color }}>
                {rank.level}
              </div>
              <span className="rank-name">{rank.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Discord ID</th>
              <th>Rango Actual</th>
              <th>Departamento</th>
              <th>Fecha de Ingreso</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-cell">
                    <img src={user.avatar} alt={user.name} className="user-avatar" />
                    <span className="user-name">{user.name}</span>
                  </div>
                </td>
                <td className="discord-id">{user.discordId}</td>
                <td>
                  <span 
                    className="rank-badge" 
                    style={{ 
                      backgroundColor: `${getRankColor(user.currentRank)}20`,
                      color: getRankColor(user.currentRank),
                      borderColor: getRankColor(user.currentRank)
                    }}
                  >
                    {user.currentRank}
                  </span>
                </td>
                <td className="department">{user.department}</td>
                <td className="join-date">{user.joinDate}</td>
                <td>
                  <button 
                    className="btn-assign-rank"
                    onClick={() => handleAssignRank(user)}
                  >
                    <i className="fas fa-edit"></i> Asignar Rango
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de Asignación de Rango */}
      {showAssignModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><i className="fas fa-star"></i> Asignar Rango</h3>
              <button className="btn-close-modal" onClick={handleCloseModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="user-info-modal">
                <img src={selectedUser?.avatar} alt={selectedUser?.name} className="user-avatar-large" />
                <div className="user-details">
                  <h4>{selectedUser?.name}</h4>
                  <p>{selectedUser?.discordId}</p>
                  <p className="current-info">
                    Rango actual: <span style={{ color: getRankColor(selectedUser?.currentRank) }}>
                      {selectedUser?.currentRank}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rank-selection">
                <label>Selecciona el nuevo rango:</label>
                <div className="ranks-options">
                  {ranks.map((rank) => (
                    <div 
                      key={rank.id}
                      className={`rank-option ${selectedRank === rank.name ? 'selected' : ''}`}
                      onClick={() => setSelectedRank(rank.name)}
                      style={{ borderColor: selectedRank === rank.name ? rank.color : '#2c3e50' }}
                    >
                      <div className="rank-option-level" style={{ backgroundColor: rank.color }}>
                        {rank.level}
                      </div>
                      <div className="rank-option-info">
                        <span className="rank-option-name" style={{ color: selectedRank === rank.name ? rank.color : '#a0a0a0' }}>
                          {rank.name}
                        </span>
                      </div>
                      {selectedRank === rank.name && (
                        <i className="fas fa-check-circle" style={{ color: rank.color }}></i>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={handleCloseModal}>
                Cancelar
              </button>
              <button 
                className="btn-save" 
                onClick={handleSaveRank}
                disabled={!selectedRank || selectedRank === selectedUser?.currentRank}
              >
                <i className="fas fa-check"></i> Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RanksSection
