import type { Project } from "../data/projects";

/**
 * Phone screenshots are tall (about 1:2) while the design's cards are 4:3, so the
 * cover sets up to three screens side by side on a dark panel, the middle one raised.
 * Square catalog images fill the panel instead.
 */
export function ProjectCover({
  project,
  className = "aspect-[4/3]",
  maxScreens = 3,
}: {
  project: Project;
  className?: string;
  /** Tall cards read better with two larger screens than three small ones. */
  maxScreens?: 2 | 3;
}) {
  const screens = project.screens.slice(0, maxScreens);
  const single = screens.length === 1;

  return (
    <div className={`relative overflow-hidden rounded-sm bg-neutral-900 ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_60%)]"
        aria-hidden="true"
      />
      {single ? (
        <img
          src={screens[0].src}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center gap-[4%] px-[8%] transition-transform duration-700 ease-out group-hover:scale-105">
          {screens.map((screen, i) => (
            <img
              key={screen.src}
              src={screen.src}
              alt=""
              loading="lazy"
              className={`rounded-[10%/5%] border border-white/10 shadow-2xl shadow-black/60 ${
                screens.length === 2 ? "w-[40%]" : "w-[28%]"
              } ${i === 1 ? "-translate-y-[6%]" : "translate-y-[6%]"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
