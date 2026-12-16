import React from "react";
import { hydrateRoot } from "react-dom/client";
import PageRoot from "./PageRoot";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import "./index.css";

const rootElement = document.getElementById("root");
const projectSlug = rootElement?.dataset.projectSlug;

if (!rootElement || !projectSlug) {
  throw new Error("Project case-study entry is missing its project slug.");
}

hydrateRoot(
  rootElement,
  <PageRoot>
    <ProjectCaseStudy slug={projectSlug} />
  </PageRoot>
);
