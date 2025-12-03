import { useState, useEffect } from 'react'
import { reportsAPI } from '../../services/api'
import '../../styles/intranet/ReportsSection.css'

function ReportsSection() {
  const [selectedReport, setSelectedReport] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCrime, setFilterCrime] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Cargar reportes desde el backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true)
        const data = await reportsAPI.getAll()
        setReports(data)
        setError(null)
      } catch (err) {
        console.error('Error loading reports:', err)
        setError('Error al cargar los reportes')
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  // Mapear reportes del backend al formato del frontend
  const mappedReports = reports.map(report => ({
    id: report.id,
    reportNumber: report.reportNumber || 'N/A',
    reporterName: report.reporterName,
    reporterContact: report.reporterEmail || 'N/A',
    reporterPhone: report.reporterPhone || 'N/A',
    crimeType: report.reportType?.toLowerCase().replace(/\s+/g, '-') || 'other',
    title: `${report.reportType} - ${report.location}`,
    description: report.description,
    location: report.location,
    date: report.createdAt ? new Date(report.createdAt).toLocaleString('es-ES') : 'N/A',
    incidentDate: report.incidentDate ? new Date(report.incidentDate).toLocaleString('es-ES') : 'N/A',
    status: report.status === 'Pendiente' ? 'new' : report.status === 'En Investigación' ? 'in-progress' : report.status === 'Resuelta' ? 'resolved' : 'new',
    severity: 'medium', // Por ahora todos tienen severidad media
    assignedTo: report.assignedOfficer || null
  }))

  const filteredReports = mappedReports.filter(report => {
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

  // Mostrar loading
  if (loading) {
    return (
      <div className="reports-section">
        <div className="loading-container">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Cargando reportes...</p>
        </div>
      </div>
    )
  }

  // Mostrar error
  if (error) {
    return (
      <div className="reports-section">
        <div className="error-container">
          <i className="fas fa-exclamation-triangle"></i>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="btn-retry">
            Reintentar
          </button>
        </div>
      </div>
    )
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

  const newReports = mappedReports.filter(r => r.status === 'new').length
  const inProgressReports = mappedReports.filter(r => r.status === 'in-progress').length
  const resolvedReports = mappedReports.filter(r => r.status === 'resolved').length
  const urgentReports = mappedReports.filter(r => r.severity === 'urgent').length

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
