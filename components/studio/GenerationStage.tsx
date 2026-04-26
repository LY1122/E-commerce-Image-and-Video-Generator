"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { StepProgress } from "@/components/shared/StepProgress";
import type { PipelineStep } from "@/lib/mock/pipeline-steps";
import { secondsToMs } from "@/lib/mock/delays";

const GradientOrb = dynamic(
  () => import("@/components/three/GradientOrb").then((m) => m.GradientOrb),
  { ssr: false, loading: () => null },
);

interface GenerationStageProps {
  title: string;
  subtitle: string;
  steps: PipelineStep[];
  onComplete: () => void;
}

export function GenerationStage({
  title,
  subtitle,
  steps,
  onComplete,
}: GenerationStageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const runStep = (idx: number) => {
      if (cancelled) return;
      if (idx >= steps.length) {
        onComplete();
        return;
      }
      setCurrentIndex(idx);
      timer = setTimeout(() => runStep(idx + 1), secondsToMs(steps[idx].duration));
    };

    runStep(0);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress = Math.min(1, (currentIndex + 0.35) / steps.length);

  return (
    <div className="mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-pink/30 bg-brand-pink/[0.08] px-3 py-1 text-[10px] uppercase tracking-widest text-brand-glow">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-pink opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-pink" />
          </span>
          Generating
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-white/60">{subtitle}</p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Orb / visual */}
        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div
            aria-hidden
            className="absolute inset-0 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(254,44,85,0.35), transparent 60%)",
            }}
          />
          <GradientOrb className="absolute inset-0" intensity={1.3} />

          {/* Progress ring */}
          <svg
            aria-hidden
            className="absolute inset-0 -rotate-90"
            viewBox="0 0 100 100"
          >
            <defs>
              <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fe2c55" />
                <stop offset="100%" stopColor="#25f4ee" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="47"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="47"
              fill="none"
              stroke="url(#ring-grad)"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </svg>
          <div className="pointer-events-none absolute inset-x-0 bottom-4 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              pipeline
            </div>
            <div className="mt-1 font-display text-xs font-semibold text-white/80">
              {steps[currentIndex]?.title ?? "Finalizing"}
            </div>
          </div>
        </div>

        {/* Step list */}
        <div>
          <StepProgress steps={steps} currentIndex={currentIndex} />
        </div>
      </div>
    </div>
  );
}
