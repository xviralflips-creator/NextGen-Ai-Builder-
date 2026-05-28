import { getGemini, GEMINI_MODELS, getSystemPrompt, type GenerationKind } from "@/lib/gemini";

export const runtime = "nodejs";
export const maxDuration = 60;

type Body = {
  prompt: string;
  kind?: GenerationKind;
  model?: "fast" | "pro";
};

/**
 * Streaming variant. Returns a text/event-stream of token chunks.
 * Client consumes with EventSource or fetch + ReadableStream.
 */
export async function POST(req: Request) {
  const { prompt, kind = "website", model = "fast" } = (await req.json()) as Body;

  if (!process.env.GEMINI_API_KEY) {
    return new Response(
      JSON.stringify({ error: "GEMINI_API_KEY missing" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const genAI = getGemini();
  const generative = genAI.getGenerativeModel({
    model: GEMINI_MODELS[model],
    systemInstruction: getSystemPrompt(kind)
  });

  const stream = new ReadableStream({
    async start(controller) {
      const enc = new TextEncoder();
      try {
        const result = await generative.generateContentStream({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.85, maxOutputTokens: 8192 }
        });
        for await (const chunk of result.stream) {
          const text = chunk.text();
          if (text) controller.enqueue(enc.encode(text));
        }
        controller.close();
      } catch (e: any) {
        controller.enqueue(enc.encode(`\n[error] ${e?.message || "stream failed"}`));
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
