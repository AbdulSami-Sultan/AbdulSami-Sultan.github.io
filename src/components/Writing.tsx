import { ArrowUpRight } from "lucide-react";
import { socials, writing } from "../data/site";
import { track, useSectionView, useTrackView } from "../lib/analytics";
import { Headline, Reveal, SectionHeader } from "./ui";

type Article = (typeof writing.articles)[number];

export function Writing() {
  const headerRef = useSectionView<HTMLDivElement>("writing", "medium_section_view");
  const medium = socials.find((social) => social.label === "Medium")!;

  return (
    <section id="writing" aria-labelledby="writing-title" className="bg-neutral-950 px-6 py-32">
      <div className="container mx-auto">
        <div ref={headerRef} className="mb-24 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionHeader number="07" label={writing.label} className="mb-8" />
            <Headline id="writing-title" lines={writing.title} />
          </div>
          <a
            href={medium.href}
            data-analytics-event="medium_open"
            className="mb-2 self-start border-b border-white/30 pb-2 font-mono text-xs uppercase tracking-widest transition-colors hover:text-neutral-300 md:self-auto"
          >
            View Medium profile
          </a>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {writing.articles.map((article, i) => (
            <Reveal key={article.id} delay={(i % 2) * 0.1}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const ref = useTrackView<HTMLHeadingElement>(() => track("article_preview_view", { article_id: article.id }));

  return (
    <a href={article.href} data-analytics-event="medium_open" data-article-id={article.id} className="group block">
      <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-sm bg-neutral-900">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute bottom-4 right-4 translate-y-4 rounded-full bg-white/10 p-3 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5 text-white" aria-hidden="true" />
        </div>
      </div>
      <div className="border-t border-white/10 pt-6">
        <h3 ref={ref} className="mb-3 text-2xl font-medium tracking-tight transition-colors group-hover:text-neutral-400">
          {article.title}
        </h3>
        <p className="mb-4 font-light leading-relaxed text-neutral-400">{article.summary}</p>
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">Read on Medium</span>
      </div>
    </a>
  );
}
