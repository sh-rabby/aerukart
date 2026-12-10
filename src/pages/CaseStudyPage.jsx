import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  getProjectBySlug,
  caseStudyUi,
  toolMeta,
} from '../data/projectsData'
import { useLang } from '../context/LangContext'
import { ArrowIcon } from '../components/SvgIcons'
import { RollText } from '../components/RollText'
import { CurvedMedia } from '../components/CurvedMedia'
import { PaletteDeck } from '../components/PaletteDeck'
import { ProjectCard } from '../components/ProjectCard'

export function CaseStudyPage() {
  const { slug } = useParams()
  const { lang, toPath, navigateWithTransition } = useLang()
  const ui = caseStudyUi[lang]
  const project = getProjectBySlug(slug)
  const nextProject = getProjectBySlug(project.nextSlug)
  const title = lang === 'fr' && project.titleFr ? project.titleFr : project.title
  const tags = lang === 'fr' && project.tagsFr ? project.tagsFr : project.tags

  useEffect(() => {
    document.title = `Aeruk | ${title}`
  }, [title])

  const handleBack = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(toPath('/work'))
  }

  return (
    <article className={`case-page case-${project.slug}`}>
      <div className="case-glow" aria-hidden="true" />

      <header className="case-intro section-pad">
        <Link
          to={toPath('/work')}
          onClick={handleBack}
          className="text-link back-link"
        >
          ← {ui.backToWork}
        </Link>

        <div className="case-intro-row">
          <div className="case-heading">
            <h1>{title}</h1>
            <p className="case-summary">{project.subtitle[lang]}</p>
          </div>

          <div className="case-info">
            <p className="eyebrow">{project.typeLabel[lang]}</p>
            <p className="eyebrow">{tags.join(' · ')}</p>
            {project.client && (
              <p className="eyebrow">
                {ui.clientLabel} {project.client}
              </p>
            )}
            <p className="eyebrow">{project.year}</p>

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-blue"
              >
                <RollText
                  text={
                    project.externalKind === 'figma'
                      ? ui.openFigma
                      : ui.visitExternal
                  }
                />
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Cover Media */}
      <figure
        className="case-cover"
        data-aspect-ratio={project.cover.aspectRatio}
        style={{ aspectRatio: project.cover.aspectRatio }}
      >
        <CurvedMedia
          media={project.cover}
          hasSoundToggle={Boolean(project.cover.hasSoundToggle)}
        />
      </figure>

      {/* Tools Used */}
      {project.tools && project.tools.length > 0 && (
        <section className="case-tools section-pad">
          <div className="case-tools-inner">
            <h2>{ui.toolsHeading}</h2>
            <ul>
              {project.tools.map((toolKey) => {
                const tool = toolMeta[toolKey]
                if (!tool) return null
                return (
                  <li key={toolKey} className="case-tool-icon" title={tool.name}>
                    <img src={tool.icon} alt={tool.name} width="24" height="24" />
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Ordered Narrative, Galleries & Palette */}
      {project.blocks.map((block, index) => {
        if (block.kind === 'palette') {
          return <PaletteDeck key={`palette-${index}`} palette={project.palette} />
        }

        if (block.kind === 'story') {
          const paras = block.paragraphs[lang] || block.paragraphs.en
          return (
            <section key={`story-${index}`} className="case-story section-pad">
              <p className="eyebrow">{block.eyebrow[lang]}</p>
              <div>
                <h2>
                  {block.heading[lang]} <em>{block.headingEm[lang]}</em>
                </h2>
                {paras.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </section>
          )
        }

        if (block.kind === 'gallery') {
          const variantClass = `gallery-${block.variant || 'full'}`
          return (
            <figure
              key={`gallery-${index}`}
              className={`case-gallery ${variantClass} section-pad`}
            >
              <div className="gallery-images has-format-grid">
                {block.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="media-format-cell"
                    style={{ '--media-column': item.column || '1 / -1' }}
                    data-staggered={item.staggered ? 'true' : undefined}
                  >
                    <div
                      className="gallery-image"
                      data-aspect-ratio={item.aspectRatio}
                      style={{ aspectRatio: item.aspectRatio }}
                    >
                      <CurvedMedia media={item} />
                    </div>
                  </div>
                ))}
              </div>
              {block.caption && (
                <figcaption className="eyebrow">{block.caption[lang]}</figcaption>
              )}
            </figure>
          )
        }

        return null
      })}

      {/* Next Project */}
      <section className="next-project section-pad">
        <h2 className="eyebrow next-project-heading">{ui.nextProject}</h2>
        <ProjectCard project={nextProject} featured />
      </section>
    </article>
  )
}
