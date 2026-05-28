"use client";

import { motion } from "framer-motion";
import { Globe2, Smartphone, LayoutPanelTop, MoreHorizontal, Github, ExternalLink } from "lucide-react";

type Project = {
  name: string;
  type: "website" | "app" | "landing";
  status: "live" | "draft" | "building";
  updated: string;
  preview: string; // gradient class
};

const ICONS = {
  website: Globe2,
  app: Smartphone,
  landing: LayoutPanelTop
};

const STATUS_COLOR = {
  live: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  draft: "bg-white/[0.04] text-white/60 border-white/10",
  building: "bg-purple-500/15 text-purple-300 border-purple-500/30"
};

export function ProjectCard({ project, i = 0 }: { project: Project; i?: number }) {
  const Icon = ICONS[project.type];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: i * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-3xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-all overflow-hidden"
    >
      {/* Preview */}
      <div className={`relative h-32 overflow-hidden ${project.preview}`}>
        <div className="absolute inset-0 grid-floor opacity-30" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div className="rounded-lg bg-black/40 backdrop-blur-md p-1.5 border border-white/10">
            <Icon className="h-3.5 w-3.5 text-white/80" />
          </div>
          <span className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${STATUS_COLOR[project.status]}`}>
            {project.status === "building" && "● "}
            {project.status}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="font-medium truncate">{project.name}</div>
            <div className="text-xs text-white/50 mt-0.5">Updated {project.updated}</div>
          </div>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity rounded-lg p-1 hover:bg-white/[0.06] text-white/60">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <button className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-2 py-1 text-[11px] text-white/70 hover:bg-white/[0.06] transition-all">
            <Github className="h-3 w-3" />
            Repo
          </button>
          <button className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-2 py-1 text-[11px] text-white/70 hover:bg-white/[0.06] transition-all">
            <ExternalLink className="h-3 w-3" />
            Open
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export const SAMPLE_PROJECTS: Project[] = [
  {
    name: "AI Photo Editor",
    type: "landing",
    status: "live",
    updated: "2 hours ago",
    preview: "bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600"
  },
  {
    name: "Sneaker Commerce Site",
    type: "website",
    status: "building",
    updated: "Just now",
    preview: "bg-gradient-to-br from-orange-600 via-pink-600 to-purple-600"
  },
  {
    name: "Project Tracker App",
    type: "app",
    status: "draft",
    updated: "Yesterday",
    preview: "bg-gradient-to-br from-cyan-600 via-emerald-600 to-blue-600"
  },
  {
    name: "Personal Portfolio",
    type: "website",
    status: "live",
    updated: "2 days ago",
    preview: "bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600"
  }
];
