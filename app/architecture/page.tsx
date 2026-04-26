import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { BrandSignalsBadge } from "@/components/shared/BrandSignalsBadge";

export const metadata = {
  title: "Architecture · PicFlow",
  description:
    "How PicFlow turns one image into a full TikTok asset kit — powered exclusively by ByteDance Seed family (Seed 2.0, Seedream 5.0, Seedance 2.0, OmniHuman, Seed Speech).",
};

export default function ArchitecturePage() {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      {/* Background wash */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(254,44,85,0.18), transparent 55%), radial-gradient(ellipse at bottom right, rgba(37,244,238,0.14), transparent 55%), radial-gradient(ellipse at bottom left, rgba(155,77,255,0.14), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-transparent via-background/40 to-background"
      />

      <div className="relative z-10">
        {/* Top nav */}
        <nav className="flex items-center justify-between px-6 py-5 sm:px-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-pink to-brand-cyan">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              PicFlow
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <BrandSignalsBadge />
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>
        </nav>

        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-6 sm:px-10 sm:pt-12">
          <div className="flex flex-col items-start gap-5 sm:items-center sm:text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/[0.08] px-3 py-1 text-[10px] uppercase tracking-widest text-brand-cyan">
              Architecture · Seed-native pipeline
            </span>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
              One upload. <span className="text-gradient">A full asset kit.</span>
            </h1>
            <p className="max-w-3xl text-sm text-white/70 sm:text-base">
              PicFlow is a vertical content engine for e-commerce: nail brands,
              POD creators, and soon every product category. The entire
              generation stack — images, video, digital human, voice — runs on
              the ByteDance Seed family. A feedback flywheel turns every
              thumbs-up into per-brand memory, so the pipeline compounds with
              use.
            </p>
          </div>
        </section>

        {/* Diagram */}
        <section className="mx-auto mt-12 max-w-6xl px-6 pb-12 sm:px-10 sm:mt-16">
          <ArchitectureDiagram />
        </section>

        {/* Narrative panels for the demo voice-over */}
        <section className="mx-auto max-w-5xl px-6 pb-16 sm:px-10">
          <h2 className="mb-6 font-display text-2xl font-bold text-white sm:text-3xl">
            How a single upload fans out
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <NarrativeCard
              step="01 · Input"
              title="A brief distilled into one reference."
              body="The creator drops in any image — a nail-art inspiration, a finished print design, or a product photo — picks a category, and optionally pastes a TikTok they'd like the output to feel like. That's the entire brief."
            />
            <NarrativeCard
              step="02 · Seed 2.0 orchestration"
              title="The brain reads the asset + the brief."
              body="Seed 2.0 analyzes the reference for style, palette, and subject; drafts a TikTok-ready name; and — when a reference video is provided — breaks it down into scene beats, camera moves, pacing, and lighting. It then emits a structured prompt for the downstream generators. The raw prompt never leaves the pipeline."
            />
            <NarrativeCard
              step="03 · Seedream 5.0 + Seedance 2.0"
              title="Every visual asset, generated in parallel."
              body="Seedream 5.0 renders the image set — flat lay + two hand shots for Nails, or product / cover / model / digital-human for POD. Seedance 2.0 takes the hero frame (I2V) and the Seed-2.0-crafted script to produce the 9:16 TikTok video. If the creator provided a reference clip, Seedance follows its rhythm."
            />
            <NarrativeCard
              step="04 · OmniHuman + Seed Speech"
              title="A creator layer without the casting call."
              body="For product verticals that benefit from a talking-head or lifestyle cut-away, OmniHuman renders a consistent digital human, and Seed Speech reads the Seed-2.0-composed hook. Together they produce an on-brand creator video without booking a model, a studio, or a voice actor."
            />
            <NarrativeCard
              step="05 · Delivery"
              title="From idea to a publishable drop."
              body="Every image is downloadable. The video is a 9:16 H.264 MP4, ready for TikTok. Captions and hashtags are pre-composed. The next iteration plugs into TikTok Creator and TikTok Shop so a scheduled drop is one confirmation away."
            />
            <NarrativeCard
              step="06 · Feedback Flywheel"
              title="Every drop teaches the next."
              body="A thumbs-up, a 5-star rating, a download — each one lands in a per-brand retrieval bank. On the next run, Seed 2.0 pulls those winners as few-shot examples before it drafts a prompt; Seedream reaches for the brand's preferred keyframes; Seedance samples from the brand's hit-script library. No fine-tuning, no data leaving the tenant — just retrieval-augmented inference that compounds."
              accent
            />
            <NarrativeCard
              step="Why this wins"
              title="Vertical + Seed-native + compounding memory."
              body="Verticalized templates give us identity consistency on day one. The all-Seed stack keeps us within competition rules and rides every Seed model upgrade for free. The flywheel turns each session into an asset — after ten drops, the brand's PicFlow feels custom-built for it. No external video tools. No shared training data. Just a pipeline that gets sharper with use."
            />
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-4xl px-6 pb-24 sm:px-10">
          <div className="glass-strong flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                See the pipeline in motion
              </h3>
              <p className="mt-1 text-sm text-white/60">
                Try a Nails or POD flow — the entire asset kit is generated in
                under a minute.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/studio?category=nails"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-br from-brand-pink to-[#9B4DFF] px-5 font-display text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(254,44,85,0.55)] transition-all hover:brightness-110"
              >
                Nails <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/studio?category=pod"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 font-display text-sm font-semibold text-white backdrop-blur-xl transition-all hover:bg-white/10"
              >
                POD <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/5 py-8 text-center text-xs text-white/40">
          Prototype build · every stage is mocked for the demo · no third-party
          video generators
        </footer>
      </div>
    </main>
  );
}

function NarrativeCard({
  step,
  title,
  body,
  accent = false,
}: {
  step: string;
  title: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "glass-strong relative overflow-hidden rounded-2xl border border-brand-pink/25 p-5 shadow-[0_0_40px_-12px_rgba(254,44,85,0.45)]"
          : "rounded-2xl border border-white/10 bg-white/[0.03] p-5"
      }
    >
      {accent && (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-12 -right-10 h-40 w-48 rounded-full bg-brand-pink/20 blur-3xl"
        />
      )}
      <div className="relative">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          {step}
        </div>
        <h3 className="mt-2 font-display text-lg font-semibold text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
      </div>
    </div>
  );
}
