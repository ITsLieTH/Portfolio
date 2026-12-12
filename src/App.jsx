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

// SVG refraction filter used by backdrop-filter in Chromium (see liquid-glass.css)
function LiquidGlassFilter() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute" }}
    >
      <filter
        id="liquid-glass"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.008 0.012"
          numOctaves="2"
          seed="3"
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="soft"
          scale="26"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}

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
      <LiquidGlassFilter />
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
