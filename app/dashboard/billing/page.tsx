"use client";

import { motion } from "framer-motion";
import { CreditCard, CheckCircle2, Zap, Download, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

const INVOICES = [
  { date: "Jun 1, 2026", amount: "$15.00", plan: "Pro Yearly", status: "Paid" },
  { date: "May 1, 2026", amount: "$15.00", plan: "Pro Yearly", status: "Paid" },
  { date: "Apr 1, 2026", amount: "$15.00", plan: "Pro Yearly", status: "Paid" }
];

export default function BillingPage() {
  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          Billing & Subscription
        </h1>
        <p className="text-sm text-white/60">
          Manage your plan, payment methods, and invoices.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Plan card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <GlassCard glow strong className="relative overflow-hidden">
            <div className="aurora opacity-40" />
            <div className="relative">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 p-1.5">
                  <Zap className="h-3 w-3 text-white" />
                </div>
                <span className="text-xs uppercase tracking-widest text-white/60">
                  Current plan
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold">
                Pro <span className="text-gradient">Yearly</span>
              </h2>
              <p className="mt-1 text-sm text-white/60">$15/mo · Renews Jun 1, 2027</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <div className="text-xs text-white/50">AI generations</div>
                  <div className="mt-1 font-display text-xl font-bold">1,247 / Unlimited</div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div className="h-full w-1/4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <div className="text-xs text-white/50">GitHub deploys</div>
                  <div className="mt-1 font-display text-xl font-bold">58 this month</div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div className="h-full w-1/2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full" />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <Button>
                  <Sparkles className="h-4 w-4" /> Upgrade to Agency
                </Button>
                <Button variant="outline">Manage subscription</Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Payment methods */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard className="h-full">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-4">
              <CreditCard className="h-3 w-3" /> Payment methods
            </div>
            <div className="space-y-2">
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-12 rounded-md bg-gradient-to-br from-violet-500 to-blue-500" />
                  <div className="flex-1">
                    <div className="text-sm">•••• 4242</div>
                    <div className="text-[11px] text-white/50">Expires 09/28</div>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                + Add payment method
              </Button>
            </div>

            <div className="mt-6 space-y-2">
              <div className="text-xs uppercase tracking-widest text-white/50">Provider</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-center text-xs text-white/70">
                  Stripe
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-center text-xs text-white/70">
                  Razorpay
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Invoices */}
      <GlassCard className="!p-0 overflow-hidden">
        <div className="border-b border-white/[0.06] px-5 py-3 text-xs uppercase tracking-widest text-white/50">
          Recent invoices
        </div>
        <div className="divide-y divide-white/[0.05]">
          {INVOICES.map((inv, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02] transition-all"
            >
              <div className="flex-1">
                <div className="text-sm">{inv.plan}</div>
                <div className="text-xs text-white/50">{inv.date}</div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] text-emerald-400 border border-emerald-500/30 uppercase tracking-widest">
                {inv.status}
              </span>
              <span className="font-mono text-sm w-20 text-right">{inv.amount}</span>
              <Button variant="ghost" size="sm">
                <Download className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
