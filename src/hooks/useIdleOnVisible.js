import { useEffect, useState } from "react";

export default function useIdleOnVisible(shouldActivate) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!shouldActivate || isReady) return undefined;

    let idleHandle;
    let timeoutHandle;
    const activate = () => setIsReady(true);

    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(activate, { timeout: 1500 });
    } else {
      timeoutHandle = window.setTimeout(activate, 120);
    }

    return () => {
      if (
        idleHandle !== undefined &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleHandle);
      }

      if (timeoutHandle !== undefined) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, [isReady, shouldActivate]);

  return isReady;
}
