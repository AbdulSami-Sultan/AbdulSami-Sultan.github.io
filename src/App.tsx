import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router";
import { Navbar } from "./components/Navbar";
import { projectByLegacyId, projectBySlug } from "./data/projects";
import { installLinkTracking, trackScrollDepth } from "./lib/analytics";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Work } from "./pages/Work";

const DEFAULT_TITLE = "Abdul Sami Sultan | Senior iOS & macOS Engineer";
const INTRO_KEY = "intro-seen";

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/** Shows the intro once per browser session, and never to visitors who ask for less motion. */
function shouldShowIntro() {
  if (prefersReducedMotion()) return false;
  try {
    if (sessionStorage.getItem(INTRO_KEY)) return false;
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Storage can be blocked; showing the short intro again is harmless.
  }
  return true;
}

// Decided once per page load (not in a state initializer, which StrictMode runs twice).
const SHOW_INTRO = shouldShowIntro();

function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-white text-black"
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <p className="text-3xl font-bold tracking-tighter md:text-6xl">ABDUL SAMI SULTAN</p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeInOut" }}
          className="h-px bg-black/20"
        />
      </motion.div>
    </motion.div>
  );
}

/** Scrolls to the top on navigation, or to the #section in the URL; redirects old one-page case study links. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (pathname === "/" && hash) {
      const id = decodeURIComponent(hash.slice(1));
      const legacy = projectByLegacyId(id);
      if (legacy) {
        navigate(`/work/${legacy.slug}`, { replace: true });
        return;
      }
      if (id === "projects" || id === "project-galleries") {
        navigate("/work", { replace: true });
        return;
      }
    }
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, navigate]);

  return null;
}

function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const slug = pathname.match(/^\/work\/([^/]+)/)?.[1];
    const project = projectBySlug(slug);
    document.title = project
      ? `${project.title} | Abdul Sami Sultan`
      : pathname.replace(/\/$/, "") === "/work"
        ? "Work | Abdul Sami Sultan"
        : DEFAULT_TITLE;
  }, [pathname]);
}

function ProjectRoute() {
  const { slug } = useParams();
  // Keyed by slug so moving to the next project remounts the page and its view tracking.
  return <ProjectDetail key={slug} />;
}

export default function App() {
  const [loading, setLoading] = useState(SHOW_INTRO);
  const { pathname } = useLocation();
  usePageTitle();

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 1000);
    return () => window.clearTimeout(timer);
  }, [loading]);

  useEffect(() => installLinkTracking(), []);
  useEffect(() => trackScrollDepth(), [pathname]);

  return (
    <div id="top" className="min-h-screen bg-neutral-950 text-white selection:bg-white/20">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[1000] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm text-black transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<ProjectRoute />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
