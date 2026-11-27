import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import ProductShowcase from './components/ProductShowcase'
import HowItWorks from './components/HowItWorks'
import Statistics from './components/Statistics'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import FinalCTAAndFooter from './components/FinalCTAAndFooter'
import AuthDemoModal from './components/AuthDemoModal'
import AuthPage from './components/AuthPage'

export default function App() {
  const [authView, setAuthView] = useState(() => {
    if (typeof window === 'undefined') return null
    if (window.location.hash === '#/login') return 'login'
    if (window.location.hash === '#/signup') return 'signup'
    return null
  })
  const [demoOpen, setDemoOpen] = useState(false)

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#/login') setAuthView('login')
      else if (window.location.hash === '#/signup') setAuthView('signup')
      else setAuthView(null)
    }
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const handleAction = (mode) => {
    if (mode === 'login' || mode === 'signup') {
      window.location.hash = `#/${mode}`
      setAuthView(mode)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (mode === 'demo') {
      setDemoOpen(true)
    }
  }

  const handleBackHome = () => {
    window.history.pushState('', document.title, window.location.pathname)
    setAuthView(null)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <AnimatePresence mode="wait">
      {authView ? (
        <AuthPage
          key="auth-view"
          initialMode={authView}
          onSwitchMode={(next) => {
            window.location.hash = `#/${next}`
            setAuthView(next)
          }}
          onBackHome={handleBackHome}
        />
      ) : (
        <div key="landing-view" className="min-h-screen bg-[#F8F6F2] text-[#1F2937]">
          <Navbar onOpenModal={handleAction} />

          <main>
            <Hero onOpenModal={handleAction} />
            <Features />
            <ProductShowcase />
            <HowItWorks />
            <Statistics />
            <Testimonials />
            <Pricing onOpenModal={handleAction} />
            <FAQ />
            <FinalCTAAndFooter onOpenModal={handleAction} />
          </main>

          <AuthDemoModal
            mode={demoOpen ? 'demo' : null}
            onClose={() => setDemoOpen(false)}
          />
        </div>
      )}
    </AnimatePresence>
  )
}
