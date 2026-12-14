import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Monitor,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    slug: "frontend",
    title: "Frontend Development",
    description: "Creating responsive, modern and engaging user interfaces.",
    icon: Monitor,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    number: "02",
    slug: "backend",
    title: "Backend Development",
    description: "Building application logic, server-side systems and APIs.",
    icon: Server,
    skills: ["Node.js", "Express.js", "PHP", "REST APIs"],
  },
  {
    number: "03",
    slug: "ai",
    title: "AI & Machine Learning",
    description: "Exploring intelligent systems and language processing.",
    icon: BrainCircuit,
    skills: ["Python", "Machine Learning", "NLP", "Hugging Face"],
  },
  {
    number: "04",
    slug: "databases",
    title: "Databases",
    description: "Organizing, storing and managing application data.",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
  },
  {
    number: "05",
    slug: "tools",
    title: "Tools & Technologies",
    description: "Tools and platforms used throughout my development workflow.",
    icon: Terminal,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
    foundations: ["OOP", "Data Structures", "Algorithms", "Software Engineering"],
  },
];

function revealProps(reducedMotion, delay = 0, distance = 24) {
  if (reducedMotion) return { initial: false };

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: {
      duration: 0.68,
      delay,
      ease: [0.2, 0.7, 0.25, 1],
    },
  };
}

function SkillsMap() {
  return (
    <div className="skills-map" aria-hidden="true">
      <svg className="skills-map-links" viewBox="0 0 360 260" fill="none">
        <path d="M180 130 180 38M180 130 286 82M180 130 252 220M180 130 82 220M180 130 72 80" />
      </svg>
      <div className="skills-map-hub">
        <Code2 size={26} strokeWidth={1.6} />
      </div>
      {skillGroups.map((group, index) => {
        const Icon = group.icon;

        return (
          <span
            className={`skills-map-node skills-map-node-${index + 1}`}
            key={group.slug}
          >
            <Icon size={17} strokeWidth={1.7} />
          </span>
        );
      })}
    </div>
  );
}

export default function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="skills-showcase section-container" id="skills">
      <motion.div
        className="skills-heading"
        {...revealProps(reducedMotion)}
      >
        <div className="skills-heading-copy">
          <span className="skills-eyebrow">
            <span aria-hidden="true" />
            TECHNICAL ARSENAL / 05
          </span>
          <h2>
            Engineering
            <br />
            <span>capabilities.</span>
          </h2>
        </div>
        <p>
          Technologies, tools and concepts I use to build meaningful digital
          experiences.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              className={`skills-tile skills-tile-${group.slug}`}
              key={group.slug}
              {...revealProps(reducedMotion, index * 0.07, 22)}
              whileHover={reducedMotion ? undefined : { y: -4 }}
            >
              <div className="skills-tile-top">
                <span className="skills-tile-index">
                  {group.number} <i>/ 05</i>
                </span>
                <span className="skills-tile-icon">
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>

              <h3>{group.title}</h3>
              <p className="skills-tile-description">{group.description}</p>

              <ul className="skills-tags" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li className="skills-tag" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>

              {group.foundations && (
                <div className="skills-foundations">
                  <span className="skills-foundations-label">
                    CORE CONCEPTS
                  </span>
                  <ul className="skills-tags" aria-label="Core concepts">
                    {group.foundations.map((skill) => (
                      <li className="skills-tag" key={skill}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.article>
          );
        })}
      </div>

      <motion.div
        className="skills-learning"
        {...revealProps(reducedMotion, 0.08, 20)}
      >
        <div className="skills-learning-copy">
          <span className="skills-learning-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            BEYOND THE TECH STACK
          </span>
          <h3>
            Always Learning.
            <span> Always Building.</span>
          </h3>
          <p>
            Technology never stands still, and neither do I. Every project is
            another opportunity to experiment, create, and grow.
          </p>
        </div>
        <SkillsMap />
      </motion.div>
    </section>
  );
}
