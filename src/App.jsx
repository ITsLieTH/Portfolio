import { useEffect, useLayoutEffect, useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Graphics from "./components/GraphicDesign/GraphicDesign";
import Contact from "./components/Contact/Contact";
import Ambient from "./components/Ambient/Ambient";
import { SECTIONS, pageFromHash } from "./sections";

const PAGES = {
  Home: Hero,
  About,
  Skills,
  Projects,
  Graphics,
  Contact,
};

function App() {
  // Sections are real hash URLs (#about, #projects...) so Back and sharing work.
  const [active, setActive] = useState(() => pageFromHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setActive(pageFromHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Always start a new section at the top (before paint, no smooth scrolling).
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [active]);

  useEffect(() => {
    const section = SECTIONS.find((s) => s.name === active);
    document.title = `Laith — ${section ? section.name : "Portfolio"}`;
  }, [active]);

  const Page = PAGES[active] || Hero;

  return (
    <div className="app-layout">
      <Ambient />

      <Navbar active={active} />

      <main className="app-main">
        {/* Plain div + CSS animation: no persistent opacity/transform on a
            parent of the glass cards, so backdrop-filter keeps working. */}
        <div key={active} className="page-enter">
          <Page />
        </div>
      </main>
    </div>
  );
}

export default App;
