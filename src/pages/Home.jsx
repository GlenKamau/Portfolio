import { useState } from "react";
import { Link } from "react-router";
import Hero from "../components/Hero";
import Section from "../components/Section";
import SkillPanel from "../components/SkillPanel";
import ProjectGrid from "../components/ProjectGrid";
import { profile, about } from "../data/profile";
import { skillGroups } from "../data/skills";

export default function Home() {
  const [active, setActive] = useState(0);
  return (
    <>
      <Hero />
      <div className="wrap space-y-24 py-20">
        <Section title="My top skills" subtitle="What I do">
          <div className="mb-4 flex flex-wrap gap-2">
            {skillGroups.map((g, i) => (
              <button
                key={g.title}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`px-4 py-2 ${i === active ? "bg-accent text-white" : ""}`}
              >
                {g.title}
              </button>
            ))}
          </div>
          <SkillPanel {...skillGroups[active]} />
          <Link
            to="/skills"
            className="mt-5 inline-block font-semibold text-accent"
          >
            See all skills
          </Link>
        </Section>

        <Section title="Readme" subtitle="A bit about me">
          <div className="grid gap-8 p-6 shadow-lg md:grid-cols-[18rem_1fr] md:items-center dark:bg-neutral-800">
            <img src={profile.photo} alt="" className="w-full object-cover" />
            <ul className="space-y-4 text-lg">
              {about.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </Section>

        <ProjectGrid />
      </div>
    </>
  );
}
