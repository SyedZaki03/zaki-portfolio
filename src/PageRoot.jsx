import React from "react";
import { LazyMotion, MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";

const loadMotionFeatures = () =>
  import("./motionFeatures").then(({ default: features }) => features);

export default function PageRoot({ children }) {
  return (
    <React.StrictMode>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <LazyMotion features={loadMotionFeatures}>{children}</LazyMotion>
        </MotionConfig>
      </ThemeProvider>
    </React.StrictMode>
  );
}
