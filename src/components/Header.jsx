import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Mail, Sun, Moon, Briefcase, Code } from 'lucide-react'
import { profile } from '../data/profile'

export const nav = [['Works', '/works', Briefcase], ['Skills', '/skills', Code]]

export default function Header() {
  const [dark, setDark] = useState(false)
  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])

  return (
    <header className="flex flex-wrap items-center gap-4 p-5 text-sm">
      <Link to="/" className="font-display text-xl font-bold">G<span className="text-accent">&lt;K&gt;</span></Link>
      <a href={`mailto:${profile.email}`} className="hidden items-center gap-2 sm:flex"><Mail size={16} />{profile.email}</a>
      <button onClick={() => setDark(!dark)} aria-label="Switch theme">{dark ? <Moon size={16} /> : <Sun size={16} />}</button>
      <nav className="ml-auto flex gap-2">
        {nav.map(([label, to, Icon]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-1 px-3 py-1 transition ${isActive ? '-rotate-6 bg-accent text-white' : 'hover:text-accent'}`}>
            <Icon size={14} />{label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
