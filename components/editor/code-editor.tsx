"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Files,
  Folder,
  FileCode,
  Sparkles,
  Bug,
  Terminal,
  Wand2,
  Send,
  Loader2
} from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

const Editor = dynamic(() => import("@monaco-editor/react").then((m) => m.default), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-white/40">
      Loading editor…
    </div>
  )
});

type FileNode = { name: string; language: string; content: string };

const INITIAL_FILES: FileNode[] = [
  {
    name: "app/page.tsx",
    language: "typescript",
    content: `export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Hello, NextGen AI ✨
        </h1>
        <p className="mt-4 text-white/60">
          Edit this file and let the AI assist you.
        </p>
      </div>
    </main>
  );
}`
  },
  {
    name: "app/layout.tsx",
    language: "typescript",
    content: `import "./globals.css";

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`
  },
  {
    name: "tailwind.config.ts",
    language: "typescript",
    content: `import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: []
};

export default config;`
  }
];

export function CodeEditorPage() {
  const [files, setFiles] = useState<FileNode[]>(INITIAL_FILES);
  const [activeIndex, setActiveIndex] = useState(0);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [aiResponse, setAiResponse] = useState<string>("");
  const [terminal, setTerminal] = useState<string[]>([
    "$ next dev",
    "  ▲ Next.js 15.0.3",
    "  - Local:        http://localhost:3000",
    "  - Network:      http://192.168.1.42:3000",
    "",
    "✓ Ready in 1.2s"
  ]);

  const updateFile = (content: string) => {
    setFiles((arr) => arr.map((f, i) => (i === activeIndex ? { ...f, content } : f)));
  };

  const askAI = async (kind: "code-explain" | "debug") => {
    setAiBusy(true);
    setAiResponse("");
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `${aiPrompt || "Review this code"}\n\nFile: ${files[activeIndex].name}\n\n\`\`\`\n${files[activeIndex].content}\n\`\`\``,
          kind
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI request failed");
      setAiResponse(data.text);
      toast.success(kind === "debug" ? "Debug complete" : "Explanation ready");
    } catch (e: any) {
      toast.error(e.message);
      setAiResponse(`Error: ${e.message}`);
    } finally {
      setAiBusy(false);
    }
  };

  const runCommand = () => {
    setTerminal((t) => [...t, "$ npm run build", "✓ Compiled successfully", "✓ Generating static pages (3/3)"]);
  };

  return (
    <div className="space-y-4 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Code Editor
          </h1>
          <p className="text-sm text-white/60">
            Edit your generated code with an AI pair programmer at your side.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={runCommand}>
            <Terminal className="h-4 w-4" /> Run
          </Button>
          <Button onClick={() => askAI("code-explain")} disabled={aiBusy}>
            {aiBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Ask AI
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* File explorer */}
        <GlassCard className="xl:col-span-2 !p-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-3">
            <Files className="h-3 w-3" /> Files
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-white/50 px-2 py-1">
              <Folder className="h-3 w-3 text-purple-400" />
              app
            </div>
            {files.map((f, i) => (
              <button
                key={f.name}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-left transition-all",
                  activeIndex === i
                    ? "bg-white/[0.06] text-white"
                    : "text-white/60 hover:bg-white/[0.03]"
                )}
              >
                <FileCode className="h-3 w-3 text-blue-400" />
                <span className="truncate">{f.name.replace("app/", "")}</span>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Editor */}
        <div className="xl:col-span-7 space-y-3">
          <GlassCard className="!p-0 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-black/30 px-3 py-2">
              <div className="flex gap-1">
                {files.map((f, i) => (
                  <button
                    key={f.name}
                    onClick={() => setActiveIndex(i)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-[11px] transition-all",
                      activeIndex === i
                        ? "bg-white/[0.08] text-white"
                        : "text-white/50 hover:bg-white/[0.04]"
                    )}
                  >
                    {f.name.split("/").pop()}
                  </button>
                ))}
              </div>
              <span className="text-[10px] text-white/40 font-mono">
                {files[activeIndex].language}
              </span>
            </div>
            <div className="h-[480px]">
              <Editor
                height="100%"
                language={files[activeIndex].language}
                theme="vs-dark"
                value={files[activeIndex].content}
                onChange={(v) => updateFile(v || "")}
                options={{
                  fontSize: 13,
                  fontFamily: "var(--font-mono), JetBrains Mono, monospace",
                  minimap: { enabled: false },
                  smoothScrolling: true,
                  cursorSmoothCaretAnimation: "on",
                  renderLineHighlight: "gutter",
                  scrollBeyondLastLine: false,
                  padding: { top: 16, bottom: 16 }
                }}
              />
            </div>
          </GlassCard>

          {/* Terminal */}
          <GlassCard className="!p-0 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/[0.06] bg-black/30 px-3 py-2 text-xs text-white/50">
              <Terminal className="h-3 w-3" />
              <span>terminal</span>
              <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400 border border-emerald-500/20">
                ● running
              </span>
            </div>
            <div className="bg-black/60 p-4 font-mono text-[11px] leading-relaxed text-white/85 max-h-48 overflow-y-auto">
              {terminal.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith("$")
                      ? "text-purple-300"
                      : line.startsWith("✓")
                      ? "text-emerald-400"
                      : "text-white/75"
                  }
                >
                  {line || "\u00A0"}
                </div>
              ))}
              <div className="text-purple-300 caret">$ </div>
            </div>
          </GlassCard>
        </div>

        {/* AI sidebar */}
        <div className="xl:col-span-3 space-y-3">
          <GlassCard glow>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-3">
              <Wand2 className="h-3 w-3 text-purple-400" /> AI Assistant
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <Button variant="outline" size="sm" onClick={() => askAI("code-explain")} disabled={aiBusy}>
                <Sparkles className="h-3 w-3" /> Explain
              </Button>
              <Button variant="outline" size="sm" onClick={() => askAI("debug")} disabled={aiBusy}>
                <Bug className="h-3 w-3" /> Debug
              </Button>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1.5">
              <input
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ask anything…"
                className="flex-1 bg-transparent px-2 py-2 text-xs outline-none placeholder:text-white/30"
                onKeyDown={(e) => e.key === "Enter" && askAI("code-explain")}
              />
              <button
                onClick={() => askAI("code-explain")}
                disabled={aiBusy}
                className="rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 p-1.5 text-white disabled:opacity-50"
              >
                {aiBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
              </button>
            </div>
          </GlassCard>

          <GlassCard className="min-h-[300px] max-h-[400px] overflow-y-auto">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">
              Response
            </div>
            {aiResponse ? (
              <motion.pre
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="whitespace-pre-wrap text-xs text-white/85 font-mono leading-relaxed"
              >
                {aiResponse}
              </motion.pre>
            ) : (
              <div className="text-xs text-white/40">
                Click Explain or Debug to get instant AI feedback on the active file.
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
