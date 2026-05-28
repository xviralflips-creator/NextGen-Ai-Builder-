import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center px-4">
      <div className="aurora -z-10" />
      <div className="text-center">
        <div className="font-display text-8xl font-bold tracking-tight text-gradient">
          404
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold">Lost in hyperspace</h1>
        <p className="mt-2 text-white/60">The page you're looking for doesn't exist.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild>
            <Link href="/">Back home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">Open dashboard</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
