import Section from "./Section";
import { projects } from "../data/projects";

function ProjectCard({ name, text, stack, url, image }) {
  const Tag = url ? "a" : "article";
  return (
    <Tag
      href={url}
      target={url && "_blank"}
      rel={url && "noreferrer"}
      className="block shadow-lg transition hover:-translate-y-1 dark:bg-neutral-800"
    >
      {image ? (
        <img
          src={image}
          alt={name}
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div className="grid aspect-video place-items-center bg-slate-700 p-4 text-center font-display text-2xl text-white">
          {name}
        </div>
      )}
      <div className="space-y-1 p-4 text-sm">
        <h3 className="font-semibold">{name}</h3>
        <p>{text}</p>
        <p className="font-mono text-sm text-accent">{stack}</p>
      </div>
    </Tag>
  );
}

export default function ProjectGrid() {
  return ["Web", "Mobile"].map((type) => (
    <Section key={type} title={`${type} applications`}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter((p) => p.type === type)
          .map((p) => (
            <ProjectCard key={p.name} {...p} />
          ))}
      </div>
    </Section>
  ));
}
