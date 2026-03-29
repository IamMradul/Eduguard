"use client";

export function useHaptics() {
  const softPulse = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(18);
    }
  };

  const confirmPulse = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([28, 16, 34]);
    }
  };

  return { softPulse, confirmPulse };
}
