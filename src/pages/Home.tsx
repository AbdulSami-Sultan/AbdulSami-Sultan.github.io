import { About } from "../components/About";
import { Capabilities } from "../components/Capabilities";
import { Experience } from "../components/Experience";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Highlights } from "../components/Highlights";
import { Principles } from "../components/Principles";
import { Process } from "../components/Process";
import { SelectedWork } from "../components/SelectedWork";
import { Writing } from "../components/Writing";

export function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Principles />
        <SelectedWork />
        <About />
        <Capabilities />
        <Experience />
        <Process />
        <Highlights />
        <Writing />
      </main>
      <Footer />
    </>
  );
}
