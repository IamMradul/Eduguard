"use client";

import { useEduguardStore } from "@/store/useEduguardStore";

const affirmations = [
  "Clarity grows when I slow down.",
  "A delayed decision can still be a smart decision.",
  "My worth is not defined by one loan outcome.",
];

export function CalmToggle() {
  const { calmMode, toggleCalmMode } = useEduguardStore();

  return (
    <section className="card calm-card">
      <div className="card-head">
        <h2>Calm Mode</h2>
        <button className="secondary-button ripple" onClick={toggleCalmMode}>
          {calmMode ? "Disable Calm Mode" : "Enable Calm Mode"}
        </button>
      </div>
      <p className="muted">
        Dimmed visuals, slower transitions, fewer distractions, and a focused decision card.
      </p>
      {calmMode && (
        <div className="affirmation-list">
          {affirmations.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
    </section>
  );
}
