import ServiceCard from './ServiceCard'
import '../../styles/home/ServicesSection.css'

const services = [
  {
    id: 1,
    image: '/assets/home7.png',
    title: 'OPERACIONES DE CUSTODIA',
    description: 'Información sobre servicios de custodia para el área del Condado de Los Santos. Direcciones de cárceles, números de contacto, programación de visitas y otros servicios relacionados con la custodia.',
    link: '/custody'
  },
  {
    id: 2,
    image: '/assets/home2.jpg',
    title: 'ESTACIONES DE PATRULLA',
    description: 'Encuentra la estación del Sheriff del Condado de Los Santos que patrulla tu área. Encontrarás números de contacto, direcciones y noticias para tu área.',
    link: '/stations'
  },
  {
    id: 3,
    image: '/assets/home3.jpg',
    title: 'SERVICIOS JUDICIALES',
    description: 'Los servicios judiciales incluyen ubicaciones de tribunales, oficinas de servicios civiles, sitios de inspección de vehículos.',
    link: '#court'
  }
]

function ServicesSection() {
  return (
    <section className="services-section" id="servicios">
      <div className="container">
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
