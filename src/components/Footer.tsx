import { useCallback, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { contact, profile, socials } from "../data/site";
import { useSectionView } from "../lib/analytics";
import { ContactDrawer } from "./ContactDrawer";

const sitemap = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/#about" },
  { label: "Writing", to: "/#writing" },
];

export function Footer({ showContact = true }: { showContact?: boolean }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const closeForm = useCallback(() => setIsFormOpen(false), []);
  const titleRef = useSectionView<HTMLHeadingElement>("contact", "contact_section_view");

  return (
    <>
      <footer id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-white/5 bg-neutral-950 px-6 py-32">
        <div className="container mx-auto">
          {showContact && (
            <div className="mb-32 grid gap-20 md:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-neutral-400">{contact.label}</p>
                <motion.h2
                  ref={titleRef}
                  id="contact-title"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-16 text-5xl font-medium leading-[0.9] tracking-tighter md:text-7xl lg:text-8xl"
                >
                  {contact.title[0]}
                  <br />
                  <span className="font-serif italic text-neutral-500">{contact.title[1]}</span>
                </motion.h2>

                <div className="flex flex-col gap-10">
                  <button type="button" onClick={() => setIsFormOpen(true)} className="group flex items-center gap-6 text-left">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-500 group-hover:scale-105 group-hover:bg-neutral-200 md:h-20 md:w-20">
                      <ArrowUpRight className="h-8 w-8 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-3xl font-light tracking-tighter text-white transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                        Send me a message
                      </span>
                      <span className="mt-1 block font-mono text-sm uppercase tracking-widest text-neutral-500 transition-colors group-hover:text-neutral-400">
                        {profile.availability}
                      </span>
                    </span>
                  </button>

                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-4 break-all pl-4 font-mono text-base text-neutral-500 transition-colors hover:text-white md:text-lg"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-end gap-12">
                <div className="grid grid-cols-2 gap-12">
                  <div>
                    <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-neutral-500">Elsewhere</h3>
                    <ul className="space-y-4">
                      {socials.map((social) => (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            {...(social.label === "Medium" ? { "data-analytics-event": "medium_open" } : {})}
                            className="group flex items-center gap-2 text-lg font-light text-neutral-400 transition-colors hover:text-white"
                          >
                            {social.label}
                            <ArrowUpRight className="h-4 w-4 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                      <li>
                        <a
                          href={profile.resume}
                          download
                          data-analytics-event="resume_download"
                          className="text-lg font-light text-neutral-400 transition-colors hover:text-white"
                        >
                          Résumé
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-neutral-500">Sitemap</h3>
                    <ul className="space-y-4">
                      {sitemap.map((item) => (
                        <li key={item.label}>
                          <Link to={item.to} className="text-lg font-light text-neutral-400 transition-colors hover:text-white">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-12 md:flex-row">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-600">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0 }); }} className="font-mono text-xs uppercase tracking-widest text-neutral-600 transition-colors hover:text-white">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <ContactDrawer isOpen={isFormOpen} onClose={closeForm} />
    </>
  );
}
