import { Route, Routes } from 'react-router'
import { useScrollSmooth, useHeaderVisibility } from './hooks/gsap'
import { useRouteChange } from './hooks/use-page'
import './styles/typography.css'
import './styles/App.css'
import Header from './components/layout/header.tsx'
import Footer from './components/layout/footer.tsx'
import Home from './pages/home.tsx'
import ProjectPage from './pages/project.tsx'
import NotFound from './pages/not-found.tsx'

function App() {
  useScrollSmooth()
  useHeaderVisibility()
  useRouteChange()
  return (
    <>
      <a href="#contenu" className="skip-link button-text">Aller au contenu</a>
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content" className="min-h-screen bg-neutral-50">
          <main id="contenu" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projets/:slug" element={<ProjectPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default App
