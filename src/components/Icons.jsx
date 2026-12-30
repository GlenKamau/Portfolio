import { profile } from '../data/profile'

const cdn = 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons'

const links = [
  ['GitHub', profile.github, `${cdn}/github/github-original.svg`, 'dark:invert'],
  ['LinkedIn', profile.linkedin, `${cdn}/linkedin/linkedin-original.svg`, ''],
]

export function TechIcon({ name, src }) {
  return (
    <li className="flex w-24 flex-col items-center gap-3 text-center font-mono text-sm">
      <img src={src} alt="" className={`size-14 md:size-16 ${['Django', 'GitHub'].includes(name) ? 'dark:invert' : ''}`} />
      {name}
    </li>
  )
}

export function SocialLinks({ className = '' }) {
  return (
    <div className={`flex gap-5 ${className}`}>
      {links.map(([label, url, icon, extra]) => (
        <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="transition hover:scale-110">
          <img src={icon} alt="" className={`size-8 md:size-9 ${extra}`} />
        </a>
      ))}
    </div>
  )
}