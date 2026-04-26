"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Download,
  Image as ImageIcon,
  Link as LinkIcon,
  Mic,
  Package,
  PlayCircle,
  RefreshCcw,
  Repeat,
  Send,
  Share2,
  Sparkles,
  Star,
  ThumbsUp,
  TrendingUp,
  User,
  Wand2,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ───────────────────────────── types ───────────────────────────── */

type BadgeTone = "pink" | "cyan" | "violet" | "amber" | "neutral";

interface NodeProps {
  title: string;
  subtitle?: string;
  items?: string[];
  icon: ReactNode;
  model?: string;
  modelTone?: BadgeTone;
  accent?: BadgeTone;
  delay?: number;
}

/* ───────────────────────────── helpers ───────────────────────────── */

const toneMap: Record<BadgeTone, { text: string; border: string; bg: string; glow: string }> = {
  pink: {
    text: "text-brand-pink",
    border: "border-brand-pink/40",
    bg: "bg-brand-pink/10",
    glow: "shadow-[0_0_40px_-10px_rgba(254,44,85,0.55)]",
  },
  cyan: {
    text: "text-brand-cyan",
    border: "border-brand-cyan/40",
    bg: "bg-brand-cyan/10",
    glow: "shadow-[0_0_40px_-10px_rgba(37,244,238,0.55)]",
  },
  violet: {
    text: "text-[#C8A6FF]",
    border: "border-[#9B4DFF]/40",
    bg: "bg-[#9B4DFF]/10",
    glow: "shadow-[0_0_40px_-10px_rgba(155,77,255,0.55)]",
  },
  amber: {
    text: "text-amber-300",
    border: "border-amber-400/40",
    bg: "bg-amber-400/10",
    glow: "shadow-[0_0_40px_-10px_rgba(251,191,36,0.45)]",
  },
  neutral: {
    text: "text-white/80",
    border: "border-white/15",
    bg: "bg-white/5",
    glow: "",
  },
};

function Badge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  const t = toneMap[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
        t.border,
        t.bg,
        t.text,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", t.bg, "ring-1", t.border)} />
      {label}
    </span>
  );
}

function Node({
  title,
  subtitle,
  items,
  icon,
  model,
  modelTone = "cyan",
  accent = "neutral",
  delay = 0,
}: NodeProps) {
  const a = toneMap[accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 160, damping: 22, delay }}
      className={cn(
        "glass-strong group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border p-5 transition-all",
        a.border,
        a.glow,
      )}
    >
      {/* Edge glow */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 opacity-40 transition-opacity group-hover:opacity-80",
          "bg-gradient-to-br from-white/0 via-white/[0.02] to-white/0",
        )}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", a.bg, a.border, "border")}>
          <span className={cn("flex items-center justify-center", a.text)}>{icon}</span>
        </div>
        {model && <Badge label={model} tone={modelTone} />}
      </div>

      <div className="relative">
        <h3 className="font-display text-base font-semibold text-white">{title}</h3>
        {subtitle && <p className="mt-1 text-xs text-white/60">{subtitle}</p>}
      </div>

      {items && items.length > 0 && (
        <ul className="relative mt-1 space-y-1.5 text-xs text-white/70">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-2">
              <span className={cn("mt-1.5 h-1 w-1 flex-none rounded-full", a.text.replace("text-", "bg-"))} />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

/* ──────────────────────── vertical connector ──────────────────────── */

function Connector({ label, delay = 0 }: { label?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0.3 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: "spring", stiffness: 150, damping: 20, delay }}
      className="relative flex h-12 origin-top items-center justify-center"
    >
      <div
        aria-hidden
        className="h-full w-px bg-gradient-to-b from-brand-pink/40 via-brand-cyan/40 to-brand-glow/40"
      />
      <div
        aria-hidden
        className="absolute h-full w-8 bg-gradient-to-b from-brand-pink/10 via-brand-cyan/10 to-brand-glow/10 blur-xl"
      />
      {label && (
        <span className="absolute rounded-full border border-white/10 bg-background/80 px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white/55 backdrop-blur">
          {label}
        </span>
      )}
    </motion.div>
  );
}

/* ───────────────────────── main diagram ───────────────────────── */

