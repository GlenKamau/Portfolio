import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { Mail, Sun, Moon, Briefcase, Code, FileText } from "lucide-react";
import { profile } from "../data/profile";

export const nav = [
  ["Works", "/works", Briefcase],
  ["Skills", "/skills", Code],
  ["Resume", "/resume", FileText],
];

export default function Header() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="wrap relative z-30 flex h-20 items-center gap-4 md:gap-8">
      <Link to="/" className="font-display text-2xl font-bold md:text-3xl">
        G<span className="text-accent">&lt;K&gt;</span>
      </Link>
      <a
        href={`mailto:${profile.email}`}
        className="hidden items-center gap-2 lg:flex"
      >
        <Mail size={22} />
        {profile.email}
      </a>
      <button onClick={() => setDark(!dark)} aria-label="Switch theme">
        {dark ? <Moon size={24} /> : <Sun size={24} />}
      </button>
      <nav className="ml-auto flex gap-1 md:gap-4">
        {nav.map(([label, to, Icon]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-2 px-2 py-1 transition md:px-3 ${isActive ? "-rotate-6 bg-accent text-white" : "hover:text-accent"}`
            }
          >
            <Icon size={22} className="hidden sm:block" />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
