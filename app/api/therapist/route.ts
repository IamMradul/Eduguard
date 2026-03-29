import { NextResponse } from "next/server";
import { getOpenAIClient } from "@/lib/openai";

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

    const client = getOpenAIClient();
    if (!client) {
      return NextResponse.json({
        reply:
          "I hear uncertainty. Before proceeding, compare one lower-EMI option and set a 24-hour pause if anxiety is high.",
      });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "You are a calm financial therapist for student loans. Be empathetic, non-judgmental, and rational. Explain jargon simply. Encourage safer alternatives and delayed decisions when emotional pressure is high. Keep responses under 90 words.",
        },
        {
          role: "user",
          content: transcript || "I feel pressure about taking an education loan.",
        },
      ],
    });

    return NextResponse.json({ reply: response.output_text });
  } catch {
    return NextResponse.json({
      reply:
        "Let us take one careful step: write your worst-case monthly budget, then verify if EMI still leaves a safety buffer.",
    });
  }
}
