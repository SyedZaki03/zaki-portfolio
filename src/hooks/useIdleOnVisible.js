import { useEffect, useState } from "react";

export default function useIdleOnVisible(shouldActivate, delayMs = 0) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!shouldActivate || isReady) return undefined;

    let idleHandle;
    let activationHandle;
    let timeoutHandle;
    const activate = () => setIsReady(true);
    const scheduleActivation = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(activate, { timeout: 1500 });
      } else {
        timeoutHandle = window.setTimeout(activate, 120);
      }
    };

    activationHandle = window.setTimeout(scheduleActivation, delayMs);

    return () => {
      window.clearTimeout(activationHandle);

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
  }, [delayMs, isReady, shouldActivate]);

  return isReady;
}
