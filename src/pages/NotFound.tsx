import { Link } from "react-router";

export function NotFound() {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-neutral-950 px-6 text-center text-white">
      <div>
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-neutral-500">404</p>
        <h1 className="mb-8 text-5xl font-medium tracking-tighter md:text-7xl">
          Page <span className="font-serif italic text-neutral-500">not found</span>
        </h1>
        <div className="flex justify-center gap-8 font-mono text-xs uppercase tracking-widest">
          <Link to="/" className="border-b border-white/30 pb-2 hover:text-neutral-300">
            Home
          </Link>
          <Link to="/work" className="border-b border-white/30 pb-2 hover:text-neutral-300">
            All projects
          </Link>
        </div>
      </div>
    </main>
  );
}
