import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { aboutData } from '../data/aboutData'
import { useLang } from '../context/LangContext'
import { RollText } from '../components/RollText'
import { ArrowIcon, ArrowDownRightIcon } from '../components/SvgIcons'

export function AboutPage() {
  const { lang, navigateWithTransition } = useLang()
  const t = aboutData[lang]
  const portraitMeta = aboutData.portrait[lang]
  const cvUrl = lang === 'fr' ? aboutData.cv.frUrl : aboutData.cv.enUrl

  const timelineRef = useRef(null)
  const itemRefs = useRef([])
  const [fillProgress, setFillProgress] = useState(0)
  const [reachedCount, setReachedCount] = useState(1)
  const [activeYear, setActiveYear] = useState(t.journey.items[0].year)

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const listEl = timelineRef.current
        if (!listEl) return
        const rect = listEl.getBoundingClientRect()
        const triggerY = window.innerHeight * 0.45
        const total = rect.height || 1
        const p = Math.max(0, Math.min(1, (triggerY - rect.top) / total))
        setFillProgress(p)

        let reached = 1
        let currentYear = t.journey.items[0].year
        itemRefs.current.forEach((node, idx) => {
          if (!node) return
          const r = node.getBoundingClientRect()
          if (r.top <= triggerY + 40) {
            reached = idx + 1
            currentYear = t.journey.items[idx].year
          }
        })
        setReachedCount(reached)
        setActiveYear(currentYear)
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [t.journey.items])

  const handleNav = (e, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(target)
  }

  return (
    <div className="about-page">
      <div className="case-glow" aria-hidden="true" />

      <section className="about-intro section-pad">
        <p className="eyebrow">{t.eyebrow}</p>
        <div className="about-intro-row">
          <h1>
            {t.heading} <em>{t.headingEm}</em>
          </h1>
          <div className="about-intro-copy">
            <p>{t.bio}</p>
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              <RollText text={t.cvLabel} />
              <ArrowDownRightIcon />
            </a>
          </div>
        </div>
      </section>

      <figure className="about-portrait section-pad">
        <div className="about-portrait-image">
          <img src={aboutData.portrait.src} alt={portraitMeta.alt} />
        </div>
        <figcaption className="eyebrow">
          <span>{portraitMeta.leftLabel}</span>
          <span>{portraitMeta.rightLabel}</span>
        </figcaption>
      </figure>

      <section className="about about-story section-pad">
        <p className="eyebrow">{t.story.eyebrow}</p>
        <div>
          <h2>
            {t.story.heading} <em>{t.story.headingEm}</em>
          </h2>
          {t.story.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          <Link
            to={t.story.ctaTo}
            onClick={(e) => handleNav(e, t.story.ctaTo)}
            className="button button-blue"
          >
            <RollText text={t.story.ctaLabel} />
            <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="about-journey journey-animated section-pad">
        <div className="journey-heading">
          <p className="eyebrow">{t.journey.eyebrow}</p>
          <h2>
            {t.journey.heading} <em>{t.journey.headingEm}</em>
          </h2>
          <div className="journey-year" aria-hidden="true">
            <span>{activeYear}</span>
            <span className="journey-year-caption">{t.journey.yearCaption}</span>
          </div>
        </div>

        <div className="journey-timeline" ref={timelineRef}>
          <div className="journey-rail" aria-hidden="true">
            <div
              className="journey-fill"
              style={{ transform: `scaleY(${fillProgress})` }}
            />
          </div>

          <ol className="journey-list">
            {t.journey.items.map((item, idx) => {
              const isReached = idx < reachedCount
              return (
                <li
                  key={`${item.date}-${item.title}`}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  className={`journey-item ${
                    item.highlight ? 'journey-item-highlight' : ''
                  } ${item.current ? 'is-current' : ''} ${
                    isReached ? 'is-reached' : ''
                  }`.trim()}
                >
                  <span className="journey-dot" aria-hidden="true" />
                  <p className="journey-meta">
                    <span className="journey-date">{item.date}</span>
                    <span>{item.type}</span>
                    <span>{item.location}</span>
                  </p>
                  <h3>{item.title}</h3>
                  <p className="journey-role">{item.role}</p>
                  <p className="journey-description">{item.description}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </div>
  )
}
