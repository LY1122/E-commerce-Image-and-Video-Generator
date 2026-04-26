import { Suspense } from "react";
import { StudioClient } from "./StudioClient";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  return (
    <Suspense fallback={<StudioFallback />}>
      <StudioClient />
    </Suspense>
  );
}

function StudioFallback() {
  return (
    <main className="flex min-h-dvh items-center justify-center">
      <div className="flex items-center gap-3 text-sm text-white/60">
        <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-brand-pink" />
        Loading studio…
      </div>
    </main>
  );
}
