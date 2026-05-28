"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

type Props = {
  label: string;
  value: string;
  delta?: number;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  delay?: number;
};

export function StatCard({ label, value, delta, icon: Icon, gradient, delay = 0 }: Props) {
  const positive = (delta ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <GlassCard className="relative">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-white/50">{label}</span>
          <div
            className={`relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${gradient}`}
          >
            <Icon className="h-4 w-4 text-white" />
            <div
              className={`absolute inset-0 rounded-xl bg-gradient-to-br ${gradient} blur-md opacity-40 -z-10`}
            />
          </div>
        </div>
        <div className="mt-4 font-display text-3xl font-bold tracking-tight">{value}</div>
        {delta !== undefined && (
          <div
            className={`mt-1 flex items-center gap-1 text-xs ${
              positive ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {positive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            <span>{positive ? "+" : ""}{delta}%</span>
            <span className="text-white/40">vs last week</span>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
