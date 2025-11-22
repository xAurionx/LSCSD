function ServiceCard({ service }) {
  const getBackgroundImage = (title) => {
    const images = {
      'CUSTODY OPERATIONS': 'url(https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800)',
      'PATROL STATIONS': 'url(https://images.unsplash.com/photo-1593003290151-11f097f2e1de?w=800)',
      'COURT SERVICES': 'url(https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800)',
      'JOIN LASD': 'url(https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800)',
      'RECORDS AND IDENTIFICATION': 'url(https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800)',
      'TRANSPARENCY': 'url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800)',
    }
    return images[title.toUpperCase()] || 'linear-gradient(135deg, #354920 0%, #4a6329 100%)'
  }

  return (
    <div className="service-card" style={{backgroundImage: getBackgroundImage(service.title)}}>
      <div className="service-card-overlay"></div>
      <div className="service-card-content">
        <h3>{service.title.toUpperCase()}</h3>
        <p>{service.description}</p>
      </div>
    </div>
  )
}

export default ServiceCard
