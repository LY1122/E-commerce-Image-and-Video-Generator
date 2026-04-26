"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Check,
  Download,
  Link as LinkIcon,
  Play,
  RefreshCw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Wand2,
  X,
} from "lucide-react";
import { NeonButton } from "@/components/shared/NeonButton";
import { pushToast } from "@/components/shared/Toasts";
import { useFeedbackStore } from "@/lib/feedback-store";
import { useStudioStore } from "@/lib/store";
import type { GeneratedName, ResultImage } from "@/lib/types";
import { cn, isValidUrl } from "@/lib/utils";

interface ImageResultGalleryProps {
  results: ResultImage[];
  name: GeneratedName | null;
  uploadedThumb?: string | null;
  onGenerateVideo: (referenceUrl: string | null) => void;
  onStartOver: () => void;
}

export function ImageResultGallery({
  results,
  name,
  uploadedThumb,
  onGenerateVideo,
  onStartOver,
}: ImageResultGalleryProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const category = useStudioStore((s) => s.category);
  const subtype = useStudioStore((s) => s.subtype);
  const recordImageVerdict = useFeedbackStore((s) => s.recordImageVerdict);
  const recordDownload = useFeedbackStore((s) => s.recordDownload);
  const imageSignals = useFeedbackStore((s) => s.imageSignals);

  const handleVerdict = (img: ResultImage, verdict: "up" | "down") => {
    recordImageVerdict({
      id: img.id,
      verdict,
      label: img.label,
      category,
      subtype,
    });
    if (verdict === "up") {
      pushToast({
        tone: "up",
        title: "Saved as a winner",
        body: `Seedream will reach for frames like "${img.label}" next time.`,
      });
    } else {
      pushToast({
        tone: "down",
        title: "Noted — we'll steer away",
        body: "Seed 2.0 will down-weight this direction for your brand.",
      });
    }
  };

  const handleDownload = (img: ResultImage) => {
    recordDownload({ key: img.id, kind: "image" });
    pushToast({
      tone: "info",
      title: "Downloaded · strong positive signal",
      body: "Added to your brand's keyframe bank.",
    });
  };

  const handleGenerate = () => {
    const trimmed = url.trim();
    if (!trimmed) {
      onGenerateVideo(null);
      return;
    }
    if (!isValidUrl(trimmed)) {
      setError("Paste a valid http(s) URL — or leave blank to use our recipe.");
      return;
    }
    onGenerateVideo(trimmed);
  };

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/[0.08] px-3 py-1 text-[10px] uppercase tracking-widest text-brand-cyan">
            <Sparkles className="h-3 w-3" />
            Generation complete
          </div>
          {name && (
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
              {name.title}
            </h1>
          )}
          {name && (
            <p className="mt-2 text-sm text-white/60">
              Color palette:{" "}
              <span className="text-white/85">{name.colorDesc}</span>
            </p>
          )}
        </div>

        {uploadedThumb && (
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
            <div className="relative h-14 w-14 flex-none overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={uploadedThumb}
                alt="Your upload"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-white/40">
                Source
              </div>
              <div className="text-xs font-medium text-white/80">
                Your reference image
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Feedback prompt — frames the thumbs up/down as training signal */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mx-auto mb-4 flex max-w-3xl items-center justify-center gap-2 text-[11px] text-white/50"
      >
        <ThumbsUp className="h-3 w-3 text-brand-cyan" />
        <span>
          Teach your brand memory — tap{" "}
          <span className="text-brand-cyan">thumbs up</span> on the frames you
          love. Next drop steers toward them.
        </span>
      </motion.div>

      {/* Grid — layout adapts to 2 / 3 / 4+ images */}
      <div
        className={cn(
          "mx-auto grid gap-4",
          results.length <= 2
            ? "max-w-3xl grid-cols-1 sm:grid-cols-2"
            : results.length === 3
              ? "grid-cols-1 md:grid-cols-3"
              : "grid-cols-2 md:grid-cols-4",
        )}
      >
        {results.map((img, i) => {
          const verdict = imageSignals[img.id]?.verdict;
          return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: i * 0.1 + 0.15,
                type: "spring",
                stiffness: 150,
                damping: 18,
              }}
              className={cn(
                "group relative overflow-hidden rounded-3xl border bg-white/[0.03] transition-all",
                verdict === "up"
                  ? "border-brand-cyan/50 shadow-[0_0_36px_-14px_rgba(37,244,238,0.55)]"
                  : verdict === "down"
                    ? "border-white/5 opacity-75"
                    : "border-white/10",
              )}
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  sizes="(min-width: 1024px) 320px, 50vw"
                  className={cn(
                    "object-cover transition-transform duration-700 group-hover:scale-[1.03]",
                    verdict === "down" && "grayscale",
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                {/* Winner ribbon */}
                {verdict === "up" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-brand-cyan/40 bg-black/55 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-brand-cyan backdrop-blur"
                  >
                    <Check className="h-3 w-3" />
                    Winner
                  </motion.div>
                )}

                {/* Verdict buttons */}
                <div
                  className={cn(
                    "absolute right-3 top-3 flex items-center gap-1.5 transition-opacity duration-300",
                    verdict ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                  )}
                >
                  <button
                    onClick={() => handleVerdict(img, "up")}
                    aria-label={`Mark ${img.label} as a winner`}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all",
                      verdict === "up"
                        ? "border-brand-cyan/60 bg-brand-cyan/20 text-brand-cyan shadow-[0_0_20px_-6px_rgba(37,244,238,0.65)]"
                        : "border-white/15 bg-black/55 text-white/80 hover:border-brand-cyan/40 hover:bg-brand-cyan/15 hover:text-brand-cyan",
                    )}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleVerdict(img, "down")}
                    aria-label={`Mark ${img.label} as skip`}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all",
                      verdict === "down"
                        ? "border-white/30 bg-white/15 text-white"
                        : "border-white/15 bg-black/55 text-white/80 hover:border-white/30 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    <ThumbsDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 p-3">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">
                    Asset {i + 1}
                  </div>
                  <div className="text-xs font-medium text-white">{img.label}</div>
                </div>
                <a
                  href={img.src}
                  download
                  onClick={() => handleDownload(img)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/10"
                  aria-label={`Download ${img.label}`}
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Video reference + CTA panel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, type: "spring", stiffness: 160, damping: 22 }}
        className="glass-strong relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl p-6 sm:p-7"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -right-10 h-48 w-60 rounded-full bg-brand-pink/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-60 rounded-full bg-brand-cyan/15 blur-3xl"
        />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-widest text-white/60">
            <Wand2 className="h-3 w-3 text-brand-cyan" />
            Optional · reference video
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
            Got a video you want us to recreate?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Paste a link and we'll break down the target video's script —
            pacing, camera moves, framing, lighting — and have{" "}
            <span className="text-white">Seedance</span> recreate the same
            energy with <span className="text-white">your new product</span> as
            the hero. No link? Just hit{" "}
            <span className="text-white">Generate Video</span> and we'll
            auto-compose one from our curated recipe.
          </p>

          <div className="mt-5">
            <label className="block">
              <span className="mb-1.5 block text-[11px] uppercase tracking-widest text-white/50">
                Reference video URL (optional)
              </span>
              <div className="relative">
                <LinkIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  type="url"
                  placeholder="https://www.tiktok.com/@user/video/..."
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-10 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-brand-pink/50 focus:ring-2 focus:ring-brand-pink/20"
                />
                {url && (
                  <button
                    onClick={() => {
                      setUrl("");
                      setError(null);
                    }}
                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/60 transition-colors hover:bg-white/20 hover:text-white"
                    aria-label="Clear"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </label>
            {error && (
              <p className="mt-2 text-xs text-brand-pink" role="alert">
                {error}
              </p>
            )}
            <p className="mt-2 text-[11px] text-white/40">
              We analyze motion and style locally — we don't show the composed
              prompt, only the final 9:16 video.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <NeonButton size="lg" onClick={handleGenerate}>
          <Play className="h-4 w-4" />
          Generate Video
        </NeonButton>
        <NeonButton size="lg" variant="secondary" onClick={onStartOver}>
          <RefreshCw className="h-4 w-4" />
          Start Over
        </NeonButton>
      </motion.div>
    </div>
  );
}
