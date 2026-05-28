"use client";

import { useState } from "react";
import { Github, Key, Shield, User, Palette } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

export default function SettingsPage() {
  const { user } = useAuth();
  const [theme, setTheme] = useState("dark");
  const [notif, setNotif] = useState(true);

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-white/60">
          Manage your account, integrations, and preferences.
        </p>
      </div>

      {/* Profile */}
      <GlassCard glow>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-4">
          <User className="h-3 w-3 text-purple-400" /> Profile
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-white/50">Display name</label>
            <input
              defaultValue={user?.displayName || ""}
              placeholder="Your name"
              className="mt-1 w-full rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-purple-500/40"
            />
          </div>
          <div>
            <label className="text-xs text-white/50">Email</label>
            <input
              defaultValue={user?.email || ""}
              disabled
              className="mt-1 w-full rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-sm outline-none text-white/60"
            />
          </div>
        </div>
        <div className="mt-4">
          <Button>Save changes</Button>
        </div>
      </GlassCard>

      {/* Integrations */}
      <GlassCard>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-4">
          <Key className="h-3 w-3 text-purple-400" /> Integrations
        </div>
        <div className="space-y-3">
          {[
            { name: "GitHub", icon: Github, status: "Connected", color: "text-emerald-400" },
            { name: "Vercel", icon: Github, status: "Not connected", color: "text-white/40" },
            { name: "Gemini API", icon: Key, status: "Active", color: "text-emerald-400" }
          ].map((int) => {
            const Icon = int.icon;
            return (
              <div
                key={int.name}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/10">
                  <Icon className="h-4 w-4 text-white/70" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{int.name}</div>
                  <div className={`text-xs ${int.color}`}>{int.status}</div>
                </div>
                <Button variant="outline" size="sm">
                  {int.status.startsWith("Not") ? "Connect" : "Manage"}
                </Button>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Preferences */}
      <GlassCard>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-4">
          <Palette className="h-3 w-3 text-purple-400" /> Preferences
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm">Theme</div>
              <div className="text-xs text-white/50">Dark is the way</div>
            </div>
            <div className="flex gap-1 rounded-full border border-white/[0.06] p-1 bg-white/[0.02]">
              {["dark", "light", "auto"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`rounded-full px-3 py-1 text-xs capitalize transition-all ${
                    theme === t ? "bg-white/10 text-white" : "text-white/60"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm">Email notifications</div>
              <div className="text-xs text-white/50">Build status updates</div>
            </div>
            <button
              onClick={() => setNotif(!notif)}
              className={`relative h-6 w-11 rounded-full transition-all ${
                notif ? "bg-gradient-to-r from-purple-500 to-blue-500" : "bg-white/[0.08]"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                  notif ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Danger zone */}
      <GlassCard className="border-rose-500/20">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-rose-400 mb-4">
          <Shield className="h-3 w-3" /> Danger zone
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm">Delete account</div>
            <div className="text-xs text-white/50">
              This permanently removes all projects and AI history.
            </div>
          </div>
          <button className="rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-all">
            Delete account
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
