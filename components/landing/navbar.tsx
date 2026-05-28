"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#workspace", label: "Workspace" },
  { href: "#pricing", label: "Pricing" },
  { href: "#github", label: "GitHub" }
];

export function Navbar() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 200], [0, 16]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <motion.div
        className={`mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all ${
          scrolled
            ? "border-white/10 bg-black/40 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "border-white/[0.06] bg-white/[0.02] backdrop-blur-xl"
        }`}
        style={{ width: "min(96%, 1100px)" }}
      >
        <Link href="/" className="flex items-center gap-2 pl-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
            <Sparkles className="h-4 w-4 text-white" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 blur-lg opacity-60 -z-10" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            NextGen<span className="text-gradient-vivid"> AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/[0.06]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/dashboard">
              <Sparkles className="h-3.5 w-3.5" />
              Start Building
            </Link>
          </Button>
        </div>
      </motion.div>
    </motion.header>
  );
}
