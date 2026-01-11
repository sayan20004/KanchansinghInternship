import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Journey from './components/Journey'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Achievements from './components/Achievements'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Journey />
      <Services />
      <Portfolio />
      <Achievements />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
