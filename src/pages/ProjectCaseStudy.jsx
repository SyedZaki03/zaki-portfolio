import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import RelatedProjects from "../components/RelatedProjects";
import { ProjectVisual } from "../components/Projects";
import { caseStudies } from "../data/caseStudies";
import { projects } from "../data/projects";
import "./ProjectCaseStudy.css";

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
    <div className="project-study-heading">
      <span className="project-study-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export default function ProjectCaseStudy({ slug }) {
  const project = projects.find((item) => item.slug === slug);
  const content = caseStudies[slug];

  if (!project || !content) {
    throw new Error(`Project case-study content is missing for "${slug}".`);
  }

  const reducedMotion = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />

      <main
        className={`project-study project-${project.theme}`}
        id="main-content"
        tabIndex={-1}
      >
        <div className="project-study-container">
          <nav className="project-study-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/#projects">Projects</a>
              </li>
              <li aria-current="page">{project.name}</li>
            </ol>
          </nav>

          <motion.header
            className="project-study-hero"
            {...revealProps(reducedMotion)}
          >
            <div className="project-study-hero-copy">
              <span className="project-study-label">
                <span aria-hidden="true" />
                {content.label}
              </span>
              <h1>{content.title}</h1>
              <p className="project-study-intro">{content.intro}</p>
              <div className="project-study-actions">
                <a
                  className="project-study-button project-study-button-primary"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub repository
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="project-study-button project-study-button-secondary"
                  href="/#projects"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to projects
                </a>
              </div>
            </div>

            <div className="project-study-art">
              <ProjectVisual project={project} />
            </div>
          </motion.header>

          <div className="project-study-content">
            <motion.section
              className="project-study-section project-study-overview"
              id="overview"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading eyebrow="01 / OVERVIEW" title="Project overview">
                {content.overview}
              </SectionHeading>
              <p className="project-study-note">{content.overviewNote}</p>
            </motion.section>

            <div className="project-study-two-column">
              {[content.problem, content.solution].map((section, index) => (
                <motion.section
                  className="project-study-section project-study-copy-card"
                  key={section.title}
                  {...revealProps(reducedMotion, index * 0.04)}
                >
                  <SectionHeading
                    eyebrow={section.eyebrow}
                    title={section.title}
                  />
                  <p>{section.body}</p>
                </motion.section>
              ))}
            </div>

            <motion.section
              className="project-study-section"
              id="features"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading
                eyebrow="04 / CAPABILITIES"
                title="Implemented features"
              >
                Features below are based on the project repository and
                documentation.
              </SectionHeading>
              <div className="project-study-feature-grid">
                {content.features.map(({ title, description }) => (
                  <article className="project-study-feature" key={title}>
                    <span className="project-study-feature-mark" aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.section
              className="project-study-section"
              id="architecture"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading
                eyebrow="05 / SYSTEM"
                title="Architecture and workflow"
              />
              <div className="project-study-architecture-grid">
                {content.architecture.map(({ title, detail }) => (
                  <article
                    className="project-study-architecture-card"
                    key={title}
                  >
                    <span>{title}</span>
                    <p>{detail}</p>
                  </article>
                ))}
              </div>
              <p className="project-study-caption">
                {content.architectureCaption}
              </p>
            </motion.section>

            <motion.section
              className="project-study-section"
              id="technology"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading
                eyebrow="06 / TOOLKIT"
                title="Technology stack"
              >
                Technologies listed for this project in the portfolio and
                source documentation.
              </SectionHeading>
              <ul
                className="project-study-tech-list"
                aria-label={`${project.name} technologies`}
              >
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </motion.section>

            <div className="project-study-detail-grid">
              {content.details.map(({ eyebrow, title, body }, index) => (
                <motion.section
                  className="project-study-section project-study-detail-card"
                  key={title}
                  {...revealProps(reducedMotion, index * 0.04)}
                >
                  <span className="project-study-eyebrow">{eyebrow}</span>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </motion.section>
              ))}
            </div>

            <motion.section
              className="project-study-section project-study-reflection"
              {...revealProps(reducedMotion)}
            >
              <SectionHeading
                eyebrow={content.reflection.eyebrow}
                title={content.reflection.title}
              />
              <p>{content.reflection.body}</p>
            </motion.section>

            <motion.section
              className="project-study-repository"
              id="repository"
              {...revealProps(reducedMotion)}
            >
              <div>
                <span className="project-study-eyebrow">SOURCE</span>
                <h2>Explore the repository</h2>
                <p>Review the source and documentation for {project.name}.</p>
              </div>
              <a
                className="project-study-button project-study-button-primary"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                View {project.name} on GitHub
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </motion.section>

            <RelatedProjects currentSlug={project.slug} />
          </div>
        </div>
      </main>

      <footer className="project-study-footer">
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
