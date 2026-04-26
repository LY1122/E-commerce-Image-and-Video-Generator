"use client";

import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PipelineStep } from "@/lib/mock/pipeline-steps";

interface StepProgressProps {
  steps: PipelineStep[];
  currentIndex: number;
  className?: string;
}

export function StepProgress({ steps, currentIndex, className }: StepProgressProps) {
  return (
    <ol className={cn("flex flex-col gap-3", className)}>
      {steps.map((step, i) => {
        const isDone = i < currentIndex;
        const isActive = i === currentIndex;
        const isPending = i > currentIndex;
        return (
          <motion.li
            key={step.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              "flex items-start gap-4 rounded-2xl border p-4 transition-colors",
              isDone && "border-white/10 bg-white/[0.04]",
              isActive && "border-brand-pink/40 bg-brand-pink/[0.08] neon-ring",
              isPending && "border-white/5 bg-white/[0.02] opacity-60",
            )}
          >
            <div
              className={cn(
                "mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full text-xs font-bold",
                isDone && "bg-brand-cyan/20 text-brand-cyan",
                isActive && "bg-gradient-to-br from-brand-pink to-brand-glow text-white",
                isPending && "bg-white/5 text-white/60",
              )}
            >
              {isDone ? (
                <Check className="h-4 w-4" />
              ) : isActive ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                i + 1
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display text-sm font-semibold text-white">
                {step.title}
              </div>
              <div className="mt-0.5 text-xs text-white/60">{step.detail}</div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
