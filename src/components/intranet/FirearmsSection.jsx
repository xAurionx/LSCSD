import { useState, useEffect } from 'react'
import '../../styles/intranet/FirearmsSection.css'

function FirearmsSection({ selectedLicenseType: externalSelectedType }) {
  const [selectedLicenseType, setSelectedLicenseType] = useState(externalSelectedType)

  useEffect(() => {
    setSelectedLicenseType(externalSelectedType)
  }, [externalSelectedType])

  const licenseTypes = [
    { id: 'pf', name: 'Licencia PF', count: 3 },
    { id: 'ccw', name: 'Licencia CCW', count: 5 },
    { id: 'gc', name: 'Licencia GC', count: 2 },
    { id: 'leo-ccw', name: 'Licencia LEO CCW', count: 1 },
    { id: 'hl', name: 'Licencia HL', count: 1 }
  ]

  const firearmsApplications = {
    pf: [
      { id: 1, applicant: 'John Smith', dateSubmitted: '2025-11-20', status: 'pending' },
      { id: 2, applicant: 'Maria Garcia', dateSubmitted: '2025-11-21', status: 'pending' },
      { id: 3, applicant: 'Robert Brown', dateSubmitted: '2025-11-23', status: 'new' }
    ],
    ccw: [
      { id: 4, applicant: 'Michael Torres', dateSubmitted: '2025-11-23', status: 'new' },
      { id: 5, applicant: 'Jennifer Lee', dateSubmitted: '2025-11-22', status: 'pending' },
      { id: 6, applicant: 'David Miller', dateSubmitted: '2025-11-21', status: 'pending' },
      { id: 7, applicant: 'Lisa Anderson', dateSubmitted: '2025-11-20', status: 'approved' },
      { id: 8, applicant: 'James Wilson', dateSubmitted: '2025-11-19', status: 'pending' }
    ],
    gc: [
      { id: 9, applicant: 'Sarah Johnson', dateSubmitted: '2025-11-22', status: 'pending' },
      { id: 10, applicant: 'Thomas Davis', dateSubmitted: '2025-11-21', status: 'pending' }
    ],
    'leo-ccw': [
      { id: 11, applicant: 'Officer Martinez', dateSubmitted: '2025-11-23', status: 'new' }
    ],
    hl: [
      { id: 12, applicant: 'Daniel Clark', dateSubmitted: '2025-11-20', status: 'pending' }
    ]
  }

  const handleLicenseTypeClick = (licenseId) => {
    setSelectedLicenseType(licenseId)
  }

  const handleBackToMenu = () => {
    setSelectedLicenseType(null)
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'new': return 'Nuevo'
      case 'pending': return 'Pendiente'
      case 'approved': return 'Aprobado'
      case 'rejected': return 'Rechazado'
      default: return status
    }
  }

  return (
    <div className="firearms-section">
      {!selectedLicenseType ? (
        <div className="license-types-container">
          <div className="section-intro">
            <p>Selecciona el tipo de licencia para ver las solicitudes pendientes</p>
          </div>
          <div className="license-types-grid">
            {licenseTypes.map((license) => (
              <div 
                key={license.id} 
                className="license-type-card"
                onClick={() => handleLicenseTypeClick(license.id)}
              >
                <div className="license-type-header">
                  <i className="fas fa-gun"></i>
                  <div className="license-type-name">{license.name}</div>
                </div>
                <div className="license-type-count">
                  {license.count} {license.count === 1 ? 'solicitud pendiente' : 'solicitudes pendientes'}
                </div>
                <div className="license-type-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="applications-view">
          <div className="applications-header">
            <button className="btn-back" onClick={handleBackToMenu}>
              <i className="fas fa-arrow-left"></i> Volver al menú
            </button>
            <h2>
              {licenseTypes.find(l => l.id === selectedLicenseType)?.name}
            </h2>
          </div>
          
          <div className="applications-stats">
            <div className="stat-item">
              <i className="fas fa-list"></i>
              <span>Total: {firearmsApplications[selectedLicenseType]?.length}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-clock"></i>
              <span>Pendientes: {firearmsApplications[selectedLicenseType]?.filter(a => a.status === 'pending').length}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-star"></i>
              <span>Nuevas: {firearmsApplications[selectedLicenseType]?.filter(a => a.status === 'new').length}</span>
            </div>
          </div>

          <div className="applications-list">
            {firearmsApplications[selectedLicenseType]?.map((app) => (
              <div key={app.id} className="application-item">
                <div className="application-info">
                  <div className="applicant-name">
                    <i className="fas fa-user"></i> {app.applicant}
                  </div>
                  <div className="application-date">
                    <i className="fas fa-calendar"></i> Enviado: {app.dateSubmitted}
                  </div>
                </div>
                <div className="application-status">
                  <span className={`status-badge ${app.status}`}>
                    {getStatusText(app.status)}
                  </span>
                </div>
                <div className="application-actions">
                  <button className="btn-view" title="Ver detalles">
                    <i className="fas fa-eye"></i> Ver
                  </button>
                  <button className="btn-approve" title="Aprobar solicitud">
                    <i className="fas fa-check"></i> Aprobar
                  </button>
                  <button className="btn-reject" title="Rechazar solicitud">
                    <i className="fas fa-times"></i> Rechazar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default FirearmsSection
