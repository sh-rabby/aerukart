import { useState } from 'react'
import { useLang } from '../context/LangContext'
import { caseStudyUi } from '../data/projectsData'

export function PaletteDeck({ palette = [] }) {
  const { lang } = useLang()
  const ui = caseStudyUi[lang]
  const [activeIndex, setActiveIndex] = useState(0)

  if (!palette.length) return null

  return (
    <section className="case-palette section-pad" aria-label={ui.paletteHeading}>
      <div className="case-palette-deck">
        <ul
          className="case-palette-cards"
          style={{ '--palette-color-count': palette.length }}
        >
          {palette.map((swatch, idx) => {
            const name = swatch.name[lang] || swatch.name.en
            const isActive = idx === activeIndex
            return (
              <li key={swatch.hex} data-active={isActive ? 'true' : 'false'}>
                <button
                  type="button"
                  className="case-palette-select"
                  aria-label={ui.paletteSelectAria.replace('{name}', name)}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                />
                <article
                  className="color-card"
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.textColor,
                  }}
                >
                  <dl className="color-card-values">
                    <div>
                      <dt>HEX</dt>
                      <dd className="color-card-hex">{swatch.hex}</dd>
                    </div>
                  </dl>
                  <p className="color-card-name">{name}</p>
                  <dl className="color-card-values">
                    <div>
                      <dt>RGB</dt>
                      <dd>{swatch.rgb}</dd>
                    </div>
                    <div>
                      <dt>CMYK</dt>
                      <dd>{swatch.cmyk}</dd>
                    </div>
                  </dl>
                  <span className="color-card-sample" aria-hidden="true">
                    Aa
                  </span>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
