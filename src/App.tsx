import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import EcoPets from './components/EcoPets'
import TechStack from './components/TechStack'
import Stats from './components/Stats'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <Header />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <EcoPets />
      <TechStack />
      <Footer />
    </div>
  )
}

export default App
