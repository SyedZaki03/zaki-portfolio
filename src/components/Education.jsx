import { motion } from "framer-motion";
import { Building2, GraduationCap, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section
      className="education-section section-container"
      id="education"
    >
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label">ACADEMIC BACKGROUND</span>

        <h2>
          Education<span>.</span>
        </h2>
      </motion.div>

      <motion.article
        className="education-card glass-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <div className="education-copy">
          <span className="education-kicker">ACADEMIC QUALIFICATION</span>

          <h3 className="education-degree">
            Bachelor of Science in
            <span> Software Engineering</span>
          </h3>

          <p className="education-institution">
            <Building2 size={19} aria-hidden="true" />
            Foundation University
          </p>

          <dl className="education-details">
            <div>
              <dt>Location</dt>
              <dd>
                <MapPin size={15} aria-hidden="true" />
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
                <span className="education-status">Completed</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="education-visual" aria-hidden="true">
          <div className="education-orbit education-orbit-one" />
          <div className="education-orbit education-orbit-two" />
          <div className="education-cap">
            <GraduationCap size={64} strokeWidth={1.3} />
          </div>
          <span className="education-visual-label">ACADEMIC PROFILE</span>
        </div>
      </motion.article>
    </section>
  );
}
