import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Certifications from "../components/Certifications";
//import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Branding from "../components/Branding";
import BlogPreview from "../components/BlogPreview";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#05070d] text-white selection:bg-white/20 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Projects />
      
    
      <Contact />
      <Footer />
    </main>
  );
}