import '../styles/VideoBanner.css'

import '../styles/VideoBanner.css'

function VideoBanner() {
  return (
    <section className="video-banner">
      <video autoPlay muted loop playsInline className="hero-video">
        <source src="https://lasd.org/wp-content/uploads/2025/02/Home_0392024_LASD_website_sizzle_3.mp4" type="video/mp4" />
        Tu navegador no soporta el elemento de video.
      </video>
      <div className="video-overlay"></div>
    </section>
  )
}

export default VideoBanner
