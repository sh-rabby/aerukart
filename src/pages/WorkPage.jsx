import { useEffect, useMemo, useState } from 'react'
import { projectsData, workFiltersData } from '../data/projectsData'
import { useLang } from '../context/LangContext'
import { ProjectCard } from '../components/ProjectCard'

const DISCIPLINES = [
  '3D Design',
  'Art Direction',
  'Motion Design',
  'UX/UI Design',
  'WordPress',
]

const DISCIPLINE_LABELS_FR = {
  '3D Design': '3D Design',
  'Art Direction': 'Direction Artistique',
  'Motion Design': 'Motion Design',
  'UX/UI Design': 'UX/UI Design',
  WordPress: 'WordPress',
}

export function WorkPage() {
  const { lang } = useLang()
  const t = workFiltersData[lang]
  const [selectedFilter, setSelectedFilter] = useState('ALL')

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'ALL') return projectsData
    return projectsData.filter((p) => p.tags.includes(selectedFilter))
  }, [selectedFilter])

  const countText =
    filteredProjects.length === 1
      ? t.shownSingular
      : t.shownPlural.replace('{count}', String(filteredProjects.length))

  // Build rows matching reference layout: featured items stand alone, non-featured group in 2-col staggered grid
  const segments = useMemo(() => {
    const out = []
    let buffer = []
    filteredProjects.forEach((proj) => {
      if (proj.featuredLayout && selectedFilter === 'ALL') {
        if (buffer.length) {
          out.push({ type: 'grid', items: buffer })
          buffer = []
        }
        out.push({ type: 'featured', item: proj })
      } else {
        buffer.push(proj)
      }
    })
    if (buffer.length) {
      out.push({ type: 'grid', items: buffer })
    }
    return out
  }, [filteredProjects, selectedFilter])

  return (
    <div className="projects-page">
      <div className="case-glow" aria-hidden="true" />

      <section className="projects-intro section-pad">
        <p className="eyebrow">{t.eyebrow}</p>
        <div className="projects-intro-row">
          <h1>
            {t.heading} <em>{t.headingEm}</em>
          </h1>
          <div className="projects-intro-copy">
            <p>{t.subtitle}</p>
            <p className="eyebrow">{t.totalLabel}</p>
          </div>
        </div>
      </section>

      <section className="projects projects-archive section-pad">
        <div className="project-filter-bar" style={{ gridColumn: '1 / -1' }}>
          <div className="project-filters" role="group" aria-label={t.filterAria}>
            <button
              type="button"
              aria-pressed={selectedFilter === 'ALL'}
              onClick={() => setSelectedFilter('ALL')}
            >
              {t.allLabel}
            </button>
            {DISCIPLINES.map((disc) => (
              <button
                key={disc}
                type="button"
                aria-pressed={selectedFilter === disc}
                onClick={() => setSelectedFilter(disc)}
              >
                {lang === 'fr' ? DISCIPLINE_LABELS_FR[disc] : disc}
              </button>
            ))}
          </div>
          <span className="eyebrow project-filter-count">{countText}</span>
        </div>

        {segments.length === 0 ? (
          <p className="empty-projects">{t.emptyMessage}</p>
        ) : (
          segments.map((seg, idx) =>
            seg.type === 'featured' ? (
              <ProjectCard key={seg.item.slug} project={seg.item} featured />
            ) : (
              <div key={`grid-${idx}`} className="projects-grid">
                {seg.items.map((proj, pIdx) => (
                  <ProjectCard key={proj.slug} project={proj} gridIndex={pIdx} />
                ))}
              </div>
            )
          )
        )}
      </section>
    </div>
  )
}
