export default function Section({ title, subtitle, children }) {
  return (
    <section>
      <h2 className="text-2xl font-bold">{title}</h2>
      {subtitle && <p className="text-sm">{subtitle}</p>}
      <div className="mb-6 mt-2 h-0.5 w-14 bg-accent" />
      {children}
    </section>
  )
}
