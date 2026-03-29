"use client";

import { useEffect, useMemo, useState } from "react";

const phases = ["Inhale", "Hold", "Exhale"] as const;

export function useBreathing(active: boolean) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [seconds, setSeconds] = useState(4);

  useEffect(() => {
    if (!active) {
      setPhaseIndex(0);
      setSeconds(4);
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev > 1) {
          return prev - 1;
        }

        setPhaseIndex((idx) => (idx + 1) % phases.length);
        return 4;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [active]);

  return useMemo(
    () => ({
      phase: phases[phaseIndex],
      seconds,
      progressKey: `${phaseIndex}-${seconds}`,
    }),
    [phaseIndex, seconds]
  );
}
