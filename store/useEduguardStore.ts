"use client";

import { create } from "zustand";
import { ChatMessage, JournalEntry, OnboardingProfile, ReminderItem } from "@/types";

interface LoanRecord {
  id: string;
  name: string;
  amount: number;
  interest: number;
  tenure: number;
}

interface EduguardState {
  onboardingDone: boolean;
  profile: OnboardingProfile | null;
  calmMode: boolean;
  emotionalInput: string;
  emotionalAnalysis: string;
  emotionalTone: "calm" | "uncertain" | "anxious";
  pauseActive: boolean;
  reminders: ReminderItem[];
  journal: JournalEntry[];
  chatbot: ChatMessage[];
  loans: LoanRecord[];
  setProfile: (profile: OnboardingProfile) => void;
  toggleCalmMode: () => void;
  setEmotionalInput: (input: string) => void;
  setEmotionalAnalysis: (analysis: string, tone: "calm" | "uncertain" | "anxious") => void;
  setPauseActive: (value: boolean) => void;
  addReminder: (item: ReminderItem) => void;
  toggleReminderDone: (id: string) => void;
  addJournal: (entry: JournalEntry) => void;
  addChatMessage: (message: ChatMessage) => void;
  addLoan: (loan: LoanRecord) => void;
}

export const useEduguardStore = create<EduguardState>((set) => ({
  onboardingDone: false,
  profile: null,
  calmMode: false,
  emotionalInput: "",
  emotionalAnalysis: "Write or record your current thoughts to get an emotional mirror.",
  emotionalTone: "uncertain",
  pauseActive: false,
  reminders: [],
  journal: [],
  chatbot: [
    {
      role: "assistant",
      text: "I am here with you. We can slow this decision down and make it safer, step by step.",
    },
  ],
  loans: [
    { id: "loan-1", name: "B.Tech Loan", amount: 800000, interest: 10.5, tenure: 7 },
    { id: "loan-2", name: "Skill Program", amount: 250000, interest: 11.2, tenure: 4 },
  ],
  setProfile: (profile) => set({ profile, onboardingDone: true }),
  toggleCalmMode: () => set((state) => ({ calmMode: !state.calmMode })),
  setEmotionalInput: (input) => set({ emotionalInput: input }),
  setEmotionalAnalysis: (analysis, tone) => set({ emotionalAnalysis: analysis, emotionalTone: tone }),
  setPauseActive: (value) => set({ pauseActive: value }),
  addReminder: (item) => set((state) => ({ reminders: [item, ...state.reminders] })),
  toggleReminderDone: (id) =>
    set((state) => ({
      reminders: state.reminders.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    })),
  addJournal: (entry) => set((state) => ({ journal: [entry, ...state.journal] })),
  addChatMessage: (message) => set((state) => ({ chatbot: [...state.chatbot, message] })),
  addLoan: (loan) => set((state) => ({ loans: [loan, ...state.loans] })),
}));
