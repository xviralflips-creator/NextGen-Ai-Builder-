import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Server-only Gemini client. Never import this from a client component.
 * Reads GEMINI_API_KEY from server env.
 */
let cached: GoogleGenerativeAI | null = null;

export function getGemini() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set on the server");
  }
  if (!cached) {
    cached = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return cached;
}

export const GEMINI_MODELS = {
  fast: "gemini-1.5-flash",
  pro: "gemini-1.5-pro"
} as const;

export type GenerationKind = "website" | "app" | "landing" | "code-explain" | "debug" | "ui";

const SYSTEM_PROMPTS: Record<GenerationKind, string> = {
  website: `You are an elite full-stack web designer. Generate a complete, production-ready single-file HTML page using Tailwind CDN.
Requirements:
- Modern, premium, clean design with strong typography and spacing
- Include a hero, features, CTA, and footer (unless the user asks otherwise)
- Use semantic HTML, accessible markup, dark mode aware classes
- Inline a small <script> only if necessary for interactivity
- Return ONLY the raw HTML document. No markdown fences, no commentary.`,
  app: `You are an expert React/Next.js engineer. Output a single React component (TypeScript) that implements the user's app idea.
Requirements:
- Use Tailwind classes for styling
- Use only React + Tailwind, no external libs unless explicitly requested
- Export default the component
- Return ONLY the raw .tsx code. No markdown fences, no commentary.`,
  landing: `You are a world-class landing page designer and copywriter. Generate a complete single-file HTML landing page using Tailwind CDN.
Requirements:
- Compelling headline, subheadline, social proof, features (3-6), testimonials, pricing, FAQ, CTA, footer
- Strong conversion copy
- Beautiful gradients, shadows, micro-animations via Tailwind
- Return ONLY the raw HTML document. No markdown fences, no commentary.`,
  "code-explain": `You are a senior engineer. Explain the given code clearly and concisely with bullet points and short paragraphs.`,
  debug: `You are an expert debugger. Identify bugs in the given code, explain root cause, and provide a fixed version. Use Markdown.`,
  ui: `You are a senior product designer. Generate a single self-contained HTML file using Tailwind CDN that implements the requested UI component or section. Return ONLY raw HTML.`
};

export function getSystemPrompt(kind: GenerationKind) {
  return SYSTEM_PROMPTS[kind];
}
