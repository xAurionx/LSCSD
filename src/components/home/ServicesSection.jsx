import ServiceCard from './ServiceCard'
import '../../styles/home/ServicesSection.css'

const services = [
  {
    id: 1,
    image: '/assets/home1.jpg',
    title: 'CUSTODY OPERATIONS',
    description: 'Custody Services information for the Los Santos County Area. Jail addresses, contact numbers, visitation scheduling and other custody related services.',
    link: '#custody'
  },
  {
    id: 2,
    image: '/assets/home2.jpg',
    title: 'PATROL STATIONS',
    description: 'Find the Los Santos County Sheriff station that patrols your area. You will find contact numbers, addresses, and news for your area.',
    link: '#stations'
  },
  {
    id: 3,
    image: '/assets/home3.jpg',
    title: 'COURT SERVICES',
    description: 'Court Services include court locations, Civil service offices, vehicle inspection sites.',
    link: '#court'
  },
  {
    id: 4,
    image: '/assets/home4.jpg',
    title: 'JOIN LSCSD',
    description: 'The Los Santos County Sheriff\'s Department is searching for qualified individuals looking to begin their career in the diverse field of law enforcement as a Deputy Sheriff or Professional Staff.',
    link: '#careers'
  },
  {
    id: 5,
    image: '/assets/home5.jpg',
    title: 'RECORDS AND IDENTIFICATION',
    description: 'Records and ID responsibilities include archival, retention, and release of the Department\'s records, providing comprehensive documentation services for Los Santos County.',
    link: '#records'
  },
  {
    id: 6,
    image: '/assets/home6.jpg',
    title: 'TRANSPARENCY',
    description: 'The Los Santos County Sheriff\'s Department believes in being forthcoming regarding our activities and policing efforts. Transparency allows honest analysis related to the quality of our work and builds trust within the communities we serve.',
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
