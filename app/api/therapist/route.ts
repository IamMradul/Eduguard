import { NextResponse } from "next/server";
import { generateWithGemini } from "@/lib/gemini";

interface Msg {
  role: "user" | "assistant";
  text: string;
}

export async function POST(request: Request) {
  try {
    const { messages } = (await request.json()) as { messages?: Msg[] };
    const transcript = (messages || [])
      .slice(-8)
      .map((m) => `${m.role.toUpperCase()}: ${m.text}`)
      .join("\n");

    const prompt = [
      "You are a calm financial therapist for student loans.",
      "Be empathetic, non-judgmental, and rational.",
      "Explain jargon simply and suggest safer alternatives.",
      "Encourage delayed decisions when emotional pressure is high.",
      "Keep response under 90 words.",
      transcript || "USER: I feel pressure about taking an education loan.",
    ].join("\n");

    const reply = await generateWithGemini(prompt);
    if (!reply) {
      return NextResponse.json({
        reply:
          "I hear uncertainty. Before proceeding, compare one lower-EMI option and set a 24-hour pause if anxiety is high.",
      });
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({
      reply:
        "Let us take one careful step: write your worst-case monthly budget, then verify if EMI still leaves a safety buffer.",
    });
  }
}
