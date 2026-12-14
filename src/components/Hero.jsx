
import { lazy, Suspense, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
} from "lucide-react";
import useIdleOnVisible from "../hooks/useIdleOnVisible";
import "./Hero.css";

const FloatingScene = lazy(() => import("./FloatingScene"));

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/SyedZaki03",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/syedzakiulhassan",
    icon: BriefcaseBusiness,
  },
];

export default function Hero() {
  const sceneRef = useRef(null);
  const sceneInView = useInView(sceneRef, { margin: "120px" });
  const sceneReady = useIdleOnVisible(sceneInView);
  const reducedMotion = useReducedMotion();

  const revealProps = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22, filter: "blur(7px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: {
            duration: 0.75,
            delay,
            ease: [0.2, 0.7, 0.25, 1],
          },
        };

  return (
    <section className="hero" id="home">
      <div className="hero-atmosphere" aria-hidden="true" />

      <div className="hero-layout container">
        <div className="hero-content">
          <motion.div className="hero-identity" {...revealProps(0.08)}>
            <span className="hero-name">SYED M. ZAKI UL HASSAN</span>
            <span className="hero-tag">
              <span className="status-dot" />
              AI &amp; FULL-STACK DEVELOPER
            </span>
          </motion.div>

          <h1 className="hero-title" aria-label="Building Beyond Limits.">
            <motion.span className="hero-title-line" {...revealProps(0.16)}>
              Building
            </motion.span>
            <motion.span className="hero-title-line" {...revealProps(0.28)}>
              <span className="hero-title-gradient">Beyond</span>
            </motion.span>
            <motion.span className="hero-title-line" {...revealProps(0.4)}>
              Limits<span className="hero-title-period">.</span>
            </motion.span>
          </h1>

          <motion.p
            className="hero-description"
            {...revealProps(0.52)}
          >
            I build intelligent applications and meaningful digital
            experiences, bringing thoughtful engineering to ideas with room
            to grow.
          </motion.p>

          <motion.div className="hero-buttons" {...revealProps(0.64)}>
            <a href="#projects" className="primary-button hero-primary-button">
              Explore My Work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#contact" className="secondary-button hero-secondary-button">
              Let&apos;s Connect
            </a>
          </motion.div>

          <motion.div className="hero-socials" {...revealProps(0.76)}>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${label} profile`}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          ref={sceneRef}
          className="hero-visual"
          {...revealProps(0.3)}
          aria-hidden="true"
        >
          <div className="hero-visual-ring hero-visual-ring-one" />
          <div className="hero-visual-ring hero-visual-ring-two" />
          <div className="visual-glow" />
          {sceneInView && sceneReady && (
            <Suspense fallback={null}>
              <FloatingScene reducedMotion={Boolean(reducedMotion)} />
            </Suspense>
          )}
          <div className="hero-visual-caption">
            <span>INTELLIGENCE IN MOTION</span>
            <span>01 — AI / WEB</span>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span className="scroll-indicator-icon">
          <ArrowDown size={14} aria-hidden="true" />
        </span>
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  );
}
