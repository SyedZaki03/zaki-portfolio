import React from "react";
import { hydrateRoot } from "react-dom/client";
import AcinaCaseStudy from "./pages/AcinaCaseStudy";
import PageRoot from "./PageRoot";
import "./index.css";

hydrateRoot(
  document.getElementById("root"),
  <PageRoot>
    <AcinaCaseStudy />
  </PageRoot>
);
