import ServiceCard from './ServiceCard'
import '../../styles/home/ServicesSection.css'

const services = [
  {
    id: 1,
    image: '/assets/home1.jpg',
    title: 'OPERACIONES DE CUSTODIA',
    description: 'Información sobre servicios de custodia para el área del Condado de Los Santos. Direcciones de cárceles, números de contacto, programación de visitas y otros servicios relacionados con la custodia.',
    link: '#custody'
  },
  {
    id: 2,
    image: '/assets/home2.jpg',
    title: 'ESTACIONES DE PATRULLA',
    description: 'Encuentra la estación del Sheriff del Condado de Los Santos que patrulla tu área. Encontrarás números de contacto, direcciones y noticias para tu área.',
    link: '#stations'
  },
  {
    id: 3,
    image: '/assets/home3.jpg',
    title: 'SERVICIOS JUDICIALES',
    description: 'Los servicios judiciales incluyen ubicaciones de tribunales, oficinas de servicios civiles, sitios de inspección de vehículos.',
    link: '#court'
  },
  {
    id: 4,
    image: '/assets/home4.jpg',
    title: 'ÚNETE A LSCSD',
    description: 'El Departamento del Sheriff del Condado de Los Santos está buscando personas calificadas que deseen comenzar su carrera en el diverso campo de la aplicación de la ley como Sheriff Adjunto o Personal Profesional.',
    link: '#careers'
  },
  {
    id: 5,
    image: '/assets/home5.jpg',
    title: 'REGISTROS E IDENTIFICACIÓN',
    description: 'Las responsabilidades de Registros e Identificación incluyen el archivo, la retención y la liberación de los registros del Departamento, proporcionando servicios de documentación completos para el Condado de Los Santos.',
    link: '#records'
  },
  {
    id: 6,
    image: '/assets/home6.jpg',
    title: 'TRANSPARENCIA',
    description: 'El Departamento del Sheriff del Condado de Los Santos cree en ser transparente respecto a nuestras actividades y esfuerzos policiales. La transparencia permite un análisis honesto relacionado con la calidad de nuestro trabajo y construye confianza dentro de las comunidades a las que servimos.',
    link: '#transparency'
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
