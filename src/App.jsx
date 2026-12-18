import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ClientWork from './components/ClientWork'
import Skills from './components/Skills'
import Credentials from './components/Credentials'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <ClientWork />
        <Skills />
        <Credentials />
        <Contact />
      </main>
    </>
  )
}
