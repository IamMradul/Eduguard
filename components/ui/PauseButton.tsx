"use client";

import { useEffect, useState } from "react";
import { BreathingOrb } from "@/components/ui/BreathingOrb";
import { useBreathing } from "@/hooks/useBreathing";
import { useEduguardStore } from "@/store/useEduguardStore";
import { useHaptics } from "@/hooks/useHaptics";

export function PauseButton() {
  const { pauseActive, setPauseActive, addReminder } = useEduguardStore();
  const { phase, seconds } = useBreathing(pauseActive);
  const { softPulse, confirmPulse } = useHaptics();
  const [promptAnswer, setPromptAnswer] = useState("");
  const [reminderMinutes, setReminderMinutes] = useState(30);

  useEffect(() => {
    if (!pauseActive) {
      setPromptAnswer("");
    }
  }, [pauseActive]);

  const setReminder = () => {
    const remindAt = new Date(Date.now() + reminderMinutes * 60000);
    const reminder = {
      id: crypto.randomUUID(),
      done: false,
      message: "Revisit your loan decision with a calmer mind.",
      remindAtISO: remindAt.toISOString(),
    };

    addReminder(reminder);
    fetch("/api/reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reminder),
    }).catch(() => {
      // Keep local reminder when network save fails.
    });

    confirmPulse();
  };

  return (
    <section className="card pause-card">
      <div className="card-head">
        <h2>Pause Decision</h2>
        <button
          className={`primary-button ripple ${pauseActive ? "danger" : ""}`}
          onClick={() => {
            softPulse();
            setPauseActive(!pauseActive);
          }}
        >
          {pauseActive ? "Resume" : "Pause Now"}
        </button>
      </div>

      {pauseActive ? (
        <div className="pause-flow">
          <BreathingOrb phase={phase} seconds={seconds} />
          <div className="reflective-prompts">
            <p>Are you feeling pressure from deadlines, peers, or family?</p>
            <p>Is this truly urgent, or just emotionally urgent?</p>
            <textarea
              value={promptAnswer}
              onChange={(e) => setPromptAnswer(e.target.value)}
              placeholder="Write a quick reflection before continuing..."
            />
          </div>

          <div className="pause-reminder-row">
            <label htmlFor="delay">Delay reminder (minutes)</label>
            <input
              id="delay"
              type="number"
              min={5}
              step={5}
              value={reminderMinutes}
              onChange={(e) => setReminderMinutes(Number(e.target.value))}
            />
            <button className="secondary-button ripple" onClick={setReminder}>
              Set Reminder
            </button>
          </div>
        </div>
      ) : (
        <p className="muted">Use this anytime before accepting a loan decision.</p>
      )}
    </section>
  );
}
