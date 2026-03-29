"use client";

import { FormEvent, useState } from "react";
import { useEduguardStore } from "@/store/useEduguardStore";
import { EmotionalTone } from "@/types";

export function JournalPanel() {
  const { journal, addJournal } = useEduguardStore();
  const [text, setText] = useState("");
  const [mood, setMood] = useState<EmotionalTone>("uncertain");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;

    addJournal({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      text: text.trim(),
      mood,
    });

    setText("");
    setMood("uncertain");
  };

  return (
    <section className="card">
      <h2>Emotion Journal</h2>
      <p className="muted">Track thought patterns to avoid repeating stressful decisions.</p>
      <form className="stack" onSubmit={submit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="Write what made this decision feel heavy today..."
        />
        <label>
          Mood Tag
          <select value={mood} onChange={(e) => setMood(e.target.value as EmotionalTone)}>
            <option value="calm">Calm</option>
            <option value="uncertain">Uncertain</option>
            <option value="anxious">Anxious</option>
          </select>
        </label>
        <button className="secondary-button ripple">Save Journal Entry</button>
      </form>
      <div className="journal-list">
        {journal.length === 0 && <p className="muted">No entries yet.</p>}
        {journal.map((entry) => (
          <article key={entry.id} className={`journal-item mood-${entry.mood}`}>
            <p>{entry.text}</p>
            <small>{new Date(entry.createdAt).toLocaleString()}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
