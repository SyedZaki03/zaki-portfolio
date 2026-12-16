
import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App";
import PageRoot from "./PageRoot";
import "./index.css";

hydrateRoot(
  document.getElementById("root"),
  <PageRoot>
    <App />
  </PageRoot>
);
