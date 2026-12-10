import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { homeData } from '../data/homeData'
import { projectsData, getProjectBySlug, workFiltersData } from '../data/projectsData'
import { useLang } from '../context/LangContext'
import { RollText } from '../components/RollText'
import { ArrowIcon, CarouselArrow } from '../components/SvgIcons'
import { ChromeScene } from '../components/ChromeScene'
import { ProjectCard } from '../components/ProjectCard'
import { CurvedMedia } from '../components/CurvedMedia'

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function chapterOpacity(progress, start, peakIn, peakOut, end) {
  if (progress <= start || progress >= end) return 0
  if (progress < peakIn) return smoothstep(start, peakIn, progress)
  if (progress > peakOut) return 1 - smoothstep(peakOut, end, progress)
  return 1
}

export function HomePage() {
  const { lang, toPath, navigateWithTransition } = useLang()
  const t = homeData[lang]
  const [heroProgress, setHeroProgress] = useState(0)
  const [activeTab, setActiveTab] = useState(0)
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  useEffect(() => {
    let raf = 0
    const updateProgress = () => {
      const el = heroRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      const prog = scrollable > 0 ? clamp(-rect.top / scrollable, 0, 1) : 0
      setHeroProgress(prog)
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleNav = (e, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(target)
  }

  // Hero & top-left glow fade out
  const introOpacity = 1 - smoothstep(0.02, 0.12, heroProgress)
  const homeGlowOpacity = 1 - smoothstep(0.04, 0.18, heroProgress)
  const introHidden = heroProgress > 0.12

  // 4 Story Chapters windows (non-overlapping with 3D chrome transitions)
  const chOpacities = [
    chapterOpacity(heroProgress, 0.11, 0.16, 0.27, 0.33),
    chapterOpacity(heroProgress, 0.36, 0.41, 0.50, 0.56),
    chapterOpacity(heroProgress, 0.58, 0.63, 0.72, 0.78),
    chapterOpacity(heroProgress, 0.80, 0.85, 0.96, 1.02),
  ]

  // Chrome 3D positioning keyframes across scroll
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 800
  const chromeVisible = smoothstep(0.06, 0.16, heroProgress)
  let chromeCenterX = 50
  let chromeCenterY = 64

  if (!isMobile) {
    if (heroProgress < 0.32) {
      chromeCenterX = 50
      chromeCenterY = 64
    } else if (heroProgress < 0.40) {
      const k = smoothstep(0.32, 0.40, heroProgress)
      chromeCenterX = 50 - 24 * k
      chromeCenterY = 64 - 16 * k
    } else if (heroProgress < 0.54) {
      chromeCenterX = 26
      chromeCenterY = 48
    } else if (heroProgress < 0.62) {
      const k = smoothstep(0.54, 0.62, heroProgress)
      chromeCenterX = 26 + 48 * k
      chromeCenterY = 48
    } else if (heroProgress < 0.76) {
      chromeCenterX = 74
      chromeCenterY = 48
    } else if (heroProgress < 0.84) {
      const k = smoothstep(0.76, 0.84, heroProgress)
      chromeCenterX = 74 - 24 * k
      chromeCenterY = 48 - 14 * k
    } else {
      chromeCenterX = 50
      chromeCenterY = 34
    }
  } else {
    chromeCenterX = 50
    chromeCenterY = heroProgress < 0.78 ? 64 : 34
  }

  const lightOpacity = smoothstep(0.10, 0.25, heroProgress) * (1 - smoothstep(0.88, 1.0, heroProgress) * 0.4)

  // Selected Work split: Bandy (featured), [Annaïs Paris, Junita], Playing Card (featured), [CRM TECH-O, Delphine, Aeruk 2025, Academy Rivals]
  const featuredBandy = getProjectBySlug('bandy')
  const gridPair1 = [getProjectBySlug('annais-paris'), getProjectBySlug('junita')]
  const featuredCards = getProjectBySlug('aeruk-playing-card')
  const gridGroup2 = [
    getProjectBySlug('crm-tech-o'),
    getProjectBySlug('les-biscuits-de-delphine'),
    getProjectBySlug('aeruk-site-2025'),
    getProjectBySlug('academy-rivals'),
  ]

  const currentTab = t.approach.tabs[activeTab]
  const tabCount = t.testimonials.items.length

  const onTestimonialsKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setTestimonialIdx((prev) => Math.max(0, prev - 1))
    } else if (e.key === 'ArrowRight') {
      setTestimonialIdx((prev) => Math.min(tabCount - 1, prev + 1))
    }
  }

  return (
    <>
      {/* Hero + Pinned Scroll Story */}
      <section ref={heroRef} className="hero">
        <div className="hero-stage">
          <div
            className="home-glow"
            aria-hidden="true"
            style={{ opacity: homeGlowOpacity }}
          />
          <div className="hero-grain" aria-hidden="true" />
          <div
            className="story-light"
            aria-hidden="true"
            style={{ opacity: lightOpacity }}
          />

          <div className="story-grid" aria-hidden="true">
            {Array.from({ length: 13 }).map((_, i) => (
              <i key={i} />
            ))}
          </div>

          <div
            className="hero-copy-anchor"
            style={{
              opacity: introOpacity,
              transform: `translateY(${-heroProgress * 80}px)`,
            }}
          >
            <div className="hero-copy" inert={introHidden ? true : undefined}>
              <h1>
                <span className="hero-line">
                  <span>{t.hero.line1}</span>
                </span>
                <span className="hero-line">
                  <span>
                    {t.hero.line2Prefix} <em>{t.hero.line2Em}</em>
                  </span>
                </span>
              </h1>
              <p>{t.hero.subtitle}</p>
              <Link
                to={toPath('/contact')}
                onClick={(e) => handleNav(e, toPath('/contact'))}
                className="button"
              >
                <RollText text={t.hero.cta} />
              </Link>
            </div>
          </div>

          {/* 3D Chrome Centerpiece */}
          <ChromeScene
            storyProgress={heroProgress}
            orbitActive={heroProgress > 0.14}
            orbitAriaLabel={t.hero.orbitControlAria}
            style={{
              opacity: heroProgress > 0.04 ? chromeVisible : 0,
              left: `${chromeCenterX}%`,
              top: `${chromeCenterY}%`,
              right: 'auto',
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* 4 Story Chapters */}
          <div className="story-chapters">
            {t.chapters.map((ch, idx) => (
              <article
                key={ch.id}
                className={`story-chapter ${ch.className}`}
                style={{ opacity: chOpacities[idx] }}
                aria-hidden={chOpacities[idx] < 0.05}
              >
                <h2>
                  <span className="hero-line">
                    <span>{ch.line1}</span>
                  </span>
                  <span className="hero-line">
                    <span>
                      <em>{ch.line2}</em>
                    </span>
                  </span>
                </h2>
                <p>{ch.description}</p>
              </article>
            ))}
          </div>

          {/* Collaborations Marquee */}
          <div
            className="hero-clients clients"
            aria-label={t.hero.clientsAria}
            inert={introHidden ? true : undefined}
            style={{
              opacity: introOpacity,
              '--client-count': homeData.clients.length,
            }}
          >
            <div className="clients-track">
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  className="clients-list"
                  aria-hidden={dup === 1 ? 'true' : undefined}
                >
                  {homeData.clients.map((c) => (
                    <li
                      key={`${dup}-${c.id}`}
                      className="client-logo"
                      data-client={c.id}
                      style={{ '--client-ratio': c.ratio }}
                    >
                      <img src={c.logo} alt={dup === 0 ? c.name : ''} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 01 / Selected Work */}
      <section id="projets" className="projects section-pad">
        <div className="section-heading">
          <h2>
            {t.selectedWork.heading}
            <br />
            <em>{t.selectedWork.headingEm}</em>
          </h2>
          <div className="project-heading-actions">
            <p className="eyebrow">{t.selectedWork.eyebrow}</p>
            <Link
              to={toPath('/work')}
              onClick={(e) => handleNav(e, toPath('/work'))}
              className="button button-blue"
            >
              <RollText text={t.selectedWork.cta} />
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <ProjectCard project={featuredBandy} featured />

        <div className="projects-grid">
          {gridPair1.map((proj, idx) => (
            <ProjectCard key={proj.slug} project={proj} gridIndex={idx} />
          ))}
        </div>

        <ProjectCard project={featuredCards} featured />

        <div className="projects-grid">
          {gridGroup2.map((proj, idx) => (
            <ProjectCard key={proj.slug} project={proj} gridIndex={idx} />
          ))}
        </div>
      </section>

      {/* 02 / Behind Aeruk */}
      <section id="a-propos" className="about section-pad">
        <p className="eyebrow">{t.behindAeruk.eyebrow}</p>
        <div>
          <h2>
            {t.behindAeruk.heading} <em>{t.behindAeruk.headingEm}</em>
          </h2>
          <p>{t.behindAeruk.body}</p>
          <Link
            to={toPath('/about')}
            onClick={(e) => handleNav(e, toPath('/about'))}
            className="button"
          >
            <RollText text={t.behindAeruk.cta} />
            <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* 03 / My Approach */}
      <section id="services" className="expertise section-pad">
        <div className="expertise-glow" aria-hidden="true" />
        <p className="eyebrow">{t.approach.eyebrow}</p>
        <h2 className="approach-title">
          {t.approach.heading}
          <br />
          <em>{t.approach.headingEm}</em>
        </h2>

        <div className="expertise-content">
          <div className="expertise-intro">
            <p>{t.approach.intro}</p>
            <div className="expertise-preview">
              {(() => {
                const proj = getProjectBySlug(currentTab.projectSlug)
                const tags = lang === 'fr' && proj.tagsFr ? proj.tagsFr : proj.tags
                const projTitle = lang === 'fr' && proj.titleFr ? proj.titleFr : proj.title
                const target = toPath(`/work/${proj.slug}`)
                return (
                  <div key={currentTab.id} className="expertise-frame active">
                    <Link
                      to={target}
                      onClick={(e) => handleNav(e, target)}
                      className="project-card"
                    >
                      <div className="project-image" style={{ aspectRatio: '16 / 9' }}>
                        <ul className="project-tags">
                          {tags.map((tg) => (
                            <li key={tg}>{tg}</li>
                          ))}
                        </ul>
                        <CurvedMedia
                          media={proj.thumbnail}
                          interactive
                          actionLabel={workFiltersData[lang].hoverAction}
                        />
                      </div>
                      <div className="project-meta">
                        <h3>
                          {projTitle} <ArrowIcon />
                        </h3>
                        <span className="project-year">{proj.year}</span>
                      </div>
                    </Link>
                  </div>
                )
              })()}
            </div>
          </div>

          <div className="expertise-list">
            <div role="tablist" aria-label={t.approach.tablistAria}>
              {t.approach.tabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeTab}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <span className="expertise-number">{tab.number}</span>
                  <span>
                    {tab.labelPrefix} <em>{tab.labelEm}</em>
                  </span>
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`panel-${currentTab.id}`}
              aria-labelledby={`tab-${currentTab.id}`}
            >
              <p>{currentTab.description}</p>
            </div>

            <Link
              to={currentTab.hash}
              onClick={(e) => handleNav(e, currentTab.hash)}
              className="button button-blue expertise-more"
            >
              <RollText text={t.approach.cta} />
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* 04 / Collaborations (Testimonials) */}
      <section
        id="avis"
        className="testimonials section-pad"
        aria-label={t.testimonials.regionAria}
        onKeyDown={onTestimonialsKeyDown}
      >
        <div className="testimonials-heading">
          <p className="eyebrow">{t.testimonials.eyebrow}</p>
          <h2>
            {t.testimonials.heading} <em>{t.testimonials.headingEm}</em>
          </h2>
        </div>

        <div className="testimonials-content">
          <span className="testimonials-quote-mark" aria-hidden="true">
            “
          </span>
          <div className="testimonials-track" tabIndex={0}>
            <div
              className="testimonials-slides"
              style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}
            >
              {t.testimonials.items.map((item, idx) => (
                <figure
                  key={idx}
                  className="testimonial"
                  aria-hidden={idx !== testimonialIdx}
                >
                  <blockquote>
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption>
                    <span className="testimonial-author">{item.author}</span>
                    <span className="testimonial-details">
                      {item.role}
                      {item.note ? ` · ${item.note}` : ''}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="testimonials-navigation">
            <span className="testimonials-counter">
              0{testimonialIdx + 1}
              <span>/ 0{tabCount}</span>
            </span>

            <div className="testimonials-arrows">
              <button
                type="button"
                aria-label={t.testimonials.prevAria}
                disabled={testimonialIdx === 0}
                onClick={() => setTestimonialIdx((i) => Math.max(0, i - 1))}
              >
                <CarouselArrow direction="left" />
              </button>
              <button
                type="button"
                aria-label={t.testimonials.nextAria}
                disabled={testimonialIdx === tabCount - 1}
                onClick={() => setTestimonialIdx((i) => Math.min(tabCount - 1, i + 1))}
              >
                <CarouselArrow direction="right" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
