function NewsCard({ news }) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', options)
  }

  return (
    <article className="news-card fade-in">
      <img 
        src={news.image} 
        alt={news.title} 
        className="news-image"
        onError={(e) => {
          e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22200%22%3E%3Crect fill=%22%23003366%22 width=%22400%22 height=%22200%22/%3E%3Ctext fill=%22%23d4af37%22 font-size=%2220%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3ELASD%3C/text%3E%3C/svg%3E'
        }}
      />
      <div className="news-content">
        <span className="news-date">{formatDate(news.date)}</span>
        <h3>{news.title}</h3>
        <p>{news.excerpt}</p>
        <a href={news.link} className="read-more">
          LEER MÁS <i className="fas fa-arrow-right"></i>
        </a>
      </div>
    </article>
  )
}

export default NewsCard
