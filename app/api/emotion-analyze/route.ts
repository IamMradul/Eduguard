import { NextResponse } from "next/server";
import { getOpenAIClient } from "@/lib/openai";

export async function POST(request: Request) {
  try {
    const { text } = (await request.json()) as { text?: string };
    if (!text || !text.trim()) {
      return NextResponse.json({ insight: "Please share a thought first.", tone: "uncertain" }, { status: 400 });
    }

    const client = getOpenAIClient();
    if (!client) {
      return NextResponse.json({
        insight: "You may be handling mixed emotions right now. Slow down and compare one lower-stress option.",
        tone: "uncertain",
      });
    }

    const result = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "You analyze emotional tone in financial decision text. Return JSON with keys: tone (calm|uncertain|anxious) and insight (single sentence).",
        },
        {
          role: "user",
          content: text,
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "emotion_analysis",
          strict: true,
          schema: {
            type: "object",
            properties: {
              tone: { type: "string", enum: ["calm", "uncertain", "anxious"] },
              insight: { type: "string" },
            },
            required: ["tone", "insight"],
            additionalProperties: false,
          },
        },
      },
    });

    const payload = JSON.parse(result.output_text);
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(
      {
        insight: "There may be urgency in your message. Consider a short pause before choosing debt.",
        tone: "uncertain",
      },
      { status: 200 }
    );
  }
}
