import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import "./RelatedProjects.css";

export default function RelatedProjects({ currentSlug }) {
  const relatedProjects = projects.filter(
    (project) => project.slug !== currentSlug
  );

  return (
    <section className="related-projects" aria-labelledby="related-projects-title">
      <div className="related-projects-heading">
        <span className="related-projects-eyebrow">RELATED PROJECTS</span>
        <h2 id="related-projects-title">Explore more case studies</h2>
        <p>See how the other projects approach different engineering challenges.</p>
      </div>

      <div className="related-projects-grid">
        {relatedProjects.map((project) => {
          const Icon = project.icon;

          return (
            <a
              className={`related-project-card related-project-${project.theme}`}
              href={project.caseStudy}
              key={project.slug}
              aria-label={`Read the ${project.name} case study`}
            >
              <span className="related-project-card-top">
                <span>{project.category}</span>
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="related-project-card-name">{project.name}</span>
              <span className="related-project-card-link">
                Read case study
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
