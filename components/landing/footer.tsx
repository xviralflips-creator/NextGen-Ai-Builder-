import Link from "next/link";
import { Sparkles, Twitter, Github, Linkedin } from "lucide-react";

const sections = [
  {
    title: "Product",
    links: [
      { href: "#features", label: "Features" },
      { href: "#workspace", label: "Workspace" },
      { href: "#pricing", label: "Pricing" },
      { href: "/dashboard", label: "Dashboard" }
    ]
  },
  {
    title: "Builders",
    links: [
      { href: "/dashboard/builder", label: "Website Builder" },
      { href: "/dashboard/apps", label: "App Builder" },
      { href: "/dashboard/landing", label: "Landing Builder" },
      { href: "/dashboard/editor", label: "Code Editor" }
    ]
  },
  {
    title: "Company",
    links: [
      { href: "#", label: "About" },
      { href: "#", label: "Blog" },
      { href: "#", label: "Careers" },
      { href: "#", label: "Contact" }
    ]
  },
  {
    title: "Legal",
    links: [
      { href: "#", label: "Privacy" },
      { href: "#", label: "Terms" },
      { href: "#", label: "Security" },
      { href: "#", label: "DPA" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] mt-20">
      <div className="container py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight">
                NextGen<span className="text-gradient-vivid"> AI</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-white/50 max-w-xs">
              The futuristic AI operating system for builders. Generate, deploy, ship.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20 transition-all"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {sections.map((s) => (
            <div key={s.title}>
              <div className="text-xs uppercase tracking-widest text-white/40 mb-4">
                {s.title}
              </div>
              <ul className="space-y-2">
                {s.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-white/40">
          <span>© {new Date().getFullYear()} NextGen AI Builder. All rights reserved.</span>
          <span>Crafted with Gemini, Next.js, and Three.js.</span>
        </div>
      </div>
    </footer>
  );
}
