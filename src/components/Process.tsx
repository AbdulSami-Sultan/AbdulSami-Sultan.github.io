import { process } from "../data/site";
import { useSectionView } from "../lib/analytics";
import { Headline, Reveal, SectionHeader } from "./ui";

export function Process() {
  const headerRef = useSectionView<HTMLDivElement>("process");

  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-hidden bg-neutral-950 px-6 py-32">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />
      <div className="container relative mx-auto">
        <div ref={headerRef} className="mb-24">
          <SectionHeader number="05" label={process.label} className="mb-8" />
          <Headline id="process-title" lines={process.title} />
        </div>

        <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
          {process.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="relative border-t border-white/10 pt-8">
                <span className="mb-6 block font-serif text-5xl italic text-neutral-700">0{i + 1}</span>
                <h3 className="mb-4 text-2xl font-medium tracking-tight">{step.title}</h3>
                <p className="font-light leading-relaxed text-neutral-400">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
