"use client";

import { FormEvent, useMemo, useState } from "react";
import { useEduguardStore } from "@/store/useEduguardStore";

function localToneAnalysis(text: string) {
  const normalized = text.toLowerCase();
  const stressWords = ["panic", "afraid", "stress", "urgent", "fear", "deadline", "confused"];
  const calmWords = ["clear", "plan", "steady", "calm", "review", "safe"];

  const stressScore = stressWords.filter((word) => normalized.includes(word)).length;
  const calmScore = calmWords.filter((word) => normalized.includes(word)).length;

  if (stressScore >= 2 && stressScore > calmScore) {
    return {
      tone: "anxious" as const,
      insight: "You seem anxious about repayment and urgency. Consider delaying commitment until your stress drops.",
    };
  }

  if (calmScore >= 2) {
    return {
      tone: "calm" as const,
      insight: "Your reflection sounds structured and calm. Keep validating assumptions before deciding.",
    };
  }

  return {
    tone: "uncertain" as const,
    insight: "You may be balancing uncertainty and pressure. Compare options with lower monthly stress first.",
  };
}

export function EmotionalMirror() {
  const {
    emotionalInput,
    emotionalAnalysis,
    emotionalTone,
    setEmotionalInput,
    setEmotionalAnalysis,
  } = useEduguardStore();
  const [loading, setLoading] = useState(false);

  const toneClass = useMemo(() => {
    if (emotionalTone === "anxious") return "tone-anxious";
    if (emotionalTone === "calm") return "tone-calm";
    return "tone-uncertain";
  }, [emotionalTone]);

  const analyze = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/emotion-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: emotionalInput }),
      });

      if (!response.ok) {
        throw new Error("Emotion API unavailable");
      }

      const payload = await response.json();
      setEmotionalAnalysis(payload.insight, payload.tone);
    } catch {
      const local = localToneAnalysis(emotionalInput);
      setEmotionalAnalysis(local.insight, local.tone);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h2>Emotional Mirror</h2>
      <p className="muted">Express what you are feeling in plain language or voice-to-text.</p>
      <form className="stack" onSubmit={analyze}>
        <textarea
          value={emotionalInput}
          onChange={(e) => setEmotionalInput(e.target.value)}
          placeholder="Example: I feel pressured to accept this loan because everyone else is moving ahead."
          rows={4}
        />
        <button className="primary-button ripple" disabled={loading || !emotionalInput.trim()}>
          {loading ? "Analyzing..." : "Analyze My Emotional State"}
        </button>
      </form>
      <div className={`tone-indicator ${toneClass}`}>
        <strong>Tone: {emotionalTone}</strong>
        <p>{emotionalAnalysis}</p>
      </div>
    </section>
  );
}
