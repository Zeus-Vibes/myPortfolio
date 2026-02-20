import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Achievements from './sections/Achievements'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Certificates from './sections/Certificates'
import BeyondAcademics from './sections/BeyondAcademics'
import Contact from './sections/Contact'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Achievements />
      <Skills />
      <Projects />
      <Certificates />
      <BeyondAcademics />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
