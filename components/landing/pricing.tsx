"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { useState } from "react";
import Link from "next/link";

type Plan = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  monthly: number;
  yearly: number;
  tagline: string;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
  gradient: string;
};

const plans: Plan[] = [
  {
    name: "Free",
    icon: Sparkles,
    monthly: 0,
    yearly: 0,
    tagline: "For tinkerers and weekend builders.",
    features: [
      "20 AI generations / month",
      "1 active project",
      "Basic templates",
      "Code export (ZIP)",
      "Community support"
    ],
    cta: "Start free",
    href: "/signup",
    gradient: "from-slate-500 to-slate-700"
  },
  {
    name: "Pro",
    icon: Zap,
    monthly: 19,
    yearly: 15,
    tagline: "For serious indie hackers and freelancers.",
    features: [
      "Unlimited AI generations",
      "Unlimited projects",
      "Premium templates & components",
      "GitHub deployment",
      "Vercel integration",
      "Priority Gemini models",
      "Email support"
    ],
    cta: "Upgrade to Pro",
    href: "/signup?plan=pro",
    highlight: true,
    gradient: "from-purple-500 via-blue-500 to-pink-500"
  },
  {
    name: "Agency",
    icon: Building2,
    monthly: 79,
    yearly: 65,
    tagline: "For teams shipping for clients at scale.",
    features: [
      "Everything in Pro",
      "Team collaboration (10 seats)",
      "White-label exports",
      "Custom domains",
      "API access",
      "SSO + role permissions",
      "Dedicated support"
    ],
    cta: "Talk to sales",
    href: "/signup?plan=agency",
    gradient: "from-cyan-500 to-emerald-500"
  }
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            Pricing
          </span>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Simple pricing.
            <br />
            <span className="text-gradient">Galactic ambition.</span>
          </h2>
          <p className="mt-5 text-lg text-white/60">
            Pay with Stripe or Razorpay. Cancel anytime. No surprise charges.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-4 py-1.5 text-sm transition-all ${
                !yearly ? "bg-white/10 text-white" : "text-white/60"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`rounded-full px-4 py-1.5 text-sm transition-all flex items-center gap-2 ${
                yearly ? "bg-white/10 text-white" : "text-white/60"
              }`}
            >
              Yearly
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-400">
                -20%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={plan.highlight ? "md:-mt-6 md:mb-6" : ""}
              >
                <GlassCard
                  glow
                  strong={plan.highlight}
                  className={`relative h-full flex flex-col ${
                    plan.highlight
                      ? "border-purple-500/30 shadow-[0_20px_60px_-20px_rgba(168,85,247,0.6)]"
                      : ""
                  }`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <div className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${plan.gradient}`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold">{plan.name}</h3>
                  <p className="mt-1 text-sm text-white/50">{plan.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-5xl font-bold tracking-tight">
                      ${price}
                    </span>
                    <span className="text-sm text-white/50">
                      /{yearly ? "mo · billed yearly" : "month"}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    variant={plan.highlight ? "default" : "outline"}
                    className="mt-8 w-full"
                  >
                    <Link href={plan.href}>{plan.cta}</Link>
                  </Button>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-white/40">
          All plans include code export, unlimited views, and full source ownership. Stripe + Razorpay supported.
        </p>
      </div>
    </section>
  );
}
