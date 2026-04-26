"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  RefreshCw,
  Play,
  Pause,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import { NeonButton } from "@/components/shared/NeonButton";
import { pushToast } from "@/components/shared/Toasts";
import { FALLBACK_VIDEO } from "@/lib/mock/videos";
import { useFeedbackStore } from "@/lib/feedback-store";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface VideoResultPlayerProps {
  src: string;
  filename: string;
  name: string;
  onStartOver: () => void;
}

const RATING_COPY: Record<number, { headline: string; body: string }> = {
  1: {
    headline: "Noted — we'll rebuild the recipe",
    body: "Seedance will pull a fresh script library for this vertical.",
  },
  2: {
    headline: "Thanks — we'll recalibrate",
    body: "Seed 2.0 will dampen similar prompts for your brand.",
  },
  3: {
    headline: "Fair signal saved",
    body: "Kept as a baseline, but not a target.",
  },
  4: {
    headline: "Saved to your brand memory",
    body: "Seedance will favor this pacing on your next drop.",
  },
  5: {
    headline: "Locked in as a hero",
    body: "Script + hero frame added to your brand's winners pool.",
  },
};

export function VideoResultPlayer({
  src,
  filename,
  name,
  onStartOver,
}: VideoResultPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [activeSrc, setActiveSrc] = useState(src);
  const [hoverRating, setHoverRating] = useState(0);

  const category = useStudioStore((s) => s.category);
  const subtype = useStudioStore((s) => s.subtype);
  const rating = useFeedbackStore((s) => s.getVideoRating(filename)) ?? 0;
  const recordVideoRating = useFeedbackStore((s) => s.recordVideoRating);
  const recordDownload = useFeedbackStore((s) => s.recordDownload);

  const handleRate = (value: number) => {
    recordVideoRating({
      drop: filename,
      rating: value,
      category,
      subtype,
    });
    const copy = RATING_COPY[value];
    pushToast({
      tone: "rating",
      title: copy.headline,
      body: copy.body,
    });
  };

  const handleDownload = () => {
    recordDownload({ key: filename, kind: "video" });
    pushToast({
      tone: "info",
      title: "Downloaded · strongest positive signal",
      body: "Seedance just earned a new exemplar for your brand.",
    });
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/[0.08] px-3 py-1 text-[10px] uppercase tracking-widest text-brand-cyan">
          ✨ Ready to ship
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
          {name}
        </h1>
        <p className="mt-2 text-sm text-white/60">
          Your 9:16 TikTok-ready clip — autoplaying, loopable, downloadable.
        </p>
      </motion.div>

      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.1 }}
          className="relative"
        >
          {/* Glow halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-brand-pink/30 via-brand-glow/20 to-brand-cyan/30 blur-3xl"
          />
          <div className="relative w-[min(360px,90vw)] overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-[0_30px_80px_-20px_rgba(254,44,85,0.45)]">
            <video
              ref={videoRef}
              src={activeSrc}
              autoPlay
              loop
              playsInline
              muted={muted}
              className="block aspect-[9/16] w-full object-cover"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => {
                if (activeSrc !== FALLBACK_VIDEO) setActiveSrc(FALLBACK_VIDEO);
              }}
            />

            {/* Controls */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-transparent via-transparent to-black/40 p-3">
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => setMuted((m) => !m)}
                  className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70"
                  aria-label={muted ? "Unmute" : "Mute"}
                >
                  {muted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur">
                  9:16 · 720p
                </div>
                <button
                  onClick={togglePlay}
                  className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70"
                  aria-label={playing ? "Pause" : "Play"}
                >
                  {playing ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Rate this drop — feeds the flywheel */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-strong relative w-[min(420px,92vw)] overflow-hidden rounded-2xl p-4 text-center"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-10 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full bg-brand-pink/15 blur-3xl"
          />
          <div className="relative">
            <div className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Rate this drop
            </div>
            <div className="mt-1 text-xs text-white/65">
              Higher ratings train{" "}
              <span className="text-white/90">Seedance</span> to favor this
              pacing on your next drop.
            </div>
            <div
              className="mt-3 flex items-center justify-center gap-1.5"
              onMouseLeave={() => setHoverRating(0)}
            >
              {[1, 2, 3, 4, 5].map((v) => {
                const active = v <= (hoverRating || rating);
                return (
                  <button
                    key={v}
                    onMouseEnter={() => setHoverRating(v)}
                    onClick={() => handleRate(v)}
                    aria-label={`Rate ${v} out of 5`}
                    className={cn(
                      "group flex h-10 w-10 items-center justify-center rounded-xl border transition-all",
                      active
                        ? "border-brand-pink/50 bg-brand-pink/15 text-brand-pink shadow-[0_0_24px_-10px_rgba(254,44,85,0.7)]"
                        : "border-white/10 bg-white/[0.04] text-white/40 hover:border-white/25 hover:text-white/80",
                    )}
                  >
                    <Star
                      className={cn(
                        "h-4 w-4 transition-all",
                        active && "fill-brand-pink",
                      )}
                    />
                  </button>
                );
              })}
            </div>
            {rating > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 text-[11px] text-brand-pink"
              >
                Saved · next drop will feel more like this
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={`/api/download/${encodeURIComponent(filename)}?path=${encodeURIComponent(src)}`}
            download={filename}
            onClick={handleDownload}
            className="inline-flex h-14 items-center gap-2 rounded-full bg-gradient-to-br from-brand-pink via-brand-glow to-[#9B4DFF] px-8 font-display text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(254,44,85,0.55)] transition-all hover:brightness-110"
          >
            <Download className="h-4 w-4" />
            Download MP4
          </a>
          <NeonButton size="lg" variant="secondary" onClick={onStartOver}>
            <RefreshCw className="h-4 w-4" />
            Start Over
          </NeonButton>
        </motion.div>
      </div>
    </div>
  );
}
