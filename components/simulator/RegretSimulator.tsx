"use client";

import { useMemo, useState } from "react";
import { EmiChart } from "@/components/charts/EmiChart";
import { buildLoanTimeline, calculateEmi, futureSelfMessage, getStressMeter } from "@/lib/loan";

type Scenario = "best" | "average" | "worst";

const scenarioMap: Record<Scenario, { label: string; incomeFactor: number }> = {
  best: { label: "Best Case", incomeFactor: 1.15 },
  average: { label: "Average Case", incomeFactor: 1 },
  worst: { label: "Worst Case", incomeFactor: 0.72 },
};

export function RegretSimulator() {
  const [amount, setAmount] = useState(800000);
  const [interestRate, setInterestRate] = useState(10.5);
  const [tenureYears, setTenureYears] = useState(7);
  const [expectedIncome, setExpectedIncome] = useState(55000);
  const [scenario, setScenario] = useState<Scenario>("average");
  const [timelineYear, setTimelineYear] = useState(5);

  const result = useMemo(() => {
    const emi = calculateEmi(amount, interestRate, tenureYears);
    const timeline = buildLoanTimeline(amount, interestRate, tenureYears);
    const projectedIncome = expectedIncome * scenarioMap[scenario].incomeFactor;
    const stressMeter = getStressMeter(emi, projectedIncome);
    const message = futureSelfMessage(stressMeter, timelineYear);

    return { emi, timeline, projectedIncome, stressMeter, message };
  }, [amount, interestRate, tenureYears, expectedIncome, scenario, timelineYear]);

  return (
    <section className="card">
      <h2>Regret Simulator</h2>
      <p className="muted">Check monthly impact before you commit.</p>

      <div className="grid-2">
        <label>
          Loan Amount
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        </label>
        <label>
          Interest Rate (%)
          <input type="number" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
        </label>
        <label>
          Tenure (Years)
          <input type="number" value={tenureYears} onChange={(e) => setTenureYears(Number(e.target.value))} />
        </label>
        <label>
          Expected Monthly Income
          <input type="number" value={expectedIncome} onChange={(e) => setExpectedIncome(Number(e.target.value))} />
        </label>
      </div>

      <details className="advanced-panel">
        <summary>Advanced options</summary>
        <div className="stack advanced-content">
          <label>
            Career Scenario
            <select value={scenario} onChange={(e) => setScenario(e.target.value as Scenario)}>
              {Object.entries(scenarioMap).map(([value, meta]) => (
                <option value={value} key={value}>
                  {meta.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Impact Timeline: {timelineYear} year
            <input
              type="range"
              min={1}
              max={10}
              value={timelineYear}
              onChange={(e) => setTimelineYear(Number(e.target.value))}
            />
          </label>
        </div>
      </details>

      <div className="sim-output">
        <p>
          Estimated EMI: <strong>INR {Math.round(result.emi).toLocaleString("en-IN")}</strong>
        </p>
        <p>
          Stress Meter: <strong>{result.stressMeter}/100</strong>
        </p>
        <p>
          Projected Income: <strong>INR {Math.round(result.projectedIncome).toLocaleString("en-IN")}</strong>
        </p>
        <p className="future-msg">Future You: {result.message}</p>
      </div>

      <EmiChart data={result.timeline} />
    </section>
  );
}
