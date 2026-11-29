import { motion } from "motion/react";
import { about, profile } from "../data/site";
import { useSectionView } from "../lib/analytics";
import { Headline, Reveal, SectionHeader } from "./ui";

export function About() {
  const headerRef = useSectionView<HTMLDivElement>("about");

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-neutral-950 px-6 py-32">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="container relative mx-auto">
        <div ref={headerRef}>
          <SectionHeader number="02" label={about.label} className="mb-24" />
        </div>

        <div className="grid items-start gap-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative z-10">
            <div className="mb-12">
              <Headline id="about-title" lines={about.title} />
            </div>

            <div className="grid gap-12 text-lg font-light leading-relaxed text-neutral-400 md:grid-cols-2">
              <Reveal delay={0.2}>
                <p>{about.paragraphs[0]}</p>
              </Reveal>
              <Reveal delay={0.3} className="space-y-6">
                <p>{about.paragraphs[1]}</p>
                <a
                  href={profile.resume}
                  download
                  data-analytics-event="resume_download"
                  className="inline-block border-b border-white/30 pb-2 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:text-neutral-300"
                >
                  Download résumé
                </a>
              </Reveal>
            </div>

            <div className="mt-16 border-t border-white/5 pt-16">
              <div className="mb-16 grid grid-cols-3 gap-4 md:gap-8">
                {about.stats.map((stat, i) => (
                  <div key={stat.label} className={`space-y-2 ${i < about.stats.length - 1 ? "border-r border-white/5" : ""}`}>
                    <p className="text-3xl font-light text-white md:text-4xl">
                      {stat.value}
                      {stat.suffix && <span className="text-lg text-neutral-600">{stat.suffix}</span>}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-neutral-500 md:text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>

              <p className="mb-6 block font-mono text-xs uppercase tracking-widest text-neutral-600">Teams I’ve shipped with</p>
              <ul className="flex flex-wrap gap-x-12 gap-y-4 text-lg font-light text-neutral-400">
                {about.companies.map((company, i) => (
                  <motion.li
                    key={company}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="cursor-default transition-colors hover:text-white"
                  >
                    {company}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <Reveal className="relative mx-auto w-full max-w-sm lg:mt-24">
            <motion.div
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square overflow-hidden bg-neutral-900 grayscale transition-all duration-700 ease-in-out hover:grayscale-0"
            >
              <img src={profile.portrait} width={400} height={400} alt={profile.name} className="h-full w-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
            </motion.div>

            <div
              className="animate-spin-slow absolute -bottom-12 -left-12 hidden h-40 w-40 items-center justify-center rounded-full border border-white/10 backdrop-blur-sm md:flex"
              aria-hidden="true"
            >
              <svg className="h-full w-full p-2" viewBox="0 0 100 100">
                <path id="about-ring" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                <text className="fill-neutral-500 font-mono text-[8.5px] uppercase tracking-widest">
                  <textPath href="#about-ring">{about.ring}</textPath>
                </text>
              </svg>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
