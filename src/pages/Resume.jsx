import Section from "../components/Section";
import { profile, about } from "../data/profile";
import { skillGroups } from "../data/skills";
import { experience, education, certifications } from "../data/experience";
import { projects } from "../data/projects";

export default function Resume() {
  return (
    <>
      <Section
        title={`${profile.firstName} ${profile.lastName}`}
        subtitle={`${profile.role}, ${profile.location}`}
      >
        <p className="max-w-3xl">
          {profile.intro} {about.join(" ")}
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-5 inline-block bg-accent px-5 py-3 text-white"
        >
          Email me
        </a>
        {profile.resume && (
          <a
            href={profile.resume}
            download
            className="ml-5 font-semibold text-accent"
          >
            Download PDF
          </a>
        )}
      </Section>
      <Section title="Skills">
        {skillGroups.map((g) => (
          <p key={g.title}>
            <strong>{g.title}:</strong>{" "}
            {g.items.map(([name]) => name).join(", ")}
          </p>
        ))}
      </Section>
      <Section title="Experience">
        <div className="max-w-3xl space-y-8">
          {experience.map((e) => (
            <article key={e.place}>
              <h3 className="text-xl font-semibold">
                {e.role}, {e.place}
              </h3>
              <p className="text-sm">{e.date}</p>
              <ul className="mt-2 list-disc pl-5">
                {e.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <Section title="Projects">
        <ul className="max-w-3xl space-y-3">
          {projects.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong> ({p.stack}). {p.text}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Education">
        <ul className="space-y-2">
          {education.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Section>
      <Section title="Certifications">
        <ul className="space-y-2">
          {certifications.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
