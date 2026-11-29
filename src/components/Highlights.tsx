import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { highlights, socials } from "../data/site";
import { track, useSectionView, useTrackView } from "../lib/analytics";
import { Headline, SectionHeader } from "./ui";

type Method = "arrow" | "swipe" | "keyboard";

export function Highlights() {
  const headerRef = useSectionView<HTMLDivElement>("highlights", "career_highlights_view");
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const pendingMethod = useRef<Method | null>(null);
  const settleTimer = useRef<number>();
  const linkedIn = socials.find((social) => social.label === "LinkedIn")!;

  function slideWidth() {
    const first = trackRef.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 24 : 1;
  }

  function goTo(index: number, method: Method) {
    const next = Math.max(0, Math.min(highlights.photos.length - 1, index));
    pendingMethod.current = method;
    trackRef.current?.scrollTo({ left: next * slideWidth(), behavior: "smooth" });
  }

  // Report a carousel move once scrolling settles, whatever caused it.
  function onScroll() {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      const el = trackRef.current;
      if (!el) return;
      const index = Math.round(el.scrollLeft / slideWidth());
      if (index !== activeRef.current) {
        track("carousel_navigate", { section_id: "highlights", method: pendingMethod.current ?? "swipe", slide_index: index + 1 });
        activeRef.current = index;
        setActive(index);
      }
      pendingMethod.current = null;
    }, 150);
  }

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  return (
    <section id="highlights" aria-labelledby="highlights-title" className="overflow-hidden bg-neutral-950 py-32">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionHeader number="06" label={highlights.label} className="mb-8" />
            <Headline id="highlights-title" lines={highlights.title} />
          </div>
          <div className="flex items-center gap-6">
            <a
              href={linkedIn.href}
              className="border-b border-white/30 pb-2 font-mono text-xs uppercase tracking-widest transition-colors hover:text-neutral-300"
            >
              View LinkedIn profile
            </a>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => goTo(active - 1, "arrow")}
                disabled={active === 0}
                aria-label="Previous photo"
                className="rounded-full border border-white/10 p-3 transition-colors hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1, "arrow")}
                disabled={active === highlights.photos.length - 1}
                aria-label="Next photo"
                className="rounded-full border border-white/10 p-3 transition-colors hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={onScroll}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") goTo(active + 1, "keyboard");
          if (event.key === "ArrowLeft") goTo(active - 1, "keyboard");
        }}
        tabIndex={0}
        aria-label="Career highlight photos"
        className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 md:px-[max(1.5rem,calc((100vw-1536px)/2+1.5rem))]"
      >
        {highlights.photos.map((photo) => (
          <Photo key={photo.src} {...photo} />
        ))}
      </ul>
    </section>
  );
}

function Photo({ src, caption }: { src: string; caption: string }) {
  const photoId = src.split("/").pop()!;
  const ref = useTrackView<HTMLLIElement>(() => track("photo_preview_view", { section_id: "highlights", photo_id: photoId }));

  return (
    <li ref={ref} className="group w-[80vw] shrink-0 snap-start sm:w-[420px]">
      <figure>
        <a href={src} data-photo target="_blank" rel="noopener" className="block aspect-[4/3] overflow-hidden rounded-sm bg-neutral-900">
          <img
            src={src}
            alt={caption}
            loading="lazy"
            className="h-full w-full object-cover opacity-80 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
          />
        </a>
        <figcaption className="mt-4 border-t border-white/10 pt-4 font-mono text-xs uppercase tracking-widest text-neutral-500">
          {caption}
        </figcaption>
      </figure>
    </li>
  );
}
