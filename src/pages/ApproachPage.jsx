import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { approachData } from '../data/approachData'
import { getProjectBySlug } from '../data/projectsData'
import { useLang } from '../context/LangContext'
import { RollText } from '../components/RollText'
import { ArrowIcon, ArrowDownRightIcon } from '../components/SvgIcons'
import { ProjectCard } from '../components/ProjectCard'

export function ApproachPage() {
  const { lang, toPath, navigateWithTransition } = useLang()
  const t = approachData[lang]
  const location = useLocation()
  const storyRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 800 : false
  )

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 800px)')
    const onChange = (e) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const hash = location.hash.replace('#', '')
    if (!hash) return
    const idx = t.disciplines.findIndex((d) => d.id === hash)
    if (idx >= 0) {
      setActiveIdx(idx)
      if (!isMobile && storyRef.current) {
        const top = storyRef.current.offsetTop
        const step = (storyRef.current.offsetHeight - window.innerHeight) / 3
        window.scrollTo({ top: top + idx * step + 10, behavior: 'smooth' })
      } else {
        const el = document.getElementById(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location.hash, t.disciplines, isMobile])

  useEffect(() => {
    if (isMobile) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = storyRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const scrollable = el.offsetHeight - window.innerHeight
        if (scrollable <= 0) return
        const p = Math.max(0, Math.min(0.999, -rect.top / scrollable))
        const nextIdx = Math.min(2, Math.floor(p * 3))
        setActiveIdx(nextIdx)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [isMobile])

  const jumpToDiscipline = (idx, id) => {
    setActiveIdx(idx)
    window.history.replaceState(null, '', `#${id}`)
    if (!isMobile && storyRef.current) {
      const top = storyRef.current.offsetTop
      const step = (storyRef.current.offsetHeight - window.innerHeight) / 3
      window.scrollTo({ top: top + idx * step + 16, behavior: 'smooth' })
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleNav = (e, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(target)
  }

  const visibleDisciplines = isMobile
    ? t.disciplines
    : [t.disciplines[activeIdx] || t.disciplines[0]]

  return (
    <div className="services-page">
      <div className="case-glow" aria-hidden="true" />

      <section className="services-intro section-pad">
        <p className="eyebrow">{t.eyebrow}</p>
        <div className="services-intro-row">
          <h1>
            {t.heading} <em>{t.headingEm}</em>
          </h1>
          <div className="services-intro-copy">
            <p>{t.summary}</p>
            <Link
              to={toPath('/contact')}
              onClick={(e) => handleNav(e, toPath('/contact'))}
              className="text-link"
            >
              {t.exploreLink} <ArrowIcon />
            </Link>
          </div>
        </div>

        <nav className="service-index" aria-label={t.switcherAria}>
          {t.disciplines.map((disc, idx) => (
            <a
              key={disc.id}
              href={`#${disc.id}`}
              onClick={(e) => {
                e.preventDefault()
                jumpToDiscipline(idx, disc.id)
              }}
            >
              <span className="eyebrow">{disc.number}</span>
              <span>{disc.shortTitle}</span>
              <ArrowDownRightIcon />
            </a>
          ))}
        </nav>
      </section>

      <section
        ref={storyRef}
        className={`services-story ${!isMobile ? 'is-service-story' : ''}`}
        style={!isMobile ? { height: '300svh' } : undefined}
      >
        <div className="services-stage">
          <div className="services-panels">
            {visibleDisciplines.map((disc) => {
              const project = getProjectBySlug(disc.projectSlug)
              return (
                <article
                  key={disc.id}
                  id={disc.id}
                  className="service-detail section-pad"
                >
                  <div className="service-heading">
                    <div className="service-heading-title">
                      <p className="eyebrow">{disc.eyebrow}</p>
                      <h2>
                        {disc.title} <em>{disc.titleEm}</em>
                      </h2>
                    </div>
                  </div>

                  <div className="service-details">
                    <p className="service-summary">{disc.summary}</p>
                    <div className="service-deliverables">
                      <p>{disc.deliverablesTitle}</p>
                      <ul>
                        {disc.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="service-actions">
                      <Link
                        to={toPath('/contact')}
                        onClick={(e) => handleNav(e, toPath('/contact'))}
                        className="button button-blue"
                      >
                        <RollText text={t.talkCta} />
                      </Link>
                      <Link
                        to={toPath('/work')}
                        onClick={(e) => handleNav(e, toPath('/work'))}
                        className="button"
                      >
                        <RollText text={t.workCta} />
                      </Link>
                    </div>
                  </div>

                  <div className="service-example">
                    <ProjectCard project={project} />
                  </div>
                </article>
              )
            })}
          </div>

          {!isMobile && (
            <nav className="services-progress" aria-label={t.switcherAria}>
              {t.disciplines.map((disc, idx) => (
                <button
                  key={disc.id}
                  type="button"
                  aria-current={idx === activeIdx ? 'step' : undefined}
                  onClick={() => jumpToDiscipline(idx, disc.id)}
                >
                  {disc.number}
                </button>
              ))}
            </nav>
          )}
        </div>
      </section>
    </div>
  )
}
