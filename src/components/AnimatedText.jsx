import { useEffect, useRef, useState } from 'react'

// Letters pop in each time the text scrolls into view
export default function AnimatedText({ text, delay = 0 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={ref} aria-label={text} role="text" className={`block ${seen ? 'in' : ''}`}>
      {[...text].map((char, i) => (
        <span key={i} aria-hidden="true" className="letter whitespace-pre" style={{ transitionDelay: `${delay + i * 60}ms` }}>{char}</span>
      ))}
    </span>
  )
}
