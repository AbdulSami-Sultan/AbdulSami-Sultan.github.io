import { experience } from "../data/site";
import { useSectionView } from "../lib/analytics";
import { Headline, Reveal, SectionHeader } from "./ui";

export function Experience() {
  const headerRef = useSectionView<HTMLDivElement>("work-experience", "experience_view");

  return (
    <section id="work-experience" aria-labelledby="experience-title" className="bg-neutral-950 px-6 py-32">
      <div className="container mx-auto">
        <div ref={headerRef} className="mb-24 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionHeader number="04" label={experience.label} className="mb-8" />
            <Headline id="experience-title" lines={experience.title} />
          </div>
          <p className="max-w-xs font-light text-neutral-400">{experience.intro}</p>
        </div>

        <ol className="border-t border-white/10">
          {experience.roles.map((role, i) => (
            <Reveal key={role.period} delay={i * 0.05}>
              <li className="group grid gap-6 border-b border-white/10 py-10 transition-colors hover:bg-white/[0.02] md:grid-cols-[1fr_1.4fr_2fr] md:gap-12">
                <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  {role.period}
                  <span className="block pt-2 text-neutral-600">{role.location}</span>
                </p>
                <div>
                  <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-neutral-300">{role.title}</h3>
                  <p className="mt-1 font-serif italic text-neutral-500">{role.company}</p>
                </div>
                <ul className="space-y-3 font-light leading-relaxed text-neutral-400">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
