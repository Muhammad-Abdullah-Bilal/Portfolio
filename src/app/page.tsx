import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import AskAI from "@/components/AskAI";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col w-full">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. About Me Section & 8-Card Specialization Grid */}
      <About />

      {/* 3. Skills & Expertise Grid */}
      <Skills />

      {/* 4. Featured Projects Showcase */}
      <Projects />

      {/* 5. Professional Experience Timeline */}
      <Experience />

      {/* 6. Academic Education Timeline */}
      <Education />

      {/* 7. Professional Certificates Gallery */}
      <Certificates />

      {/* 8. Contact Section & Minimalist Footer */}
      <Contact />

      {/* 9. Interactive Floating "Ask Abdullah AI" Assistant */}
      <AskAI />
    </main>
  );
}
