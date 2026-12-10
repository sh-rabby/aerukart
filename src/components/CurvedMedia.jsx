import { useEffect, useRef, useState } from 'react'
import { ArrowIcon } from './SvgIcons'
import { caseStudyUi } from '../data/projectsData'
import { useLang } from '../context/LangContext'

const MASK_TILES = Array.from({ length: 24 }, (_, i) => {
  const col = i % 6
  const row = Math.floor(i / 6)
  return col * 45 + row * 75
})

export function CurvedMedia({
  media,
  interactive = false,
  actionLabel = 'View',
  className = '',
  hasSoundToggle = false,
}) {
  const { lang } = useLang()
  const ui = caseStudyUi[lang]
  const rootRef = useRef(null)
  const videoRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [pointerActive, setPointerActive] = useState(false)
  const [pointerPos, setPointerPos] = useState({ x: '50%', y: '50%' })
  const [isPaused, setIsPaused] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 800 : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 800px)')
    const onChange = (e) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true)
            if (videoRef.current && videoRef.current.paused && !isPaused) {
              videoRef.current.play().catch(() => {})
            }
          }
        })
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isPaused])

  const handlePointerMove = (e) => {
    if (!interactive || !rootRef.current) return
    const rect = rootRef.current.getBoundingClientRect()
    const x = `${Math.max(24, Math.min(rect.width - 24, e.clientX - rect.left))}px`
    const y = `${Math.max(24, Math.min(rect.height - 24, e.clientY - rect.top))}px`
    setPointerPos({ x, y })
  }

  const videoSrc =
    isMobile && media.srcMobile ? media.srcMobile : media.srcDesktop || media.src

  const togglePlay = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      setIsPaused(false)
    } else {
      v.pause()
      setIsPaused(true)
    }
  }

  const toggleSound = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setIsMuted(v.muted)
  }

  return (
    <div
      ref={rootRef}
      className={`curved-image ${className}`.trim()}
      data-interactive={interactive ? 'true' : undefined}
      data-pointer-active={interactive && pointerActive ? 'true' : undefined}
      style={{
        '--pointer-x': pointerPos.x,
        '--pointer-y': pointerPos.y,
      }}
      onPointerEnter={() => interactive && setPointerActive(true)}
      onPointerLeave={() => interactive && setPointerActive(false)}
      onPointerMove={handlePointerMove}
    >
      <div className="image-fallback">
        {media.type === 'video' ? (
          <video
            ref={videoRef}
            className="project-video"
            src={videoSrc}
            poster={media.poster}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            style={
              media.objectPosition ? { objectPosition: media.objectPosition } : undefined
            }
          />
        ) : (
          <img
            src={media.src}
            alt={media.alt || ''}
            style={
              media.objectPosition ? { objectPosition: media.objectPosition } : undefined
            }
          />
        )}
      </div>

      {/* 24-tile staggered mask reveal */}
      <div className={`image-mask ${revealed ? 'is-revealed' : ''}`} aria-hidden="true">
        {MASK_TILES.map((delay, idx) => (
          <span key={idx} style={{ transitionDelay: `${delay}ms` }} />
        ))}
      </div>

      {interactive && (
        <div className="image-action" aria-hidden="true">
          <span className="image-action-arrow">
            <ArrowIcon />
          </span>
          <span className="image-action-label">
            <span>{actionLabel}</span>
          </span>
        </div>
      )}

      {hasSoundToggle && media.type === 'video' && (
        <div className="video-controls">
          <button type="button" className="video-toggle" onClick={togglePlay}>
            {isPaused ? ui.play : ui.pause}
          </button>
          <button type="button" className="video-toggle" onClick={toggleSound}>
            {isMuted ? ui.soundOff : ui.soundOn}
          </button>
        </div>
      )}
    </div>
  )
}
