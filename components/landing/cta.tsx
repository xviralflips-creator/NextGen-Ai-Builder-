"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl rounded-[2.5rem] overflow-hidden glass-strong glow-border p-1"
        >
          <div className="relative rounded-[2.3rem] bg-gradient-to-br from-purple-950/60 via-blue-950/60 to-pink-950/60 px-8 py-16 sm:px-16 sm:py-20 text-center overflow-hidden">
            <div className="aurora opacity-70" />
            <div className="absolute inset-0 grid-floor opacity-40" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70 backdrop-blur-xl">
                <Sparkles className="h-3 w-3 text-purple-300" />
                Build at the speed of thought
              </span>

              <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                Your next product
                <br />
                <span className="text-gradient">is one prompt away.</span>
              </h2>

              <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto">
                Join thousands of builders shipping production-ready websites and apps
                with NextGen AI Builder.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Start free
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/dashboard">Open dashboard</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
