import { useState } from 'react'
import '../../styles/intranet/FormSubmissionsSection.css'

function FormSubmissionsSection() {
  const [selectedForm, setSelectedForm] = useState(null)
  const [selectedSubmission, setSelectedSubmission] = useState(null)

  // Datos de ejemplo de formularios con respuestas
  const formsWithSubmissions = [
    {
      id: 1,
      title: 'Solicitud de Ascenso a Sargento',
      category: 'Recursos Humanos',
      totalSubmissions: 12,
      newSubmissions: 3,
      lastSubmission: '2025-11-26 10:30',
      icon: 'fa-star'
    },
    {
      id: 2,
      title: 'Inscripción Academia de Policía',
      category: 'Academia',
      totalSubmissions: 45,
      newSubmissions: 8,
      lastSubmission: '2025-11-26 09:15',
      icon: 'fa-graduation-cap'
    },
    {
      id: 3,
      title: 'Solicitud de Vacaciones',
      category: 'Recursos Humanos',
      totalSubmissions: 67,
      newSubmissions: 13,
      lastSubmission: '2025-11-26 08:45',
      icon: 'fa-umbrella-beach'
    }
  ]

  const submissions = {
    1: [ // Solicitud de Ascenso a Sargento
      {
        id: 1,
        submittedBy: 'Officer Michael Torres',
        submittedDate: '2025-11-26 10:30',
        status: 'pending',
        data: {
          'Nombre Completo': 'Michael Anthony Torres',
          'Número de Placa': 'LSCSD-5678',
          'Rango Actual': 'Deputy Sheriff',
          'Años de Servicio': '5 años',
          'Especialización': 'Tráfico y Patrullaje',
          'Razón de Solicitud': 'He completado todos los requisitos de entrenamiento y cuento con 5 años de experiencia. Durante mi servicio he liderado múltiples operaciones exitosas y he recibido 3 condecoraciones por servicio distinguido.',
          'Referencias': 'Sgt. Thompson, Captain Williams',
          'Certificaciones': 'Liderazgo Avanzado, Manejo de Crisis, Entrenamiento Táctico'
        }
      },
      {
        id: 2,
        submittedBy: 'Officer Sarah Martinez',
        submittedDate: '2025-11-25 14:20',
        status: 'approved',
        data: {
          'Nombre Completo': 'Sarah Elizabeth Martinez',
          'Número de Placa': 'LSCSD-4521',
          'Rango Actual': 'Deputy Sheriff',
          'Años de Servicio': '6 años',
          'Especialización': 'Investigaciones',
          'Razón de Solicitud': 'Busco asumir mayores responsabilidades en el departamento de investigaciones. He completado 3 cursos especializados y liderado 15 casos exitosos.',
          'Referencias': 'Detective Harrison, Captain Rodriguez',
          'Certificaciones': 'Investigación Criminal Avanzada, Análisis Forense, Interrogatorio'
        }
      },
      {
        id: 3,
        submittedBy: 'Officer David Chen',
        submittedDate: '2025-11-24 11:15',
        status: 'rejected',
        data: {
          'Nombre Completo': 'David Chen',
          'Número de Placa': 'LSCSD-3892',
          'Rango Actual': 'Deputy Sheriff',
          'Años de Servicio': '3 años',
          'Especialización': 'Patrullaje',
          'Razón de Solicitud': 'Interesado en avanzar en mi carrera dentro del departamento.',
          'Referencias': 'Officer Johnson',
          'Certificaciones': 'Entrenamiento básico'
        }
      }
    ],
    2: [ // Inscripción Academia de Policía
      {
        id: 4,
        submittedBy: 'John Smith',
        submittedDate: '2025-11-26 09:15',
        status: 'pending',
        data: {
          'Nombre Completo': 'John Robert Smith',
          'Edad': '24 años',
          'Educación': 'Licenciatura en Justicia Criminal',
          'Experiencia Previa': 'Guardia de seguridad privada - 2 años',
          'Razón de Interés': 'Desde niño he admirado el trabajo de la policía y deseo servir a mi comunidad manteniendo la paz y el orden.',
          'Condición Física': 'Excelente - Practico CrossFit regularmente',
          'Referencias': 'Dr. William Harris (Profesor), Security Corp Manager'
        }
      },
      {
        id: 5,
        submittedBy: 'Maria Garcia',
        submittedDate: '2025-11-25 16:45',
        status: 'pending',
        data: {
          'Nombre Completo': 'Maria Isabella Garcia',
          'Edad': '22 años',
          'Educación': 'Licenciatura en Criminología',
          'Experiencia Previa': 'Voluntaria en programas comunitarios',
          'Razón de Interés': 'Quiero hacer la diferencia en mi comunidad y ayudar a las personas que más lo necesitan.',
          'Condición Física': 'Buena - Corredora amateur',
          'Referencias': 'Prof. Anderson, Community Center Director'
        }
      }
    ],
    3: [ // Solicitud de Vacaciones
      {
        id: 6,
        submittedBy: 'Officer Jennifer Lee',
        submittedDate: '2025-11-26 08:45',
        status: 'approved',
        data: {
          'Nombre Completo': 'Jennifer Michelle Lee',
          'Número de Placa': 'LSCSD-6789',
          'Fecha de Inicio': '2025-12-20',
          'Fecha de Fin': '2025-12-27',
          'Días Solicitados': '7 días',
          'Motivo': 'Vacaciones familiares navideñas'
        }
      },
      {
        id: 7,
        submittedBy: 'Officer Robert Brown',
        submittedDate: '2025-11-25 13:30',
        status: 'pending',
        data: {
          'Nombre Completo': 'Robert James Brown',
          'Número de Placa': 'LSCSD-5432',
          'Fecha de Inicio': '2025-12-15',
          'Fecha de Fin': '2025-12-22',
          'Días Solicitados': '7 días',
          'Motivo': 'Viaje personal'
        }
      }
    ]
  }

  const handleViewSubmissions = (form) => {
    setSelectedForm(form)
    setSelectedSubmission(null)
  }

  const handleBackToForms = () => {
    setSelectedForm(null)
    setSelectedSubmission(null)
  }

  const handleViewSubmission = (submission) => {
    setSelectedSubmission(submission)
  }

  const handleBackToList = () => {
    setSelectedSubmission(null)
  }

  const handleUpdateStatus = (submissionId, newStatus) => {
    console.log(`Actualizar respuesta ${submissionId} a estado: ${newStatus}`)
    // Aquí iría la lógica para actualizar el estado
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return 'Pendiente'
      case 'approved': return 'Aprobada'
      case 'rejected': return 'Rechazada'
      case 'reviewing': return 'En Revisión'
      default: return status
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'warning'
      case 'approved': return 'success'
      case 'rejected': return 'danger'
      case 'reviewing': return 'info'
      default: return 'default'
    }
  }

  // Vista de detalle de una respuesta individual
  if (selectedSubmission) {
    return (
      <div className="form-submissions-section">
        <div className="submissions-header">
          <button className="btn-back" onClick={handleBackToList}>
            <i className="fas fa-arrow-left"></i> Volver a respuestas
          </button>
          <h2>Detalle de Respuesta</h2>
        </div>

        <div className="submission-detail">
          <div className="submission-info-header">
            <div className="info-group">
              <span className="label">Enviado por:</span>
              <span className="value">{selectedSubmission.submittedBy}</span>
            </div>
            <div className="info-group">
              <span className="label">Fecha:</span>
              <span className="value">{selectedSubmission.submittedDate}</span>
            </div>
            <div className="info-group">
              <span className="label">Estado:</span>
              <span className={`status-badge ${getStatusColor(selectedSubmission.status)}`}>
                {getStatusText(selectedSubmission.status)}
              </span>
            </div>
          </div>

          <div className="submission-responses">
            {Object.entries(selectedSubmission.data).map(([question, answer], index) => (
              <div key={index} className="response-item">
                <div className="response-question">
                  <i className="fas fa-question-circle"></i>
                  {question}
                </div>
                <div className="response-answer">
                  {answer}
                </div>
              </div>
            ))}
          </div>

          <div className="submission-actions">
            <button 
              className="btn-action approve"
              onClick={() => handleUpdateStatus(selectedSubmission.id, 'approved')}
              disabled={selectedSubmission.status === 'approved'}
            >
              <i className="fas fa-check-circle"></i> Aprobar
            </button>
            <button 
              className="btn-action reject"
              onClick={() => handleUpdateStatus(selectedSubmission.id, 'rejected')}
              disabled={selectedSubmission.status === 'rejected'}
            >
              <i className="fas fa-times-circle"></i> Rechazar
            </button>
            <button 
              className="btn-action review"
              onClick={() => handleUpdateStatus(selectedSubmission.id, 'reviewing')}
            >
              <i className="fas fa-eye"></i> Marcar en Revisión
            </button>
            <button className="btn-action print">
              <i className="fas fa-print"></i> Imprimir
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Vista de lista de respuestas de un formulario específico
  if (selectedForm) {
    const formSubmissions = submissions[selectedForm.id] || []

    return (
      <div className="form-submissions-section">
        <div className="submissions-header">
          <button className="btn-back" onClick={handleBackToForms}>
            <i className="fas fa-arrow-left"></i> Volver a formularios
          </button>
          <div className="header-info">
            <h2>{selectedForm.title}</h2>
            <p>{formSubmissions.length} respuesta(s) recibida(s)</p>
          </div>
        </div>

        <div className="submissions-stats">
          <div className="stat-card">
            <i className="fas fa-inbox"></i>
            <div className="stat-info">
              <span className="stat-value">{formSubmissions.length}</span>
              <span className="stat-label">Total Respuestas</span>
            </div>
          </div>
          <div className="stat-card">
            <i className="fas fa-clock"></i>
            <div className="stat-info">
              <span className="stat-value">
                {formSubmissions.filter(s => s.status === 'pending').length}
              </span>
              <span className="stat-label">Pendientes</span>
            </div>
          </div>
          <div className="stat-card">
            <i className="fas fa-check-circle"></i>
            <div className="stat-info">
              <span className="stat-value">
                {formSubmissions.filter(s => s.status === 'approved').length}
              </span>
              <span className="stat-label">Aprobadas</span>
            </div>
          </div>
          <div className="stat-card">
            <i className="fas fa-times-circle"></i>
            <div className="stat-info">
              <span className="stat-value">
                {formSubmissions.filter(s => s.status === 'rejected').length}
              </span>
              <span className="stat-label">Rechazadas</span>
            </div>
          </div>
        </div>

        <div className="submissions-list">
          {formSubmissions.map((submission) => (
            <div key={submission.id} className="submission-card">
              <div className="submission-header">
                <div className="submitter-info">
                  <i className="fas fa-user-circle"></i>
                  <div>
                    <div className="submitter-name">{submission.submittedBy}</div>
                    <div className="submission-date">
                      <i className="fas fa-calendar"></i> {submission.submittedDate}
                    </div>
                  </div>
                </div>
                <span className={`status-badge ${getStatusColor(submission.status)}`}>
                  {getStatusText(submission.status)}
                </span>
              </div>
              <div className="submission-preview">
                {Object.entries(submission.data).slice(0, 2).map(([question, answer], index) => (
                  <div key={index} className="preview-item">
                    <strong>{question}:</strong> {answer}
                  </div>
                ))}
                {Object.keys(submission.data).length > 2 && (
                  <div className="more-fields">
                    +{Object.keys(submission.data).length - 2} campo(s) más
                  </div>
                )}
              </div>
              <div className="submission-footer">
                <button 
                  className="btn-view-submission"
                  onClick={() => handleViewSubmission(submission)}
                >
                  <i className="fas fa-eye"></i> Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Vista principal - lista de formularios
  return (
    <div className="form-submissions-section">
      <div className="section-intro">
        <h2>Respuestas de Formularios Dinámicos</h2>
        <p>Visualiza y gestiona las respuestas recibidas de los formularios personalizados</p>
      </div>

      <div className="forms-grid">
        {formsWithSubmissions.map((form) => (
          <div key={form.id} className="form-submissions-card">
            <div className="card-icon">
              <i className={`fas ${form.icon}`}></i>
            </div>
            <div className="card-content">
              <div className="card-header">
                <h3>{form.title}</h3>
                <span className="category-badge">{form.category}</span>
              </div>
              <div className="card-stats">
                <div className="stat">
                  <i className="fas fa-inbox"></i>
                  <span>{form.totalSubmissions} respuestas</span>
                </div>
                {form.newSubmissions > 0 && (
                  <div className="stat new">
                    <i className="fas fa-bell"></i>
                    <span>{form.newSubmissions} nuevas</span>
                  </div>
                )}
                <div className="stat">
                  <i className="fas fa-clock"></i>
                  <span>Última: {form.lastSubmission}</span>
                </div>
              </div>
              <button 
                className="btn-view-responses"
                onClick={() => handleViewSubmissions(form)}
              >
                <i className="fas fa-folder-open"></i> Ver Respuestas
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FormSubmissionsSection
