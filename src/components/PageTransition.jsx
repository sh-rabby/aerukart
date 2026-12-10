import { siteConfig } from '../data/siteConfig'
import { useLang } from '../context/LangContext'

export function PageTransition() {
  const { transitionActive } = useLang()

  return (
    <div
      className={`page-transition ${transitionActive ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      <div className="transition-tiles">
        {Array.from({ length: 14 }).map((_, idx) => (
          <div key={idx} className="transition-tile">
            <span
              className="transition-trail"
              style={{ transitionDelay: `${idx * 14}ms` }}
            />
            <span
              className="transition-cover"
              style={{ transitionDelay: `${idx * 14 + 45}ms` }}
            />
          </div>
        ))}
      </div>
      <div className="transition-brand">
        <img src={siteConfig.brand.signatureSvg} alt="" />
      </div>
    </div>
  )
}
