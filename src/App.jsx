import { Component, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Lenis from 'lenis'
import { LangProvider, useLang } from './context/LangContext'
import { siteConfig } from './data/siteConfig'
import { Header } from './components/Header'
import { SideRails } from './components/SideRails'
import { Footer } from './components/Footer'
import { PageTransition } from './components/PageTransition'
import { HomePage } from './pages/HomePage'
import { WorkPage } from './pages/WorkPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { AboutPage } from './pages/AboutPage'
import { ApproachPage } from './pages/ApproachPage'
import { ContactPage } from './pages/ContactPage'
import { LegalPage } from './pages/LegalPage'

function AppShell() {
  const { lang } = useLang()
  const t = siteConfig[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      {/* 12-Column Architectural Background Grid */}
      <div className="site-grid" aria-hidden="true">
        {Array.from({ length: 13 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>

      <Header />
      <SideRails />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal" element={<LegalPage />} />

          {/* French localized routes */}
          <Route path="/fr" element={<HomePage />} />
          <Route path="/fr/work" element={<WorkPage />} />
          <Route path="/fr/work/:slug" element={<CaseStudyPage />} />
          <Route path="/fr/about" element={<AboutPage />} />
          <Route path="/fr/approach" element={<ApproachPage />} />
          <Route path="/fr/contact" element={<ContactPage />} />
          <Route path="/fr/legal" element={<LegalPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <PageTransition />
    </div>
  )
}

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: '48px', color: '#f5f5f2', background: '#000', minHeight: '100vh' }}>
          <h1 style={{ fontSize: '24px', marginBottom: '12px' }}>Something went wrong</h1>
          <pre style={{ color: '#ffb4b4', whiteSpace: 'pre-wrap' }}>{String(this.state.error)}</pre>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <LangProvider>
          <AppShell />
        </LangProvider>
      </BrowserRouter>
    </AppErrorBoundary>
  )
}
