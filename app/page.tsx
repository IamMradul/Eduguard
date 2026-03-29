"use client";

import { CalmToggle } from "@/components/ui/CalmToggle";
import { PauseButton } from "@/components/ui/PauseButton";
import { EmotionalMirror } from "@/components/mirror/EmotionalMirror";
import { RegretSimulator } from "@/components/simulator/RegretSimulator";
import { TherapistChat } from "@/components/therapist/TherapistChat";
import { JournalPanel } from "@/components/journal/JournalPanel";
import { LoanDashboard } from "@/components/dashboard/LoanDashboard";
import { ReminderPanel } from "@/components/reminders/ReminderPanel";
import { OnboardingModal } from "@/components/onboarding/OnboardingModal";
import { useEduguardStore } from "@/store/useEduguardStore";

export default function HomePage() {
  const { calmMode, profile } = useEduguardStore();

  return (
    <main className={`app-shell ${calmMode ? "calm-mode" : ""}`}>
      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />
      <OnboardingModal />

      <div className="shell-inner">
        <header className="hero glass">
          <div>
            <p className="eyebrow">EDUGUARD</p>
            <h1>Financial Clarity, Emotional Stability</h1>
            <p className="subtitle">
              Prevent impulsive educational loan decisions with psychology-guided finance tools.
            </p>
            {profile && (
              <p className="welcome">Welcome, {profile.fullName}. Let us make this decision safer.</p>
            )}
          </div>

          <div className="hero-side">
            <article className="hero-chip">
              <span>Guided Flow</span>
              <strong>Emotion + Finance</strong>
            </article>
            <article className="hero-chip">
              <span>Decision Safety</span>
              <strong>Pause First Policy</strong>
            </article>
          </div>
        </header>

        <section className="top-grid">
          <CalmToggle />
          <PauseButton />
        </section>

        <div className="section-title-row">
          <h2>Your Decision Workspace</h2>
          <p>Professional tools for emotional reflection, affordability checks, and safer commitment timing.</p>
        </div>

        <section className="content-grid">
          <RegretSimulator />
          <EmotionalMirror />
          <TherapistChat />
          <LoanDashboard />
          <JournalPanel />
          <ReminderPanel />
        </section>
      </div>
    </main>
  );
}
