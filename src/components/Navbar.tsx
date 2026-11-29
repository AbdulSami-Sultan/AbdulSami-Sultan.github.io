import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router";
import { track } from "../lib/analytics";

const navItems = [
  { name: "Work", to: "/work" },
  { name: "About", to: "/#about" },
  { name: "Experience", to: "/#work-experience" },
  { name: "Writing", to: "/#writing" },
  { name: "Contact", to: "/#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function toggleMenu() {
    track("menu_toggle", { action: isOpen ? "close" : "open" });
    setIsOpen(!isOpen);
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed z-50 w-full transition-all duration-300 ${
        scrolled ? "border-b border-white/5 bg-neutral-950/80 py-4 backdrop-blur-md" : "bg-transparent py-8"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-6" aria-label="Main navigation">
        <Link to="/" className="relative z-50 text-xl font-bold tracking-tighter md:text-2xl">
          SAMI.SULTAN<span className="text-neutral-500">/iOS</span>
        </Link>

        <div className="hidden gap-8 md:flex">
          {navItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={item.to}
                className="group relative text-sm uppercase tracking-widest transition-colors hover:text-white/70"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all group-hover:w-full" />
              </Link>
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          className="relative z-50 p-2 text-white md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "tween", duration: 0.4 }}
              className="fixed inset-0 flex h-dvh flex-col items-center justify-center gap-10 bg-neutral-950 md:hidden"
            >
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  className="text-4xl font-medium tracking-tight transition-colors hover:text-neutral-500"
                >
                  {item.name}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
