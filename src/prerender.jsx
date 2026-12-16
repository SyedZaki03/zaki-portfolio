import React from "react";
import App from "./App";
import AcinaCaseStudy from "./pages/AcinaCaseStudy";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import PageRoot from "./PageRoot";

const pages = {
  home: <App />,
  acina: <AcinaCaseStudy />,
  jarvis: <ProjectCaseStudy slug="jarvis" />,
  carRental: <ProjectCaseStudy slug="car-rental" />,
};

export function getPrerenderedPage(pageName) {
  const page = pages[pageName];

  if (!page) {
    throw new Error(`Unknown prerender page "${pageName}".`);
  }

  return <PageRoot>{page}</PageRoot>;
}
