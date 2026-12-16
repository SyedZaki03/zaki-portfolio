import { m as motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Database,
  FileText,
  Layers3,
  MessageSquareText,
} from "lucide-react";
import Navbar from "../components/Navbar";
import RelatedProjects from "../components/RelatedProjects";
import { ProjectVisual } from "../components/Projects";
import { projects } from "../data/projects";
import "./AcinaCaseStudy.css";

const acinaProject = projects.find((project) => project.name === "ACINA");

if (!acinaProject) {
  throw new Error("ACINA project information is missing.");
}

const features = [
  {
    icon: FileText,
    title: "PDF text extraction",
    description: "Extracts text from PDF contracts as part of the documented workflow.",
  },
  {
    icon: BrainCircuit,
    title: "BERT-based classification",
    description: "Uses BERT-based classification for contract text.",
  },
  {
    icon: MessageSquareText,
    title: "Groq-powered contract chat",
    description: "Includes a contract chat powered by the Groq API.",
  },
  {
    icon: Database,
    title: "MongoDB persistence",
    description: "Uses MongoDB for persistence.",
  },
];

const architecture = [
  { title: "Interface", detail: "React dashboard" },
  { title: "API", detail: "Express API" },
  { title: "Persistence", detail: "MongoDB" },
  {
    title: "Contract and AI components",
    detail: "PDF text extraction · BERT-based classification · Groq-powered contract chat",
  },
];

