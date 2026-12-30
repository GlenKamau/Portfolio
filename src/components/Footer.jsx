import { Link } from 'react-router'
import { profile } from '../data/profile'
import { SocialLinks } from './Icons'
import { nav } from './Header'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-4xl pb-6 text-center text-sm">
      <div className="space-y-3 py-10">
        <h2 className="font-semibold">Keep in touch</h2>
        <p>{profile.location}</p>
        <a href={`mailto:${profile.email}`} className="text-lg">{profile.email}</a>
        <SocialLinks className="justify-center" />
      </div>
      <div className="flex justify-between gap-4 px-4 py-4 text-xs">
        {nav.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
      </div>
      <div className="flex h-1.5">
        {['bg-accent', 'bg-amber-500', 'bg-stone-300', 'bg-slate-500'].map(c => <span key={c} className={`flex-1 ${c}`} />)}
      </div>
    </footer>
  )
}
