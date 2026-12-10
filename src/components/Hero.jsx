
import { lazy, Suspense, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2 } from "lucide-react";
import useIdleOnVisible from "../hooks/useIdleOnVisible";

const FloatingScene = lazy(() => import("./FloatingScene"));

export default function Hero() {
  const sceneRef = useRef(null);
  const sceneInView = useInView(sceneRef, { margin: "120px" });
  const sceneReady = useIdleOnVisible(sceneInView);
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero container" id="home">

      <div className="hero-content">

        <motion.div
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="status-dot" />
          AI & FULL-STACK DEVELOPER
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Building the{" "}
          <br />
          <span>Future with AI.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          I'm Syed M. Zaki Ul Hassan, an AI and Full-Stack Developer focused on
          building intelligent applications and meaningful
          digital experiences.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            Let's Talk
          </a>
        </motion.div>

        <div className="hero-socials">
          <a
            href="https://github.com/SyedZaki03"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Code2 />
            <span>GitHub</span>
          </a>

        </div>

      </div>

      <motion.div
        ref={sceneRef}
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {sceneInView && sceneReady && (
          <Suspense fallback={null}>
            <FloatingScene reducedMotion={Boolean(reducedMotion)} />
          </Suspense>
        )}
        <div className="visual-glow" />
      </motion.div>

      <a href="#about" className="scroll-indicator">
        <ArrowDown size={16} />
        SCROLL TO EXPLORE
      </a>

    </section>
  );
}
