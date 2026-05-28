"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Cpu, Layers, Network, Rocket } from "lucide-react";

const HoloGlobe = dynamic(() => import("@/components/three/holo-globe"), { ssr: false });

const beats = [
  {
    icon: Cpu,
    eyebrow: "Reasoning Engine",
    title: "Gemini-powered code synthesis",
    body: "We translate natural language into multi-file projects with semantic structure, not just snippets. Refine with conversational follow-ups and watch the diff stream live."
  },
  {
    icon: Layers,
    eyebrow: "Composable Output",
    title: "Real components, not screenshots",
    body: "Every generation produces editable Tailwind + React (or HTML) you fully own. No proprietary runtime. No black box. Eject anytime."
  },
  {
    icon: Network,
    eyebrow: "GitHub Native",
    title: "From prompt to pull request",
    body: "Auto-create repos, branches, and commits. Watch the deploy pipeline animate in real time, then connect Vercel for one-click hosting."
  },
  {
    icon: Rocket,
    eyebrow: "Built for velocity",
    title: "Designed for the next decade",
    body: "60fps animations. GPU-accelerated 3D. Edge-rendered AI streams. The UI you ship in 2026 should feel like 2030."
  }
];

export function FeatureScroll() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center mb-20"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            Architecture
          </span>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            A neural network <span className="text-gradient">at every layer.</span>
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-24 items-start">
          {/* Sticky 3D visual on the left */}
          <div className="lg:sticky lg:top-32 h-[500px] order-1 lg:order-1">
            <div className="relative h-full w-full rounded-3xl glass overflow-hidden">
              <div className="aurora opacity-60" />
              <HoloGlobe className="h-full w-full" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/50">AI Cluster Status</span>
                  <span className="text-emerald-400">● Healthy</span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-3 text-[10px]">
                  <div>
                    <div className="text-white/40">TPS</div>
                    <div className="font-mono text-white">12,438</div>
                  </div>
                  <div>
                    <div className="text-white/40">Latency</div>
                    <div className="font-mono text-white">42ms</div>
                  </div>
                  <div>
                    <div className="text-white/40">Models</div>
                    <div className="font-mono text-white">Gemini 1.5</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Storytelling beats on the right */}
          <div className="space-y-20 order-2 lg:order-2">
            {beats.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.7, delay: i * 0.05 }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60">
                    <Icon className="h-3 w-3 text-purple-400" />
                    {b.eyebrow}
                  </div>
                  <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-lg text-white/60 max-w-xl">
                    {b.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
