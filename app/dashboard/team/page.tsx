"use client";

import { motion } from "framer-motion";
import { UserPlus, Mail, Shield, MoreHorizontal } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

const MEMBERS = [
  { name: "You", email: "you@nextgen.ai", role: "Owner", avatar: "Y", color: "from-purple-500 to-blue-500" },
  { name: "Maya Chen", email: "maya@nextgen.ai", role: "Admin", avatar: "M", color: "from-pink-500 to-purple-500" },
  { name: "Alex Park", email: "alex@nextgen.ai", role: "Editor", avatar: "A", color: "from-cyan-500 to-blue-500" },
  { name: "Sora Tanaka", email: "sora@nextgen.ai", role: "Viewer", avatar: "S", color: "from-emerald-500 to-cyan-500" }
];

const ROLE_COLOR: Record<string, string> = {
  Owner: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  Admin: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Editor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Viewer: "bg-white/[0.04] text-white/60 border-white/10"
};

export default function TeamPage() {
  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Team
          </h1>
          <p className="text-sm text-white/60">
            Collaborate with your team in shared AI workspaces.
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4" /> Invite member
        </Button>
      </div>

      {/* Invite by email */}
      <GlassCard glow>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-3">
          <Mail className="h-3 w-3 text-purple-400" /> Quick invite
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            placeholder="teammate@company.com"
            className="flex-1 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-purple-500/40"
          />
          <select className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-sm outline-none focus:border-purple-500/40">
            <option className="bg-slate-900">Editor</option>
            <option className="bg-slate-900">Admin</option>
            <option className="bg-slate-900">Viewer</option>
          </select>
          <Button>Send invite</Button>
        </div>
      </GlassCard>

      {/* Members list */}
      <GlassCard className="!p-0 overflow-hidden">
        <div className="border-b border-white/[0.06] px-5 py-3 text-xs uppercase tracking-widest text-white/50">
          Members ({MEMBERS.length})
        </div>
        <div className="divide-y divide-white/[0.05]">
          {MEMBERS.map((m, i) => (
            <motion.div
              key={m.email}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex items-center gap-3 px-5 py-4 hover:bg-white/[0.02] transition-all"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${m.color} text-sm font-bold text-white`}
              >
                {m.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{m.name}</div>
                <div className="text-xs text-white/50">{m.email}</div>
              </div>
              <span className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-widest ${ROLE_COLOR[m.role]}`}>
                <Shield className="inline h-2.5 w-2.5 mr-1 -mt-0.5" />
                {m.role}
              </span>
              <button className="rounded-lg p-1.5 hover:bg-white/[0.06] text-white/50 hover:text-white transition-all">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
