import { useState, useEffect } from 'react'
import { newsAPI } from '../../services/api'
import NewsCard from './NewsCard'
import '../../styles/home/NewsSection.css'

function NewsSection() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await newsAPI.getAll(6, 0)
        setNews(data)
      } catch (error) {
        console.error('Error loading news:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  return (
    <section className="news-section" id="noticias">
      <div className="container">
        <h2>ÚLTIMAS NOTICIAS</h2>
        {loading ? (
          <div className="loading">Cargando noticias...</div>
        ) : (
          <div className="news-grid">
            {news.map((item, index) => (
              <NewsCard key={item.id || index} news={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default NewsSection
