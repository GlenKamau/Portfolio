import { TechIcon } from './Icons'

export default function SkillPanel({ title, text, items }) {
  return (
    <div className="bg-neutral-100 p-6 dark:bg-neutral-800">
      <h3 className="font-bold">{title}</h3>
      <p className="mb-5 text-sm">{text}</p>
      <ul className="flex flex-wrap gap-4">
        {items.map(([name, src]) => <TechIcon key={name} name={name} src={src} />)}
      </ul>
    </div>
  )
}
