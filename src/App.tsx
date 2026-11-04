import { useScrollSmooth, useHeaderVisibility } from './hooks/gsap'
import './styles/typography.css'
import './styles/App.css'
import Header from './components/layout/header.tsx'
import About from './components/sections/about.tsx'
import Projects from './components/sections/projects.tsx'
import Experiences from './components/sections/experiences.tsx'
import Formation from './components/sections/formations.tsx'

function App() {
  useScrollSmooth()
  useHeaderVisibility()
  return (
    <>
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content" className="min-h-screen bg-neutral-50">
          <About />
          <Projects />
          <Experiences />
          <Formation />
          <About />
        </div>
      </div>
    </>
  )
}

export default App
