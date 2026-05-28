"use client";

import { motion } from "framer-motion";
import {
  Globe2,
  Smartphone,
  LayoutPanelTop,
  Github,
  FileCode,
  Wand2
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { useRef, useState } from "react";

type Feature = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  gradient: string;
};

const features: Feature[] = [
  {
    icon: Globe2,
    title: "AI Website Builder",
    description:
      "Describe a site. Gemini generates production-ready HTML, Tailwind, and components — instantly.",
    gradient: "from-purple-500 to-blue-500"
  },
  {
    icon: Smartphone,
    title: "AI App Builder",
    description:
      "Generate React Native and Flutter apps from a prompt. Multi-screen, navigation, animations included.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: LayoutPanelTop,
    title: "Landing Page Generator",
    description:
      "Conversion-optimized landing pages with copy, sections, and CTAs — drag, drop, deploy.",
    gradient: "from-pink-500 to-purple-500"
  },
  {
    icon: Github,
    title: "GitHub Deployment",
    description:
      "One-click repository creation, commit, and push. Pipeline visualization with live status.",
    gradient: "from-emerald-500 to-cyan-500"
  },
  {
    icon: FileCode,
    title: "Code Export System",
    description:
      "Download a clean ZIP with the full source. No lock-in. No proprietary runtime.",
    gradient: "from-orange-500 to-pink-500"
  },
  {
    icon: Wand2,
    title: "AI UI Generator",
    description:
      "Generate any component, section, or full design system. Iterate with natural language.",
    gradient: "from-violet-500 to-fuchsia-500"
  }
];

function Card({ feature, i }: { feature: Feature; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 8, y: px * 8 });
  };

  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: i * 0.06 }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="perspective-1000"
    >
      <GlassCard
        glow
        className="group relative h-full preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
        }}
      >
        {/* Hover glow */}
        <div
          className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}
        />

        <div
          className={`relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}
        >
          <Icon className="h-6 w-6 text-white" />
          <div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} blur-xl opacity-50 -z-10`}
          />
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
          {feature.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          {feature.description}
        </p>

        <div className="mt-6 flex items-center text-xs font-medium text-white/40 group-hover:text-white/80 transition-colors">
          <span>Learn more</span>
          <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function Showcase() {
  return (
    <section id="features" className="relative py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            The Platform
          </span>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            One AI workspace.
            <br />
            <span className="text-gradient">Every kind of build.</span>
          </h2>
          <p className="mt-5 text-lg text-white/60">
            From idea to GitHub in minutes. NextGen brings together the tools you'd
            otherwise stitch from a dozen products.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <Card key={f.title} feature={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
