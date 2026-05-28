import { Suspense } from "react";
import { BuilderWorkspace } from "@/components/builder/builder-workspace";

export const metadata = {
  title: "AI Website Builder — NextGen AI"
};

export default function BuilderPage() {
  return (
    <Suspense fallback={<div className="text-white/40">Loading workspace…</div>}>
      <BuilderWorkspace />
    </Suspense>
  );
}
