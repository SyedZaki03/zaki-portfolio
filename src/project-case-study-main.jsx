import React from "react";
import ReactDOM from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import "./index.css";

const rootElement = document.getElementById("root");
const projectSlug = rootElement?.dataset.projectSlug;

if (!rootElement || !projectSlug) {
  throw new Error("Project case-study entry is missing its project slug.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <ProjectCaseStudy slug={projectSlug} />
      </MotionConfig>
    </ThemeProvider>
  </React.StrictMode>
);
