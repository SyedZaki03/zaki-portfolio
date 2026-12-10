
import { lazy, Suspense, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import {
  Code2,
  BrainCircuit,
  Rocket,
  GraduationCap,
  Cpu,
  Terminal,
  Database,
  Globe,
} from "lucide-react";
import useIdleOnVisible from "../hooks/useIdleOnVisible";

import "./About.css";

const AboutScene = lazy(() => import("./AboutScene"));

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Creating complete digital experiences with modern frontend and backend technologies.",
    tag: "BUILD",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning, NLP, AI agents, and intelligent software solutions.",
    tag: "INNOVATE",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description:
      "Transforming ideas into practical solutions through experimentation and development.",
    tag: "CREATE",
  },
  {
    icon: GraduationCap,
    title: "Software Engineering",
    description:
      "Applying software engineering principles to build structured and maintainable applications.",
    tag: "ENGINEER",
  },
];

const orbitItems = [
  { label: "REACT", icon: Code2, className: "orbit-react" },
  { label: "AI / ML", icon: BrainCircuit, className: "orbit-ai" },
  { label: "PYTHON", icon: Terminal, className: "orbit-python" },
  { label: "NODE.JS", icon: Database, className: "orbit-node" },
  { label: "WEB", icon: Globe, className: "orbit-web" },
];

export default function About() {
  const sceneRef = useRef(null);
  const sceneInView = useInView(sceneRef, { margin: "100px" });
  const sceneReady = useIdleOnVisible(sceneInView);
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="about-vibe-section section-container"
      id="about"
    >
      <motion.div
        className="about-vibe-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-vibe-label">
          <span className="about-label-dot" />
          BEHIND THE CODE
        </span>

        <h2>
          The mind behind
          <br />
          <span>the machine.</span>
        </h2>

        <p>
          Developer by profession. Problem solver by nature.
          Always exploring what's possible with technology.
        </p>
      </motion.div>

      <div className="about-vibe-hero">
        <motion.div
          className="about-vibe-intro"
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-intro-top">
            <span>01 / DEVELOPER PROFILE</span>
            <span className="about-online">
              <span />
              BUILDING WITH AI
            </span>
          </div>

          <div className="about-profile-content">
            <span className="about-profile-kicker">
              HELLO, WORLD. I'M
            </span>

            <h3>
              Syed M.
              <br />
              Zaki Ul Hassan<span>.</span>
            </h3>

            <div className="about-role">
              <span>AI DEVELOPER</span>
              <span className="about-role-divider">/</span>
              <span>FULL-STACK DEVELOPER</span>
            </div>

            <p>
              I build modern web applications and explore the
              possibilities of artificial intelligence. With a
              foundation in Software Engineering, I enjoy turning
              complex ideas into useful, thoughtful digital products.
            </p>

            <p>
              From full-stack platforms to AI-powered applications,
              my goal is to keep learning, experimenting, and
              creating technology that makes a difference.
            </p>

            <div className="about-focus">
              <div className="about-focus-icon">
                <Cpu size={21} />
              </div>

              <div>
                <span>CURRENT DIRECTION</span>
                <strong>AI + Full-Stack Engineering</strong>
              </div>
            </div>
          </div>

          <div className="about-intro-footer">
            <span>BUILDING THE FUTURE, ONE PROJECT AT A TIME.</span>
            <span>PK / 01</span>
          </div>
        </motion.div>

        <motion.div
          ref={sceneRef}
          className="about-vibe-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="about-visual-top">
            <span>CREATIVE ENGINEERING</span>
            <span>3D / 001</span>
          </div>

          <div className="about-3d-stage">
            <div className="about-stage-glow" />

            <div className="about-stage-ring stage-ring-one" />
            <div className="about-stage-ring stage-ring-two" />

            <Suspense fallback={null}>
              {sceneInView && sceneReady && (
                <AboutScene reducedMotion={Boolean(reducedMotion)} />
              )}
            </Suspense>

            <div className="about-core-label">
              <span>INTELLIGENCE</span>
              <strong>IN MOTION</strong>
            </div>

            {orbitItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className={`about-orbit-tag ${item.className}`}
                  key={item.label}
                  animate={
                    sceneInView && !reducedMotion
                      ? { y: [0, -8, 0] }
                      : undefined
                  }
                  transition={{
                    duration: 3 + index * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="about-visual-bottom">
            <span>CREATIVITY</span>
            <span>+</span>
            <span>LOGIC</span>
            <span>+</span>
            <span>TECHNOLOGY</span>
          </div>
        </motion.div>
      </div>

      <div className="about-highlights-heading">
        <span>02 / WHAT DRIVES ME</span>
        <span>MY CORE INTERESTS</span>
      </div>

      <div className="about-vibe-highlights">
        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="about-vibe-card"
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{ y: -8 }}
            >
              <div className="about-vibe-card-top">
                <span>{item.tag}</span>
                <span>0{index + 1}</span>
              </div>

              <div className="about-vibe-card-icon">
                <Icon size={25} />
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="about-card-line" />
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="about-vibe-quote"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span>MY DEVELOPMENT PHILOSOPHY</span>

        <h3>
          Don't just write code.
          <br />
          <span>Create something meaningful.</span>
        </h3>
      </motion.div>
    </section>
  );
}
