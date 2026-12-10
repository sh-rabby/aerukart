import { Link } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'
import { useLang } from '../context/LangContext'
import { LanguageIcon } from './SvgIcons'

export function SideRails() {
  const { lang, getAlternatePath, navigateWithTransition } = useLang()
  const t = siteConfig[lang]

  const handleLangSwitch = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(getAlternatePath())
  }

  return (
    <aside className="social-rail" aria-label={t.socialRailAriaLabel}>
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
        onClick={handleLangSwitch}
        className="language-switch"
        aria-label={t.switchLangLabel}
        title={t.switchLangLabel}
      >
        <LanguageIcon />
      </Link>
    </aside>
  )
}
