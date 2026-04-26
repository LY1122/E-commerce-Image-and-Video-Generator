import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { CategoryPicker } from "@/components/studio/CategoryPicker";
import { BrandSignalsBadge } from "@/components/shared/BrandSignalsBadge";

const ParticleField = dynamic(
  () => import("@/components/three/ParticleField").then((m) => m.ParticleField),
  { ssr: false, loading: () => null },
);

export default function HomePage() {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      {/* Three.js particle background */}
      <ParticleField className="pointer-events-none fixed inset-0 z-0" count={2600} />

      {/* Layered gradient wash */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(254,44,85,0.22), transparent 55%), radial-gradient(ellipse at bottom right, rgba(37,244,238,0.18), transparent 55%), radial-gradient(ellipse at bottom left, rgba(155,77,255,0.18), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-transparent via-background/40 to-background"
      />

      <div className="relative z-10">
        {/* Top nav */}
        <nav className="flex items-center justify-between px-6 py-5 sm:px-10">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-pink to-brand-cyan">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">PicFlow</span>
          </div>
          <div className="hidden items-center gap-3 text-sm text-white/70 sm:flex">
            <BrandSignalsBadge />
            <Link
              href="/architecture"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 transition-colors hover:bg-white/10"
            >
              Architecture
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-brand-cyan" />
              Powered by Seed · Seedream · Seedance
            </span>
          </div>
        </nav>

        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-10 sm:px-10 sm:pt-20">
          <div className="flex flex-col items-start gap-6 text-left sm:items-center sm:text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
              </span>
              AI commerce studio · v0.1 preview
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl">
              One image.
              <br />
              <span className="text-gradient">Every asset</span> you need.
            </h1>
            <p className="max-w-2xl text-base text-white/70 sm:text-lg">
              Upload one reference. Generate product photos, lifestyle shots, and
              scroll-stopping TikTok videos in seconds. Built for nail brands, POD
              creators, and the next wave of e-commerce.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/studio?category=nails"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-br from-brand-pink to-[#9B4DFF] px-6 font-display text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(254,44,85,0.55)] transition-all hover:brightness-110"
              >
                Try a Nails flow <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/studio?category=pod"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 font-display text-sm font-semibold text-white backdrop-blur-xl transition-all hover:bg-white/10"
              >
                Try a POD flow
              </Link>
            </div>
          </div>
        </section>

        {/* Category grid */}
        <section className="mx-auto mt-16 max-w-6xl px-6 pb-24 sm:px-10 sm:mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Pick your vertical
              </h2>
              <p className="mt-1 text-sm text-white/60">
                Two pipelines live. More dropping soon.
              </p>
            </div>
            <div className="text-xs text-white/40">
              7 categories · 2 live
            </div>
          </div>
          <CategoryPicker />
        </section>

        {/* Footer strip */}
        <footer className="border-t border-white/5 py-8 text-center text-xs text-white/40">
          Prototype build · mock pipeline for demo · no external APIs called
        </footer>
      </div>
    </main>
  );
}
