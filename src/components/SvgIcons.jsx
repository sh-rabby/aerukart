export function ArrowIcon({ className = '' }) {
  return (
    <svg
      className={`arrow-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  )
}

export function ArrowDownRightIcon({ className = '' }) {
  return (
    <svg
      className={`arrow-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M6 6 18 18M18 6v12H6" />
    </svg>
  )
}

export function CarouselArrow({ direction = 'left' }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {direction === 'left' ? (
        <path d="M20 12H4m6-6-6 6 6 6" />
      ) : (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      )}
    </svg>
  )
}

export function LanguageIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  )
}

export function MenuIcon({ isOpen = false }) {
  if (isOpen) {
    return (
      <svg className="menu-icon" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <path
          d="M7 7L23 23M23 7L7 23"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="square"
        />
      </svg>
    )
  }
  return (
    <svg className="menu-icon" viewBox="0 0 30 30" fill="currentColor" aria-hidden="true">
      <rect x="4" y="4" width="9" height="9" />
      <rect x="17" y="4" width="9" height="9" />
      <rect x="4" y="17" width="9" height="9" />
      <rect x="17" y="17" width="9" height="9" />
    </svg>
  )
}

export function AwwwardsBadgeSvg() {
  return (
    <svg
      width="53.08"
      height="171.358"
      viewBox="0 0 53.08 171.358"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="53.08" height="171.358" fill="#FFFFFF" />
      <g fill="#000000">
        <text
          x="26.54"
          y="33"
          fontSize="16"
          fontWeight="800"
          fontFamily="Satoshi, Arial, sans-serif"
          letterSpacing="-0.04em"
          textAnchor="middle"
        >
          W.
        </text>
        <text
          x="26.54"
          y="124"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Satoshi, Arial, sans-serif"
          letterSpacing="0.02em"
          textAnchor="middle"
          transform="rotate(-90 26.54 124)"
        >
          Nominee
        </text>
      </g>
    </svg>
  )
}
