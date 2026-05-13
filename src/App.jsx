import { useState } from 'react'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Skills     from './components/Skills'
import Projects, { AllProjectsPage } from './components/Projects'
import Experience from './components/Experience'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  const [showAllProjects, setShowAllProjects] = useState(false)

  if (showAllProjects) {
    return (
      <>
        <div className="grid-bg" />
        <div className="noise" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <AllProjectsPage onBack={() => setShowAllProjects(false)} />
      </>
    )
  }

  return (
    <>
      <div className="grid-bg" />
      <div className="noise" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects onViewMore={() => setShowAllProjects(true)} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
