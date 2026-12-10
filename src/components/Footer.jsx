import { Link } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'
import { useLang } from '../context/LangContext'
import { ArrowIcon } from './SvgIcons'
import { RollText } from './RollText'

export function Footer() {
  const { lang, toPath, navigateWithTransition } = useLang()
  const t = siteConfig[lang]
  const f = t.footer

  const handleNav = (e, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(target)
  }

  return (
    <footer className="footer section-pad">
      <Link
        to={toPath('/contact')}
        onClick={(e) => handleNav(e, toPath('/contact'))}
        className="footer-invitation"
      >
        <div>
          <h2>
            {f.heading}
            <br />
            <em>{f.headingEm}</em>
          </h2>
          <p className="footer-description">{f.description}</p>
        </div>
        <span aria-hidden="true">
          <ArrowIcon />
        </span>
      </Link>

      <a className="footer-email" href={`mailto:${siteConfig.brand.email}`}>
        {siteConfig.brand.email}
      </a>

      <Link
        to={toPath('/')}
        onClick={(e) => handleNav(e, toPath('/'))}
        className="footer-signature"
        aria-label={f.backToHomeAria}
      >
        <span>{f.wordmark}</span>
      </Link>

      <div className="footer-bottom">
        <span>{f.copyright}</span>

        <nav aria-label={t.socialRailAriaLabel}>
          {siteConfig.socials.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${soc.label} ${t.newTabSuffix}`}
            >
              <RollText text={soc.label} />
              <ArrowIcon />
            </a>
          ))}
        </nav>

        <div className="footer-legal">
          <Link to={f.legalTo} onClick={(e) => handleNav(e, f.legalTo)}>
            {f.legalLabel}
          </Link>
        </div>
      </div>
    </footer>
  )
}
