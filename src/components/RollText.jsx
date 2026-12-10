export function RollText({ text }) {
  const chars = Array.from(text || '')
  return (
    <span className="roll-text-root">
      <span className="roll-text-label">{text}</span>
      <span className="roll-text-track" aria-hidden="true">
        {chars.map((char, index) => {
          const displayChar = char === ' ' ? '\u00A0' : char
          return (
            <span
              key={index}
              className="roll-text-letter"
              data-letter={displayChar}
              style={{ '--roll-delay': `${index * 18}ms` }}
            >
              {displayChar}
            </span>
          )
        })}
      </span>
    </span>
  )
}
