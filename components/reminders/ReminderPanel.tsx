"use client";

import { useEffect } from "react";
import { useEduguardStore } from "@/store/useEduguardStore";
import { useRef } from "react";

export function ReminderPanel() {
  const { reminders, toggleReminderDone, addReminder } = useEduguardStore();
  const hydrated = useRef(false);

  useEffect(() => {
    if (hydrated.current) {
      return;
    }

    hydrated.current = true;

    const bootstrap = async () => {
      try {
        const response = await fetch("/api/reminders");
        if (!response.ok) {
          return;
        }
        const payload = await response.json();
        const known = new Set(reminders.map((item) => item.id));
        payload.items.forEach((item: { id: string; message: string; remindAtISO: string; done: boolean }) => {
          if (!known.has(item.id)) {
            addReminder(item);
          }
        });
      } catch {
        // Silent fallback to local-only reminders.
      }
    };

    bootstrap();
  }, [addReminder, reminders]);

  return (
    <section className="card">
      <h2>Reminders</h2>
      <p className="muted">Delay now, revisit later with a steadier mind.</p>
      <div className="reminder-list">
        {reminders.length === 0 && <p className="muted">No reminders yet.</p>}
        {reminders.map((item) => (
          <article className={`reminder-item ${item.done ? "done" : ""}`} key={item.id}>
            <p>{item.message}</p>
            <small>{new Date(item.remindAtISO).toLocaleString()}</small>
            <button className="ghost-button" onClick={() => toggleReminderDone(item.id)}>
              {item.done ? "Undo" : "Mark done"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
