"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ReactNode } from "react";

const ParticleField = dynamic(() => import("@/components/three/particle-field"), { ssr: false });

export function AuthShell({
  title,
  subtitle,
  children,
  footer
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="relative min-h-screen w-full overflow-hidden flex items-center justify-center px-4 py-10">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <ParticleField className="absolute inset-0" count={1500} />
      </div>
      <div className="aurora -z-10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40vh] grid-floor opacity-40 [transform:perspective(800px)_rotateX(60deg)] origin-bottom -z-10" />

      {/* Logo */}
      <Link
        href="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors z-10"
      >
        <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
          <Sparkles className="h-4 w-4 text-white" />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 blur-lg opacity-60 -z-10" />
        </div>
        <span className="font-display text-lg font-bold tracking-tight">
          NextGen<span className="text-gradient-vivid"> AI</span>
        </span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md"
      >
        {/* Outer glow */}
        <div className="pointer-events-none absolute -inset-x-6 -inset-y-6 rounded-[3rem] bg-gradient-to-br from-purple-500/30 via-blue-500/30 to-pink-500/30 blur-3xl opacity-70" />

        <div className="relative glass-strong glow-border rounded-3xl p-8 sm:p-10">
          <div className="text-center">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {title}
            </h1>
            <p className="mt-2 text-sm text-white/60">{subtitle}</p>
          </div>

          <div className="mt-8">{children}</div>

          <div className="mt-6 text-center text-sm text-white/60">{footer}</div>
        </div>
      </motion.div>
    </main>
  );
}
