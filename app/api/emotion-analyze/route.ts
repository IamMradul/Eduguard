import { NextResponse } from "next/server";
import { extractJsonObject, generateWithGemini } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const { text } = (await request.json()) as { text?: string };
    if (!text || !text.trim()) {
      return NextResponse.json({ insight: "Please share a thought first.", tone: "uncertain" }, { status: 400 });
    }

    const geminiPrompt = [
      "You analyze emotional tone in educational loan decision text.",
      "Return JSON only with keys: tone and insight.",
      'tone must be one of: "calm", "uncertain", "anxious".',
      "insight must be a single sentence under 24 words.",
      `Text: ${text}`,
    ].join("\n");

    const raw = await generateWithGemini(geminiPrompt);
    if (!raw) {
      return NextResponse.json({
        insight: "You may be handling mixed emotions right now. Slow down and compare one lower-stress option.",
        tone: "uncertain",
      });
    }

    const jsonText = extractJsonObject(raw);
    const payload = jsonText ? JSON.parse(jsonText) : { tone: "uncertain", insight: raw };

    if (!["calm", "uncertain", "anxious"].includes(payload.tone)) {
      payload.tone = "uncertain";
    }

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
