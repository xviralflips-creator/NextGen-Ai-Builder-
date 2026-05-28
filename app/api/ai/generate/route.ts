import { NextResponse } from "next/server";
import { getGemini, GEMINI_MODELS, getSystemPrompt, type GenerationKind } from "@/lib/gemini";

export const runtime = "nodejs";
export const maxDuration = 60;

type Body = {
  prompt: string;
  kind?: GenerationKind;
  model?: "fast" | "pro";
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { prompt, kind = "website", model = "fast" } = body;

  if (!prompt || typeof prompt !== "string" || prompt.trim().length < 3) {
    return NextResponse.json(
      { error: "Prompt is required (min 3 chars)" },
      { status: 400 }
    );
  }

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      {
        error:
          "GEMINI_API_KEY is not configured on the server. Add it to .env.local and restart."
      },
      { status: 500 }
    );
  }

  try {
    const genAI = getGemini();
    const generative = genAI.getGenerativeModel({
      model: GEMINI_MODELS[model],
      systemInstruction: getSystemPrompt(kind)
    });

    const result = await generative.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: kind === "debug" || kind === "code-explain" ? 0.3 : 0.85,
        maxOutputTokens: 8192
      }
    });

    const text = result.response.text();
    return NextResponse.json({ text, model: GEMINI_MODELS[model], kind });
  } catch (err: any) {
    console.error("Gemini error:", err);
    return NextResponse.json(
      { error: err?.message || "Generation failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "POST { prompt, kind?, model? } to generate."
  });
}
