"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Globe2,
  GitCommit,
  Rocket,
  Plus,
  Zap
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stat-card";
import { UsageChart } from "@/components/dashboard/usage-chart";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { ProjectCard, SAMPLE_PROJECTS } from "@/components/dashboard/project-card";
import Link from "next/link";

export default function DashboardHome() {
  const { user } = useAuth();
  const name = user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "Builder";

  return (
    <div className="space-y-8 pb-12">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Welcome back,{" "}
            <span className="text-gradient">{name}</span>
          </h1>
          <p className="mt-2 text-white/60">
            Here's what's happening in your AI workspace today.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link href="/dashboard/github">
              <GitCommit className="h-4 w-4" />
              GitHub
            </Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/builder">
              <Sparkles className="h-4 w-4" />
              New project
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Generations"
          value="387"
          delta={24}
          icon={Sparkles}
          gradient="from-purple-500 to-blue-500"
          delay={0.05}
        />
        <StatCard
          label="Projects"
          value="12"
          delta={8}
          icon={Globe2}
          gradient="from-blue-500 to-cyan-500"
          delay={0.1}
        />
        <StatCard
          label="Deploys"
          value="58"
          delta={-3}
          icon={Rocket}
          gradient="from-pink-500 to-purple-500"
          delay={0.15}
        />
        <StatCard
          label="Tokens used"
          value="1.2M"
          delta={31}
          icon={Zap}
          gradient="from-orange-500 to-pink-500"
          delay={0.2}
        />
      </div>

      {/* Usage chart + activity feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-semibold">Usage this week</h2>
              <p className="text-xs text-white/50">Generations & deployments</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-white/70">
                <span className="h-2 w-2 rounded-full bg-purple-500" />
                Generations
              </span>
              <span className="flex items-center gap-1.5 text-white/70">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Deploys
              </span>
            </div>
          </div>
          <UsageChart />
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold">Live activity</h2>
            <span className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Realtime
            </span>
          </div>
          <ActivityFeed />
        </GlassCard>
      </div>

      {/* Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-xl font-semibold">Recent projects</h2>
            <p className="text-xs text-white/50">Pick up where you left off</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/builder">View all →</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* New project tile */}
          <Link
            href="/dashboard/builder"
            className="group relative flex min-h-[220px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.01] hover:bg-white/[0.04] hover:border-purple-500/40 transition-all"
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500">
              <Plus className="h-5 w-5 text-white" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 blur-lg opacity-50 -z-10 group-hover:opacity-80 transition-opacity" />
            </div>
            <div className="mt-3 text-sm font-medium">New AI project</div>
            <div className="text-xs text-white/40">Start with a prompt</div>
          </Link>

          {SAMPLE_PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} project={p} i={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
