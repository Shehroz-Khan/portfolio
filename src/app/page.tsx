import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import About from "@/components/about";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="home">
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}
