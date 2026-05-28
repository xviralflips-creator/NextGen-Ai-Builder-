"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Play, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";

const AIOrb = dynamic(() => import("@/components/three/ai-orb"), { ssr: false });
const ParticleField = dynamic(() => import("@/components/three/particle-field"), { ssr: false });

const promptSuggestions = [
  "A SaaS landing page for an AI photo editor",
  "A cyberpunk portfolio for a 3D artist",
  "A modern e-commerce store for sneakers",
  "A dashboard for a project management app"
];

export function Hero() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");

  const handleGenerate = () => {
    const q = prompt.trim();
    if (!q) {
      router.push("/dashboard/builder");
      return;
    }
    router.push(`/dashboard/builder?prompt=${encodeURIComponent(q)}`);
  };

  return (
    <section className="relative min-h-screen w-full pt-32 pb-20 overflow-hidden">
      {/* Particle background */}
      <div className="absolute inset-0 -z-10">
        <ParticleField className="absolute inset-0" count={1800} />
      </div>

      {/* Grid floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[60vh] grid-floor opacity-50 [transform:perspective(800px)_rotateX(60deg)] origin-bottom" />

      <div className="container relative">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Link
            href="#features"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-xl hover:border-purple-500/40 hover:bg-purple-500/[0.08] transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500" />
            </span>
            Powered by Google Gemini · Now available
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto mt-8 max-w-5xl text-center font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] leading-[0.95]"
        >
          Build websites & apps
          <br />
          with{" "}
          <span className="relative inline-block">
            <span className="text-gradient-vivid">AI in seconds</span>
            <motion.span
              className="absolute -inset-x-4 -inset-y-2 rounded-2xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 blur-2xl -z-10"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-white/60"
        >
          The all-in-one AI operating system for builders. Describe what you want — get
          production-ready websites, apps and landing pages, deployed straight to GitHub.
        </motion.p>

        {/* AI Orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative mx-auto mt-10 h-[280px] w-[280px] sm:h-[340px] sm:w-[340px]"
        >
          <AIOrb className="h-full w-full" />
        </motion.div>

        {/* Prompt bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-8 max-w-2xl"
        >
          <div className="glow-border glass-strong rounded-3xl p-2 flex items-center gap-2">
            <div className="pl-3 text-purple-400">
              <Wand2 className="h-5 w-5" />
            </div>
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleGenerate();
              }}
              placeholder="Describe the website or app you want to build…"
              className="flex-1 bg-transparent px-2 py-3 text-base outline-none placeholder:text-white/40"
            />
            <Button onClick={handleGenerate} size="default">
              <Sparkles className="h-4 w-4" />
              Generate
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 justify-center">
            {promptSuggestions.map((s) => (
              <button
                key={s}
                onClick={() => setPrompt(s)}
                className="text-xs rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-white/60 hover:border-white/20 hover:text-white hover:bg-white/[0.06] transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button size="lg" asChild>
            <Link href="/dashboard">
              <Sparkles className="h-4 w-4" />
              Start Building Free
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#workspace">
              <Play className="h-4 w-4" />
              Watch Demo
            </Link>
          </Button>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs uppercase tracking-[0.2em] text-white/35"
        >
          <span>Gemini API</span>
          <span className="text-white/15">•</span>
          <span>Next.js 15</span>
          <span className="text-white/15">•</span>
          <span>Firebase</span>
          <span className="text-white/15">•</span>
          <span>GitHub deploy</span>
          <span className="text-white/15">•</span>
          <span>Vercel ready</span>
        </motion.div>
      </div>
    </section>
  );
}
