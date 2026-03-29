"use client";

import { FormEvent, useState } from "react";
import { calculateEmi } from "@/lib/loan";
import { useEduguardStore } from "@/store/useEduguardStore";

export function LoanDashboard() {
  const { loans, addLoan } = useEduguardStore();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(300000);
  const [interest, setInterest] = useState(10);
  const [tenure, setTenure] = useState(5);

  const totalOutstanding = loans.reduce((sum, loan) => sum + loan.amount, 0);
  const totalEstimatedEmi = loans.reduce(
    (sum, loan) => sum + calculateEmi(loan.amount, loan.interest, loan.tenure),
    0
  );

  const createLoan = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;

    addLoan({
      id: crypto.randomUUID(),
      name: name.trim(),
      amount,
      interest,
      tenure,
    });

    setName("");
  };

  return (
    <section className="card">
      <h2>Loan Dashboard</h2>
      <p className="muted">Track multiple loans and your total monthly pressure.</p>

      <div className="stat-grid">
        <div className="stat-card">
          <p>Total Principal</p>
          <strong>INR {Math.round(totalOutstanding).toLocaleString("en-IN")}</strong>
        </div>
        <div className="stat-card">
          <p>Estimated Monthly EMI</p>
          <strong>INR {Math.round(totalEstimatedEmi).toLocaleString("en-IN")}</strong>
        </div>
      </div>

      <form className="grid-2" onSubmit={createLoan}>
        <label>
          Loan Name
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Hostel + Tuition" />
        </label>
        <label>
          Amount
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        </label>
        <label>
          Interest
          <input type="number" value={interest} onChange={(e) => setInterest(Number(e.target.value))} />
        </label>
        <label>
          Tenure
          <input type="number" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} />
        </label>
        <button className="secondary-button ripple">Add Loan</button>
      </form>

      <div className="loan-list">
        {loans.map((loan) => (
          <article key={loan.id} className="loan-item">
            <div>
              <strong>{loan.name}</strong>
              <p>
                INR {loan.amount.toLocaleString("en-IN")} at {loan.interest}% for {loan.tenure} years
              </p>
            </div>
            <strong>
              INR {Math.round(calculateEmi(loan.amount, loan.interest, loan.tenure)).toLocaleString("en-IN")}/mo
            </strong>
          </article>
        ))}
      </div>
    </section>
  );
}
