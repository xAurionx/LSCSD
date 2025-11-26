import { useState } from 'react'
import '../../styles/intranet/ContactSection.css'

function ContactSection() {
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const [messages, setMessages] = useState([
    {
      id: 1,
      name: 'Carlos Mendoza',
      email: 'cmendoza@email.com',
      phone: '555-0123',
      subject: 'Consulta sobre licencia de armas',
      message: 'Hola, quisiera saber qué documentos necesito para tramitar una licencia CCW. He vivido en Los Santos por 3 años y cumplo con todos los requisitos. ¿Cuánto tiempo tarda el proceso?',
      date: '2025-11-24 16:30',
      status: 'new',
      priority: 'medium'
    },
    {
      id: 2,
      name: 'Maria Rodriguez',
      email: 'mrodriguez@email.com',
      phone: '555-0456',
      subject: 'Reporte de accidente de tránsito',
      message: 'Necesito reportar un accidente que ocurrió en la intersección de Main St y 5th Ave. El otro conductor se dio a la fuga. Tengo fotos y el número de placa. ¿Pueden ayudarme?',
      date: '2025-11-24 14:15',
      status: 'in-progress',
      priority: 'high'
    },
    {
      id: 3,
      name: 'John Anderson',
      email: 'janderson@email.com',
      phone: '555-0789',
      subject: 'Solicitud de antecedentes penales',
      message: 'Buenos días, necesito obtener un certificado de antecedentes penales para un trámite de empleo. ¿Cuál es el procedimiento y cuánto cuesta?',
      date: '2025-11-24 10:45',
      status: 'resolved',
      priority: 'low'
    },
    {
      id: 4,
      name: 'Emily Chen',
      email: 'echen@email.com',
      phone: '555-1234',
      subject: 'Ruido excesivo en vecindario',
      message: 'Llevo varias noches sin poder dormir debido a una fiesta en la casa de al lado. La música está muy alta y hay mucho ruido. Ya he intentado hablar con los vecinos pero no hacen caso. ¿Qué puedo hacer?',
      date: '2025-11-23 23:30',
      status: 'new',
      priority: 'medium'
    },
    {
      id: 5,
      name: 'Robert Taylor',
      email: 'rtaylor@email.com',
      phone: '555-5678',
      subject: 'Vehículo abandonado en mi calle',
      message: 'Hay un vehículo abandonado frente a mi casa desde hace más de una semana. Parece estar descompuesto y está ocupando espacio de estacionamiento público. ¿Pueden remolcarlo?',
      date: '2025-11-23 18:20',
      status: 'in-progress',
      priority: 'low'
    },
    {
      id: 6,
      name: 'Sarah Williams',
      email: 'swilliams@email.com',
      phone: '555-9012',
      subject: '¡URGENTE! Violencia doméstica',
      message: 'Necesito ayuda urgente. Escucho gritos y golpes del apartamento vecino. Parece que alguien está en peligro. Por favor envíen ayuda inmediatamente. Es el apartamento 302.',
      date: '2025-11-23 15:10',
      status: 'resolved',
      priority: 'urgent'
    },
    {
      id: 7,
      name: 'David Martinez',
      email: 'dmartinez@email.com',
      phone: '555-3456',
      subject: 'Información sobre empleo en LSCSD',
      message: 'Estoy interesado en unirme al departamento de policía. Tengo experiencia militar y me gustaría saber sobre oportunidades de empleo, requisitos y proceso de selección.',
      date: '2025-11-23 12:00',
      status: 'new',
      priority: 'low'
    },
    {
      id: 8,
      name: 'Jennifer Lopez',
      email: 'jlopez@email.com',
      phone: '555-7890',
      subject: 'Robo en residencia',
      message: 'Entraron a robar a mi casa mientras estaba de vacaciones. Se llevaron joyas, electrónicos y documentos importantes. Ya tomé fotos de todo. ¿Cuándo pueden venir a tomar mi declaración?',
      date: '2025-11-22 20:45',
      status: 'in-progress',
      priority: 'high'
    },
    {
      id: 9,
      name: 'Michael Brown',
      email: 'mbrown@email.com',
      phone: '555-2345',
      subject: 'Felicitaciones al departamento',
      message: 'Quiero agradecer al oficial Johnson por su profesionalismo durante el incidente de tráfico del viernes pasado. Fue muy amable y resolvió la situación eficientemente. ¡Gran trabajo!',
      date: '2025-11-22 16:30',
      status: 'resolved',
      priority: 'low'
    },
    {
      id: 10,
      name: 'Lisa Davis',
      email: 'ldavis@email.com',
      phone: '555-6789',
      subject: 'Solicitud de patrullaje adicional',
      message: 'Hola, soy presidenta de la asociación de vecinos de Oak Street. Últimamente hemos notado un aumento en actividad sospechosa. ¿Podrían aumentar el patrullaje en nuestra área?',
      date: '2025-11-22 14:15',
      status: 'new',
      priority: 'medium'
    },
    {
      id: 11,
      name: 'Thomas Wilson',
      email: 'twilson@email.com',
      phone: '555-0147',
      subject: 'Estafa por internet',
      message: 'Fui víctima de una estafa en línea. Me pidieron información bancaria prometiendo un préstamo y ahora mi cuenta está vacía. Tengo todos los correos electrónicos como evidencia.',
      date: '2025-11-21 11:30',
      status: 'in-progress',
      priority: 'high'
    },
    {
      id: 12,
      name: 'Amanda Garcia',
      email: 'agarcia@email.com',
      phone: '555-2580',
      subject: 'Perro perdido - ayuda para buscarlo',
      message: 'He perdido a mi perro Golden Retriever llamado Max. Desapareció en el área del parque central. ¿Pueden ayudarme a buscarlo o si alguien lo reporta? Tiene collar azul con mi número.',
      date: '2025-11-21 09:00',
      status: 'resolved',
      priority: 'low'
    },
    {
      id: 13,
      name: 'Christopher Lee',
      email: 'clee@email.com',
      phone: '555-3691',
      subject: 'Vandalismo en propiedad comercial',
      message: 'Mi negocio fue vandalizado anoche. Pintaron grafitis en las paredes exteriores y rompieron dos ventanas. Tengo video de las cámaras de seguridad. ¿Necesito hacer una denuncia formal?',
      date: '2025-11-20 08:45',
      status: 'new',
      priority: 'medium'
    },
    {
      id: 14,
      name: 'Patricia Moore',
      email: 'pmoore@email.com',
      phone: '555-4702',
      subject: 'Consulta sobre orden de restricción',
      message: 'Necesito información sobre cómo obtener una orden de restricción contra mi ex pareja. He recibido amenazas y me siento insegura. ¿Cuál es el proceso y qué documentos necesito?',
      date: '2025-11-20 07:30',
      status: 'in-progress',
      priority: 'urgent'
    },
    {
      id: 15,
      name: 'Daniel Clark',
      email: 'dclark@email.com',
      phone: '555-5813',
      subject: 'Agradecimiento por servicio',
      message: 'Solo quería expresar mi gratitud por el excelente servicio que brinda el departamento. Me ayudaron a recuperar mi vehículo robado en tiempo récord. ¡Muchas gracias!',
      date: '2025-11-19 15:20',
      status: 'resolved',
      priority: 'low'
    }
  ])

  const filteredMessages = messages.filter(msg => {
    const matchesSearch = 
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || msg.status === filterStatus
    const matchesPriority = filterPriority === 'all' || msg.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleStatusChange = (messageId, newStatus) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, status: newStatus } : msg
    ))
    // Actualizar el mensaje seleccionado si es el que se está modificando
    if (selectedMessage?.id === messageId) {
      setSelectedMessage({ ...selectedMessage, status: newStatus })
    }
  }

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'urgent': return '#dc3545'
      case 'high': return '#fd7e14'
      case 'medium': return '#ffc107'
      case 'low': return '#28a745'
      default: return '#6c757d'
    }
  }

  const getPriorityText = (priority) => {
    switch(priority) {
      case 'urgent': return 'Urgente'
      case 'high': return 'Alta'
      case 'medium': return 'Media'
      case 'low': return 'Baja'
      default: return priority
    }
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'new': return 'Nuevo'
      case 'in-progress': return 'En Progreso'
      case 'resolved': return 'Resuelto'
      default: return status
    }
  }

  const newMessages = messages.filter(m => m.status === 'new').length
  const inProgressMessages = messages.filter(m => m.status === 'in-progress').length
  const resolvedMessages = messages.filter(m => m.status === 'resolved').length

  return (
    <div className="contact-section">
      {/* Header */}
      <div className="contact-header">
        <div className="header-info">
          <h2><i className="fas fa-envelope"></i> Mensajes de Contacto</h2>
          <p>Gestiona todos los mensajes recibidos a través del formulario de contacto</p>
        </div>
        <div className="header-stats">
          <div className="stat-box new-stat">
            <span className="stat-value">{newMessages}</span>
            <span className="stat-label">Nuevos</span>
          </div>
          <div className="stat-box progress-stat">
            <span className="stat-value">{inProgressMessages}</span>
            <span className="stat-label">En Progreso</span>
          </div>
          <div className="stat-box resolved-stat">
            <span className="stat-value">{resolvedMessages}</span>
            <span className="stat-label">Resueltos</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text"
            placeholder="Buscar por nombre, email o asunto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todos los Estados</option>
            <option value="new">Nuevos</option>
            <option value="in-progress">En Progreso</option>
            <option value="resolved">Resueltos</option>
          </select>
          <select 
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todas las Prioridades</option>
            <option value="urgent">Urgente</option>
            <option value="high">Alta</option>
            <option value="medium">Media</option>
            <option value="low">Baja</option>
          </select>
        </div>
      </div>

      {/* Messages List */}
      <div className="messages-container">
        <div className="messages-list">
          {filteredMessages.map(msg => (
            <div 
              key={msg.id} 
              className={`message-item ${selectedMessage?.id === msg.id ? 'selected' : ''}`}
              onClick={() => setSelectedMessage(msg)}
            >
              <div className="message-item-header">
                <div className="sender-info">
                  <span className="sender-name">{msg.name}</span>
                  <span className="sender-email">{msg.email}</span>
                </div>
                <span 
                  className="priority-badge" 
                  style={{ 
                    backgroundColor: `${getPriorityColor(msg.priority)}20`,
                    color: getPriorityColor(msg.priority),
                    borderColor: getPriorityColor(msg.priority)
                  }}
                >
                  {getPriorityText(msg.priority)}
                </span>
              </div>
              <div className="message-subject">{msg.subject}</div>
              <div className="message-preview">{msg.message.substring(0, 100)}...</div>
              <div className="message-meta">
                <span className="message-date">
                  <i className="fas fa-clock"></i> {msg.date}
                </span>
                <span className={`status-badge status-${msg.status}`}>
                  {getStatusText(msg.status)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Message Detail */}
        {selectedMessage ? (
          <div className="message-detail">
            <div className="detail-header">
              <div className="detail-title">
                <h3>{selectedMessage.subject}</h3>
                <span 
                  className="priority-badge-large" 
                  style={{ 
                    backgroundColor: `${getPriorityColor(selectedMessage.priority)}20`,
                    color: getPriorityColor(selectedMessage.priority),
                    borderColor: getPriorityColor(selectedMessage.priority)
                  }}
                >
                  <i className="fas fa-exclamation-circle"></i> {getPriorityText(selectedMessage.priority)}
                </span>
              </div>
              <button className="btn-close-detail" onClick={() => setSelectedMessage(null)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="detail-sender">
              <div className="sender-avatar">
                <i className="fas fa-user"></i>
              </div>
              <div className="sender-details">
                <h4>{selectedMessage.name}</h4>
                <p><i className="fas fa-envelope"></i> {selectedMessage.email}</p>
                <p><i className="fas fa-phone"></i> {selectedMessage.phone}</p>
                <p><i className="fas fa-calendar"></i> {selectedMessage.date}</p>
              </div>
            </div>

            <div className="detail-body">
              <h4>Mensaje:</h4>
              <p>{selectedMessage.message}</p>
            </div>

            <div className="detail-actions">
              <h4>Cambiar Estado:</h4>
              <div className="status-buttons">
                <button 
                  className={`btn-status ${selectedMessage.status === 'new' ? 'active' : ''}`}
                  onClick={() => handleStatusChange(selectedMessage.id, 'new')}
                >
                  <i className="fas fa-star"></i> Nuevo
                </button>
                <button 
                  className={`btn-status ${selectedMessage.status === 'in-progress' ? 'active' : ''}`}
                  onClick={() => handleStatusChange(selectedMessage.id, 'in-progress')}
                >
                  <i className="fas fa-spinner"></i> En Progreso
                </button>
                <button 
                  className={`btn-status ${selectedMessage.status === 'resolved' ? 'active' : ''}`}
                  onClick={() => handleStatusChange(selectedMessage.id, 'resolved')}
                >
                  <i className="fas fa-check-circle"></i> Resuelto
                </button>
              </div>

              <div className="action-buttons">
                <button className="btn-reply">
                  <i className="fas fa-reply"></i> Responder
                </button>
                <button className="btn-archive">
                  <i className="fas fa-archive"></i> Archivar
                </button>
                <button className="btn-delete">
                  <i className="fas fa-trash"></i> Eliminar
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="no-message-selected">
            <i className="fas fa-envelope-open"></i>
            <p>Selecciona un mensaje para ver los detalles</p>
          </div>
        )}
      </div>

      {filteredMessages.length === 0 && (
        <div className="no-results">
          <i className="fas fa-search"></i>
          <p>No se encontraron mensajes con los filtros seleccionados</p>
        </div>
      )}
    </div>
  )
}

export default ContactSection
