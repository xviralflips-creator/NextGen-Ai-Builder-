"use client";

import { motion } from "framer-motion";

const shapes = [
  { left: "8%", top: "15%", size: 80, delay: 0, duration: 14, color: "from-purple-500/40 to-blue-500/20" },
  { left: "85%", top: "20%", size: 110, delay: 1.5, duration: 16, color: "from-pink-500/40 to-purple-500/20" },
  { left: "75%", top: "70%", size: 60, delay: 2.5, duration: 12, color: "from-cyan-400/40 to-blue-500/20" },
  { left: "10%", top: "75%", size: 90, delay: 0.8, duration: 18, color: "from-blue-500/40 to-purple-500/20" },
  { left: "50%", top: "10%", size: 50, delay: 3, duration: 10, color: "from-violet-500/40 to-pink-500/20" }
];

export function FloatingShapes({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${s.color} blur-2xl`}
          style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
