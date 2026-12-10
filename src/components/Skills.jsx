
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Code2,
  Terminal,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Creating responsive, modern and engaging user interfaces.",
    icon: Monitor,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Building application logic, server-side systems and APIs.",
    icon: Server,
    skills: ["Node.js", "Express.js", "PHP", "REST APIs"],
  },
  {
    number: "03",
    title: "Database Management",
    description: "Organizing, storing and managing application data.",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
  },
  {
    number: "04",
    title: "AI & Machine Learning",
    description: "Exploring intelligent systems and language processing.",
    icon: BrainCircuit,
    skills: ["Python", "Machine Learning", "NLP", "Hugging Face"],
  },
  {
    number: "05",
    title: "Development Tools",
    description: "Tools and platforms used throughout my development workflow.",
    icon: Terminal,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    number: "06",
    title: "Core Concepts",
    description: "Fundamentals behind software engineering and problem solving.",
    icon: Code2,
    skills: [
      "OOP",
      "Data Structures",
      "Algorithms",
      "Software Engineering",
    ],
  },
];

const orbitLabels = [
  { text: "AI", className: "orbit-label-one" },
  { text: "MERN", className: "orbit-label-two" },
  { text: "NLP", className: "orbit-label-three" },
  { text: "PYTHON", className: "orbit-label-four" },
  { text: "REACT", className: "orbit-label-five" },
  { text: "BUILD", className: "orbit-label-six" },
];

export default function Skills() {
  return (
    <section className="skills-section section-container" id="skills">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label">MY TECH STACK</span>

        <h2>
          Technical <span>Skills.</span>
        </h2>

        <p>
          Technologies, tools and concepts I use to build
          meaningful digital experiences.
        </p>
      </motion.div>

      <div className="skills-stack">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <article
              className="skill-stack-card glass-card"
              key={group.number}
              style={{ "--card-index": index }}
            >
              <div className="skill-card-number">
                {group.number} <span>/ 06</span>
              </div>

              <div className="skill-stack-content">
                <div className="skill-showcase-icon">
                  <Icon size={32} />
                </div>

                <div className="skill-stack-info">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <ArrowUpRight
                  className="skill-stack-arrow"
                  size={26}
                />
              </div>

              <div className="skill-stack-decoration">
                {group.number}
              </div>
            </article>
          );
        })}
      </div>

      {/* ANIMATED SKILLS FINALE */}

      <motion.div
        className="skills-finale"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
      >
        <div className="finale-copy">
          <span className="section-label">
            <Sparkles size={15} />
            BEYOND THE TECH STACK
          </span>

          <h3>
            Always Learning.
            <span> Always Building.</span>
          </h3>

          <p>
            Technology never stands still, and neither do I.
            Every project is another opportunity to experiment,
            create, and grow.
          </p>
        </div>

        <div className="tech-universe">
          <div className="universe-glow" />

          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />

          <div className="universe-core">
            <div className="core-glow" />
            <span>ZAKI</span>
            <small>.DEV</small>
          </div>

          {orbitLabels.map((item) => (
            <div
              className={`orbit-label ${item.className}`}
              key={item.text}
            >
              {item.text}
            </div>
          ))}

          <span className="universe-particle particle-one" />
          <span className="universe-particle particle-two" />
          <span className="universe-particle particle-three" />
          <span className="universe-particle particle-four" />
        </div>
      </motion.div>
    </section>
  );
}
