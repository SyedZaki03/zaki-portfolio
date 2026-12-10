
import { motion } from "framer-motion";
import {
  Code2,
  ArrowUpRight,
  BrainCircuit,
  CarFront,
  ShoppingBag,
  Sparkles,
  Bot,
} from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    name: "ACINA",
    subtitle: "AI CONTRACT INTELLIGENCE",
    category: "AI / FULL-STACK",
    description:
      "An academic project exploring AI-assisted contract workflows. It combines a React dashboard and Express API with PDF text extraction, MongoDB persistence, BERT-based classification, and Groq-powered contract chat.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Python",
      "BERT",
      "Groq API",
    ],
    icon: BrainCircuit,
    theme: "acina",
    featured: "AI POWERED",
    github: "https://github.com/SyedZaki03/ACINA",
  },
  {
    number: "02",
    name: "JARVIS",
    subtitle: "PERSONAL AI ASSISTANT",
    category: "AI / AUTOMATION",
    description:
      "A local-first Windows assistant connecting a React dashboard and FastAPI backend to Ollama. It brings together developer and computer tools, optional voice and vision, local memory, and approval-gated actions.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "Ollama",
      "Faster Whisper (optional)",
      "MongoDB (optional)",
    ],
    icon: Bot,
    theme: "jarvis",
    featured: "INTELLIGENT AI",
    github: "https://github.com/SyedZaki03/JARVIS",
  },
  {
    number: "03",
    name: "Car Rental System",
    subtitle: "MERN CAR RENTAL APPLICATION",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A MERN car-rental application with a React interface and Express API, backed by MongoDB and Mongoose models for cars, users, and bookings.",
    technologies: [
      "React",
      "Redux",
      "Ant Design",
      "Node.js",
      "Express",
      "MongoDB + Mongoose",
    ],
    icon: CarFront,
    theme: "carrental",
    featured: "MERN STACK",
    github: "https://github.com/SyedZaki03/Car-Rental-System",
  },
  {
    number: "04",
    name: "Web Bazaar",
    subtitle: "E-COMMERCE PLATFORM",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A MERN e-commerce project presented as a dedicated digital storefront. Its repository is coming soon, so implementation details and a live demo are not yet available.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],
    icon: ShoppingBag,
    theme: "webbazaar",
    featured: "E-COMMERCE",
    github: null,
  },
];

export default function Projects() {
  return (
    <section
      className="projects-section section-container"
      id="projects"
    >
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label">SELECTED WORK</span>

        <h2>
          Featured <span>Projects.</span>
        </h2>

        <p>
          A selection of projects where I've explored ideas,
          developed solutions, and put my skills into practice.
        </p>
      </motion.div>

      <div className="projects-stack">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <article
              className={`project-card project-${project.theme}`}
              key={project.number}
              style={{ "--project-index": index }}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {project.number} <span>/ 04</span>
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-card-layout">
                <div className="project-information">
                  <span className="project-featured">
                    <Sparkles size={13} />
                    {project.featured}
                  </span>

                  <h3>{project.name}</h3>

                  <span className="project-subtitle">
                    {project.subtitle}
                  </span>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link primary-project-link"
                        aria-label={`View ${project.name} GitHub repository`}
                      >
                        <Code2 size={18} />
                        GitHub Repository
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <span
                        className="project-link project-link-disabled"
                        aria-label={`${project.name} repository coming soon`}
                      >
                        <Code2 size={18} />
                        Repository coming soon
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className={`project-visual ${project.theme}-visual`}
                  aria-hidden="true"
                >
                  <div className="project-visual-grid" />

                  <div className="project-visual-glow" />

                  <div className="project-visual-orbit orbit-a" />
                  <div className="project-visual-orbit orbit-b" />

                  <div className="project-icon-container">
                    <Icon size={76} strokeWidth={1.2} />
                  </div>

                  <span className="visual-label">
                    {project.name.toUpperCase()}
                  </span>

                  <span className="visual-coordinate">
                    PROJECT_{project.number}
                  </span>

                  <div className="visual-decoration visual-dot-one" />
                  <div className="visual-decoration visual-dot-two" />
                  <div className="visual-decoration visual-dot-three" />
                </div>
              </div>

              <div className="project-card-bottom">
                <span>SYED M. ZAKI UL HASSAN</span>
                <span>PROJECT {project.number} — 04</span>
              </div>
            </article>
          );
        })}
      </div>

      <motion.div
        className="projects-ending"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label">MORE TO COME</span>

        <h3>
          Ideas become <span>reality.</span>
        </h3>

        <p>
          Every project is another step in my journey as a developer.
          More experiments, more solutions, and more things to build.
        </p>
      </motion.div>
    </section>
  );
}
