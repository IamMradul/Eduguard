import { EmiPoint } from "@/types";

export function calculateEmi(principal: number, annualRate: number, tenureYears: number): number {
  const n = Math.max(1, Math.round(tenureYears * 12));
  const r = annualRate / 12 / 100;

  if (r === 0) {
    return principal / n;
  }

  const factor = Math.pow(1 + r, n);
  return (principal * r * factor) / (factor - 1);
}

export function buildLoanTimeline(principal: number, annualRate: number, tenureYears: number): EmiPoint[] {
  const monthlyEmi = calculateEmi(principal, annualRate, tenureYears);
  const months = Math.max(1, Math.round(tenureYears * 12));
  const monthlyRate = annualRate / 12 / 100;

  let balance = principal;
  let paidSoFar = 0;
  const rows: EmiPoint[] = [];

  for (let month = 1; month <= months; month += 1) {
    const interest = balance * monthlyRate;
    const principalPart = monthlyEmi - interest;
    balance = Math.max(0, balance - principalPart);
    paidSoFar += monthlyEmi;

    if (month % 12 === 0 || month === months) {
      rows.push({
        year: Math.ceil(month / 12),
        balance: Number(balance.toFixed(0)),
        paid: Number(paidSoFar.toFixed(0)),
        yearlyEmi: Number((monthlyEmi * 12).toFixed(0)),
      });
    }
  }

  return rows;
}

export function getStressMeter(emi: number, monthlyIncome: number): number {
  if (monthlyIncome <= 0) {
    return 100;
  }
  const ratio = emi / monthlyIncome;
  if (ratio >= 0.55) return 95;
  if (ratio >= 0.45) return 80;
  if (ratio >= 0.35) return 62;
  if (ratio >= 0.25) return 38;
  return 20;
}

export function futureSelfMessage(stressMeter: number, years: number): string {
  if (stressMeter >= 80) {
    return `Your ${years}-year future self asks for a slower decision. This plan may create daily financial strain.`;
  }
  if (stressMeter >= 55) {
    return `Your ${years}-year future self suggests reducing uncertainty before committing. Explore safer repayment margins.`;
  }
  return `Your ${years}-year future self appreciates your structured thinking. Keep a buffer and review annually.`;
}
