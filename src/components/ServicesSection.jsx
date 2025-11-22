import { useState, useEffect } from 'react'
import { servicesAPI } from '../services/api'
import ServiceCard from './ServiceCard'
import '../styles/ServicesSection.css'
import '../styles/ServicesSection.css'

function ServicesSection() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await servicesAPI.getAll()
        setServices(data)
      } catch (error) {
        console.error('Error loading services:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  return (
    <section className="services-section" id="servicios">
      <div className="container">
        {loading ? (
          <div className="loading">Cargando servicios...</div>
        ) : (
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard key={service.id || index} service={service} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ServicesSection
