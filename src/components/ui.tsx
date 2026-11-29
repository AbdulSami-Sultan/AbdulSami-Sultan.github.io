import type { ReactNode } from "react";
import { motion } from "motion/react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** `01  SELECTED WORK ——` label that opens every numbered section. */
export function SectionHeader({ number, label, className = "" }: { number?: string; label: string; className?: string }) {
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      <div className="flex items-baseline gap-3">
        {number && <span className="font-serif text-lg italic text-white">{number}</span>}
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400">{label}</span>
      </div>
      <div className="h-px w-32 bg-gradient-to-r from-white/30 to-transparent" aria-hidden="true" />
    </div>
  );
}

/** Large two-line headline; the second line is italic serif in grey, as in the design. */
export function Headline({
  lines,
  as: Tag = "h2",
  id,
  className = "text-5xl md:text-7xl lg:text-8xl",
}: {
  lines: readonly string[];
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}) {
  const [first, ...rest] = lines;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <Tag id={id} className={`font-medium leading-[0.9] tracking-tighter ${className}`}>
        {first}
        {rest.length > 0 && (
          <>
            <br />
            <span className="font-serif italic text-neutral-500">{rest.join(" ")}</span>
          </>
        )}
      </Tag>
    </motion.div>
  );
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Rotating dashed and solid rings used as background decoration. */
export function Rings({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${className}`} aria-hidden="true">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute h-[600px] w-[600px] rounded-full border border-dashed border-white/10 opacity-50 md:h-[800px] md:w-[800px]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute h-[450px] w-[450px] rounded-full border border-white/10 opacity-40 md:h-[600px] md:w-[600px]"
      >
        <div className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
      </motion.div>
      <motion.div
        animate={{ rotate: 180 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute h-[800px] w-[800px] rounded-full border border-dotted border-white/5 opacity-50 md:h-[1100px] md:w-[1100px]"
      />
    </div>
  );
}
