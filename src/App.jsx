import { MotionConfig } from 'framer-motion'
import { Flagship } from './sections/Flagship'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { About } from './sections/About'
import { AuditCTA } from './sections/AuditCTA'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Process } from './sections/Process'
import { Projects } from './sections/Projects'
import { Packages } from './sections/Packages'
import { Services } from './sections/Services'
import { Testimonials } from './sections/Testimonials'
import { FAQ } from './sections/FAQ'

export default function App() {
  return (
    <div className="relative min-h-dvh bg-page text-ink">
      <MotionConfig reducedMotion="user">
        <Navbar />
        <main>
          <Hero />
          <Flagship />
          <Services />
          <Projects />
          <About />
          <Process />
          <Packages />
          <Testimonials />
          <FAQ />
          <AuditCTA />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </div>
  )
}