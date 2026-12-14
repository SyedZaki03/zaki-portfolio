import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Bot,
  CarFront,
  Code2,
  Sparkles,
} from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    name: "ACINA",
    subtitle: "AI CONTRACT INTELLIGENCE AND NEGOTIATION ASSISTANT",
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
    featured: "CONTRACT INTELLIGENCE",
    visualLabel: "PDF EXTRACTION / BERT CLASSIFICATION / GROQ CHAT",
    github: "https://github.com/SyedZaki03/ACINA",
  },
  {
    number: "02",
    name: "JARVIS",
    subtitle: "AI-POWERED PERSONAL ASSISTANT",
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
    featured: "LOCAL-FIRST AI",
    visualLabel: "OLLAMA / LOCAL MEMORY / APPROVAL-GATED ACTIONS",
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
    visualLabel: "CARS / USERS / BOOKINGS",
    github: "https://github.com/SyedZaki03/Car-Rental-System",
  },
];

function revealProps(reducedMotion, delay = 0, distance = 24) {
  if (reducedMotion) return { initial: false };

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: {
      duration: 0.72,
      delay,
      ease: [0.2, 0.7, 0.25, 1],
    },
  };
}

function updateSpotlight(event) {
  if (event.pointerType === "touch") return;

  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--spotlight-x",
    `${event.clientX - bounds.left}px`
  );
  event.currentTarget.style.setProperty(
    "--spotlight-y",
    `${event.clientY - bounds.top}px`
  );
}

function ProjectVisual({ project }) {
  const Icon = project.icon;

  return (
    <div
      className={`project-visual project-visual-${project.theme}`}
      aria-hidden="true"
    >
      <div className="project-visual-grid" />
      <div className="project-visual-glow" />
      <div className="project-visual-orbit project-orbit-one" />
      <div className="project-visual-orbit project-orbit-two" />

      <div className="project-visual-topline">
        <span className="project-visual-mark">
          <Icon size={15} strokeWidth={1.8} />
          {project.name === "Car Rental System" ? "MERN / SYSTEM" : project.name}
        </span>
        <span>0{Number(project.number)} — 03</span>
      </div>

      {project.theme === "acina" && (
        <div className="project-art project-art-acina">
          <div className="acina-document">
            <div className="acina-document-heading">
              <span>CONTRACT / PDF</span>
              <span className="acina-document-type">TEXT</span>
            </div>
            <div className="acina-document-lines">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="acina-classification">
              <span>CLASSIFICATION</span>
              <strong>BERT <i>/</i> NLP</strong>
            </div>
            <div className="acina-chat">
              <span>CONTRACT CHAT</span>
              <div>
                <span />
                <span />
                <span />
              </div>
              <small>GROQ POWERED</small>
            </div>
          </div>
          <div className="acina-scan-line" />
        </div>
      )}

      {project.theme === "jarvis" && (
        <div className="project-art project-art-jarvis">
          <div className="jarvis-radar">
            <span className="jarvis-radar-ring jarvis-radar-ring-one" />
            <span className="jarvis-radar-ring jarvis-radar-ring-two" />
            <span className="jarvis-radar-sweep" />
            <div className="jarvis-core">
              <Icon size={45} strokeWidth={1.35} />
            </div>
            <span className="jarvis-node jarvis-node-tools">TOOLS</span>
            <span className="jarvis-node jarvis-node-memory">MEMORY</span>
            <span className="jarvis-node jarvis-node-approval">APPROVAL</span>
          </div>
        </div>
      )}

      {project.theme === "carrental" && (
        <div className="project-art project-art-carrental">
          <div className="car-visual-orbit" />
          <div className="car-visual-orbit car-visual-orbit-two" />
          <div className="car-visual-icon">
            <Icon size={112} strokeWidth={1.15} />
          </div>
          <div className="car-entity car-entity-cars">CARS</div>
          <div className="car-entity car-entity-users">USERS</div>
          <div className="car-entity car-entity-bookings">BOOKINGS</div>
        </div>
      )}

      <div className="project-visual-footer">
        <span>{project.visualLabel}</span>
        <span>PROJECT / {project.number}</span>
      </div>
      <span className="project-visual-coordinate">{project.number} : 03</span>
    </div>
  );
}

export default function Projects() {
  const reducedMotion = useReducedMotion();
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section className="projects-section section-container" id="projects">
      <motion.div
        className="projects-heading"
        {...revealProps(reducedMotion)}
      >
        <div className="projects-heading-copy">
          <span className="projects-eyebrow">
            <span aria-hidden="true" />
            SELECTED WORK / 01—03
          </span>
          <h2>
            Featured
            <br />
            <span>Projects.</span>
          </h2>
        </div>
        <p>
          A selection of projects where I&apos;ve explored ideas, developed
          solutions, and put my skills into practice.
        </p>
      </motion.div>

      <div className="projects-gallery">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card project-${project.theme}${index % 2 ? " project-card-reverse" : ""}`}
            key={project.number}
            onPointerMove={updateSpotlight}
            {...revealProps(reducedMotion, index * 0.08, 26)}
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <div className="project-card-top">
              <span className="project-number">
                <span>{project.number}</span>
                <i>/</i>
                {projectCount}
              </span>
              <span className="project-category">{project.category}</span>
            </div>

            <div className="project-card-layout">
              <div className="project-information">
                <span className="project-featured">
                  <Sparkles size={13} aria-hidden="true" />
                  {project.featured}
                </span>

                <h3>{project.name}</h3>
                <span className="project-subtitle">{project.subtitle}</span>
                <p className="project-description">{project.description}</p>

                <div
                  className="project-technologies"
                  role="list"
                  aria-label="Technology stack"
                >
                  {project.technologies.map((technology) => (
                    <span role="listitem" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link primary-project-link"
                    aria-label={`View ${project.name} GitHub repository`}
                  >
                    <Code2 size={17} aria-hidden="true" />
                    GitHub Repository
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <ProjectVisual project={project} />
            </div>

            <div className="project-card-bottom">
              <span>SYED M. ZAKI UL HASSAN</span>
              <span>
                PROJECT {project.number} <i>/</i> {projectCount}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="projects-ending"
        {...revealProps(reducedMotion, 0.08, 24)}
      >
        <span className="section-label">MORE TO COME</span>
        <h3>
          Ideas become <span>reality.</span>
        </h3>
        <p>
          Every project is another step in my journey as a developer. More
          experiments, more solutions, and more things to build.
        </p>
      </motion.div>
    </section>
  );
}
