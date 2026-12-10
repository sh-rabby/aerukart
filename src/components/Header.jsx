import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'
import { useLang } from '../context/LangContext'
import { RollText } from './RollText'
import { MenuIcon, LanguageIcon } from './SvgIcons'

export function Header() {
  const { lang, toPath, getAlternatePath, navigateWithTransition } = useLang()
  const location = useLocation()
  const t = siteConfig[lang]
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const html = document.documentElement
    if (menuOpen) {
      html.classList.add('mobile-menu-open')
    } else {
      html.classList.remove('mobile-menu-open')
    }
    return () => html.classList.remove('mobile-menu-open')
  }, [menuOpen])

  const isNavActive = (itemTo) => {
    const current = location.pathname
    if (itemTo === '/work' || itemTo === '/fr/work') {
      return current === itemTo || current.startsWith(`${itemTo}/`)
    }
    return current === itemTo
  }

  const handleLinkClick = (e, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    setMenuOpen(false)
    navigateWithTransition(target)
  }

  return (
    <>
      <header className="site-header">
        <Link
          to={toPath('/')}
          onClick={(e) => handleLinkClick(e, toPath('/'))}
          className="brand"
          aria-label={t.homeAriaLabel}
        >
          <span className="brand-mark">
            <img src={siteConfig.brand.signatureSvg} alt={siteConfig.brand.name} />
          </span>
        </Link>

        <nav className="main-nav" aria-label={t.navAriaLabel}>
          {t.nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={(e) => handleLinkClick(e, item.to)}
              aria-current={isNavActive(item.to) ? 'page' : undefined}
            >
              <RollText text={item.label} />
            </Link>
          ))}
        </nav>

        <Link
          to={toPath('/contact')}
          onClick={(e) => handleLinkClick(e, toPath('/contact'))}
          className="button button-blue header-cta"
        >
          <RollText text={t.headerCta} />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t.closeMenuLabel : t.openMenuLabel}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <MenuIcon isOpen={menuOpen} />
        </button>
      </header>

      {/* Mobile 6-Band Curtain & Drawer */}
      <div className={`mobile-menu-bands ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="mobile-menu-band">
            <span style={{ transitionDelay: `${idx * 28}ms` }} />
          </div>
        ))}
      </div>

      {menuOpen && (
        <nav className="mobile-nav-drawer" aria-label={t.navAriaLabel}>
          {t.nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={(e) => handleLinkClick(e, item.to)}
              aria-current={isNavActive(item.to) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}

          <div className="menu-socials">
            {siteConfig.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${soc.label} ${t.newTabSuffix}`}
              >
                <img src={soc.icon} alt="" width="22" height="22" />
              </a>
            ))}
            <Link
              to={getAlternatePath()}
              onClick={(e) => handleLinkClick(e, getAlternatePath())}
              aria-label={t.switchLangLabel}
              className="language-switch"
            >
              <LanguageIcon />
            </Link>
          </div>
        </nav>
      )}
    </>
  )
}
