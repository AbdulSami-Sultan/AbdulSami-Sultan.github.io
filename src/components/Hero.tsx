import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router";
import { profile } from "../data/site";
import { useSectionView } from "../lib/analytics";
import { EASE, Rings } from "./ui";

export function Hero() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 200]);
  const yBg = useTransform(scrollY, [0, 500], [0, 100]);
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);
  const titleRef = useSectionView<HTMLHeadingElement>("profile");
  const [first, second] = profile.headline;

  return (
    <section
      id="profile"
      aria-labelledby="hero-title"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-neutral-950 px-6 pb-40 pt-32"
    >
      <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="bg-noise absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="absolute left-[20%] top-[-20%] h-[60vw] w-[60vw] animate-pulse rounded-full bg-violet-900/20 mix-blend-screen blur-[120px] [animation-duration:8s]" />
        <div className="absolute bottom-[-20%] right-[20%] h-[50vw] w-[50vw] animate-pulse rounded-full bg-blue-900/20 mix-blend-screen blur-[120px] [animation-duration:10s]" />
      </motion.div>

      <div
        className="bg-grid pointer-events-none absolute inset-0 z-0 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />
      <Rings className="z-0" />

      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-12"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-widest text-neutral-400 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            {profile.availability}
          </p>
        </motion.div>

        <motion.h1
          ref={titleRef}
          id="hero-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE }}
          className="mb-12 text-[clamp(3rem,10.5vw,9.5rem)] font-medium leading-[0.85] tracking-tighter text-white"
        >
          {first}
          <br />
          <span className="font-serif italic text-neutral-500">{second}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-lg font-light text-neutral-400 md:flex-row md:gap-16"
        >
          <p className="flex-1 leading-relaxed md:text-right">{profile.description}</p>
          <div className="hidden h-16 w-px bg-white/10 md:block" aria-hidden="true" />
          <p className="flex-1 leading-relaxed md:text-left">
            {profile.name} / {profile.role}
            <br />
            {profile.location}.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-8 font-mono text-xs uppercase tracking-widest"
        >
          <Link to="/#work" className="border-b border-white/30 pb-2 transition-colors hover:text-neutral-300">
            Explore my work
          </Link>
          <Link to="/#contact" className="border-b border-white/30 pb-2 transition-colors hover:text-neutral-300">
            Get in touch
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 hidden flex-col items-center gap-4 [@media(min-height:900px)]:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-600">Scroll</span>
        <div className="h-20 w-px overflow-hidden bg-gradient-to-b from-transparent via-white/20 to-transparent">
          <motion.div
            animate={{ y: [-80, 80] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="h-1/2 w-full bg-gradient-to-b from-transparent via-white to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
