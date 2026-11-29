import Nav from '../components/Nav'
import Hero from '../components/Hero'
import About from '../components/About'
import Expertise from '../components/Expertise'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Education from '../components/Education'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { useReveal } from '../hooks/useReveal'

export default function Home() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Experience />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
