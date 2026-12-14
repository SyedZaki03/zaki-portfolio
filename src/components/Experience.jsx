import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import "./Experience.css";

const experiences = [
  {
    number: "01",
    position: ".NET Developer Intern",
    company: "Fauji Fertilizer Company Limited",
    duration: "July 2025 – September 2025",
    location: "Rawalpindi, Pakistan",
    responsibilities: [
      "Developed and maintained web applications using ASP.NET and C#.",
      "Assisted with backend functionality, SQL Server integration, and RESTful APIs.",
    ],
    technologies: ["ASP.NET", "C#", "SQL Server", "REST APIs"],
  },
  {
    number: "02",
    position: "React.js Intern",
    company: "Fauji Foundation",
    duration: "August 2024 – September 2024",
    location: "Rawalpindi, Pakistan",
    responsibilities: [
      "Built reusable React.js components using props, hooks, and state management.",
      "Developed responsive user interfaces and integrated APIs.",
    ],
    technologies: ["React.js", "JavaScript", "Hooks", "REST APIs"],
  },
  {
    number: "03",
    position: "MERN Stack Intern",
    company: "Tech Net Group",
    duration: "July 2024 – August 2024",
    location: "Rawalpindi, Pakistan",
    responsibilities: [
      "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Built responsive interfaces, integrated RESTful APIs, and managed databases.",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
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

export default function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="experience-journey section-container"
      id="experience"
    >
      <motion.header
        className="journey-heading"
        {...revealProps(reducedMotion)}
      >
        <div className="journey-heading-copy">
          <span className="journey-eyebrow">
            <span aria-hidden="true" />
            CAREER / 06
            <i aria-hidden="true" />
            PROFESSIONAL EXPERIENCE
          </span>
          <h2>
            Experience<span>.</span>
          </h2>
        </div>
        <p>Internship experience across software and web development.</p>
      </motion.header>

      <ol className="career-timeline" aria-label="Professional experience">
        {experiences.map((experience, index) => (
          <motion.li
            className="experience-entry"
            key={experience.company}
            {...revealProps(reducedMotion, index * 0.1, 24)}
            whileHover={reducedMotion ? undefined : { y: -3 }}
          >
            <div className="experience-entry-meta">
              <span className="experience-entry-number">
                {experience.number} <i>/ 03</i>
              </span>
              <span className="experience-entry-kind">INTERNSHIP</span>
              <span className="experience-entry-date">
                {experience.duration}
              </span>
            </div>

            <article className="experience-entry-card">
              <span className="experience-entry-marker" aria-hidden="true" />
              <div className="experience-entry-topline">
                <span>PROFESSIONAL JOURNEY</span>
                <span>{experience.number} / 03</span>
              </div>

              <h3>{experience.position}</h3>
              <p className="experience-entry-company">{experience.company}</p>

              <p className="experience-entry-location">
                <MapPin size={14} aria-hidden="true" />
                {experience.location}
                <span aria-hidden="true">·</span>
                <CalendarDays size={14} aria-hidden="true" />
                <span className="experience-entry-mobile-date">
                  {experience.duration}
                </span>
              </p>

              <ul className="experience-entry-responsibilities">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>

              <ul
                className="experience-entry-technologies"
                aria-label="Technologies used"
              >
                {experience.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
