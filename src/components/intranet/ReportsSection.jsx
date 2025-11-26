import { useState } from 'react'
import '../../styles/intranet/ReportsSection.css'

function ReportsSection() {
  const [selectedReport, setSelectedReport] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCrime, setFilterCrime] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const [reports, setReports] = useState([
    {
      id: 1,
      reportNumber: 'DN-2025-001234',
      reporterName: 'María González',
      reporterContact: 'mgonzalez@email.com',
      reporterPhone: '555-0123',
      crimeType: 'robbery',
      title: 'Robo a mano armada en tienda de conveniencia',
      description: 'Dos sujetos encapuchados ingresaron a la tienda 24/7 en Main Street aproximadamente a las 22:30. Uno de ellos portaba un arma de fuego y amenazó al cajero. Se llevaron aproximadamente $2,500 en efectivo y productos. Tengo grabaciones de las cámaras de seguridad.',
      location: 'Main Street #456, Los Santos',
      date: '2025-11-25 08:30',
      incidentDate: '2025-11-24 22:30',
      status: 'new',
      severity: 'high',
      assignedTo: null
    },
    {
      id: 2,
      reportNumber: 'DN-2025-001235',
      reporterName: 'Carlos Ramírez',
      reporterContact: 'cramirez@email.com',
      reporterPhone: '555-0456',
      crimeType: 'assault',
      title: 'Agresión física en bar',
      description: 'Fui agredido físicamente por un grupo de personas en el bar "El Rincón" alrededor de la 1:00 AM. Recibí golpes en la cara y costillas. Tengo testigos y busqué atención médica. Tengo fotos de las lesiones y reporte médico.',
      location: 'Bar El Rincón, 5th Avenue #789',
      date: '2025-11-25 06:15',
      incidentDate: '2025-11-25 01:00',
      status: 'in-progress',
      severity: 'high',
      assignedTo: 'Detective Martinez'
    },
    {
      id: 3,
      reportNumber: 'DN-2025-001236',
      reporterName: 'Ana López',
      reporterContact: 'alopez@email.com',
      reporterPhone: '555-0789',
      crimeType: 'vandalism',
      title: 'Vandalismo en propiedad privada',
      description: 'Durante la noche del sábado, desconocidos pintaron grafitis obscenos en la fachada de mi casa y rayaron mi vehículo. Los daños se estiman en $3,000. Mis vecinos reportan haber visto un vehículo sospechoso.',
      location: 'Oak Street #234',
      date: '2025-11-24 20:00',
      incidentDate: '2025-11-23 23:00',
      status: 'resolved',
      severity: 'medium',
      assignedTo: 'Officer Johnson'
    },
    {
      id: 4,
      reportNumber: 'DN-2025-001237',
      reporterName: 'Roberto Torres',
      reporterContact: 'rtorres@email.com',
      reporterPhone: '555-1234',
      crimeType: 'theft',
      title: 'Robo de vehículo',
      description: 'Mi vehículo Honda Civic color azul, placas ABC-1234, fue robado del estacionamiento de mi edificio. Lo dejé estacionado a las 7 PM y a las 7 AM ya no estaba. Tengo seguro y documentos del vehículo.',
      location: 'Parking Edificio Sunset, Sunset Boulevard',
      date: '2025-11-24 16:45',
      incidentDate: '2025-11-24 07:00',
      status: 'in-progress',
      severity: 'high',
      assignedTo: 'Detective Brown'
    },
    {
      id: 5,
      reportNumber: 'DN-2025-001238',
      reporterName: 'Laura Mendoza',
      reporterContact: 'lmendoza@email.com',
      reporterPhone: '555-5678',
      crimeType: 'fraud',
      title: 'Fraude bancario y robo de identidad',
      description: 'Descubrí transacciones no autorizadas en mi cuenta bancaria por un total de $8,500. Alguien está usando mi información personal para abrir cuentas. He contactado al banco pero necesito ayuda legal. Tengo todos los estados de cuenta.',
      location: 'Online/Digital',
      date: '2025-11-24 14:20',
      incidentDate: '2025-11-20 00:00',
      status: 'in-progress',
      severity: 'high',
      assignedTo: 'Detective Wilson'
    },
    {
      id: 6,
      reportNumber: 'DN-2025-001239',
      reporterName: 'Miguel Ángel Ruiz',
      reporterContact: 'maruiz@email.com',
      reporterPhone: '555-9012',
      crimeType: 'domestic-violence',
      title: 'Violencia doméstica',
      description: 'Mi pareja me ha estado agrediendo física y verbalmente. Ayer escaló y me golpeó dejándome moretones visibles. Temo por mi seguridad y la de mis hijos. Necesito ayuda urgente y una orden de protección.',
      location: 'Dirección confidencial',
      date: '2025-11-24 11:30',
      incidentDate: '2025-11-23 20:00',
      status: 'resolved',
      severity: 'urgent',
      assignedTo: 'Detective Garcia'
    },
    {
      id: 7,
      reportNumber: 'DN-2025-001240',
      reporterName: 'Pedro Sánchez',
      reporterContact: 'psanchez@email.com',
      reporterPhone: '555-3456',
      crimeType: 'burglary',
      title: 'Allanamiento de morada',
      description: 'Entraron a mi casa mientras estaba trabajando. Forzaron la puerta trasera. Se llevaron TV, laptop, joyas y efectivo. Total estimado $12,000. La casa quedó desordenada. Vecinos vieron una camioneta blanca sospechosa.',
      location: 'Maple Avenue #567',
      date: '2025-11-23 18:45',
      incidentDate: '2025-11-23 13:00',
      status: 'in-progress',
      severity: 'high',
      assignedTo: 'Detective Smith'
    },
    {
      id: 8,
      reportNumber: 'DN-2025-001241',
      reporterName: 'Carmen Jiménez',
      reporterContact: 'cjimenez@email.com',
      reporterPhone: '555-7890',
      crimeType: 'drug-activity',
      title: 'Actividad de narcotráfico en el vecindario',
      description: 'He observado actividad sospechosa en la casa del 890 de Pine Street. Tráfico constante de personas a todas horas, especialmente de noche. Autos que llegan y se van en minutos. Creo que están vendiendo drogas. Temo represalias.',
      location: 'Pine Street #890 (casa vecina)',
      date: '2025-11-23 15:00',
      incidentDate: '2025-11-01 00:00',
      status: 'new',
      severity: 'high',
      assignedTo: null
    },
    {
      id: 9,
      reportNumber: 'DN-2025-001242',
      reporterName: 'Jorge Castro',
      reporterContact: 'jcastro@email.com',
      reporterPhone: '555-2345',
      crimeType: 'harassment',
      title: 'Acoso y amenazas',
      description: 'Un ex compañero de trabajo me está acosando. Me envía mensajes amenazantes constantemente, aparece en lugares donde estoy, y me ha seguido a casa. Tengo capturas de pantalla de todos los mensajes y estoy muy asustado.',
      location: 'Múltiples ubicaciones',
      date: '2025-11-23 12:30',
      incidentDate: '2025-11-15 00:00',
      status: 'in-progress',
      severity: 'medium',
      assignedTo: 'Officer Davis'
    },
    {
      id: 10,
      reportNumber: 'DN-2025-001243',
      reporterName: 'Isabel Morales',
      reporterContact: 'imorales@email.com',
      reporterPhone: '555-6789',
      crimeType: 'cybercrime',
      title: 'Extorsión digital y ciberbullying',
      description: 'Alguien hackeó mis redes sociales y está publicando información privada y fotos íntimas. Me están extorsionando pidiendo $5,000 para no seguir publicando contenido. Tengo capturas de las amenazas.',
      location: 'Online/Digital',
      date: '2025-11-23 09:15',
      incidentDate: '2025-11-22 18:00',
      status: 'new',
      severity: 'urgent',
      assignedTo: null
    },
    {
      id: 11,
      reportNumber: 'DN-2025-001244',
      reporterName: 'Fernando Vega',
      reporterContact: 'fvega@email.com',
      reporterPhone: '555-0147',
      crimeType: 'assault',
      title: 'Intento de secuestro',
      description: 'Mientras caminaba con mi hija de 8 años, un vehículo se detuvo y un hombre intentó persuadirla de subir. Logré alejarla pero el sujeto huyó. Tengo descripción del vehículo y del sospechoso. Mi hija está traumatizada.',
      location: 'Park Avenue cerca de la escuela',
      date: '2025-11-22 17:30',
      incidentDate: '2025-11-22 15:45',
      status: 'in-progress',
      severity: 'urgent',
      assignedTo: 'Detective Rodriguez'
    },
    {
      id: 12,
      reportNumber: 'DN-2025-001245',
      reporterName: 'Patricia Herrera',
      reporterContact: 'pherrera@email.com',
      reporterPhone: '555-2580',
      crimeType: 'vandalism',
      title: 'Daños a propiedad comercial',
      description: 'Mi restaurante fue vandalizado durante el fin de semana. Rompieron todas las ventanas y pintaron amenazas en las paredes. Esto parece relacionado con mi negativa a pagar "protección" a un grupo local.',
      location: 'Restaurante La Esquina, 12th Street',
      date: '2025-11-22 14:00',
      incidentDate: '2025-11-21 23:00',
      status: 'resolved',
      severity: 'high',
      assignedTo: 'Detective Lee'
    },
    {
      id: 13,
      reportNumber: 'DN-2025-001246',
      reporterName: 'Antonio Delgado',
      reporterContact: 'adelgado@email.com',
      reporterPhone: '555-3691',
      crimeType: 'theft',
      title: 'Robo de bicicleta',
      description: 'Mi bicicleta de montaña valuada en $1,200 fue robada del rack de bicicletas afuera del gimnasio. Tenía candado pero lo cortaron. Tengo fotos de la bicicleta y número de serie.',
      location: 'Gimnasio FitZone, Ocean Drive',
      date: '2025-11-22 10:30',
      incidentDate: '2025-11-21 19:00',
      status: 'new',
      severity: 'low',
      assignedTo: null
    },
    {
      id: 14,
      reportNumber: 'DN-2025-001247',
      reporterName: 'Sofía Ramírez',
      reporterContact: 'sramirez@email.com',
      reporterPhone: '555-4702',
      crimeType: 'fraud',
      title: 'Estafa inmobiliaria',
      description: 'Pagué $15,000 de depósito por un apartamento que nunca existió. El "agente" desapareció con mi dinero. Tengo contrato falso y registros de transferencias. Investigué y hay más víctimas.',
      location: 'Ubicación ficticia: Palm Towers',
      date: '2025-11-21 16:20',
      incidentDate: '2025-11-18 00:00',
      status: 'in-progress',
      severity: 'high',
      assignedTo: 'Detective Chen'
    },
    {
      id: 15,
      reportNumber: 'DN-2025-001248',
      reporterName: 'Ricardo Flores',
      reporterContact: 'rflores@email.com',
      reporterPhone: '555-5813',
      crimeType: 'burglary',
      title: 'Intento de robo a negocio',
      description: 'Intentaron robar mi ferretería durante la madrugada. La alarma los ahuyentó pero lograron dañar la cerradura y romper un vidrio. Las cámaras capturaron todo. Daños estimados en $800.',
      location: 'Ferretería El Martillo, Industrial Ave',
      date: '2025-11-21 13:45',
      incidentDate: '2025-11-21 03:30',
      status: 'resolved',
      severity: 'medium',
      assignedTo: 'Officer Taylor'
    },
    {
      id: 16,
      reportNumber: 'DN-2025-001249',
      reporterName: 'Gabriela Ortiz',
      reporterContact: 'gortiz@email.com',
      reporterPhone: '555-6924',
      crimeType: 'drug-activity',
      title: 'Venta de drogas en parque público',
      description: 'El parque comunitario se ha convertido en punto de venta de drogas. Hay jóvenes vendiendo abiertamente, especialmente por las tardes. Los niños están expuestos a esto. Varios vecinos estamos preocupados.',
      location: 'Central Community Park',
      date: '2025-11-21 11:00',
      incidentDate: '2025-11-10 00:00',
      status: 'new',
      severity: 'high',
      assignedTo: null
    },
    {
      id: 17,
      reportNumber: 'DN-2025-001250',
      reporterName: 'Andrés Medina',
      reporterContact: 'amedina@email.com',
      reporterPhone: '555-7035',
      crimeType: 'assault',
      title: 'Agresión con arma blanca',
      description: 'Fui asaltado camino a casa. El agresor me amenazó con un cuchillo y exigió mi billetera y celular. Me resistí y me cortó en el brazo. Logré escapar y busqué ayuda médica. Tengo descripción del agresor.',
      location: 'Callejón entre 8th y 9th Street',
      date: '2025-11-20 22:15',
      incidentDate: '2025-11-20 21:30',
      status: 'in-progress',
      severity: 'urgent',
      assignedTo: 'Detective Anderson'
    },
    {
      id: 18,
      reportNumber: 'DN-2025-001251',
      reporterName: 'Daniela Rojas',
      reporterContact: 'drojas@email.com',
      reporterPhone: '555-8146',
      crimeType: 'harassment',
      title: 'Acoso sexual en el trabajo',
      description: 'Mi supervisor me ha estado acosando sexualmente durante meses. Comentarios inapropiados, contacto físico no deseado, y ahora amenazas sobre mi empleo si no accedo. Tengo correos y mensajes como evidencia.',
      location: 'Empresa TechCorp (confidencial)',
      date: '2025-11-20 19:00',
      incidentDate: '2025-09-01 00:00',
      status: 'in-progress',
      severity: 'high',
      assignedTo: 'Detective Moore'
    }
  ])

  const filteredReports = reports.filter(report => {
    const matchesSearch = 
      report.reportNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.reporterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.crimeType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus
    const matchesCrime = filterCrime === 'all' || report.crimeType === filterCrime
    return matchesSearch && matchesStatus && matchesCrime
  })

  const handleStatusChange = (reportId, newStatus) => {
    setReports(reports.map(report => 
      report.id === reportId ? { ...report, status: newStatus } : report
    ))
    // Actualizar el reporte seleccionado si es el que se está modificando
    if (selectedReport?.id === reportId) {
      setSelectedReport({ ...selectedReport, status: newStatus })
    }
  }

  const handleAssignment = (reportId, officer) => {
    setReports(reports.map(report => 
      report.id === reportId ? { ...report, assignedTo: officer, status: 'in-progress' } : report
    ))
    // Actualizar el reporte seleccionado si es el que se está modificando
    if (selectedReport?.id === reportId) {
      setSelectedReport({ ...selectedReport, assignedTo: officer, status: 'in-progress' })
    }
  }

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'urgent': return '#dc3545'
      case 'high': return '#fd7e14'
      case 'medium': return '#ffc107'
      case 'low': return '#28a745'
      default: return '#6c757d'
    }
  }

  const getSeverityText = (severity) => {
    switch(severity) {
      case 'urgent': return 'Urgente'
      case 'high': return 'Alta'
      case 'medium': return 'Media'
      case 'low': return 'Baja'
      default: return severity
    }
  }

  const getCrimeTypeText = (crimeType) => {
    switch(crimeType) {
      case 'robbery': return 'Robo con violencia'
      case 'theft': return 'Robo/Hurto'
      case 'burglary': return 'Allanamiento'
      case 'assault': return 'Agresión/Asalto'
      case 'vandalism': return 'Vandalismo'
      case 'fraud': return 'Fraude/Estafa'
      case 'domestic-violence': return 'Violencia Doméstica'
      case 'drug-activity': return 'Narcotráfico'
      case 'harassment': return 'Acoso'
      case 'cybercrime': return 'Cibercrimen'
      default: return crimeType
    }
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'new': return 'Nueva'
      case 'in-progress': return 'En Investigación'
      case 'resolved': return 'Resuelta'
      default: return status
    }
  }

  const newReports = reports.filter(r => r.status === 'new').length
  const inProgressReports = reports.filter(r => r.status === 'in-progress').length
  const resolvedReports = reports.filter(r => r.status === 'resolved').length
  const urgentReports = reports.filter(r => r.severity === 'urgent').length

  return (
    <div className="reports-section">
      {/* Header */}
      <div className="reports-header">
        <div className="header-info">
          <h2><i className="fas fa-file-alt"></i> Denuncias Recibidas</h2>
          <p>Sistema de gestión de denuncias y reportes criminales</p>
        </div>
        <div className="header-stats">
          <div className="stat-box new-stat">
            <span className="stat-value">{newReports}</span>
            <span className="stat-label">Nuevas</span>
          </div>
          <div className="stat-box progress-stat">
            <span className="stat-value">{inProgressReports}</span>
            <span className="stat-label">En Investigación</span>
          </div>
          <div className="stat-box urgent-stat">
            <span className="stat-value">{urgentReports}</span>
            <span className="stat-label">Urgentes</span>
          </div>
          <div className="stat-box resolved-stat">
            <span className="stat-value">{resolvedReports}</span>
            <span className="stat-label">Resueltas</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text"
            placeholder="Buscar por número, nombre, título o tipo de delito..."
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
            <option value="new">Nuevas</option>
            <option value="in-progress">En Investigación</option>
            <option value="resolved">Resueltas</option>
          </select>
          <select 
            value={filterCrime}
            onChange={(e) => setFilterCrime(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todos los Delitos</option>
            <option value="robbery">Robo con violencia</option>
            <option value="theft">Robo/Hurto</option>
            <option value="burglary">Allanamiento</option>
            <option value="assault">Agresión/Asalto</option>
            <option value="vandalism">Vandalismo</option>
            <option value="fraud">Fraude/Estafa</option>
            <option value="domestic-violence">Violencia Doméstica</option>
            <option value="drug-activity">Narcotráfico</option>
            <option value="harassment">Acoso</option>
            <option value="cybercrime">Cibercrimen</option>
          </select>
        </div>
      </div>

      {/* Reports List */}
      <div className="reports-container">
        <div className="reports-list">
          {filteredReports.map(report => (
            <div 
              key={report.id} 
              className={`report-item ${selectedReport?.id === report.id ? 'selected' : ''}`}
              onClick={() => setSelectedReport(report)}
            >
              <div className="report-item-header">
                <div className="report-number-info">
                  <span className="report-number">#{report.reportNumber}</span>
                  <span className="crime-type-badge">{getCrimeTypeText(report.crimeType)}</span>
                </div>
                <span 
                  className="severity-badge" 
                  style={{ 
                    backgroundColor: `${getSeverityColor(report.severity)}20`,
                    color: getSeverityColor(report.severity),
                    borderColor: getSeverityColor(report.severity)
                  }}
                >
                  {getSeverityText(report.severity)}
                </span>
              </div>
              <div className="report-title">{report.title}</div>
              <div className="reporter-info">
                <i className="fas fa-user"></i> {report.reporterName}
              </div>
              <div className="report-preview">{report.description.substring(0, 120)}...</div>
              <div className="report-meta">
                <span className="report-date">
                  <i className="fas fa-clock"></i> {report.date}
                </span>
                <span className={`status-badge status-${report.status}`}>
                  {getStatusText(report.status)}
                </span>
              </div>
              {report.assignedTo && (
                <div className="assigned-to">
                  <i className="fas fa-user-shield"></i> Asignado a: {report.assignedTo}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Report Detail */}
        {selectedReport ? (
          <div className="report-detail">
            <div className="detail-header">
              <div className="detail-title-section">
                <div className="title-row">
                  <h3>{selectedReport.title}</h3>
                  <button className="btn-close-detail" onClick={() => setSelectedReport(null)}>
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <div className="badges-row">
                  <span className="report-number-large">#{selectedReport.reportNumber}</span>
                  <span className="crime-badge-large">{getCrimeTypeText(selectedReport.crimeType)}</span>
                  <span 
                    className="severity-badge-large" 
                    style={{ 
                      backgroundColor: `${getSeverityColor(selectedReport.severity)}20`,
                      color: getSeverityColor(selectedReport.severity),
                      borderColor: getSeverityColor(selectedReport.severity)
                    }}
                  >
                    <i className="fas fa-exclamation-triangle"></i> {getSeverityText(selectedReport.severity)}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-reporter">
              <div className="reporter-avatar">
                <i className="fas fa-user-circle"></i>
              </div>
              <div className="reporter-details">
                <h4>Información del Denunciante</h4>
                <p><i className="fas fa-user"></i> <strong>Nombre:</strong> {selectedReport.reporterName}</p>
                <p><i className="fas fa-envelope"></i> <strong>Email:</strong> {selectedReport.reporterContact}</p>
                <p><i className="fas fa-phone"></i> <strong>Teléfono:</strong> {selectedReport.reporterPhone}</p>
              </div>
            </div>

            <div className="detail-incident">
              <h4><i className="fas fa-exclamation-circle"></i> Detalles del Incidente</h4>
              <div className="incident-info-grid">
                <div className="info-item">
                  <span className="info-label">Fecha del Incidente:</span>
                  <span className="info-value">{selectedReport.incidentDate}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Fecha de Reporte:</span>
                  <span className="info-value">{selectedReport.date}</span>
                </div>
                <div className="info-item full-width">
                  <span className="info-label">Ubicación:</span>
                  <span className="info-value">
                    <i className="fas fa-map-marker-alt"></i> {selectedReport.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-body">
              <h4><i className="fas fa-file-alt"></i> Descripción de los Hechos</h4>
              <p>{selectedReport.description}</p>
            </div>

            <div className="detail-actions">
              <div className="assignment-section">
                <h4><i className="fas fa-user-shield"></i> Asignación</h4>
                <div className="assignment-info">
                  {selectedReport.assignedTo ? (
                    <div className="assigned-officer">
                      <i className="fas fa-check-circle"></i>
                      <span>Asignado a: <strong>{selectedReport.assignedTo}</strong></span>
                    </div>
                  ) : (
                    <div className="not-assigned">
                      <i className="fas fa-exclamation-circle"></i>
                      <span>Sin asignar</span>
                    </div>
                  )}
                  <button className="btn-assign">
                    <i className="fas fa-user-plus"></i> {selectedReport.assignedTo ? 'Reasignar' : 'Asignar Investigador'}
                  </button>
                </div>
              </div>

              <div className="status-section">
                <h4><i className="fas fa-tasks"></i> Cambiar Estado</h4>
                <div className="status-buttons">
                  <button 
                    className={`btn-status ${selectedReport.status === 'new' ? 'active' : ''}`}
                    onClick={() => handleStatusChange(selectedReport.id, 'new')}
                  >
                    <i className="fas fa-star"></i> Nueva
                  </button>
                  <button 
                    className={`btn-status ${selectedReport.status === 'in-progress' ? 'active' : ''}`}
                    onClick={() => handleStatusChange(selectedReport.id, 'in-progress')}
                  >
                    <i className="fas fa-spinner"></i> En Investigación
                  </button>
                  <button 
                    className={`btn-status ${selectedReport.status === 'resolved' ? 'active' : ''}`}
                    onClick={() => handleStatusChange(selectedReport.id, 'resolved')}
                  >
                    <i className="fas fa-check-circle"></i> Resuelta
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button className="btn-evidence">
                  <i className="fas fa-paperclip"></i> Ver Evidencias
                </button>
                <button className="btn-report">
                  <i className="fas fa-print"></i> Generar Reporte
                </button>
                <button className="btn-contact">
                  <i className="fas fa-comment"></i> Contactar Denunciante
                </button>
                <button className="btn-archive">
                  <i className="fas fa-archive"></i> Archivar
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="no-report-selected">
            <i className="fas fa-file-alt"></i>
            <p>Selecciona una denuncia para ver los detalles</p>
          </div>
        )}
      </div>

      {filteredReports.length === 0 && (
        <div className="no-results">
          <i className="fas fa-search"></i>
          <p>No se encontraron denuncias con los filtros seleccionados</p>
        </div>
      )}
    </div>
  )
}

export default ReportsSection
