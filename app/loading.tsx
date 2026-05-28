import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="relative mx-auto h-16 w-16">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 blur-xl opacity-60 animate-pulse" />
          <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500">
            <Sparkles className="h-7 w-7 text-white animate-pulse" />
          </div>
        </div>
        <div className="mt-4 text-sm text-white/70">Loading…</div>
      </div>
    </div>
  );
}
