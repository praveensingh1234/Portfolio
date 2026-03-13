import Navigation from "@/components/ui/Navigation";
import PageTransition from "@/components/animations/PageTransition";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen text-[#3A2D28]">
      <Navigation />

      <PageTransition>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </PageTransition>
    </main>
  );
}
