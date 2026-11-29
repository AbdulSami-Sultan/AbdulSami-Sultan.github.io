import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";
import { featuredSlugs, projectBySlug, type Project } from "../data/projects";
import { track, useSectionView, useTrackView } from "../lib/analytics";
import { ProjectCover } from "./ProjectCover";
import { Headline, SectionHeader } from "./ui";

export function SelectedWork() {
  const featured = featuredSlugs.map((slug) => projectBySlug(slug)!);
  const headerRef = useSectionView<HTMLDivElement>("work");

  return (
    <section id="work" aria-labelledby="work-title" className="bg-neutral-950 px-6 py-32">
      <div className="container mx-auto">
        <div ref={headerRef} className="mb-24 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionHeader number="01" label="Selected Work" className="mb-8" />
            <Headline id="work-title" lines={["Work in", "the wild."]} />
          </div>
          <Link
            to="/work"
            className="mb-2 inline-block self-start border-b border-white/30 pb-2 font-mono text-xs uppercase tracking-widest transition-colors hover:text-neutral-300 md:self-auto"
          >
            View all projects
          </Link>
        </div>

        <div className="grid gap-16 md:grid-cols-2 md:gap-8 md:gap-y-32">
          {featured.map((project, index) => (
            <FeaturedCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const isEven = index % 2 === 0;
  const viewRef = useTrackView<HTMLHeadingElement>(() => track("featured_project_view", { project_id: project.slug }));

  return (
    <motion.article
      ref={ref}
      style={{ y: isEven ? 0 : y }}
      data-project-id={project.slug}
      className={`group ${isEven ? "" : "md:mt-32"}`}
    >
      <Link to={`/work/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
        <div className="relative mb-8">
          <ProjectCover project={project} />
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-neutral-950/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="scale-0 rounded-full border border-white/10 bg-white/10 p-5 backdrop-blur-md transition-transform duration-500 ease-out-expo group-hover:scale-100">
              <ArrowUpRight className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        <div className="flex items-end justify-between gap-6 border-t border-white/10 pt-6">
          <div>
            <h3 ref={viewRef} className="mb-2 text-3xl font-medium tracking-tight transition-colors group-hover:text-neutral-400">
              {project.title}
            </h3>
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">{project.category}</p>
          </div>
          <span className="shrink-0 font-mono text-xs text-neutral-600">{project.status}</span>
        </div>
      </Link>
    </motion.article>
  );
}
