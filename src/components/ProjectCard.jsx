import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { ArrowIcon } from './SvgIcons'
import { CurvedMedia } from './CurvedMedia'
import { workFiltersData } from '../data/projectsData'

export function ProjectCard({ project, featured = false, gridIndex = null }) {
  const { lang, toPath, navigateWithTransition } = useLang()
  const title = lang === 'fr' && project.titleFr ? project.titleFr : project.title
  const tags = lang === 'fr' && project.tagsFr ? project.tagsFr : project.tags
  const actionLabel = workFiltersData[lang].hoverAction
  const target = toPath(`/work/${project.slug}`)

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(target)
  }

  let gridColStyle
  if (!featured && gridIndex !== null) {
    const isRight = gridIndex % 2 === 1
    const isNarrow = project.cardFormat === 'square' || project.cardFormat === 'portrait'
    if (isRight) {
      gridColStyle = { '--card-col': isNarrow ? '7 / 11' : '6 / 11' }
    } else {
      gridColStyle = { '--card-col': isNarrow ? '1 / 5' : '1 / 6' }
    }
  }

  return (
    <Link
      to={target}
      onClick={handleClick}
      className={`project-card ${featured ? 'featured-project' : ''}`.trim()}
      data-format={project.cardFormat}
      data-align={featured && project.homeAlign ? project.homeAlign : undefined}
      style={gridColStyle}
    >
      <div
        className="project-image"
        data-aspect-ratio={project.aspectRatio}
        style={{ aspectRatio: project.aspectRatio }}
      >
        <ul className="project-tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <CurvedMedia media={project.thumbnail} interactive actionLabel={actionLabel} />
      </div>

      <div className="project-meta">
        <h3>
          {title} <ArrowIcon />
        </h3>
        <span className="project-year">{project.year}</span>
      </div>
    </Link>
  )
}
