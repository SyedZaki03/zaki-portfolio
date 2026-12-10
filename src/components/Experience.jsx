import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";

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

export default function Experience() {
  return (
    <section
      className="experience-section section-container"
      id="experience"
    >
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label">PROFESSIONAL EXPERIENCE</span>

        <h2>
          Experience.
        </h2>

        <p>Internship experience across software and web development.</p>
      </motion.div>

      <div className="experience-timeline">
        {experiences.map((experience, index) => (
          <motion.article
            className="experience-card"
            key={experience.company}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
          >
            <span className="experience-marker" aria-hidden="true" />

            <div className="experience-card-heading">
              <div className="experience-title">
                <span className="experience-card-index">
                  {experience.number} / INTERNSHIP
                </span>
                <h3>{experience.position}</h3>
                <p>{experience.company}</p>
              </div>

              <span className="experience-duration">
                <CalendarDays size={15} aria-hidden="true" />
                {experience.duration}
              </span>
            </div>

            <div className="experience-location">
              <MapPin size={15} aria-hidden="true" />
              {experience.location}
            </div>

            <ul className="experience-responsibilities">
              {experience.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>

            <div className="experience-technologies">
              {experience.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
