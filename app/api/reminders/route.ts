import { NextResponse } from "next/server";
import { ReminderItem } from "@/types";

const reminders: ReminderItem[] = [
  {
    id: "seed-reminder-1",
    message: "Re-evaluate your EMI assumptions with fresh mind.",
    remindAtISO: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    done: false,
  },
];

export async function GET() {
  return NextResponse.json({ items: reminders });
}

export async function POST(request: Request) {
  const item = (await request.json()) as ReminderItem;
  reminders.unshift(item);
  return NextResponse.json({ ok: true });
}
