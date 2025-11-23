import { Link } from 'react-router-dom'
import '../../styles/pages/ServicesDetail.css'

function ServicesDetail() {
  const services = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Firearms Administration',
      description: 'Information on PF, CCW, GC, LEO CCW and HL licenses. Find guides and application forms.',
      link: '#firearms'
    },
    {
      icon: 'fas fa-file-alt',
      title: 'Submit a Crime Report',
      description: 'Report non-emergency crimes or provide information about suspicious activities online.',
      link: '#report'
    },
    {
      icon: 'fas fa-heart',
      title: 'LGBTQ+ Community',
      description: 'Our commitment and resources dedicated to serving and protecting the LGBTQ+ community with respect.',
      link: '#lgbtq'
    },
    {
      icon: 'fas fa-car',
      title: 'Vehicle Inspection',
      description: 'Schedule vehicle inspections and find authorized inspection stations in Los Santos County.',
      link: '#vehicle'
    },
    {
      icon: 'fas fa-users',
      title: 'Community Programs',
      description: 'Learn about our community outreach programs, neighborhood watch, and crime prevention initiatives.',
      link: '#community'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Victim Services',
      description: 'Support and resources for victims of crime. Access counseling, legal assistance, and advocacy services.',
      link: '#victims'
    }
  ]

  return (
    <div className="services-detail">
      <div className="services-detail-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive law enforcement services for Los Santos County residents</p>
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
              <a href={service.link} className="service-detail-link">
                More Information <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>

        <div className="services-detail-actions">
          <Link to="/" className="btn-back">
            <i className="fas fa-arrow-left"></i> Back to Home
          </Link>
          <a href="#contact" className="btn-contact">
            Contact Us <i className="fas fa-phone"></i>
          </a>
        </div>
      </div>
    </div>
  )
}

export default ServicesDetail
