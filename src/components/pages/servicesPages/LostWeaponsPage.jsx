import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../../styles/pages/servicesPages/LostWeaponsPage.css'

function LostWeaponsPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    reportType: 'lost',
    ownerName: '',
    ownerLastName: '',
    phone: '',
    email: '',
    licenseNumber: '',
    weaponType: '',
    weaponBrand: '',
    weaponModel: '',
    serialNumber: '',
    caliber: '',
    incidentDate: '',
    incidentLocation: '',
    incidentDescription: '',
    policeReportNumber: '',
    hasPoliceReport: false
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
    console.log('Reporte de arma:', formData)
    alert('Reporte enviado con éxito. Nos pondremos en contacto pronto para seguimiento.')
    setFormData({
      reportType: 'lost',
      ownerName: '',
      ownerLastName: '',
      phone: '',
      email: '',
      licenseNumber: '',
      weaponType: '',
      weaponBrand: '',
      weaponModel: '',
      serialNumber: '',
      caliber: '',
      incidentDate: '',
      incidentLocation: '',
      incidentDescription: '',
      policeReportNumber: '',
      hasPoliceReport: false
    })
  }

  return (
    <div className="lost-weapons-page">
      <div className="lost-weapons-header">
        <h1>Reportar Arma Perdida o Robada</h1>
        <p>Complete el siguiente formulario para reportar la pérdida o robo de un arma de fuego</p>
      </div>

      <div className="lost-weapons-container">
        <div className="weapon-alert-info">
          <i className="fas fa-info-circle"></i>
          <div>
            <h3>Información Importante</h3>
            <ul>
              <li>Si su arma fue robada, debe presentar un reporte policial primero</li>
              <li>Mantenga su número de serie y documentación de la licencia a mano</li>
              <li>Este reporte ayuda a prevenir el uso indebido de armas perdidas o robadas</li>
              <li>Recibirá un número de caso para dar seguimiento a su reporte</li>
            </ul>
          </div>
        </div>

        <form className="weapon-form" onSubmit={handleSubmit}>
          <div className="weapon-form-section">
            <h2>Tipo de Reporte</h2>
            <div className="weapon-radio-group">
              <label className="weapon-radio-label">
                <input
                  type="radio"
                  name="reportType"
                  value="lost"
                  checked={formData.reportType === 'lost'}
                  onChange={handleInputChange}
                />
                <span>Arma Perdida</span>
              </label>
              <label className="weapon-radio-label">
                <input
                  type="radio"
                  name="reportType"
                  value="stolen"
                  checked={formData.reportType === 'stolen'}
                  onChange={handleInputChange}
                />
                <span>Arma Robada</span>
              </label>
            </div>
          </div>

          <div className="weapon-form-section">
            <h2>Información del Propietario</h2>
            <div className="weapon-form-row">
              <div className="weapon-form-group">
                <label htmlFor="ownerName">Nombre *</label>
                <input
                  type="text"
                  id="ownerName"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="weapon-form-group">
                <label htmlFor="ownerLastName">Apellido *</label>
                <input
                  type="text"
                  id="ownerLastName"
                  name="ownerLastName"
                  value={formData.ownerLastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="weapon-form-row">
              <div className="weapon-form-group">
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
              <div className="weapon-form-group">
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

            <div className="weapon-form-group">
              <label htmlFor="licenseNumber">Número de Licencia de Arma</label>
              <input
                type="text"
                id="licenseNumber"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleInputChange}
                placeholder="Ej: PF-2024-12345"
              />
            </div>
          </div>

          <div className="weapon-form-section">
            <h2>Información del Arma</h2>
            <div className="weapon-form-row">
              <div className="weapon-form-group">
                <label htmlFor="weaponType">Tipo de Arma *</label>
                <select
                  id="weaponType"
                  name="weaponType"
                  value={formData.weaponType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Seleccione...</option>
                  <option value="pistol">Pistola</option>
                  <option value="revolver">Revólver</option>
                  <option value="rifle">Rifle</option>
                  <option value="shotgun">Escopeta</option>
                  <option value="other">Otro</option>
                </select>
              </div>
              <div className="weapon-form-group">
                <label htmlFor="weaponBrand">Marca *</label>
                <input
                  type="text"
                  id="weaponBrand"
                  name="weaponBrand"
                  value={formData.weaponBrand}
                  onChange={handleInputChange}
                  placeholder="Ej: Glock, Smith & Wesson"
                  required
                />
              </div>
            </div>

            <div className="weapon-form-row">
              <div className="weapon-form-group">
                <label htmlFor="weaponModel">Modelo *</label>
                <input
                  type="text"
                  id="weaponModel"
                  name="weaponModel"
                  value={formData.weaponModel}
                  onChange={handleInputChange}
                  placeholder="Ej: 19, M&P Shield"
                  required
                />
              </div>
              <div className="weapon-form-group">
                <label htmlFor="caliber">Calibre *</label>
                <input
                  type="text"
                  id="caliber"
                  name="caliber"
                  value={formData.caliber}
                  onChange={handleInputChange}
                  placeholder="Ej: 9mm, .45 ACP, .308"
                  required
                />
              </div>
            </div>

            <div className="weapon-form-group">
              <label htmlFor="serialNumber">Número de Serie *</label>
              <input
                type="text"
                id="serialNumber"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleInputChange}
                placeholder="Número de serie del arma"
                required
              />
              <small>Este número es crucial para la recuperación del arma</small>
            </div>
          </div>

          <div className="weapon-form-section">
            <h2>Detalles del Incidente</h2>
            <div className="weapon-form-row">
              <div className="weapon-form-group">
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
              <div className="weapon-form-group">
                <label htmlFor="incidentLocation">Ubicación del Incidente *</label>
                <input
                  type="text"
                  id="incidentLocation"
                  name="incidentLocation"
                  value={formData.incidentLocation}
                  onChange={handleInputChange}
                  placeholder="Dirección o lugar donde ocurrió"
                  required
                />
              </div>
            </div>

            <div className="weapon-form-group">
              <label htmlFor="incidentDescription">Descripción del Incidente *</label>
              <textarea
                id="incidentDescription"
                name="incidentDescription"
                value={formData.incidentDescription}
                onChange={handleInputChange}
                rows="5"
                placeholder="Describa las circunstancias de la pérdida o robo del arma..."
                required
              />
            </div>

            <div className="weapon-form-group weapon-checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="hasPoliceReport"
                  checked={formData.hasPoliceReport}
                  onChange={handleInputChange}
                />
                Ya presenté un reporte policial
              </label>
            </div>

            {formData.hasPoliceReport && (
              <div className="weapon-form-group">
                <label htmlFor="policeReportNumber">Número de Reporte Policial</label>
                <input
                  type="text"
                  id="policeReportNumber"
                  name="policeReportNumber"
                  value={formData.policeReportNumber}
                  onChange={handleInputChange}
                  placeholder="Número de caso del reporte policial"
                />
              </div>
            )}
          </div>

          <div className="weapon-form-disclaimer">
            <p>⚠️ <strong>Advertencia Legal:</strong> Proporcionar información falsa en este reporte es un delito. Toda la información será verificada y puede ser utilizada en investigaciones criminales.</p>
          </div>

          <div className="weapon-form-actions">
            <button type="button" className="weapon-btn-cancel" onClick={() => navigate('/services')}>
              Cancelar
            </button>
            <button type="submit" className="weapon-btn-submit">
              Enviar Reporte
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LostWeaponsPage
