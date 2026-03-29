"use client";

import { FormEvent, useState } from "react";
import { useEduguardStore } from "@/store/useEduguardStore";

export function TherapistChat() {
  const { chatbot, addChatMessage } = useEduguardStore();
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const quickPrompts = [
    "Should I delay this loan by 24 hours?",
    "How much EMI is safe for my income?",
    "What is a lower-risk alternative?",
  ];

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;

    const userText = draft.trim();
    addChatMessage({ role: "user", text: userText });
    setDraft("");
    setLoading(true);

    try {
      const response = await fetch("/api/therapist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...chatbot, { role: "user", text: userText }] }),
      });

      if (!response.ok) {
        throw new Error("Therapist API unavailable");
      }

      const payload = await response.json();
      addChatMessage({ role: "assistant", text: payload.reply });
    } catch {
      addChatMessage({
        role: "assistant",
        text: "I hear pressure in this situation. Let us slow down, compare one safer alternative, and set a short delay before any commitment.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h2>Financial Therapist</h2>
      <p className="muted">Calm, practical guidance before you commit.</p>

      <div className="quick-chip-row">
        {quickPrompts.map((prompt) => (
          <button key={prompt} type="button" className="quick-chip" onClick={() => setDraft(prompt)}>
            {prompt}
          </button>
        ))}
      </div>

      <div className="chat-window">
        {chatbot.map((msg, idx) => (
          <div key={`${msg.role}-${idx}`} className={`chat-bubble ${msg.role}`}>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
      <form className="chat-form" onSubmit={sendMessage}>
        <textarea
          value={draft}
          rows={3}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask your question..."
        />
        <button className="primary-button ripple" disabled={loading}>
          {loading ? "Thinking..." : "Send"}
        </button>
      </form>
    </section>
  );
}
