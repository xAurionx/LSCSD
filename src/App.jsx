import { useState, useEffect } from 'react'
import Header from './components/Header'
import VideoBanner from './components/VideoBanner'
import Hero from './components/Hero'
import SheriffSection from './components/SheriffSection'
import ServicesSection from './components/ServicesSection'
import SocialMediaSection from './components/SocialMediaSection'
import NewsSection from './components/NewsSection'
import SiteLinks from './components/SiteLinks'
import Footer from './components/Footer'
import './styles/App.css'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="App">
      <Header isScrolled={isScrolled} />
      <VideoBanner />
      <Hero />
      <SheriffSection />
      <ServicesSection />
      <SocialMediaSection />
      <NewsSection />
      <SiteLinks />
      <Footer />
    </div>
  )
}

export default App
