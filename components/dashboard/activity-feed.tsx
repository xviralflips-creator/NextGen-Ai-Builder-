"use client";

import { motion } from "framer-motion";
import { Sparkles, GitCommit, Rocket, Wand2, Github } from "lucide-react";

const activities = [
  {
    icon: Sparkles,
    title: "Generated landing page",
    detail: "“Cyberpunk SaaS for AI photo editor”",
    time: "2m ago",
    color: "text-purple-400"
  },
  {
    icon: Rocket,
    title: "Deployed to Vercel",
    detail: "nextgen-photo-editor",
    time: "5m ago",
    color: "text-emerald-400"
  },
  {
    icon: GitCommit,
    title: "Pushed 4 commits",
    detail: "main → you/landing-edits",
    time: "12m ago",
    color: "text-blue-400"
  },
  {
    icon: Wand2,
    title: "Regenerated UI",
    detail: "Hero section with new headline",
    time: "1h ago",
    color: "text-pink-400"
  },
  {
    icon: Github,
    title: "Connected GitHub",
    detail: "@xviralflips-creator",
    time: "3h ago",
    color: "text-cyan-400"
  }
];

export function ActivityFeed() {
  return (
    <ul className="space-y-3">
      {activities.map((a, i) => {
        const Icon = a.icon;
        return (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 hover:bg-white/[0.04] transition-all"
          >
            <div className={`flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.05] ${a.color}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-white/90">{a.title}</div>
              <div className="text-xs text-white/50 truncate">{a.detail}</div>
            </div>
            <div className="text-[10px] text-white/40 whitespace-nowrap">{a.time}</div>
          </motion.li>
        );
      })}
    </ul>
  );
}
