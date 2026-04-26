"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ScanLine, AudioWaveform, Sparkles, FileCode2 } from "lucide-react";
import { StepProgress } from "@/components/shared/StepProgress";
import { VIDEO_ANALYSIS_STEPS } from "@/lib/mock/pipeline-steps";
import { secondsToMs } from "@/lib/mock/delays";
import type { VideoChoice } from "@/lib/types";

interface VideoAnalysisStageProps {
  choice: Extract<VideoChoice, { kind: "link" | "file" }>;
  onComplete: () => void;
}

const TECH_LINES = [
  "detect_keyframes() → 24 frames @ 0.33s interval",
  "extract_motion_vectors() → dominant direction: left→right",
  "classify_camera_style() → handheld · warm · shallow DoF",
  "build_prompt_spec() → mapping to Seedance v2 schema",
  "lock_aspect_ratio() → 9:16 vertical",
  "emit_first_frame_ref() → output/hand_1.png",
];

export function VideoAnalysisStage({ choice, onComplete }: VideoAnalysisStageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Step progression
  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const run = (idx: number) => {
      if (cancelled) return;
      if (idx >= VIDEO_ANALYSIS_STEPS.length) {
        onComplete();
        return;
      }
      setCurrentIndex(idx);
      timer = setTimeout(
        () => run(idx + 1),
        secondsToMs(VIDEO_ANALYSIS_STEPS[idx].duration),
      );
    };
    run(0);
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Rotating tech lines
  useEffect(() => {
    const iv = setInterval(
      () => setLineIndex((i) => (i + 1) % TECH_LINES.length),
      900,
    );
    return () => clearInterval(iv);
  }, []);

  // Waveform canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    let raf: number;
    const start = performance.now();
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const t = (performance.now() - start) / 1000;
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(254,44,85,0.8)";
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y =
          h / 2 +
          Math.sin(x * 0.04 + t * 3) * (h * 0.14) +
          Math.sin(x * 0.09 + t * 1.7) * (h * 0.07);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = "rgba(37,244,238,0.6)";
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y =
          h / 2 +
          Math.sin(x * 0.03 + t * 2.2 + Math.PI) * (h * 0.18) +
          Math.sin(x * 0.11 + t * 0.9) * (h * 0.05);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-pink/30 bg-brand-pink/[0.08] px-3 py-1 text-[10px] uppercase tracking-widest text-brand-glow">
          <Sparkles className="h-3 w-3" />
          Analyzing reference
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          Reading your video vibe
        </h1>
        <p className="mt-2 text-sm text-white/60">
          {choice.kind === "link"
            ? `From link: ${truncate(choice.url, 48)}`
            : `From file: ${choice.name}`}
        </p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        {/* Visualization */}
        <div className="relative flex flex-col gap-4">
          <div className="relative h-52 overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-4">
            <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2 py-1 text-[10px] uppercase tracking-widest text-white/70">
              <AudioWaveform className="h-3 w-3" />
              waveform
            </div>
            <canvas ref={canvasRef} className="h-full w-full" />
            {/* Scanning line */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-brand-pink to-transparent"
              initial={{ left: "0%" }}
              animate={{ left: "100%" }}
              transition={{
                duration: 2.4,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            />
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/50 p-4 font-mono text-xs">
            <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2 py-1 text-[10px] uppercase tracking-widest text-white/60">
              <FileCode2 className="h-3 w-3" />
              trace
            </div>
            <div className="space-y-1 text-white/60">
              {TECH_LINES.slice(0, lineIndex + 1).map((l, i) => (
                <motion.div
                  key={`${l}-${i}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    i === lineIndex
                      ? "text-brand-cyan"
                      : "text-white/35"
                  }
                >
                  <span className="mr-2 text-white/30">$</span>
                  {l}
                </motion.div>
              ))}
              <div className="flex items-center gap-2 text-brand-pink">
                <ScanLine className="h-3.5 w-3.5 animate-pulse" />
                scanning...
              </div>
            </div>
          </div>
        </div>

        <div>
          <StepProgress steps={VIDEO_ANALYSIS_STEPS} currentIndex={currentIndex} />
        </div>
      </div>
    </div>
  );
}

function truncate(s: string, n: number) {
  return s.length <= n ? s : s.slice(0, n) + "…";
}
