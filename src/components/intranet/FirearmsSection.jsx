import { useState, useEffect } from 'react'
import '../../styles/intranet/FirearmsSection.css'

function FirearmsSection({ selectedLicenseType: externalSelectedType }) {
  const [selectedLicenseType, setSelectedLicenseType] = useState(externalSelectedType)
  const [selectedApplication, setSelectedApplication] = useState(null)

  useEffect(() => {
    setSelectedLicenseType(externalSelectedType)
  }, [externalSelectedType])

  const handleLicenseTypeClick = (licenseId) => {
    setSelectedLicenseType(licenseId)
  }

  const handleBackToMenu = () => {
    setSelectedLicenseType(null)
  }

  const handleViewApplication = (application) => {
    setSelectedApplication(application)
  }

  const handleCloseApplication = () => {
    setSelectedApplication(null)
  }

  const handleApprove = (appId) => {
    console.log('Aprobar solicitud:', appId)
    // Aquí iría la lógica para aprobar
  }

  const handleReject = (appId) => {
    console.log('Rechazar solicitud:', appId)
    // Aquí iría la lógica para rechazar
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

  const licenseTypes = [
    { id: 'pf', name: 'Licencia PF', count: 3 },
    { id: 'ccw', name: 'Licencia CCW', count: 5 },
    { id: 'gc', name: 'Licencia GC', count: 2 },
    { id: 'leo-ccw', name: 'Licencia LEO CCW', count: 1 },
    { id: 'hl', name: 'Licencia HL', count: 1 }
  ]

  const firearmsApplications = {
    pf: [
      { 
        id: 1, 
        applicant: 'John Smith', 
        dateSubmitted: '2025-11-20', 
        status: 'pending',
        licenseType: 'PF (Pistola de Fuego)',
        formData: {
          personalInfo: {
            fullName: 'John Robert Smith',
            discordId: 'JohnSmith#1234',
            dateOfBirth: '1985-03-15',
            phoneNumber: '555-0123',
            email: 'john.smith@email.com',
            address: '123 Main Street, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-123456789',
            idExpiration: '2028-03-15'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Protección personal en mi domicilio. Trabajo en horarios nocturnos y vivo en una zona con alta incidencia delictiva.',
          firearms: [
            { type: 'Pistola', brand: 'Glock', model: '19', caliber: '9mm' }
          ],
          training: 'Curso básico de manejo de armas - 40 horas',
          references: [
            { name: 'Michael Johnson', phone: '555-0456', relationship: 'Colega de trabajo' },
            { name: 'Sarah Davis', phone: '555-0789', relationship: 'Vecina' }
          ]
        }
      },
      { 
        id: 2, 
        applicant: 'Maria Garcia', 
        dateSubmitted: '2025-11-21', 
        status: 'pending',
        licenseType: 'PF (Pistola de Fuego)',
        formData: {
          personalInfo: {
            fullName: 'Maria Isabella Garcia',
            discordId: 'MariaG#5678',
            dateOfBirth: '1990-07-22',
            phoneNumber: '555-0456',
            email: 'maria.garcia@email.com',
            address: '456 Oak Avenue, Los Santos',
            nationality: 'Mexicana'
          },
          identification: {
            idNumber: 'LS-987654321',
            idExpiration: '2027-07-22'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Soy propietaria de un negocio y necesito protección debido a recientes intentos de robo en el área comercial.',
          firearms: [
            { type: 'Pistola', brand: 'Smith & Wesson', model: 'M&P Shield', caliber: '.380' }
          ],
          training: 'Curso avanzado de defensa personal y armas - 60 horas',
          references: [
            { name: 'Carlos Ramirez', phone: '555-1234', relationship: 'Socio comercial' },
            { name: 'Ana Lopez', phone: '555-5678', relationship: 'Amiga personal' }
          ]
        }
      },
      { 
        id: 3, 
        applicant: 'Robert Brown', 
        dateSubmitted: '2025-11-23', 
        status: 'new',
        licenseType: 'PF (Pistola de Fuego)',
        formData: {
          personalInfo: {
            fullName: 'Robert James Brown',
            discordId: 'RobertB#9012',
            dateOfBirth: '1978-11-30',
            phoneNumber: '555-0789',
            email: 'robert.brown@email.com',
            address: '789 Pine Street, Los Santos',
            nationality: 'Canadiense'
          },
          identification: {
            idNumber: 'LS-456789123',
            idExpiration: '2029-11-30'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Ex militar con experiencia en seguridad. Actualmente trabajo como guardia de seguridad privada.',
          firearms: [
            { type: 'Pistola', brand: 'Beretta', model: '92FS', caliber: '9mm' }
          ],
          training: 'Entrenamiento militar - 5 años de servicio activo',
          references: [
            { name: 'Commander Peterson', phone: '555-2345', relationship: 'Ex superior militar' },
            { name: 'Lisa Martinez', phone: '555-6789', relationship: 'Empleador actual' }
          ]
        }
      }
    ],
    ccw: [
      { 
        id: 4, 
        applicant: 'Michael Torres', 
        dateSubmitted: '2025-11-23', 
        status: 'new',
        licenseType: 'CCW (Porte Oculto)',
        formData: {
          personalInfo: {
            fullName: 'Michael Anthony Torres',
            discordId: 'MikeTorres#3456',
            dateOfBirth: '1982-05-18',
            phoneNumber: '555-1111',
            email: 'michael.torres@email.com',
            address: '321 Sunset Blvd, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-111222333',
            idExpiration: '2028-05-18'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Trabajo como transportista de valores y necesito protección durante el transporte de mercancía de alto valor.',
          firearms: [
            { type: 'Pistola', brand: 'Sig Sauer', model: 'P365', caliber: '9mm' }
          ],
          training: 'Certificado CCW - 80 horas + Recalificación anual',
          references: [
            { name: 'Security Corp Inc.', phone: '555-3333', relationship: 'Empleador' },
            { name: 'Thomas Wilson', phone: '555-4444', relationship: 'Supervisor directo' }
          ]
        }
      },
      { 
        id: 5, 
        applicant: 'Jennifer Lee', 
        dateSubmitted: '2025-11-22', 
        status: 'pending',
        licenseType: 'CCW (Porte Oculto)',
        formData: {
          personalInfo: {
            fullName: 'Jennifer Michelle Lee',
            discordId: 'JenLee#7890',
            dateOfBirth: '1988-09-12',
            phoneNumber: '555-2222',
            email: 'jennifer.lee@email.com',
            address: '654 Park Avenue, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-444555666',
            idExpiration: '2027-09-12'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Soy investigadora privada y frecuentemente me encuentro en situaciones de riesgo durante investigaciones.',
          firearms: [
            { type: 'Pistola', brand: 'Glock', model: '43', caliber: '9mm' }
          ],
          training: 'Licencia de investigador privado + Curso CCW avanzado - 100 horas',
          references: [
            { name: 'PI Agency LLC', phone: '555-5555', relationship: 'Agencia empleadora' },
            { name: 'Detective Harrison', phone: '555-6666', relationship: 'Contacto profesional' }
          ]
        }
      },
      { id: 6, applicant: 'David Miller', dateSubmitted: '2025-11-21', status: 'pending', licenseType: 'CCW (Porte Oculto)' },
      { id: 7, applicant: 'Lisa Anderson', dateSubmitted: '2025-11-20', status: 'approved', licenseType: 'CCW (Porte Oculto)' },
      { id: 8, applicant: 'James Wilson', dateSubmitted: '2025-11-19', status: 'pending', licenseType: 'CCW (Porte Oculto)' }
    ],
    gc: [
      { 
        id: 9, 
        applicant: 'Sarah Johnson', 
        dateSubmitted: '2025-11-22', 
        status: 'pending',
        licenseType: 'GC (Gun Collector)',
        formData: {
          personalInfo: {
            fullName: 'Sarah Elizabeth Johnson',
            discordId: 'SarahJ#1357',
            dateOfBirth: '1975-04-08',
            phoneNumber: '555-7777',
            email: 'sarah.johnson@email.com',
            address: '987 Collector Lane, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-777888999',
            idExpiration: '2026-04-08'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Soy coleccionista de armas históricas y de museo. Tengo una colección valuada en más de $50,000.',
          firearms: [
            { type: 'Rifle', brand: 'Winchester', model: '1873', caliber: '.44-40' },
            { type: 'Pistola', brand: 'Colt', model: 'Single Action Army', caliber: '.45' },
            { type: 'Rifle', brand: 'Springfield', model: '1903', caliber: '.30-06' }
          ],
          training: 'Miembro de National Rifle Association - 15 años',
          references: [
            { name: 'Historical Arms Museum', phone: '555-8888', relationship: 'Institución asociada' },
            { name: 'Dr. William Harris', phone: '555-9999', relationship: 'Historiador de armas' }
          ]
        }
      },
      { id: 10, applicant: 'Thomas Davis', dateSubmitted: '2025-11-21', status: 'pending', licenseType: 'GC (Gun Collector)' }
    ],
    'leo-ccw': [
      { 
        id: 11, 
        applicant: 'Officer Martinez', 
        dateSubmitted: '2025-11-23', 
        status: 'new',
        licenseType: 'LEO CCW (Law Enforcement Officer)',
        formData: {
          personalInfo: {
            fullName: 'Carlos Roberto Martinez',
            discordId: 'OfficerMartinez#0001',
            dateOfBirth: '1986-02-14',
            phoneNumber: '555-0001',
            email: 'c.martinez@lscsd.gov',
            address: '100 Officer Road, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LSCSD-001234',
            idExpiration: '2027-02-14',
            badgeNumber: 'LSCSD-5678'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable - Evaluación anual aprobada',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Oficial de policía en servicio activo. Requiero porte de arma fuera de servicio para respuesta a emergencias.',
          firearms: [
            { type: 'Pistola', brand: 'Glock', model: '22', caliber: '.40 S&W' },
            { type: 'Pistola', brand: 'Glock', model: '43', caliber: '9mm' }
          ],
          training: 'Academia de Policía LSCSD + Recertificación trimestral',
          department: 'Los Santos County Sheriff Department',
          rank: 'Deputy Sheriff',
          yearsOfService: '8 años',
          supervisor: 'Sergeant Thompson',
          references: [
            { name: 'Sgt. Thompson', phone: '555-0002', relationship: 'Supervisor directo' },
            { name: 'Captain Williams', phone: '555-0003', relationship: 'Comandante de división' }
          ]
        }
      }
    ],
    hl: [
      { id: 12, applicant: 'Daniel Clark', dateSubmitted: '2025-11-20', status: 'pending', licenseType: 'HL (Hunting License)' }
    ]
  }

  return (
    <div className="firearms-section">
      {selectedApplication ? (
        <div className="application-detail-view">
          <div className="detail-header">
            <button className="btn-back" onClick={handleCloseApplication}>
              <i className="fas fa-arrow-left"></i> Volver a solicitudes
            </button>
            <h2>Solicitud de {selectedApplication.licenseType}</h2>
          </div>

          <div className="detail-content">
            <div className="detail-section">
              <h3><i className="fas fa-user"></i> Información Personal</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Nombre Completo:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.fullName}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Discord ID:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.discordId}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Fecha de Nacimiento:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.dateOfBirth}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Teléfono:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.phoneNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Email:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.email}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Nacionalidad:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.nationality}</span>
                </div>
                <div className="detail-item full-width">
                  <span className="label">Dirección:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.address}</span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-id-card"></i> Identificación</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Número de ID:</span>
                  <span className="value">{selectedApplication.formData?.identification.idNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Fecha de Expiración:</span>
                  <span className="value">{selectedApplication.formData?.identification.idExpiration}</span>
                </div>
                {selectedApplication.formData?.identification.badgeNumber && (
                  <div className="detail-item">
                    <span className="label">Número de Placa:</span>
                    <span className="value">{selectedApplication.formData.identification.badgeNumber}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-shield-alt"></i> Verificación de Antecedentes</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Récord Criminal:</span>
                  <span className={`value badge ${selectedApplication.formData?.background.criminalRecord === 'No' ? 'success' : 'danger'}`}>
                    {selectedApplication.formData?.background.criminalRecord}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Salud Mental:</span>
                  <span className="value badge success">{selectedApplication.formData?.background.mentalHealth}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Abuso de Sustancias:</span>
                  <span className={`value badge ${selectedApplication.formData?.background.substanceAbuse === 'No' ? 'success' : 'danger'}`}>
                    {selectedApplication.formData?.background.substanceAbuse}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Violencia Doméstica:</span>
                  <span className={`value badge ${selectedApplication.formData?.background.domesticViolence === 'No' ? 'success' : 'danger'}`}>
                    {selectedApplication.formData?.background.domesticViolence}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-clipboard"></i> Razón de Solicitud</h3>
              <div className="detail-text">
                {selectedApplication.formData?.reason}
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-gun"></i> Armas a Registrar</h3>
              <div className="firearms-list">
                {selectedApplication.formData?.firearms.map((firearm, index) => (
                  <div key={index} className="firearm-item">
                    <div className="firearm-icon">
                      <i className="fas fa-crosshairs"></i>
                    </div>
                    <div className="firearm-details">
                      <div className="firearm-type">{firearm.type}</div>
                      <div className="firearm-specs">
                        {firearm.brand} {firearm.model} - {firearm.caliber}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-graduation-cap"></i> Entrenamiento</h3>
              <div className="detail-text">
                {selectedApplication.formData?.training}
              </div>
            </div>

            {selectedApplication.formData?.department && (
              <div className="detail-section">
                <h3><i className="fas fa-badge"></i> Información LEO</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Departamento:</span>
                    <span className="value">{selectedApplication.formData.department}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Rango:</span>
                    <span className="value">{selectedApplication.formData.rank}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Años de Servicio:</span>
                    <span className="value">{selectedApplication.formData.yearsOfService}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Supervisor:</span>
                    <span className="value">{selectedApplication.formData.supervisor}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="detail-section">
              <h3><i className="fas fa-users"></i> Referencias</h3>
              <div className="references-list">
                {selectedApplication.formData?.references.map((ref, index) => (
                  <div key={index} className="reference-item">
                    <div className="reference-name">
                      <i className="fas fa-user-circle"></i> {ref.name}
                    </div>
                    <div className="reference-info">
                      <span><i className="fas fa-phone"></i> {ref.phone}</span>
                      <span><i className="fas fa-link"></i> {ref.relationship}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-info-circle"></i> Información de Solicitud</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Fecha de Envío:</span>
                  <span className="value">{selectedApplication.dateSubmitted}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Estado:</span>
                  <span className={`value status-badge ${selectedApplication.status}`}>
                    {getStatusText(selectedApplication.status)}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-actions">
              <button className="btn-approve-large" onClick={() => handleApprove(selectedApplication.id)}>
                <i className="fas fa-check-circle"></i> Aprobar Solicitud
              </button>
              <button className="btn-reject-large" onClick={() => handleReject(selectedApplication.id)}>
                <i className="fas fa-times-circle"></i> Rechazar Solicitud
              </button>
              <button className="btn-print">
                <i className="fas fa-print"></i> Imprimir
              </button>
            </div>
          </div>
        </div>
      ) : !selectedLicenseType ? (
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
                  <button 
                    className="btn-view" 
                    title="Ver detalles"
                    onClick={() => handleViewApplication(app)}
                    disabled={!app.formData}
                  >
                    <i className="fas fa-eye"></i> Ver
                  </button>
                  <button 
                    className="btn-approve" 
                    title="Aprobar solicitud"
                    onClick={() => handleApprove(app.id)}
                  >
                    <i className="fas fa-check"></i> Aprobar
                  </button>
                  <button 
                    className="btn-reject" 
                    title="Rechazar solicitud"
                    onClick={() => handleReject(app.id)}
                  >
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
