import { motion, useReducedMotion } from "framer-motion";
import { Building2, GraduationCap, MapPin } from "lucide-react";
import "./Education.css";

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

export default function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="academic-journey section-container" id="education">
      <motion.header
        className="academic-heading"
        {...revealProps(reducedMotion)}
      >
        <div className="academic-heading-copy">
          <span className="academic-eyebrow">
            <span aria-hidden="true" />
            ACADEMIC BACKGROUND / 01
          </span>
          <h2>
            Education<span>.</span>
          </h2>
        </div>
        <p>A foundation in software engineering at Foundation University.</p>
      </motion.header>

      <motion.article
        className="academic-card"
        {...revealProps(reducedMotion, 0.08, 28)}
        whileHover={reducedMotion ? undefined : { y: -3 }}
      >
        <div className="academic-card-topline">
          <span>ACADEMIC QUALIFICATION</span>
          <span>2022—2026</span>
        </div>

        <div className="academic-card-content">
          <div className="academic-copy">
            <span className="academic-card-index">01 / EDUCATION</span>
            <h3>
              Bachelor of Science in
              <span>Software Engineering</span>
            </h3>

            <p className="academic-institution">
              <Building2 size={18} aria-hidden="true" />
              Foundation University
            </p>

            <dl className="academic-details">
              <div>
                <dt>Location</dt>
                <dd>
                  <MapPin size={14} aria-hidden="true" />
                  Rawalpindi, Pakistan
                </dd>
              </div>
              <div>
                <dt>Batch</dt>
                <dd>2022–2026</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <span className="academic-status">Completed</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="academic-visual" aria-hidden="true">
            <div className="academic-visual-orbit" />
            <div className="academic-visual-ring" />
            <div className="academic-visual-cap">
              <GraduationCap size={64} strokeWidth={1.35} />
            </div>
            <span className="academic-visual-label">FOUNDATION / 2022—2026</span>
            <span className="academic-visual-cross academic-cross-one" />
            <span className="academic-visual-cross academic-cross-two" />
          </div>
        </div>
      </motion.article>
    </section>
  );
}
