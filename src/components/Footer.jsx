import { Link } from "react-router";
import { profile } from "../data/profile";
import { SocialLinks } from "./Icons";
import { nav } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-neutral-100 text-center dark:bg-neutral-900">
      <div className="wrap space-y-4 py-14">
        <h2 className="text-3xl font-bold">Keep in touch</h2>
        <p>{profile.location}</p>
        <a href={`mailto:${profile.email}`} className="block break-all text-xl">
          {profile.email}
        </a>
        <SocialLinks className="justify-center" />
      </div>
      <div className="wrap flex flex-wrap justify-between gap-4 py-5">
        <div className="flex gap-6">
          {nav.map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </div>
        <span>
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
        </span>
      </div>
      <div className="flex h-2">
        {["bg-accent", "bg-amber-500", "bg-stone-300", "bg-slate-500"].map(
          (c) => (
            <span key={c} className={`flex-1 ${c}`} />
          ),
        )}
      </div>
    </footer>
  );
}
