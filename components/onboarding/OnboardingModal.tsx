"use client";

import { FormEvent, useState } from "react";
import { useEduguardStore } from "@/store/useEduguardStore";

export function OnboardingModal() {
  const { onboardingDone, setProfile } = useEduguardStore();
  const [fullName, setFullName] = useState("");
  const [financialSituation, setFinancialSituation] = useState<"stable" | "tight" | "critical">("tight");
  const [stressLevel, setStressLevel] = useState(50);
  const [loanIntent, setLoanIntent] = useState("Higher education tuition support");

  if (onboardingDone) {
    return null;
  }

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setProfile({ fullName, financialSituation, stressLevel, loanIntent });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Welcome to EDUGUARD</h2>
        <p className="muted">Let us personalize your emotional and financial guidance.</p>

        <form className="stack" onSubmit={submit}>
          <label>
            Name
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </label>
          <label>
            Financial Situation
            <select
              value={financialSituation}
              onChange={(e) =>
                setFinancialSituation(e.target.value as "stable" | "tight" | "critical")
              }
            >
              <option value="stable">Stable</option>
              <option value="tight">Tight</option>
              <option value="critical">Critical</option>
            </select>
          </label>
          <label>
            Current Stress Level: {stressLevel}
            <input
              type="range"
              min={0}
              max={100}
              value={stressLevel}
              onChange={(e) => setStressLevel(Number(e.target.value))}
            />
          </label>
          <label>
            Loan Intent
            <input value={loanIntent} onChange={(e) => setLoanIntent(e.target.value)} required />
          </label>
          <button className="primary-button ripple">Start Guided Mode</button>
        </form>
      </div>
    </div>
  );
}
