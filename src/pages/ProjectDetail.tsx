import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { projectBySlug, projects } from "../data/projects";
import { track, useSectionView, useTrackView } from "../lib/analytics";
import { Footer } from "../components/Footer";
import { ProjectCover } from "../components/ProjectCover";
import { NotFound } from "./NotFound";

const PREVIEW_COUNT = 3;

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projectBySlug(slug);
  const [showAll, setShowAll] = useState(false);
  const galleryRef = useSectionView<HTMLHeadingElement>("project-galleries", "projects_view");
  const galleryViewRef = useTrackView<HTMLDivElement>(() => project && track("project_gallery_view", { project_id: project.slug }));

  useEffect(() => {
    setShowAll(false);
    if (project) track("case_study_open", { project_id: project.slug });
  }, [project]);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const screens = showAll ? project.screens : project.screens.slice(0, PREVIEW_COUNT);
  const hiddenCount = project.screens.length - PREVIEW_COUNT;

  return (
    <>
      <main id="main" data-project-id={project.slug} className="min-h-screen bg-neutral-950 px-6 pt-32 text-white">
        <article className="container mx-auto">
          <Link
            to="/work"
            className="mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to archive
          </Link>

          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-24">
            <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="flex items-center gap-6">
                {project.icon && <img src={project.icon} width={72} height={72} alt="" className="hidden rounded-2xl md:block" />}
                <h1 className="text-5xl font-medium leading-[0.9] tracking-tighter md:text-8xl">{project.title}</h1>
              </div>
              <p className="mb-2 font-mono text-sm text-neutral-400">
                {project.category} — {project.status}
              </p>
            </div>
            <motion.div initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}>
              <ProjectCover project={project} className="aspect-[4/3] md:aspect-[16/9]" />
            </motion.div>
          </motion.div>

          <div className="mb-32 grid gap-16 md:grid-cols-[1fr_2fr] md:gap-24">
            <div className="space-y-12">
              {project.company && (
                <div>
                  <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-neutral-600">Company</span>
                  <p className="text-xl font-light">{project.company}</p>
                </div>
              )}
              <div>
                <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-neutral-600">Built with</span>
                <p className="text-xl font-light">{project.stack}</p>
              </div>
              <div className="flex flex-col items-start gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="group inline-flex items-center gap-2 border-b border-white/30 pb-2 font-mono text-xs uppercase tracking-widest transition-colors hover:text-neutral-300"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-2xl font-light leading-relaxed text-neutral-300 md:text-4xl">{project.summary}</p>
              {project.details.length > 0 && (
                <dl className="mt-16 grid gap-10 border-t border-white/10 pt-16 sm:grid-cols-2">
                  {project.details.map((detail) => (
                    <div key={detail.title}>
                      <dt className="mb-3 text-lg font-medium tracking-tight">{detail.title}</dt>
                      <dd className="font-light leading-relaxed text-neutral-400">{detail.body}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          {project.screens.length > 1 && (
            <section id="project-galleries" aria-labelledby="screens-title" className="mb-32">
              <div ref={galleryViewRef} className="mb-12 flex items-end justify-between gap-6 border-t border-white/10 pt-12">
                <h2 ref={galleryRef} id="screens-title" className="text-3xl font-medium tracking-tighter md:text-5xl">
                  App <span className="font-serif italic text-neutral-500">screenshots</span>
                </h2>
                <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">{project.screens.length} screens</span>
              </div>
              <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                {screens.map((screen) => (
                  <li key={screen.src}>
                    <figure className="group">
                      <a href={screen.src} data-photo target="_blank" rel="noopener" className="block overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
                        <img
                          src={screen.src}
                          alt={`${project.title} — ${screen.caption}`}
                          loading="lazy"
                          className="w-full transition-transform duration-700 group-hover:scale-105"
                        />
                      </a>
                      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-widest text-neutral-500">{screen.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              {!showAll && hiddenCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    track("project_screens_expand", { project_id: project.slug });
                    setShowAll(true);
                  }}
                  className="mt-12 rounded-full border border-white/10 px-6 py-3 text-sm font-light transition-all hover:bg-white hover:text-black"
                >
                  More screenshots ({hiddenCount})
                </button>
              )}
            </section>
          )}

          <div className="border-t border-white/10 py-24 text-center">
            <Link to={`/work/${next.slug}`} className="group inline-flex flex-col items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">Next project</span>
              <span className="text-5xl font-medium tracking-tighter transition-colors group-hover:text-neutral-400 md:text-8xl">
                {next.title}
              </span>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
