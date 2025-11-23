import { useState, useEffect } from 'react'
import { socialMediaAPI } from '../../services/api'
import SocialPost from './SocialPost'
import '../../styles/home/SocialMediaSection.css'

function SocialMediaSection() {
  const [instagramPosts, setInstagramPosts] = useState([])
  const [twitterPosts, setTwitterPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSocialMedia = async () => {
      try {
        const [instagram, twitter] = await Promise.all([
          socialMediaAPI.getByPlatform('instagram', 3),
          socialMediaAPI.getByPlatform('twitter', 3)
        ])
        setInstagramPosts(instagram)
        setTwitterPosts(twitter)
      } catch (error) {
        console.error('Error loading social media:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSocialMedia()
  }, [])

  return (
    <section className="social-section">
      <div className="container">
        <div className="social-grid">
          {/* Instagram Feed */}
          <div className="social-feed instagram-feed">
            <h3><i className="fab fa-instagram"></i> INSTAGRAM</h3>
            <div className="feed-header">
              <a href="https://www.instagram.com/lasdhq/" target="_blank" rel="noopener noreferrer">
                @lasdhq
              </a>
              <span className="post-count">5472 publicaciones</span>
            </div>
            <div className="instagram-posts">
              {loading ? (
                <div className="loading">Cargando publicaciones...</div>
              ) : (
                instagramPosts.map((post, index) => (
                  <SocialPost key={index} post={post} platform="instagram" />
                ))
              )}
            </div>
            <a 
              href="https://www.instagram.com/lasdhq/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              Síguenos en Instagram
            </a>
          </div>

          {/* Twitter Feed */}
          <div className="social-feed twitter-feed">
            <h3><i className="fab fa-twitter"></i> X.COM</h3>
            <div className="feed-header">
              <a href="https://twitter.com/LASDHQ/" target="_blank" rel="noopener noreferrer">
                @LASDHQ
              </a>
              <span className="follower-count">212,913 seguidores</span>
            </div>
            <div className="twitter-posts">
              {loading ? (
                <div className="loading">Cargando tweets...</div>
              ) : (
                twitterPosts.map((post, index) => (
                  <SocialPost key={index} post={post} platform="twitter" />
                ))
              )}
            </div>
            <a 
              href="https://twitter.com/LASDHQ/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              Síguenos en Twitter
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SocialMediaSection
