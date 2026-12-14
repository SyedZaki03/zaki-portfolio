import { lazy, Suspense, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Rocket,
  Terminal,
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

function revealProps(reducedMotion, delay = 0, distance = 24) {
  if (reducedMotion) return { initial: false };

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: {
      duration: 0.7,
      delay,
      ease: [0.2, 0.7, 0.25, 1],
    },
  };
}

export default function About() {
  const sceneRef = useRef(null);
  const sceneInView = useInView(sceneRef, { margin: "100px" });
  const sceneReady = useIdleOnVisible(sceneInView);
  const reducedMotion = useReducedMotion();

  return (
    <section className="about-vibe-section section-container" id="about">
      <motion.div
        className="about-vibe-heading"
        {...revealProps(reducedMotion)}
      >
        <motion.span
          className="about-vibe-label"
          {...revealProps(reducedMotion, 0.04)}
        >
          <span className="about-label-dot" aria-hidden="true" />
          <span>ABOUT / 01</span>
          <span className="about-label-rule" aria-hidden="true" />
          <span>BEHIND THE CODE</span>
        </motion.span>

        <motion.h2 {...revealProps(reducedMotion, 0.1)}>
          The mind behind
          <br />
          <span>the machine.</span>
        </motion.h2>

        <motion.p {...revealProps(reducedMotion, 0.2)}>
          Developer by profession. Problem solver by nature. Always exploring
          what&apos;s possible with technology.
        </motion.p>
      </motion.div>

      <div className="about-vibe-hero">
        <motion.article
          className="about-vibe-intro"
          {...revealProps(reducedMotion, 0.04, 30)}
        >
          <div className="about-intro-top">
            <span>01 / DEVELOPER PROFILE</span>
            <span className="about-online">
              <span aria-hidden="true" />
              BUILDING WITH AI
            </span>
          </div>

          <div className="about-profile-content">
            <motion.span
              className="about-profile-kicker"
              {...revealProps(reducedMotion, 0.12)}
            >
              HELLO, WORLD. I&apos;M
            </motion.span>

            <motion.h3 {...revealProps(reducedMotion, 0.18)}>
              Syed M.
              <br />
              Zaki Ul Hassan<span>.</span>
            </motion.h3>

            <div className="about-role">
              <span>AI DEVELOPER</span>
              <span className="about-role-divider">/</span>
              <span>FULL-STACK DEVELOPER</span>
            </div>

            <motion.p {...revealProps(reducedMotion, 0.24)}>
              I build modern web applications and explore the possibilities of
              artificial intelligence. With a foundation in Software
              Engineering, I enjoy turning complex ideas into useful,
              thoughtful digital products.
            </motion.p>

            <motion.p {...revealProps(reducedMotion, 0.3)}>
              From full-stack platforms to AI-powered applications, my goal is
              to keep learning, experimenting, and creating technology that
              makes a difference.
            </motion.p>

            <div className="about-focus">
              <div className="about-focus-icon">
                <Cpu size={19} aria-hidden="true" />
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
        </motion.article>

        <motion.div
          ref={sceneRef}
          className="about-vibe-visual"
          {...revealProps(reducedMotion, 0.12, 24)}
        >
          <div className="about-visual-top">
            <span>CREATIVE ENGINEERING</span>
            <span>FORM / 001</span>
          </div>

          <div className="about-3d-stage">
            <div className="about-stage-glow" />
            <div className="about-stage-ring stage-ring-one" />
            <div className="about-stage-ring stage-ring-two" />

            <Suspense fallback={null}>
              {sceneInView && sceneReady && (
                <AboutScene
                  isInView={sceneInView}
                  reducedMotion={Boolean(reducedMotion)}
                />
              )}
            </Suspense>

            <div className="about-core-label" aria-hidden="true">
              <span>INTELLIGENCE</span>
              <strong>IN MOTION</strong>
            </div>

            {orbitItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className={`about-orbit-tag ${item.className}`}
                  key={item.label}
                  aria-hidden="true"
                  animate={
                    sceneInView && !reducedMotion
                      ? { y: [0, -7, 0] }
                      : undefined
                  }
                  transition={{
                    duration: 3.4 + index * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{item.label}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="about-visual-bottom">
            <span>CREATIVITY</span>
            <span aria-hidden="true">+</span>
            <span>LOGIC</span>
            <span aria-hidden="true">+</span>
            <span>TECHNOLOGY</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="about-highlights-heading"
        {...revealProps(reducedMotion)}
      >
        <span>02 / WHAT DRIVES ME</span>
        <span>MY CORE INTERESTS</span>
      </motion.div>

      <div className="about-vibe-highlights">
        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              className="about-vibe-card"
              key={item.title}
              {...revealProps(reducedMotion, index * 0.08, 28)}
              whileHover={reducedMotion ? undefined : { y: -5 }}
            >
              <div className="about-vibe-card-top">
                <span>{item.tag}</span>
                <span>0{index + 1}</span>
              </div>

              <div className="about-vibe-card-icon">
                <Icon size={23} aria-hidden="true" />
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="about-card-line" />
            </motion.article>
          );
        })}
      </div>

      <motion.div
        className="about-vibe-quote"
        {...revealProps(reducedMotion)}
      >
        <span>MY DEVELOPMENT PHILOSOPHY</span>
        <h3>
          Don&apos;t just write code.
          <br />
          <span>Create something meaningful.</span>
        </h3>
      </motion.div>
    </section>
  );
}
