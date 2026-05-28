"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

export function PhoneFrame({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto"
    >
      <div className="relative h-[640px] w-[300px] rounded-[3rem] border-[10px] border-slate-900/90 bg-black shadow-[0_30px_80px_-20px_rgba(168,85,247,0.5),inset_0_0_0_1px_rgba(255,255,255,0.06)]">
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-6 w-28 rounded-full bg-black z-10" />
        {/* Screen */}
        <div className="absolute inset-0 overflow-hidden rounded-[2.3rem] bg-slate-950">
          {children}
        </div>
        {/* Side buttons */}
        <div className="absolute -left-[14px] top-24 h-12 w-1 rounded-l bg-slate-800" />
        <div className="absolute -left-[14px] top-40 h-16 w-1 rounded-l bg-slate-800" />
        <div className="absolute -right-[14px] top-32 h-20 w-1 rounded-r bg-slate-800" />
      </div>
      {label && (
        <div className="mt-4 text-center text-xs uppercase tracking-widest text-white/40">
          {label}
        </div>
      )}
    </motion.div>
  );
}
