import AnimatedText from "./AnimatedText";

export default function Section({ title, subtitle, children }) {
  return (
    <section>
      <h2 className="text-3xl font-bold md:text-4xl">
        <AnimatedText text={title} />
      </h2>
      {subtitle && <p>{subtitle}</p>}
      <div className="mb-8 mt-3 h-1 w-20 bg-accent" />
      {children}
    </section>
  );
}
