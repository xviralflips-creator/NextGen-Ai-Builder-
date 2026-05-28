"use client";

import { useAuth } from "@/lib/auth-context";
import { Bell, Search, Sparkles } from "lucide-react";
import Link from "next/link";

export function DashboardTopbar() {
  const { user } = useAuth();
  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "Builder";
  const photo = user?.photoURL;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/[0.06] bg-black/30 backdrop-blur-2xl px-4 sm:px-6">
      {/* Search */}
      <div className="relative max-w-md flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
        <input
          placeholder="Search projects, prompts, repos…"
          className="w-full rounded-2xl border border-white/[0.06] bg-white/[0.03] py-2.5 pl-10 pr-12 text-sm outline-none transition-all placeholder:text-white/30 focus:border-purple-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-purple-500/20"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded bg-white/[0.04] border border-white/10 px-1.5 py-0.5 text-[10px] text-white/40">
          ⌘K
        </kbd>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/dashboard/builder"
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200 hover:bg-purple-500/15 transition-all"
        >
          <Sparkles className="h-3 w-3" />
          New project
        </Link>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white transition-all">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-purple-500 ring-2 ring-black" />
        </button>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1 pr-3">
          <div className="relative h-7 w-7 overflow-hidden rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt={displayName} className="h-full w-full object-cover" />
            ) : (
              displayName[0]?.toUpperCase()
            )}
          </div>
          <span className="text-xs font-medium text-white/80 max-w-[120px] truncate">
            {displayName}
          </span>
        </div>
      </div>
    </header>
  );
}
