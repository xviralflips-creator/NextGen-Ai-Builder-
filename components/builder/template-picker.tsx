"use client";

import { cn } from "@/lib/utils";

export type Template = {
  id: string;
  name: string;
  description: string;
  promptSeed: string;
  gradient: string;
};

export const TEMPLATES: Template[] = [
  {
    id: "saas",
    name: "SaaS Landing",
    description: "Hero, features, pricing, CTA",
    promptSeed: "A modern SaaS landing page for ",
    gradient: "from-purple-500 to-blue-500"
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Personal showcase site",
    promptSeed: "A minimalist personal portfolio for ",
    gradient: "from-pink-500 to-purple-500"
  },
  {
    id: "ecom",
    name: "E-commerce",
    description: "Product grid + checkout",
    promptSeed: "A futuristic e-commerce store for ",
    gradient: "from-orange-500 to-pink-500"
  },
  {
    id: "blog",
    name: "Blog",
    description: "Editorial reading layout",
    promptSeed: "A clean editorial blog about ",
    gradient: "from-cyan-500 to-blue-500"
  },
  {
    id: "agency",
    name: "Agency",
    description: "Bold creative agency site",
    promptSeed: "A bold creative agency website for ",
    gradient: "from-emerald-500 to-cyan-500"
  },
  {
    id: "dashboard",
    name: "App Dashboard",
    description: "Glassmorphism admin",
    promptSeed: "A premium analytics dashboard for ",
    gradient: "from-violet-500 to-fuchsia-500"
  }
];

export function TemplatePicker({
  value,
  onChange
}: {
  value?: string;
  onChange: (t: Template) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {TEMPLATES.map((t) => {
        const active = value === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t)}
            className={cn(
              "group relative rounded-2xl border p-3 text-left transition-all",
              active
                ? "border-purple-500/50 bg-purple-500/10"
                : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15"
            )}
          >
            <div className={`h-12 rounded-lg bg-gradient-to-br ${t.gradient} mb-2 relative overflow-hidden`}>
              <div className="absolute inset-0 grid-floor opacity-30" />
            </div>
            <div className="text-xs font-medium text-white/90">{t.name}</div>
            <div className="text-[10px] text-white/50 mt-0.5">{t.description}</div>
          </button>
        );
      })}
    </div>
  );
}
