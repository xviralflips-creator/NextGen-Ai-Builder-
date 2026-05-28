"use client";

import { motion } from "framer-motion";
import { GitBranch, Github, Rocket, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const pipelineSteps = [
  { label: "Generate", status: "done" },
  { label: "Create repo", status: "done" },
  { label: "Commit code", status: "done" },
  { label: "Deploy to Vercel", status: "running" },
  { label: "Live", status: "pending" }
];

export function GithubSection() {
  return (
    <section id="github" className="relative py-32">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              <Github className="h-3 w-3" />
              GitHub Native
            </span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              From prompt to{" "}
              <span className="text-gradient">production</span>.
            </h2>
            <p className="mt-5 text-lg text-white/60 max-w-lg">
              One click creates a repo, pushes the generated source, and triggers a
              deploy. Watch every step animate in real time.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "OAuth login — connect your GitHub in seconds",
                "Auto-generate repo name & README from your prompt",
                "Watch live commit, push, and deploy events",
                "Vercel + Netlify integration ready"
              ].map((s) => (
                <li key={s} className="flex items-center gap-3 text-sm text-white/75">
                  <Check className="h-4 w-4 text-emerald-400" />
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/dashboard">
                  <Rocket className="h-4 w-4" />
                  Try one-click deploy
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/dashboard/github">
                  <Github className="h-4 w-4" />
                  GitHub manager
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Animated pipeline visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-x-6 -inset-y-6 -z-10 rounded-[3rem] bg-gradient-to-br from-emerald-500/20 via-cyan-500/20 to-blue-500/20 blur-3xl opacity-70" />

            <div className="glass-strong glow-border rounded-3xl overflow-hidden">
              {/* Repo header */}
              <div className="border-b border-white/[0.06] bg-black/30 px-5 py-4">
                <div className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-white/70" />
                  <span className="font-mono text-sm text-white/80">
                    you/<span className="text-white">nextgen-ai-website</span>
                  </span>
                  <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400 border border-emerald-500/20">
                    public
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-white/40">
                  <span className="flex items-center gap-1">
                    <GitBranch className="h-3 w-3" /> main
                  </span>
                  <span>·</span>
                  <span>3 commits</span>
                  <span>·</span>
                  <span className="font-mono">a3f1c92</span>
                </div>
              </div>

              {/* Pipeline */}
              <div className="p-5">
                <div className="text-xs uppercase tracking-widest text-white/40 mb-4">
                  Deployment pipeline
                </div>
                <div className="space-y-3">
                  {pipelineSteps.map((step, i) => (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
                      className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
                    >
                      <div
                        className={`relative flex h-7 w-7 items-center justify-center rounded-full ${
                          step.status === "done"
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                            : step.status === "running"
                            ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                            : "bg-white/[0.04] text-white/40 border border-white/10"
                        }`}
                      >
                        {step.status === "done" && <Check className="h-3.5 w-3.5" />}
                        {step.status === "running" && (
                          <span className="h-2 w-2 rounded-full bg-purple-300 animate-pulse" />
                        )}
                        {step.status === "pending" && (
                          <span className="text-[10px]">{i + 1}</span>
                        )}
                        {step.status === "running" && (
                          <span className="absolute inset-0 rounded-full border-2 border-purple-400/40 animate-ping" />
                        )}
                      </div>
                      <span className="flex-1 text-sm text-white/80">{step.label}</span>
                      <span className="text-[10px] text-white/40 font-mono">
                        {step.status === "done"
                          ? "✓ 1.2s"
                          : step.status === "running"
                          ? "running…"
                          : "queued"}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Live log strip */}
                <div className="mt-5 rounded-2xl bg-black/50 border border-white/[0.06] p-3 font-mono text-[11px] leading-relaxed text-white/70">
                  <div className="text-emerald-400">$ git push origin main</div>
                  <div className="text-white/50">Enumerating objects: 24, done.</div>
                  <div className="text-white/50">Counting objects: 100% (24/24), done.</div>
                  <div className="text-white/50">
                    To github.com:you/nextgen-ai-website.git
                  </div>
                  <div className="text-purple-300">→ Triggering Vercel deploy…</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
