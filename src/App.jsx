import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Journey from './components/Journey'
import About from './components/About'
import Services from './components/Services'
import Location from './components/Location'
import Contact from './components/Contact'
import MapSection from './components/MapSection'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ScrollProgress from './components/ScrollProgress'

function App() {
  return (
    <div className="font-inter overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Journey />
      <About />
      <Services />
      <Location />
      <Contact />
      <MapSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
