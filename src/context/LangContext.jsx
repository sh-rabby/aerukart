import { createContext, useContext, useState, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const isFr = location.pathname === '/fr' || location.pathname.startsWith('/fr/')
  const lang = isFr ? 'fr' : 'en'
  const prefix = isFr ? '/fr' : ''

  const [cookiesOpen, setCookiesOpen] = useState(false)

  const [transitionActive, setTransitionActive] = useState(false)

  const toPath = useCallback(
    (path) => {
      if (!path) return prefix || '/'
      if (path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:')) {
        return path
      }
      const clean = path.startsWith('/fr') ? path.slice(3) || '/' : path
      if (!isFr) return clean
      return clean === '/' ? '/fr' : `/fr${clean}`
    },
    [isFr, prefix]
  )

  const getAlternatePath = useCallback(() => {
    const full = location.pathname + (location.hash || '')
    if (isFr) {
      const stripped = full.replace(/^\/fr(?=\/|$)/, '')
      return stripped || '/'
    }
    return full === '/' ? '/fr' : `/fr${full}`
  }, [isFr, location.pathname, location.hash])

  const navigateWithTransition = useCallback(
    (targetPath) => {
      if (targetPath === location.pathname + location.hash) return
      setTransitionActive(true)
      setTimeout(() => {
        navigate(targetPath)
        window.scrollTo(0, 0)
        setTimeout(() => {
          setTransitionActive(false)
        }, 320)
      }, 280)
    },
    [location.pathname, location.hash, navigate]
  )

  return (
    <LangContext.Provider
      value={{
        lang,
        isFr,
        prefix,
        toPath,
        getAlternatePath,
        cookiesOpen,
        setCookiesOpen,
        transitionActive,
        navigateWithTransition,
      }}
    >
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
