import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";

export default function PageRoot({ children }) {
  return (
    <React.StrictMode>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </ThemeProvider>
    </React.StrictMode>
  );
}
