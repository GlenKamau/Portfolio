import { profile } from '../data/profile'

const cdn = 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons'

const links = [
  ['GitHub', profile.github, `${cdn}/github/github-original.svg`, 'dark:invert'],
  ['LinkedIn', profile.linkedin, `${cdn}/linkedin/linkedin-original.svg`, ''],
]

export function TechIcon({ name, src }) {
  return (
    <li className="flex w-20 flex-col items-center gap-2 text-center font-mono text-xs">
      <img src={src} alt="" className={`size-10 ${['Django', 'GitHub'].includes(name) ? 'dark:invert' : ''}`} />
      {name}
    </li>
  )
}

export function SocialLinks({ className = '' }) {
  return (
    <div className={`flex gap-4 ${className}`}>
      {links.map(([label, url, icon, extra]) => (
        <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}>
          <img src={icon} alt="" className={`size-5 ${extra}`} />
        </a>
      ))}
    </div>
  )
}
