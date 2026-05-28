"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Wand2,
  Smartphone,
  Apple,
  Loader2,
  Download,
  Code2,
  Layers
} from "lucide-react";
import toast from "react-hot-toast";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { PhoneFrame } from "@/components/builder/phone-frame";
import { cn } from "@/lib/utils";

const FRAMEWORKS = [
  { id: "react-native", label: "React Native", icon: Smartphone },
  { id: "flutter", label: "Flutter", icon: Layers },
  { id: "expo", label: "Expo", icon: Code2 }
];

const SCREENS = [
  {
    name: "Onboarding",
    bg: "bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600",
    title: "Welcome to FlowAI",
    body: "Manage your day with AI-powered focus."
  },
  {
    name: "Home",
    bg: "bg-gradient-to-br from-slate-900 to-slate-800",
    title: "Today, June 12",
    body: "3 tasks · 2 deep-work blocks scheduled"
  },
  {
    name: "Profile",
    bg: "bg-gradient-to-br from-emerald-600 via-cyan-600 to-blue-600",
    title: "Hi, Alex",
    body: "Pro plan · 14-day streak"
  }
];

export default function AppBuilderPage() {
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState("react-native");
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Describe your app first");
      return;
    }
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1800));
    setGenerating(false);
    toast.success("App scaffolded · check the screen previews");
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          AI Mobile App Builder
        </h1>
        <p className="text-sm text-white/60">
          Generate production-ready React Native or Flutter apps from a prompt.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: prompt + controls */}
        <div className="lg:col-span-4 space-y-4">
          <GlassCard glow>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-3">
              <Wand2 className="h-3 w-3 text-purple-400" /> App Concept
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              placeholder="e.g., A focus timer app with mood tracking and AI insights"
              className="w-full resize-none rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 text-sm outline-none placeholder:text-white/30 focus:border-purple-500/40 focus:bg-white/[0.04]"
            />
            <Button onClick={handleGenerate} disabled={generating} className="mt-3 w-full">
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {generating ? "Generating screens…" : "Generate app"}
            </Button>
          </GlassCard>

          <GlassCard>
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Framework</div>
            <div className="space-y-2">
              {FRAMEWORKS.map((f) => {
                const Icon = f.icon;
                const active = framework === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFramework(f.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm transition-all",
                      active
                        ? "border-purple-500/40 bg-purple-500/10"
                        : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]"
                    )}
                  >
                    <Icon className="h-4 w-4 text-purple-400" />
                    {f.label}
                    {active && (
                      <span className="ml-auto rounded-full bg-purple-500/20 border border-purple-500/30 px-2 py-0.5 text-[10px] text-purple-200">
                        Selected
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Export</div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                <Apple className="h-4 w-4" /> iOS
              </Button>
              <Button variant="outline" size="sm">
                <Smartphone className="h-4 w-4" /> APK
              </Button>
              <Button variant="outline" size="sm" className="col-span-2">
                <Download className="h-4 w-4" /> Source ZIP
              </Button>
            </div>
          </GlassCard>
        </div>

        {/* Right: phone screens */}
        <div className="lg:col-span-8">
          <GlassCard className="!p-8 overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-white/50">
                  Live App Preview
                </div>
                <div className="font-display text-lg font-semibold mt-1">
                  3 screens · React Native
                </div>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Synced
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SCREENS.map((s, i) => (
                <PhoneFrame key={s.name} label={s.name}>
                  <div className={`relative h-full w-full ${s.bg} text-white p-5 flex flex-col`}>
                    <div className="absolute inset-0 grid-floor opacity-30" />
                    <div className="relative z-10 flex justify-between items-center text-[10px] text-white/80 pt-2">
                      <span>9:41</span>
                      <span>● ●</span>
                    </div>
                    <div className="relative z-10 mt-12">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.15 }}
                      >
                        <div className="text-xs uppercase tracking-widest text-white/60">FlowAI</div>
                        <h3 className="mt-2 font-display text-2xl font-bold leading-tight">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-xs text-white/80 leading-relaxed">{s.body}</p>
                      </motion.div>
                    </div>
                    <div className="relative z-10 mt-auto space-y-2">
                      <div className="rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 p-3">
                        <div className="h-2 w-3/4 rounded bg-white/40" />
                        <div className="mt-2 h-2 w-1/2 rounded bg-white/30" />
                      </div>
                      <div className="rounded-2xl bg-white text-black px-4 py-3 text-xs font-semibold text-center">
                        Continue →
                      </div>
                    </div>
                  </div>
                </PhoneFrame>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
