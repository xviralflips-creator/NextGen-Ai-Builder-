"use client";

import { motion, useInView } from "framer-motion";
import { Sparkles, Send, Code2, Eye, Wand2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FAKE_CONVERSATION = [
  { role: "user", text: "Build me a futuristic SaaS landing page for an AI coding assistant" },
  {
    role: "ai",
    text: "Generating a hero with a 3D AI orb, feature grid, animated pricing, and CTA. Compiling…"
  }
];

const FAKE_CODE = `<section class="relative overflow-hidden">
  <div class="container py-24 text-center">
    <h1 class="text-6xl font-bold">
      Code at the speed of <span class="text-gradient">thought</span>
    </h1>
    <p class="mt-6 text-white/60">
      Your AI pair programmer, in every editor.
    </p>
    <button class="btn-primary mt-8">
      Start free →
    </button>
  </div>
</section>`;

function useTypewriter(text: string, speed = 18, start = false) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!start) return;
    let i = 0;
    setOut("");
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, start]);
  return out;
}

export function WorkspacePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const code = useTypewriter(FAKE_CODE, 8, inView);

  return (
    <section id="workspace" className="relative py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            Live Workspace
          </span>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Prompt → Preview → Push.
            <br />
            <span className="text-gradient">In one screen.</span>
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative mt-16 mx-auto max-w-6xl"
        >
          {/* Glow under the workspace */}
          <div className="pointer-events-none absolute -inset-x-12 -inset-y-8 -z-10 rounded-[3rem] bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-pink-500/30 blur-3xl opacity-60" />

          <div className="glass-strong glow-border rounded-3xl overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-black/40 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 text-xs text-white/50">
                <Sparkles className="h-3 w-3 text-purple-400" />
                <span>nextgen-ai-builder · workspace</span>
              </div>
              <div className="text-xs text-white/30">v0.1.0</div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: AI chat */}
              <div className="lg:col-span-4 border-r border-white/[0.06] p-5 min-h-[500px]">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40">
                  <Wand2 className="h-3 w-3" /> AI Prompt
                </div>
                <div className="mt-4 space-y-3">
                  {FAKE_CONVERSATION.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: i * 0.6 }}
                      className={`rounded-2xl px-4 py-3 text-sm ${
                        m.role === "user"
                          ? "bg-white/[0.05] border border-white/10 text-white/90"
                          : "bg-gradient-to-br from-purple-500/15 to-blue-500/15 border border-purple-500/20 text-white/85"
                      }`}
                    >
                      <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                        {m.role === "user" ? "You" : "Gemini"}
                      </div>
                      {m.text}
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
                  <input
                    placeholder="Ask AI to refine…"
                    className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-white/30"
                  />
                  <button className="rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 p-2 text-white">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right: live preview */}
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between border-b border-white/[0.06] bg-black/20 px-4 py-2 text-xs text-white/50">
                  <div className="flex items-center gap-2">
                    <Eye className="h-3 w-3" />
                    <span>Live Preview</span>
                  </div>
                  <div className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400 border border-emerald-500/20">
                    ● Generating
                  </div>
                </div>

                <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950/40 to-slate-950 min-h-[280px]">
                  <div className="aurora opacity-60" />
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="relative px-8 py-12 text-center"
                  >
                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                      Code at the speed of{" "}
                      <span className="text-gradient">thought</span>
                    </h3>
                    <p className="mt-3 text-sm text-white/60">
                      Your AI pair programmer, in every editor.
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-5 py-2 text-sm font-medium text-white shadow-lg">
                      Start free →
                    </div>
                  </motion.div>
                </div>

                {/* Code panel */}
                <div className="border-t border-white/[0.06] bg-black/60 p-4">
                  <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
                    <Code2 className="h-3 w-3" />
                    <span className="font-mono">app/page.tsx</span>
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-white/80 overflow-hidden">
                    <code className="caret">{code}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