function revealProps(reducedMotion, delay = 0) {
  if (reducedMotion) return { initial: false };

  return {
    initial: false,
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration: 0.65, delay, ease: [0.2, 0.7, 0.25, 1] },
  };
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="acina-section-heading">
      <span className="acina-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export default function AcinaCaseStudy() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />

      <main className="acina-case-study" id="main-content" tabIndex={-1}>
        <div className="acina-page-container">
          <nav className="acina-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/#projects">Projects</a>
              </li>
              <li aria-current="page">ACINA</li>
            </ol>
          </nav>

          <motion.header
            className="acina-hero"
            {...revealProps(reducedMotion)}
          >
            <div className="acina-hero-copy">
              <span className="acina-project-label">
                <span aria-hidden="true" />
                ACADEMIC PROJECT / AI &amp; FULL-STACK
              </span>
              <h1>AI Contract Intelligence and Negotiation Assistant</h1>
              <p className="acina-hero-description">
                {acinaProject.description}
              </p>
              <div className="acina-hero-actions">
                <a
                  className="acina-button acina-button-primary"
                  href={acinaProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub repository
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="acina-button acina-button-secondary" href="/#projects">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to projects
                </a>
              </div>
            </div>

            <div className="acina-hero-art project-acina">
              <ProjectVisual project={acinaProject} />
            </div>
          </motion.header>

          <div className="acina-case-study-content">
            <motion.section
              className="acina-content-section acina-overview-section"
              id="overview"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading eyebrow="01 / OVERVIEW" title="Project overview">
                ACINA is an academic project exploring AI-assisted contract
                workflows. Its documented scope brings together a React
                dashboard, an Express API, PDF text extraction, MongoDB
                persistence, BERT-based classification, and Groq-powered
                contract chat.
              </SectionHeading>
              <div className="acina-overview-note">
                <Layers3 size={20} aria-hidden="true" />
                <p>
                  The project information currently available describes these
                  components, but does not specify a target-user study or
                  evaluation criteria.
                </p>
              </div>
            </motion.section>

            <div className="acina-two-column">
              <motion.section
                className="acina-content-section acina-copy-card"
                id="problem"
                {...revealProps(reducedMotion, 0.04)}
              >
                <SectionHeading eyebrow="02 / CONTEXT" title="Problem statement" />
                <p>
                  The stated focus is exploring how AI-assisted capabilities
                  can support contract workflows. The existing project
                  description does not define a narrower user problem,
                  requirements, or legal-review criteria, so this case study
                  does not assume them.
                </p>
              </motion.section>

              <motion.section
                className="acina-content-section acina-copy-card"
                id="solution"
                {...revealProps(reducedMotion, 0.08)}
              >
                <SectionHeading eyebrow="03 / APPROACH" title="Proposed solution" />
                <p>
                  The documented implementation combines a React dashboard and
                  Express API. It extracts text from uploaded PDFs, classifies
                  it with BERT, and saves analysis records in MongoDB; Groq is
                  used for contract-context chat and explanations.
                </p>
              </motion.section>
            </div>

            <motion.section
              className="acina-content-section"
              id="features"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading
                eyebrow="04 / CAPABILITIES"
                title="Key features"
              >
                Capabilities listed here are drawn from the existing project
                summary.
              </SectionHeading>
              <div className="acina-feature-grid">
                {features.map(({ icon: Icon, title, description }) => (
                  <article className="acina-feature-card" key={title}>
                    <span className="acina-feature-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.section
              className="acina-content-section"
              id="technology"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading
                eyebrow="05 / TOOLKIT"
                title="Technology stack"
              >
                The technologies below are the ones listed for ACINA in the
                portfolio.
              </SectionHeading>
              <ul className="acina-tech-list" aria-label="ACINA technologies">
                {acinaProject.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </motion.section>

            <motion.section
              className="acina-content-section"
              id="architecture"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading
                eyebrow="06 / SYSTEM"
                title="System architecture"
              />
              <div className="acina-architecture-grid">
                {architecture.map(({ title, detail }) => (
                  <article className="acina-architecture-card" key={title}>
                    <span>{title}</span>
                    <p>{detail}</p>
                  </article>
                ))}
              </div>
              <p className="acina-caption">
                PDF analysis flows from upload through pdf-parse text extraction
                and BERT classification to MongoDB persistence. Groq powers
                contract-context chat and explanations.
              </p>
            </motion.section>

            <div className="acina-two-column">
              <motion.section
                className="acina-content-section acina-copy-card"
                id="ai-ml"
                {...revealProps(reducedMotion, 0.04)}
              >
                <SectionHeading eyebrow="07 / AI & ML" title="AI/ML implementation" />
                <p>
                  The repository contains prompt text for the Groq chat and
                  explanation flows, but does not document a named BERT
                  checkpoint, training data, or evaluation results. BERT
                  inference requires compatible model weights supplied
                  separately; those weights are not included in the public
                  repository. PDF text extraction uses pdf-parse; OCR for
                  scanned or image-only PDFs is not guaranteed.
                </p>
              </motion.section>

              <motion.section
                className="acina-content-section acina-copy-card"
                id="learnings"
                {...revealProps(reducedMotion, 0.08)}
              >
                <SectionHeading
                  eyebrow="08 / REFLECTION"
                  title="Challenges and learnings"
                />
                <p>
                  Specific implementation challenges and personal learnings
                  are not recorded in the available project notes. They can be
                  added when documented, rather than attributing unverified
                  outcomes to the project.
                </p>
              </motion.section>
            </div>

            <motion.section
              className="acina-repository-card"
              id="repository"
              {...revealProps(reducedMotion)}
            >
              <div>
                <span className="acina-eyebrow">09 / SOURCE</span>
                <h2>Explore the repository</h2>
                <p>View the ACINA project on GitHub.</p>
              </div>
              <a
                className="acina-button acina-button-primary"
                href={acinaProject.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub repository
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </motion.section>

            <RelatedProjects currentSlug="acina" />
          </div>
        </div>
      </main>

      <footer className="acina-footer">
        <a href="/#home" className="logo">
          SYED ZAKI UL HASSAN<span>.</span>
        </a>
        <a href="/#projects">
          Back to projects <ArrowRight size={15} aria-hidden="true" />
        </a>
      </footer>
    </>
  );
}
