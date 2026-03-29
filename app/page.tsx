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
      <OnboardingModal />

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
      </header>

      <section className="top-grid">
        <CalmToggle />
        <PauseButton />
      </section>

      <section className="content-grid">
        <RegretSimulator />
        <EmotionalMirror />
        <TherapistChat />
        <LoanDashboard />
        <JournalPanel />
        <ReminderPanel />
      </section>
    </main>
  );
}