export function ArchitectureDiagram() {
  return (
    <div className="relative">
      {/* Soft brand glow background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(254,44,85,0.08), transparent 55%), radial-gradient(ellipse at bottom, rgba(37,244,238,0.06), transparent 55%)",
        }}
      />

      {/* ===== Layer 1 · Input ===== */}
      <LayerHeading
        index="01"
        title="Input"
        blurb="One upload. One optional link. Zero briefs."
      />
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Node
          accent="neutral"
          icon={<ImageIcon className="h-5 w-5" />}
          title="Reference image"
          subtitle="Nail-art photo · POD pattern · Product shot"
          items={["Drag-drop or paste", "Any style, any crop", "Client-side preview only"]}
          delay={0.0}
        />
        <Node
          accent="neutral"
          icon={<Package className="h-5 w-5" />}
          title="Product category"
          subtitle="Nails · T-shirt · Hoodie · Hat · Tank · Sweatshirt · …"
          items={["Shape-aware rendering", "Category-specific templates"]}
          delay={0.08}
        />
        <Node
          accent="neutral"
          icon={<LinkIcon className="h-5 w-5" />}
          title="Reference video URL"
          subtitle="Optional — paste a TikTok / YT link"
          items={["We never ship your prompt", "Pacing, camera & lighting distilled"]}
          delay={0.16}
        />
      </div>

      <Connector label="ingest" delay={0.1} />

      {/* ===== Layer 2 · Seed 2.0 Orchestration ===== */}
      <LayerHeading
        index="02"
        title="Orchestration"
        blurb="A single brain plans the whole asset kit."
      />
      <div className="mt-4">
        <Node
          accent="cyan"
          icon={<Wand2 className="h-5 w-5" />}
          model="Seed 2.0"
          modelTone="cyan"
          title="Analysis, prompt crafting & script breakdown"
          subtitle="Third-party LLMs are allowed for orchestration — we use Seed 2.0 as the single source of truth."
          items={[
            "Visual understanding of the uploaded reference (subject, palette, mood)",
            "Product naming · 3–5-word color palette · TikTok-trend fit",
            "Reference-video breakdown → scene beats, camera moves, pacing, lighting",
            "Emits a structured Seedance prompt; the raw prompt is never shown to the user",
          ]}
          delay={0.0}
        />
      </div>

      <Connector label="generate" delay={0.1} />

      {/* ===== Layer 3 · Generation (parallel) ===== */}
      <LayerHeading
        index="03"
        title="Generation"
        blurb="All visual & motion synthesis runs on the Seed family."
      />
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Node
          accent="pink"
          icon={<Sparkles className="h-5 w-5" />}
          model="Seedream 5.0"
          modelTone="pink"
          title="Image synthesis"
          subtitle="Keyframes, product shots, storyboards"
          items={[
            "Nails · flat lay + 2 hand renders (pose-preserving)",
            "POD · product · cover · on-body model · digital-human still",
            "Per-shape & per-garment templates keep identity consistent",
          ]}
          delay={0.0}
        />
        <Node
          accent="violet"
          icon={<PlayCircle className="h-5 w-5" />}
          model="Seedance 2.0"
          modelTone="violet"
          title="Video synthesis"
          subtitle="I2V · T2V · ref-guided remix"
          items={[
            "I2V uses the Seedream hero frame as anchor",
            "T2V default recipe · curated cinematic script library",
            "When a reference URL is pasted, follows the Seed-2.0 analyzed script",
          ]}
          delay={0.08}
        />
      </div>

      <Connector label="creator layer" delay={0.1} />

      {/* ===== Layer 4 · OmniHuman + Seed Speech ===== */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Node
          accent="amber"
          icon={<User className="h-5 w-5" />}
          model="OmniHuman"
          modelTone="amber"
          title="Digital-human talent"
          subtitle="Lifestyle cut-aways without booking a model"
          items={[
            "Face-identity preserved across shots",
            "Optional talking-head insert for POD",
          ]}
          delay={0.0}
        />
        <Node
          accent="amber"
          icon={<Mic className="h-5 w-5" />}
          model="Seed Speech"
          modelTone="amber"
          title="Voice narration"
          subtitle="TikTok-ready VO in any brand tone"
          items={[
            "Mono or dual-voice — reads the Seed-2.0 hook",
            "Used for auto-captioning & hashtag generation",
          ]}
          delay={0.08}
        />
      </div>

      <Connector label="deliver" delay={0.1} />

      {/* ===== Layer 5 · Delivery ===== */}
      <LayerHeading
        index="04"
        title="Delivery"
        blurb="TikTok-ready in seconds. One tap from publish."
      />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Node
          accent="cyan"
          icon={<PlayCircle className="h-5 w-5" />}
          title="9:16 MP4"
          subtitle="Looped, muted autoplay, H.264"
          items={["8–15 s · 720p", "First frame locked to hero image"]}
          delay={0.0}
        />
        <Node
          accent="cyan"
          icon={<ImageIcon className="h-5 w-5" />}
          title="Image bundle"
          subtitle="One-click download per asset"
          items={["Flat · hand × 2 (Nails)", "Product · cover · model · digital human (POD)"]}
          delay={0.08}
        />
        <Node
          accent="violet"
          icon={<Send className="h-5 w-5" />}
          title="Auto-publish"
          subtitle="Scheduled TikTok drop — on the roadmap"
          items={[
            "Caption + 10–15 hashtags pre-composed",
            "TikTok Creator / TikTok Shop bridge",
          ]}
          delay={0.16}
        />
      </div>

      <LoopConnector />

      {/* ===== Layer 5 · Feedback Flywheel ===== */}
      <div id="flywheel" className="scroll-mt-24">
        <LayerHeading
          index="05"
          title="Feedback Flywheel"
          blurb="Every drop teaches the next. The pipeline compounds."
        />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Node
          accent="cyan"
          icon={<ThumbsUp className="h-5 w-5" />}
          model="Explicit"
          modelTone="cyan"
          title="User verdicts"
          subtitle="Signals the creator gives us directly"
          items={[
            "👍 / 👎 on every generated frame",
            "1–5★ rating on the final video",
            "Download = strongest positive signal",
          ]}
          delay={0.0}
        />
        <Node
          accent="violet"
          icon={<Brain className="h-5 w-5" />}
          model="Brand memory"
          modelTone="violet"
          title="Per-brand retrieval bank"
          subtitle="Embeddings, not fine-tunes"
          items={[
            "Winners indexed by category + subtype",
            "Keyframes, scripts, palettes, personas",
            "Stored per tenant — one bank per brand",
          ]}
          delay={0.08}
        />
        <Node
          accent="pink"
          icon={<TrendingUp className="h-5 w-5" />}
          model="Compounding"
          modelTone="pink"
          title="Each model gets sharper"
          subtitle="Retrieval-augmented inference"
          items={[
            "Seed 2.0 · winners become few-shot examples",
            "Seedream 5.0 · keyframe bank per vertical",
            "Seedance 2.0 · hit-script library per brand",
            "OmniHuman / Seed Speech · locked-in persona & voice",
          ]}
          delay={0.16}
        />
      </div>

      {/* Loop-back callout → arrows pointing up to Seed 2.0 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 0.25, type: "spring", stiffness: 150, damping: 22 }}
        className="relative mt-6 overflow-hidden rounded-2xl border border-dashed border-brand-pink/35 bg-gradient-to-br from-brand-pink/[0.06] via-transparent to-brand-cyan/[0.06] p-5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(254,44,85,0.12), transparent 55%), radial-gradient(ellipse at 80% 50%, rgba(37,244,238,0.12), transparent 55%)",
          }}
        />
        <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-pink/40 bg-brand-pink/15 text-brand-pink">
              <RefreshCcw className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-semibold text-white">
                Feedback loops back into Seed 2.0 orchestration
              </div>
              <div className="mt-0.5 text-xs text-white/65">
                Next time this brand runs the pipeline, Seed 2.0 retrieves its
                winner bank <span className="text-white/85">before</span> it
                drafts the next prompt.
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-white/60">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-2.5 py-1 text-brand-cyan">
              <Star className="h-3 w-3" /> 1 signal
            </span>
            <span aria-hidden className="text-white/40">→</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9B4DFF]/40 bg-[#9B4DFF]/10 px-2.5 py-1 text-[#C8A6FF]">
              <Repeat className="h-3 w-3" /> 1 prompt upgrade
            </span>
            <span aria-hidden className="text-white/40">→</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-pink/40 bg-brand-pink/10 px-2.5 py-1 text-brand-pink">
              <Download className="h-3 w-3" /> Sharper next drop
            </span>
          </div>
        </div>
      </motion.div>

      {/* Footer legend */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-white/60"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-white/50">Powered exclusively by ByteDance Seed:</span>
          <Badge label="Seed 2.0" tone="cyan" />
          <Badge label="Seedream 5.0" tone="pink" />
          <Badge label="Seedance 2.0" tone="violet" />
          <Badge label="OmniHuman" tone="amber" />
          <Badge label="Seed Speech" tone="amber" />
        </div>
        <div className="flex items-center gap-2 text-white/45">
          <Share2 className="h-3.5 w-3.5" />
          <span>
            No Sora · no Runway · no Kling — generation stays on Seed, memory
            stays per-brand.
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ───────────────────── loop connector ───────────────────── */

function LoopConnector() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0.4 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.1 }}
      className="relative mt-6 flex h-16 origin-top items-center justify-center"
    >
      {/* Dashed animated vertical line */}
      <svg
        aria-hidden
        className="absolute h-full w-6"
        viewBox="0 0 24 80"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="loopStroke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FE2C55" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#9B4DFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#25F4EE" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <line
          x1="12"
          y1="0"
          x2="12"
          y2="80"
          stroke="url(#loopStroke)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="1.2s"
            repeatCount="indefinite"
          />
        </line>
      </svg>
      <span className="absolute inline-flex items-center gap-1.5 rounded-full border border-brand-pink/35 bg-background/85 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-brand-pink backdrop-blur">
        <RefreshCcw className="h-3 w-3" />
        learn
      </span>
    </motion.div>
  );
}

/* ───────────────────────── sub-components ───────────────────────── */

function LayerHeading({
  index,
  title,
  blurb,
}: {
  index: string;
  title: string;
  blurb: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 140, damping: 20 }}
      className="flex flex-wrap items-baseline gap-3"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/35">
        {index}
      </span>
      <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
        {title}
      </h2>
      <span className="text-sm text-white/50">— {blurb}</span>
    </motion.div>
  );
}
