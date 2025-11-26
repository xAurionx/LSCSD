import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../../styles/pages/servicesPages/ReportsPage.css'

function ReportsPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    reporterName: '',
    reporterLastName: '',
    phone: '',
    email: '',
    reportType: '',
    incidentDate: '',
    incidentTime: '',
    incidentLocation: '',
    incidentDescription: '',
    suspectDescription: '',
    vehicleDescription: '',
    witnessInfo: '',
    hasEvidence: false,
    evidenceDescription: ''
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Denuncia enviada:', formData)
    alert('Denuncia enviada con éxito. Recibirá un número de caso para seguimiento.')
    setFormData({
      reporterName: '',
      reporterLastName: '',
      phone: '',
      email: '',
      reportType: '',
      incidentDate: '',
      incidentTime: '',
      incidentLocation: '',
      incidentDescription: '',
      suspectDescription: '',
      vehicleDescription: '',
      witnessInfo: '',
      hasEvidence: false,
      evidenceDescription: ''
    })
  }

  return (
    <div className="public-reports-page">
      <div className="public-reports-header">
        <h1>Enviar una Denuncia</h1>
        <p>Reporte delitos no urgentes o actividades sospechosas de forma segura</p>
      </div>

      <div className="public-alert-wrapper">
        <div className="public-alert-emergency">
          <i className="fas fa-exclamation-triangle"></i>
          <div>
            <h3>Para Emergencias</h3>
            <p>Si está en peligro inmediato o presenciando un crimen en progreso, llame al <strong>911</strong> inmediatamente. Este formulario es solo para reportes no urgentes.</p>
          </div>
        </div>
      </div>

      <div className="public-reports-container">
        <form className="public-reports-form" onSubmit={handleSubmit}>
          <div className="public-form-section">
            <h2>Información del Denunciante</h2>
            <div className="public-form-row">
              <div className="public-form-group">
                <label htmlFor="reporterName">Nombre *</label>
                <input
                  type="text"
                  id="reporterName"
                  name="reporterName"
                  value={formData.reporterName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="public-form-group">
                <label htmlFor="reporterLastName">Apellido *</label>
                <input
                  type="text"
                  id="reporterLastName"
                  name="reporterLastName"
                  value={formData.reporterLastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="public-form-row">
              <div className="public-form-group">
                <label htmlFor="phone">Teléfono *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="(555) 123-4567"
                  required
                />
              </div>
              <div className="public-form-group">
                <label htmlFor="email">Correo Electrónico *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="public-form-section">
            <h2>Detalles de la Denuncia</h2>
            <div className="public-form-group">
              <label htmlFor="reportType">Tipo de Denuncia *</label>
              <select
                id="reportType"
                name="reportType"
                value={formData.reportType}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccione un tipo</option>
                <option value="theft">Robo/Hurto</option>
                <option value="assault">Asalto/Agresión</option>
                <option value="vandalism">Vandalismo</option>
                <option value="fraud">Fraude/Estafa</option>
                <option value="drug">Actividad de Drogas</option>
                <option value="suspicious">Actividad Sospechosa</option>
                <option value="harassment">Acoso</option>
                <option value="other">Otro</option>
              </select>
            </div>

            <div className="public-form-row">
              <div className="public-form-group">
                <label htmlFor="incidentDate">Fecha del Incidente *</label>
                <input
                  type="date"
                  id="incidentDate"
                  name="incidentDate"
                  value={formData.incidentDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="public-form-group">
                <label htmlFor="incidentTime">Hora Aproximada *</label>
                <input
                  type="time"
                  id="incidentTime"
                  name="incidentTime"
                  value={formData.incidentTime}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="public-form-group">
              <label htmlFor="incidentLocation">Ubicación del Incidente *</label>
              <input
                type="text"
                id="incidentLocation"
                name="incidentLocation"
                value={formData.incidentLocation}
                onChange={handleInputChange}
                placeholder="Dirección o lugar específico"
                required
              />
            </div>

            <div className="public-form-group">
              <label htmlFor="incidentDescription">Descripción del Incidente *</label>
              <textarea
                id="incidentDescription"
                name="incidentDescription"
                value={formData.incidentDescription}
                onChange={handleInputChange}
                rows="6"
                placeholder="Describa lo que sucedió con el mayor detalle posible..."
                required
              />
            </div>
          </div>

          <div className="public-form-section">
            <h2>Información Adicional</h2>
            
            <div className="public-form-group">
              <label htmlFor="suspectDescription">Descripción del Sospechoso (si aplica)</label>
              <textarea
                id="suspectDescription"
                name="suspectDescription"
                value={formData.suspectDescription}
                onChange={handleInputChange}
                rows="3"
                placeholder="Descripción física, vestimenta, características distintivas..."
              />
            </div>

            <div className="public-form-group">
              <label htmlFor="vehicleDescription">Descripción de Vehículo (si aplica)</label>
              <textarea
                id="vehicleDescription"
                name="vehicleDescription"
                value={formData.vehicleDescription}
                onChange={handleInputChange}
                rows="3"
                placeholder="Marca, modelo, color, placas, características especiales..."
              />
            </div>

            <div className="public-form-group">
              <label htmlFor="witnessInfo">Información de Testigos</label>
              <textarea
                id="witnessInfo"
                name="witnessInfo"
                value={formData.witnessInfo}
                onChange={handleInputChange}
                rows="3"
                placeholder="Nombres y contactos de testigos (si los hay)"
              />
            </div>

            <div className="public-form-group public-checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="hasEvidence"
                  checked={formData.hasEvidence}
                  onChange={handleInputChange}
                />
                Poseo evidencia (fotos, videos, documentos)
              </label>
            </div>

            {formData.hasEvidence && (
              <div className="public-form-group">
                <label htmlFor="evidenceDescription">Descripción de la Evidencia</label>
                <textarea
                  id="evidenceDescription"
                  name="evidenceDescription"
                  value={formData.evidenceDescription}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Describa la evidencia que posee. Un investigador se pondrá en contacto para recopilarla."
                />
              </div>
            )}
          </div>

          <div className="public-form-disclaimer">
            <p>🔒 <strong>Confidencialidad:</strong> Su información será manejada de manera confidencial y solo será utilizada para propósitos de investigación. Proporcionar información falsa puede resultar en sanciones legales.</p>
          </div>

          <div className="public-form-actions">
            <button type="button" className="public-btn-cancel" onClick={() => navigate('/services')}>
              Cancelar
            </button>
            <button type="submit" className="public-btn-submit">
              Enviar Denuncia
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ReportsPage
