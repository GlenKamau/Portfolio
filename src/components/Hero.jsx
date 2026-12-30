import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import AnimatedText from './AnimatedText'
import { SocialLinks } from './Icons'
import { profile } from '../data/profile'

const words = ['Software', 'Engineer']

export default function Hero() {
  const section = useRef(null)
  const intro = useRef(null)

  useEffect(() => {
    const update = () => {
      const box = section.current.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)))
      section.current.style.setProperty('--p', p)
      intro.current.style.opacity = Math.max(0, 1 - p * 3)
      intro.current.style.visibility = p > 0.33 ? 'hidden' : 'visible'
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section ref={section} className="relative -mt-20 h-[260svh]" style={{ '--p': 0 }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div aria-hidden="true" className="words absolute inset-0 flex flex-col justify-center pl-3 font-display font-bold leading-[.85] text-accent">
          {words.map((word, row) => (
            <div key={word} className="whitespace-nowrap">
              {[...word].map((char, i) => {
                const n = row * 8 + i // 0 (the S) to 15 (the last r)
                return <span key={i} style={{ fontSize: `${23 * (1 - n * 0.042)}vw`, opacity: 1 - n * 0.05 }}>{char}</span>
              })}
            </div>
          ))}
        </div>

        <img src="/images/cutout.webp" alt={`${profile.firstName} ${profile.lastName}`} className="photo z-10" />

        <div ref={intro} className="wrap relative z-20 space-y-2 pt-20 md:flex md:h-full md:w-1/2 md:flex-col md:justify-center md:space-y-5 md:pt-0">
          <span className="drop relative inline-block w-fit bg-neutral-800 px-4 py-2 text-white after:absolute after:left-4 after:top-full after:border-8 after:border-transparent after:border-t-neutral-800">It’s me</span>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            <AnimatedText text={profile.firstName} delay={500} />
            <AnimatedText text={profile.lastName} delay={1100} />
          </h1>
          <p className="font-semibold md:text-xl">{profile.role}</p>
          <p className="max-w-md text-sm md:text-base">{profile.intro}</p>
          <div className="flex items-center gap-8 pt-1">
            <Link to="/resume" className="talk grid size-20 place-items-center rounded-full bg-accent font-semibold text-white md:size-28">Let’s talk</Link>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  )
}
