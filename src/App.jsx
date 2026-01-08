import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Products from './sections/Products'
import Testimonials from './sections/Testimonials'
import AboutUs from './sections/AboutUs'
import ContactUs from './sections/ContactUs'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import LogoLoader from './components/LogoLoader'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['home', 'products', 'services', 'testimonials', 'about', 'contact']
          const scrollPosition = window.scrollY + 100

          for (const section of sections) {
            const element = document.getElementById(section)
            if (element) {
              const { offsetTop, offsetHeight } = element
              if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                setActiveSection(section)
                break
              }
            }
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="App">
      <LogoLoader onComplete={() => setIsLoading(false)} />
      <div style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.3s ease' }}>
        <Navbar activeSection={activeSection} />
        <main className="main-content">
          <Hero />
          <Products />
          <Services />
          <Testimonials />
          <AboutUs />
          <ContactUs />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  )
}

export default App

