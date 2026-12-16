
import { ArrowUpRight } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";

import "./components/Sections.css";
import "./components/Projects.css";

const currentYear = new Date().getFullYear();

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar isHomePage />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <footer className="site-footer">
        <div className="footer-identity">
          <a href="#home" className="logo">
            Syed Zaki Ul Hassan<span>.</span>
          </a>
          <span>AI &amp; Full-Stack Developer</span>
        </div>

        <nav className="footer-socials" aria-label="Social profiles">
          <a
            href="https://github.com/SyedZaki03"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/syedzakiulhassan"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>

        <div className="footer-meta">
          <span>
            &copy; {currentYear} Syed Zaki Ul Hassan. All rights
            reserved.
          </span>
          <a href="#home" className="back-to-top">
            Back to top <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
