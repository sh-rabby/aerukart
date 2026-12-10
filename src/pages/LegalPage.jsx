import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { legalData } from '../data/legalData'
import { useLang } from '../context/LangContext'

export function LegalPage() {
  const { lang } = useLang()
  const t = legalData[lang]
  const location = useLocation()
  const [activeTab, setActiveTab] = useState(() =>
    location.hash === '#privacy' ? 'privacy' : 'legal'
  )

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  useEffect(() => {
    if (location.hash === '#privacy') {
      setActiveTab('privacy')
    } else if (location.hash === '#legal') {
      setActiveTab('legal')
    }
  }, [location.hash])

  const currentTabMeta = t.tabs.find((tab) => tab.id === activeTab) || t.tabs[0]

  return (
    <div className="legal-page section-pad">
      <div className="case-glow" aria-hidden="true" />

      <p className="eyebrow">{t.eyebrow}</p>
      <h1>
        {currentTabMeta.heading} <em>{currentTabMeta.headingEm}</em>
      </h1>

      <div className="legal-navigation" role="tablist" aria-label={t.eyebrow}>
        {t.tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => {
              setActiveTab(tab.id)
              window.history.replaceState(null, '', `#${tab.id}`)
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="legal-group" hidden={activeTab !== 'legal'}>
        {t.legalSections.map((sec) => (
          <section key={sec.title}>
            <h2>{sec.title}</h2>
            <div>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="legal-group" hidden={activeTab !== 'privacy'}>
        {t.privacySections.map((sec) => (
          <section key={sec.title}>
            <h2>{sec.title}</h2>
            <div>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {sec.cookies && (
                <dl className="privacy-cookies-list">
                  {sec.cookies.map((ck) => (
                    <div key={ck.name}>
                      <dt>
                        <strong>{ck.name}</strong>
                      </dt>
                      <dd>{ck.description}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
