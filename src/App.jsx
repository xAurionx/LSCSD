import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import SiteLinks from './components/layout/SiteLinks'
import VideoBanner from './components/home/VideoBanner'
import Hero from './components/home/Hero'
import SheriffSection from './components/home/SheriffSection'
import ServicesSection from './components/home/ServicesSection'
import SocialMediaSection from './components/home/SocialMediaSection'
import NewsSection from './components/home/NewsSection'
import ServicesDetail from './components/pages/ServicesDetail'
import StationsPage from './components/pages/StationsPage'
import JoinPage from './components/pages/JoinPage'
import NewsPage from './components/pages/NewsPage'
import ContactPage from './components/pages/ContactPage'
import CustodyPage from './components/pages/servicesPages/CustodyPage'
import FirearmsPage from './components/pages/servicesPages/FirearmsPage'
import LostWeaponsPage from './components/pages/servicesPages/LostWeaponsPage'
import ReportsPage from './components/pages/servicesPages/ReportsPage'
import FAQPage from './components/pages/servicesPages/FAQPage'
import CommunityPage from './components/pages/servicesPages/CommunityPage'
import CreateCharacterPage from './components/pages/CreateCharacterPage'
import MyApplications from './components/pages/MyApplications'
import IntranetLayout from './components/intranet/IntranetLayout'
import DiscordLogin from './components/auth/DiscordLogin'
import ProtectedRoute from './components/auth/ProtectedRoute'
import './styles/App.css'

function HomePage() {
  return (
    <>
      <VideoBanner />
      <Hero />
      <SheriffSection />
      <ServicesSection />
      <NewsSection />
      <SiteLinks />
    </>
  )
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const isIntranet = location.pathname.startsWith('/intranet')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="App">
      {!isIntranet && <Header isScrolled={isScrolled} />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<DiscordLogin />} />
        <Route path="/auth/callback" element={<DiscordLogin />} />
        <Route path="/services" element={<ServicesDetail />} />
        <Route path="/stations" element={<StationsPage />} />
        <Route path="/join" element={<JoinPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/custody" element={<CustodyPage />} />
        <Route path="/firearms" element={<FirearmsPage />} />
        <Route path="/firearms/:licenseId" element={<FirearmsPage />} />
        <Route path="/lost-weapons" element={<LostWeaponsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/create-character" element={<CreateCharacterPage />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/intranet" element={
          <ProtectedRoute requireOfficer={true}>
            <IntranetLayout />
          </ProtectedRoute>
        } />
      </Routes>
      {!isIntranet && <Footer />}
    </div>
  )
}

export default App
