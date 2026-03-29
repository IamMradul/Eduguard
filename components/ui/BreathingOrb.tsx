"use client";

import { motion } from "framer-motion";

interface BreathingOrbProps {
  phase: string;
  seconds: number;
}

export function BreathingOrb({ phase, seconds }: BreathingOrbProps) {
  const scale = phase === "Inhale" ? 1.12 : phase === "Hold" ? 1.12 : 0.9;

  return (
    <div className="breathing-wrapper" aria-live="polite">
      <motion.div
        className="breathing-orb"
        animate={{ scale }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
        <span>{phase}</span>
        <strong>{seconds}</strong>
      </motion.div>
      <p className="muted">Follow 4-4-4 breathing to lower urgency before financial action.</p>
    </div>
  );
}
