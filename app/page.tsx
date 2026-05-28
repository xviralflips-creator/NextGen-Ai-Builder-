import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Showcase } from "@/components/landing/showcase";
import { WorkspacePreview } from "@/components/landing/workspace-preview";
import { FeatureScroll } from "@/components/landing/feature-scroll";
import { Pricing } from "@/components/landing/pricing";
import { GithubSection } from "@/components/landing/github-section";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";
import { CursorGlow } from "@/components/effects/cursor-glow";
import { FloatingShapes } from "@/components/effects/floating-shapes";

export default function HomePage() {
  return (
    <main className="relative">
      <CursorGlow />
      <FloatingShapes className="fixed inset-0 -z-20" />
      <Navbar />
      <Hero />
      <Showcase />
      <WorkspacePreview />
      <FeatureScroll />
      <GithubSection />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
