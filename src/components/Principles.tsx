import { principles } from "../data/site";
import { useSectionView } from "../lib/analytics";
import { Reveal } from "./ui";

/** Unnumbered manifesto strip between the hero and Selected Work. */
export function Principles() {
  const titleRef = useSectionView<HTMLHeadingElement>("principles");

  return (
    <section id="principles" aria-labelledby="principles-title" className="border-y border-white/5 bg-neutral-950 px-6 py-20">
      <div className="container mx-auto grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:items-end">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">{principles.label}</p>
          <h2 ref={titleRef} id="principles-title" className="text-3xl font-medium tracking-tighter md:text-4xl">
            {principles.title}
          </h2>
        </Reveal>
        {principles.items.map((item, i) => (
          <Reveal key={item.title} delay={0.1 * (i + 1)} className="border-l border-white/10 pl-6">
            <h3 className="mb-2 text-lg font-medium tracking-tight">{item.title}</h3>
            <p className="font-light text-neutral-400">{item.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
