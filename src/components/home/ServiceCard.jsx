import { useNavigate } from 'react-router-dom'

function ServiceCard({ service }) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (service.link.startsWith('/')) {
      navigate(service.link)
    } else if (service.link.startsWith('#')) {
      // Para links internos, scroll a la sección
      const element = document.querySelector(service.link)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <div 
      className="service-card" 
      style={{backgroundImage: `url(${service.image})`}}
      onClick={handleClick}
    >
      <div className="service-card-overlay"></div>
      <div className="service-card-content">
        <h3>{service.title.toUpperCase()}</h3>
        <p>{service.description}</p>
      </div>
    </div>
  )
}

export default ServiceCard
