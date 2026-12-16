import React from "react";
import ReactDOM from "react-dom/client";
import { MotionConfig } from "framer-motion";
import AcinaCaseStudy from "./pages/AcinaCaseStudy";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <AcinaCaseStudy />
      </MotionConfig>
    </ThemeProvider>
  </React.StrictMode>
);
