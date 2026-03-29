export type EmotionalTone = "calm" | "uncertain" | "anxious";

export interface OnboardingProfile {
  fullName: string;
  financialSituation: "stable" | "tight" | "critical";
  stressLevel: number;
  loanIntent: string;
}

export interface LoanInput {
  amount: number;
  interestRate: number;
  tenureYears: number;
}

export interface EmiPoint {
  year: number;
  balance: number;
  paid: number;
  yearlyEmi: number;
}

export interface JournalEntry {
  id: string;
  createdAt: string;
  text: string;
  mood: EmotionalTone;
}

export interface ReminderItem {
  id: string;
  message: string;
  remindAtISO: string;
  done: boolean;
}

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}
