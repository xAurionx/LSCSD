import { Link, useNavigate } from 'react-router-dom'
import '../../styles/pages/ServicesDetail.css'

function ServicesDetail() {
  const navigate = useNavigate()

  const services = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Administración de Armas de Fuego',
      description: 'Información sobre licencias PF, CCW, GC, LEO CCW y HL. Encuentra guías y formularios de solicitud.',
      link: '/firearms'
    },
    {
      icon: 'fa-solid fa-gun',
      title: 'Reportar Arma Perdida o Robada',
      description: 'Informa de manera segura la pérdida o robo de tu arma de fuego para ayudar a prevenir su uso indebido.',
      link: '/lost-weapons'
    },
    {
      icon: 'fas fa-file-alt',
      title: 'Enviar una Denuncia',
      description: 'Reporta delitos no urgentes o proporciona información sobre actividades sospechosas en línea.',
      link: '/reports'
    },
    {
      icon: 'fas fa-handcuffs',
      title: 'Registro de Custodia',
      description: 'Consulta información sobre personas bajo custodia del departamento y el estado de los arrestos.',
      link: '/custody'
    },
    {
      icon: 'fas fa-users',
      title: 'Programas Comunitarios',
      description: 'Conoce nuestros programas de alcance comunitario, vigilancia vecinal e iniciativas de prevención del delito.',
      link: '/community'
    },
    {
      icon: 'fa-solid fa-question',
      title: 'Preguntas Frecuentes (FAQ)',
      description: 'Encuentra respuestas rápidas a preguntas comunes sobre nuestros servicios y procedimientos.',
      link: '/faq'
    },
    
  ]

  const handleServiceClick = (link) => {
    if (link.startsWith('/')) {
      navigate(link)
    } else if (link.startsWith('#')) {
      // Scroll to section (placeholder for future implementation)
      console.log('Navigate to section:', link)
    }
  }

  return (
    <div className="services-detail">
      <div className="services-detail-header">
        <div className="container">
          <h1>Servicios</h1>
          <p>Servicios integrales de aplicación de la ley para los residentes del Condado de Los Santos</p>
        </div>
      </div>

      <div className="container">
        <div className="services-detail-grid">
          {services.map((service, index) => (
            <div key={index} className="service-detail-card">
              <div className="service-detail-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button 
                onClick={() => handleServiceClick(service.link)} 
                className="service-detail-link"
              >
                Más Información <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          ))}
        </div>

        <div className="services-detail-actions">
          <Link to="/" className="btn-back">
            <i className="fas fa-arrow-left"></i> Volver a Inicio
          </Link>
          <a href="#contact" className="btn-contact">
            Contáctanos <i className="fas fa-phone"></i>
          </a>
        </div>
      </div>
    </div>
  )
}

export default ServicesDetail
