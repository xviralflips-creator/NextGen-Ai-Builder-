# NextGen AI Builder

> An all-in-one AI Website Builder, App Builder, Landing Page Generator, and GitHub Deployment platform — powered by Google Gemini.

A hyper-futuristic AI SaaS platform with cinematic 3D animations, glassmorphism UI, and a complete dashboard ecosystem for shipping production-grade web and mobile experiences from a single prompt.

---

## Features

- **AI Website Builder** — Describe a site, get a live HTML/Tailwind preview in a sandboxed iframe. Mobile/tablet/desktop viewports, code panel, ZIP export, GitHub push.
- **AI Mobile App Builder** — Generate React Native/Flutter app scaffolds with multi-screen previews on a 3D iPhone frame.
- **Landing Page Builder** — Drag-and-drop section composer with AI auto-fill, SEO panel, and 8 reusable component types.
- **Code Editor** — Monaco editor with file explorer, terminal, and an AI assistant sidebar (Explain / Debug).
- **GitHub Manager** — Repo list, deployment pipeline visualization, one-click push.
- **Dashboard** — Glass widgets, usage charts (Recharts), live activity feed, project cards.
- **Auth** — Firebase Auth with Google / GitHub / email-password and a cyberpunk auth shell.
- **Billing** — Pricing tiers, plan card, Stripe + Razorpay payment-method UI.
- **3D & Effects** — R3F AI orb, holographic globe, 2,500-point particle field with mouse parallax, aurora gradients, grid floor, cursor glow, floating shapes.

## Tech stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router, RSC) |
| UI | React 19, Tailwind CSS, ShadCN-style primitives, Framer Motion, GSAP-ready |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| AI | Google Gemini (`@google/generative-ai`) — server-only |
| Auth & DB | Firebase (Auth + Firestore) |
| Editor | Monaco Editor |
| Charts | Recharts |
| Export | JSZip + file-saver |
| Notifications | react-hot-toast |

## Project structure

```
NextGen-Ai-Builder-/
├── app/
│   ├── layout.tsx              # Root layout (fonts, AuthProvider, Toaster)
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Theme tokens + glass/neon utilities
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── login/                  # Auth
│   ├── signup/
│   ├── dashboard/
│   │   ├── layout.tsx          # Sidebar + Topbar shell
│   │   ├── page.tsx            # Overview
│   │   ├── builder/            # AI Website Builder
│   │   ├── apps/               # AI App Builder
│   │   ├── landing/            # Landing Page Builder
│   │   ├── editor/             # Monaco code editor
│   │   ├── github/             # Repo manager
│   │   ├── team/
│   │   ├── billing/
│   │   └── settings/
│   └── api/
│       ├── ai/generate/        # Gemini generation
│       ├── ai/stream/          # Gemini streaming
│       └── github/deploy/      # GitHub push stub
├── components/
│   ├── three/                  # AI orb, particle field, holo globe
│   ├── effects/                # Aurora, cursor glow, floating shapes
│   ├── landing/                # Hero, Showcase, Pricing, etc.
│   ├── auth/                   # Auth shell + form
│   ├── dashboard/              # Sidebar, topbar, stat cards, charts, feed
│   ├── builder/                # Builder workspace, template picker, phone frame
│   ├── editor/                 # Monaco wrapper
│   └── ui/                     # Button, GlassCard
└── lib/
    ├── firebase.ts             # Client SDK + auth helpers
    ├── gemini.ts               # Server SDK + prompt presets
    ├── auth-context.tsx
    └── utils.ts                # cn() helper
```

## Quick start

1. **Clone & install**
   ```bash
   git clone https://github.com/<your-org>/NextGen-Ai-Builder-.git
   cd NextGen-Ai-Builder-
   npm install
   ```

2. **Configure environment**

   Copy `.env.local.example` to `.env.local` and fill in your keys:

   ```bash
   cp .env.local.example .env.local
   ```

   Required:
   - `GEMINI_API_KEY` — server-only. Get one from [Google AI Studio](https://aistudio.google.com/).
   - `NEXT_PUBLIC_FIREBASE_*` — your Firebase web config.

   Optional:
   - `GITHUB_TOKEN` — to enable real one-click deploys.
   - `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — for billing.

3. **Enable Firebase providers**

   In the Firebase Console, enable:
   - Email/Password
   - Google
   - GitHub (paste your GitHub OAuth Client ID/Secret)

4. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## Security notes

- The Gemini key **must** be server-side (`GEMINI_API_KEY`, no `NEXT_PUBLIC_` prefix). All AI calls flow through `/app/api/ai/*` routes.
- The Firebase web config is safe to expose; access control happens via Firebase Security Rules.
- Add Firestore rules and App Check before going to production.

## Deploying

Recommended target: Vercel.

```bash
vercel
```

Set the same environment variables in your Vercel project. The `/api/ai/generate` and `/api/ai/stream` routes use the Node runtime with `maxDuration = 60`, which fits Vercel's free tier.

## Roadmap

- Streaming generation in the builder UI (route already exists at `/api/ai/stream`)
- Real GitHub deploy implementation in `/api/github/deploy`
- Firestore-backed project history
- Stripe + Razorpay subscription webhooks
- Vercel deploy hooks

## License

MIT — build wild things.
