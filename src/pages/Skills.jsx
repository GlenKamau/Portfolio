import Section from '../components/Section'
import SkillPanel from '../components/SkillPanel'
import { skillGroups } from '../data/skills'
import { experience } from '../data/experience'
import { profile } from '../data/profile'

export default function Skills() {
  return (
    <>
      <Section title="Tech I use">
        <div className="space-y-4">{skillGroups.map(g => <SkillPanel key={g.title} {...g} />)}</div>
      </Section>
      <Section title="Experience">
        <ul className="space-y-4">
          {experience.map(e => (
            <li key={e.place}>
              <h3 className="font-semibold">{e.role}, {e.place}</h3>
              <p className="text-sm">{e.date}</p>
            </li>
          ))}
        </ul>
        {profile.resume && <a href={profile.resume} download className="mt-6 inline-block bg-accent px-4 py-2 text-white">Download my resume</a>}
      </Section>
    </>
  )
}
