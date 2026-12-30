import { useState } from 'react'
import { Link } from 'react-router'
import Section from '../components/Section'
import SkillPanel from '../components/SkillPanel'
import ProjectGrid from '../components/ProjectGrid'
import { profile, about } from '../data/profile'
import { skillGroups } from '../data/skills'

export default function Home() {
  const [active, setActive] = useState(0)
  return (
    <>
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <span className="inline-block bg-neutral-800 px-3 py-2 text-xs text-white">It’s me</span>
          <h1 className="text-4xl font-bold leading-tight">{profile.firstName}<br />{profile.lastName}</h1>
          <p className="font-semibold">{profile.role}</p>
          <p className="max-w-xs text-sm">{profile.intro}</p>
          <a href={`mailto:${profile.email}`} className="grid size-20 place-items-center rounded-full bg-accent text-sm text-white ring-8 ring-accent/30">Let’s talk</a>
        </div>
        <img src={profile.avatar} alt={`${profile.firstName} ${profile.lastName}`} className="mx-auto aspect-square w-72 rounded-full object-cover" />
      </section>

      <Section title="My top skills" subtitle="What I do">
        <div className="mb-3 flex flex-wrap gap-2">
          {skillGroups.map((g, i) => (
            <button key={g.title} onClick={() => setActive(i)} aria-pressed={i === active} className={`px-3 py-1 text-sm ${i === active ? 'bg-accent text-white' : ''}`}>{g.title}</button>
          ))}
        </div>
        <SkillPanel {...skillGroups[active]} />
        <Link to="/skills" className="mt-4 inline-block font-semibold text-accent">See all skills</Link>
      </Section>

      <Section title="Readme" subtitle="A bit about me">
        <div className="grid gap-6 p-5 shadow-lg sm:grid-cols-[200px_1fr] dark:bg-neutral-800">
          <img src={profile.photo} alt="" className="w-full object-cover" />
          <ul className="space-y-3 text-sm">{about.map(line => <li key={line}>{line}</li>)}</ul>
        </div>
      </Section>

      <div className="space-y-10">
        <h2 className="text-3xl font-bold">My works</h2>
        <ProjectGrid />
      </div>
    </>
  )
}
