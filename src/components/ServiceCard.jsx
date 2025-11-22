function ServiceCard({ service }) {
  return (
    <div className="service-card" style={{backgroundImage: `url(${service.image})`}}>
      <div className="service-card-overlay"></div>
      <div className="service-card-content">
        <h3>{service.title.toUpperCase()}</h3>
        <p>{service.description}</p>
      </div>
    </div>
  )
}

export default ServiceCard
