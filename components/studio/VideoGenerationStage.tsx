"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Clock } from "lucide-react";
import { StepProgress } from "@/components/shared/StepProgress";
import {
  SAMPLE_VIDEO_SCRIPT,
  VIDEO_GEN_STEPS,
} from "@/lib/mock/pipeline-steps";
import { secondsToMs } from "@/lib/mock/delays";

const ParticleField = dynamic(
  () => import("@/components/three/ParticleField").then((m) => m.ParticleField),
  { ssr: false, loading: () => null },
);

interface VideoGenerationStageProps {
  onComplete: () => void;
  color?: string;
  shape?: string;
}

export function VideoGenerationStage({
  onComplete,
  color = "warm pink glitter",
  shape = "almond",
}: VideoGenerationStageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalDuration = VIDEO_GEN_STEPS.reduce((s, st) => s + st.duration, 0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const run = (idx: number, acc: number) => {
      if (cancelled) return;
      if (idx >= VIDEO_GEN_STEPS.length) {
        onComplete();
        return;
      }
      setCurrentIndex(idx);
      timer = setTimeout(() => {
        run(idx + 1, acc + VIDEO_GEN_STEPS[idx].duration);
      }, secondsToMs(VIDEO_GEN_STEPS[idx].duration));
    };
    run(0, 0);
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Elapsed timer for the "2–5 min" illusion (but mock)
  useEffect(() => {
    const start = Date.now();
    const iv = setInterval(() => {
      setElapsed((Date.now() - start) / 1000);
    }, 200);
    return () => clearInterval(iv);
  }, []);

  const progress = Math.min(
    1,
    VIDEO_GEN_STEPS.slice(0, currentIndex).reduce(
      (s, st) => s + st.duration,
      0,
    ) / totalDuration + 0.08,
  );

  const filledScript = SAMPLE_VIDEO_SCRIPT.replace(/\{color\}/g, color).replace(
    /\{shape\}/g,
    shape,
  );

  return (
    <div className="relative">
      {/* Particle background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60vh] opacity-60">
        <ParticleField count={1800} intensity={1.6} className="h-full w-full" />
      </div>

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-pink/30 bg-brand-pink/[0.08] px-3 py-1 text-[10px] uppercase tracking-widest text-brand-glow">
            <Zap className="h-3 w-3" />
            Seedance · 9:16 · 8s · 720p
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Rendering your video
          </h1>
          <p className="mt-2 text-sm text-white/60">
            Estimated time · 2–5 minutes · your final clip will autoplay below.
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="mx-auto mb-10 max-w-3xl">
          <div className="mb-2 flex items-center justify-between text-xs text-white/60">
            <span className="flex items-center gap-2 font-mono">
              <Clock className="h-3.5 w-3.5" />
              {formatElapsed(elapsed)}
            </span>
            <span className="font-mono text-white/80">
              {Math.round(progress * 100)}%
            </span>
          </div>
          <div className="relative h-2.5 overflow-hidden rounded-full border border-white/10 bg-white/[0.04]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-pink via-brand-glow to-brand-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.5 }}
            />
            <div className="pointer-events-none absolute inset-0 shimmer-bg" />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Steps */}
          <div>
            <StepProgress steps={VIDEO_GEN_STEPS} currentIndex={currentIndex} />
          </div>

          {/* Prompt preview (gives the "technical credibility" feel) */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/45 p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2 py-1 text-[10px] uppercase tracking-widest text-white/60">
                seedance.script
              </div>
              <div className="font-mono text-[10px] text-white/40">
                v2.0 · doubao-seedance-2-0-260128
              </div>
            </div>
            <pre className="scrollbar-hidden max-h-[360px] overflow-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-white/75">
              <ScrollingText text={filledScript} />
            </pre>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollingText({ text }: { text: string }) {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i = Math.min(i + 6, text.length);
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(iv);
    }, 30);
    return () => clearInterval(iv);
  }, [text]);
  return <span>{typed}</span>;
}

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}
