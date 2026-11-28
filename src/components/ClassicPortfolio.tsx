"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

interface ClassicPortfolioProps {
  onSwitchToUniverse: () => void;
}

export default function ClassicPortfolio({
  onSwitchToUniverse,
}: ClassicPortfolioProps) {
  return (
    <>
      <Navbar onSwitchToUniverse={onSwitchToUniverse} />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
