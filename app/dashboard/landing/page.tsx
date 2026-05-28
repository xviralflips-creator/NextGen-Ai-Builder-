"use client";

import { useState } from "react";
import { motion, Reorder } from "framer-motion";
import {
  Sparkles,
  Wand2,
  GripVertical,
  Plus,
  Trash2,
  Eye,
  Search,
  Loader2,
  Download
} from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";

type Section = {
  id: string;
  type: string;
  title: string;
  preview: string;
};

const COMPONENT_LIBRARY = [
  { type: "hero", title: "Hero", preview: "Headline + CTA" },
  { type: "features", title: "Features", preview: "3-column grid" },
  { type: "social", title: "Social proof", preview: "Logo cloud" },
  { type: "pricing", title: "Pricing", preview: "3 tiers" },
  { type: "testimonials", title: "Testimonials", preview: "Quote cards" },
  { type: "faq", title: "FAQ", preview: "Accordion" },
  { type: "cta", title: "CTA", preview: "Final call" },
  { type: "footer", title: "Footer", preview: "Multi-column" }
];

const INITIAL_SECTIONS: Section[] = [
  { id: "1", type: "hero", title: "Hero", preview: "Headline + CTA" },
  { id: "2", type: "features", title: "Features", preview: "3-column grid" },
  { id: "3", type: "pricing", title: "Pricing", preview: "3 tiers" },
  { id: "4", type: "cta", title: "CTA", preview: "Final call" },
  { id: "5", type: "footer", title: "Footer", preview: "Multi-column" }
];

export default function LandingBuilderPage() {
  const [sections, setSections] = useState<Section[]>(INITIAL_SECTIONS);
  const [prompt, setPrompt] = useState("");
  const [seo, setSeo] = useState({ title: "", description: "", keywords: "" });
  const [generating, setGenerating] = useState(false);

  const addSection = (type: string, title: string, preview: string) => {
    setSections((s) => [...s, { id: crypto.randomUUID(), type, title, preview }]);
  };

  const removeSection = (id: string) => {
    setSections((s) => s.filter((x) => x.id !== id));
  };

  const generate = async () => {
    if (!prompt.trim()) {
      toast.error("Describe your landing page first");
      return;
    }
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1500));
    setGenerating(false);
    toast.success("Landing page composed · review in Preview");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Landing Page Builder
          </h1>
          <p className="text-sm text-white/60">
            Drag, drop, and AI-generate conversion-ready sections.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="h-4 w-4" /> Preview
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4" /> Export
          </Button>
          <Button onClick={generate} disabled={generating}>
            {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            AI Generate
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Component library */}
        <div className="lg:col-span-3 space-y-4">
          <GlassCard>
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">
              Components
            </div>
            <div className="space-y-2">
              {COMPONENT_LIBRARY.map((c) => (
                <button
                  key={c.type}
                  onClick={() => addSection(c.type, c.title, c.preview)}
                  className="group flex w-full items-center justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 px-3 py-2.5 text-left transition-all"
                >
                  <div>
                    <div className="text-sm">{c.title}</div>
                    <div className="text-[11px] text-white/40">{c.preview}</div>
                  </div>
                  <Plus className="h-4 w-4 opacity-0 group-hover:opacity-100 text-purple-400 transition-opacity" />
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-3">
              <Search className="h-3 w-3" /> SEO
            </div>
            <div className="space-y-2">
              <input
                value={seo.title}
                onChange={(e) => setSeo({ ...seo, title: e.target.value })}
                placeholder="Page title"
                className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-xs outline-none placeholder:text-white/30 focus:border-purple-500/40"
              />
              <textarea
                value={seo.description}
                onChange={(e) => setSeo({ ...seo, description: e.target.value })}
                placeholder="Meta description"
                rows={2}
                className="w-full resize-none rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-xs outline-none placeholder:text-white/30 focus:border-purple-500/40"
              />
              <input
                value={seo.keywords}
                onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
                placeholder="Keywords (comma-separated)"
                className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-xs outline-none placeholder:text-white/30 focus:border-purple-500/40"
              />
            </div>
          </GlassCard>
        </div>

        {/* Canvas */}
        <div className="lg:col-span-6">
          <GlassCard className="!p-4">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-4 px-2">
              Canvas · drag to reorder
            </div>
            <Reorder.Group
              axis="y"
              values={sections}
              onReorder={setSections}
              className="space-y-2"
            >
              {sections.map((s, i) => (
                <Reorder.Item
                  key={s.id}
                  value={s}
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] p-3 cursor-grab active:cursor-grabbing"
                  whileDrag={{ scale: 1.02, zIndex: 20 }}
                >
                  <GripVertical className="h-4 w-4 text-white/30" />
                  <div className="flex h-10 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 border border-white/10 text-[10px] uppercase tracking-widest text-white/70">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm">{s.title}</div>
                    <div className="text-[11px] text-white/40">{s.preview}</div>
                  </div>
                  <button
                    onClick={() => removeSection(s.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity rounded-lg p-1.5 hover:bg-rose-500/15 text-white/50 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>

            {sections.length === 0 && (
              <div className="text-center text-sm text-white/40 py-12">
                Empty canvas · add sections from the left.
              </div>
            )}
          </GlassCard>
        </div>

        {/* AI prompt */}
        <div className="lg:col-span-3 space-y-4">
          <GlassCard glow>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-3">
              <Wand2 className="h-3 w-3 text-purple-400" /> AI Compose
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={6}
              placeholder="Describe what your landing page should sell, who it's for, the tone, and the key features…"
              className="w-full resize-none rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 text-sm outline-none placeholder:text-white/30 focus:border-purple-500/40"
            />
            <Button onClick={generate} disabled={generating} className="mt-3 w-full">
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Auto-fill copy
            </Button>
          </GlassCard>

          <GlassCard>
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Stats</div>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-white/50">Sections</span>
                <span className="font-mono">{sections.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">SEO score</span>
                <span className="font-mono text-emerald-400">82/100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Est. load</span>
                <span className="font-mono">0.8s</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
