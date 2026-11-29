// GitHub Pages serves static files only. A deep link such as /work/purevpn would
// otherwise return 404, so after `vite build` this copies dist/index.html into a
// folder for every route, each with its own <title>, description, and canonical URL.
// The React app takes over once the page loads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE = "https://abdulsami-sultan.github.io";
const dist = new URL("../dist/", import.meta.url).pathname;
const source = readFileSync(new URL("../src/data/projects.ts", import.meta.url), "utf8");
const template = readFileSync(join(dist, "index.html"), "utf8");

// Read slug, title, and summary straight from the project data so the two never drift.
const projects = [...source.matchAll(/slug: "([^"]+)",[\s\S]*?title: "([^"]+)",\s*summary: "([^"]+)"/g)].map(
  ([, slug, title, summary]) => ({ slug, title, summary }),
);
if (projects.length === 0) throw new Error("prerender-routes: no projects found in src/data/projects.ts");

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page({ path, title, description }) {
  const url = `${SITE}${path}`;
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${escape(title)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
}

const routes = [
  {
    path: "/work/",
    title: "Work | Abdul Sami Sultan",
    description: "Case studies of native iOS and macOS apps by Abdul Sami Sultan, from Connect by ValueLink and PureVPN to OysterVPN and Sasta Tareen.",
  },
  ...projects.map((project) => ({
    path: `/work/${project.slug}/`,
    title: `${project.title} | Abdul Sami Sultan`,
    description: `${project.title}: ${project.summary} A case study by Abdul Sami Sultan, senior iOS engineer.`,
  })),
];

for (const route of routes) {
  const file = join(dist, route.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(route));
}
// GitHub Pages serves 404.html for unknown paths; the app shows its own not-found page.
writeFileSync(join(dist, "404.html"), page({ path: "/", title: "Page not found | Abdul Sami Sultan", description: "This page doesn't exist." }));

console.log(`prerender-routes: wrote ${routes.length} route pages and 404.html`);
