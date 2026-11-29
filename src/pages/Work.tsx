import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { projects, type Project } from "../data/projects";
import { track, useSectionView, useTrackView } from "../lib/analytics";
import { Footer } from "../components/Footer";
import { ProjectCover } from "../components/ProjectCover";
import { SectionHeader } from "../components/ui";

const filters = [
  { id: "all", label: "All projects" },
  { id: "ios", label: "Native iOS" },
] as const;

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const titleRef = useSectionView<HTMLHeadingElement>("projects", "catalog_view");
  const visible = projects.filter((project) => filter === "all" || project.platform === "ios");

  function select(id: (typeof filters)[number]["id"]) {
    track("project_filter_select", { filter_id: id });
    setFilter(id);
  }

  return (
    <>
      <main id="main" className="min-h-screen bg-neutral-950 px-6 pt-32 text-white">
        <section id="projects" aria-labelledby="archive-title" className="container mx-auto">
          <div className="mb-20 flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <Link to="/" className="mb-8 block font-mono text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-white">
                ← Back to home
              </Link>
              <SectionHeader label="Case studies" className="mb-8" />
              <motion.h1
                ref={titleRef}
                id="archive-title"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl font-medium leading-[0.9] tracking-tighter md:text-9xl"
              >
                Archive
                <br />
                <span className="font-serif italic text-neutral-500">2020—26</span>
              </motion.h1>
            </div>
            <div className="space-y-6 md:max-w-xs">
              <p className="font-light text-neutral-400">Explore the app screens, technical decisions, and work behind each project.</p>
              <div className="flex gap-3" role="group" aria-label="Filter projects">
                {filters.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={filter === option.id}
                    onClick={() => select(option.id)}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm font-light transition-all hover:border-white/40 aria-pressed:bg-white aria-pressed:text-black"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-8 gap-y-16 pb-16 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => (
              <ArchiveCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ArchiveCard({ project, index }: { project: Project; index: number }) {
  const ref = useTrackView<HTMLHeadingElement>(() => track("case_study_view", { project_id: project.slug }));

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      data-project-id={project.slug}
      className="group"
    >
      <Link to={`/work/${project.slug}`} onClick={() => track("project_catalog_tap", { project_id: project.slug })}>
        <div className="relative mb-6">
          <ProjectCover project={project} className="aspect-[3/4]" maxScreens={2} />
          <div className="absolute bottom-4 right-4 translate-y-4 rounded-full bg-white/10 p-3 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-4">
          <div>
            <h2 ref={ref} className="mb-1 text-xl font-medium tracking-tight">
              {project.title}
            </h2>
            <p className="mb-2 font-light text-neutral-400">{project.summary}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">{project.stack}</p>
          </div>
          <span className="shrink-0 font-mono text-xs text-neutral-600">{project.status}</span>
        </div>
      </Link>
    </motion.article>
  );
}
