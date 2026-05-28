"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Globe2,
  Smartphone,
  LayoutPanelTop,
  Code2,
  Github,
  Users,
  Settings,
  CreditCard,
  Sparkles,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/builder", label: "Website Builder", icon: Globe2 },
  { href: "/dashboard/apps", label: "App Builder", icon: Smartphone },
  { href: "/dashboard/landing", label: "Landing Builder", icon: LayoutPanelTop },
  { href: "/dashboard/editor", label: "Code Editor", icon: Code2 },
  { href: "/dashboard/github", label: "GitHub", icon: Github },
  { href: "/dashboard/team", label: "Team", icon: Users }
];

const bottomNav = [
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
  { href: "/dashboard/settings", label: "Settings", icon: Settings }
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Signed out");
      router.push("/");
    } catch {
      router.push("/");
    }
  };

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-white/[0.06] bg-black/30 backdrop-blur-2xl z-40">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-white/[0.06] px-5">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
            <Sparkles className="h-4 w-4 text-white" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 blur-lg opacity-60 -z-10" />
          </div>
          <span className="font-display text-base font-bold tracking-tight">
            NextGen<span className="text-gradient-vivid"> AI</span>
          </span>
        </Link>
      </div>

      {/* New project button */}
      <div className="px-4 pt-4">
        <Link
          href="/dashboard/builder"
          className="btn-primary-gradient w-full !py-2.5 text-sm"
        >
          <Sparkles className="h-4 w-4" />
          New AI Project
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] uppercase tracking-widest text-white/40">
          Workspace
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-white/[0.06] text-white"
                  : "text-white/60 hover:bg-white/[0.03] hover:text-white"
              )}
            >
              {active && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/15 to-blue-500/15 border border-purple-500/30"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <Icon className={cn("relative h-4 w-4", active && "text-purple-400")} />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}

        <div className="px-3 pt-6 pb-2 text-[10px] uppercase tracking-widest text-white/40">
          Account
        </div>
        {bottomNav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-white/[0.06] text-white"
                  : "text-white/60 hover:bg-white/[0.03] hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Plan card */}
      <div className="p-4">
        <div className="relative rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-pink-500/10 p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 p-1.5">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
            <span className="text-xs font-semibold">Free plan</span>
          </div>
          <div className="mt-2 text-[11px] text-white/60">
            14/20 generations left this month
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-[70%] bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
          </div>
          <Link
            href="/dashboard/billing"
            className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 px-3 py-1.5 text-xs font-medium transition-all"
          >
            Upgrade →
          </Link>
        </div>

        <button
          onClick={handleLogout}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white/60 hover:bg-white/[0.03] hover:text-white transition-all"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
