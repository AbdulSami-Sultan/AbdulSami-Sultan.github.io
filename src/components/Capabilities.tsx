import { motion } from "motion/react";
import { Code2, Layers, Network, Gauge, type LucideIcon } from "lucide-react";
import { toolkit } from "../data/site";
import { useSectionView } from "../lib/analytics";
import { Headline, SectionHeader } from "./ui";

const icons: Record<string, LucideIcon> = { Build: Code2, Connect: Network, Structure: Layers, Refine: Gauge };

/** Design's "Capabilities" grid, filled with the toolkit. Keeps the old #experience anchor. */
export function Capabilities() {
  const headerRef = useSectionView<HTMLDivElement>("experience");

  return (
    <section id="experience" aria-labelledby="toolkit-title" className="relative overflow-hidden bg-neutral-950 px-6 py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.03),transparent_50%)]" aria-hidden="true" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -right-[10%] -top-[20%] h-[800px] w-[800px] rounded-full border border-dashed border-white/5 opacity-50"
        aria-hidden="true"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute right-[10%] top-[20%] h-[600px] w-[600px] rounded-full border border-white/5 opacity-30"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto">
        <div ref={headerRef} className="mb-24 grid items-end gap-16 md:mb-32 md:grid-cols-2">
          <div>
            <SectionHeader number="03" label={`/ ${toolkit.label}`} className="mb-8" />
            <Headline id="toolkit-title" lines={toolkit.title} className="text-6xl md:text-8xl lg:text-9xl" />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative border-l border-white/10 pl-8 md:pl-12"
          >
            <div className="absolute left-[-1px] top-0 h-12 w-px bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
            <p className="text-xl font-light leading-relaxed text-neutral-300 md:text-2xl">
              I build the SwiftUI screens and the Network Extension code behind them.
            </p>
          </motion.div>
        </div>

        <div className="group/list grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-y-24">
          {toolkit.items.map((item, index) => {
            const Icon = icons[item.title];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className={`group relative transition-all duration-500 ease-out hover:!opacity-100 group-hover/list:opacity-20 ${index % 2 === 1 ? "lg:mt-32" : ""}`}
              >
                <motion.div
                  whileHover={{ y: -10 }}
                  className="h-full rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:bg-white/10"
                >
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 transition-colors duration-500 group-hover:bg-white group-hover:text-black">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-xl font-medium tracking-tight">{item.title}</h3>
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-widest text-neutral-500">{item.stack}</p>
                  <p className="font-light leading-relaxed text-neutral-400 transition-colors group-hover:text-neutral-300">{item.body}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
