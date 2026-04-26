"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { BrandSignalsBadge } from "@/components/shared/BrandSignalsBadge";
import { cn } from "@/lib/utils";

interface StudioChromeProps {
  children: ReactNode;
  stepIndex: number;
  totalSteps: number;
  stepLabel: string;
  onBack?: () => void;
  backLabel?: string;
}

export function StudioChrome({
  children,
  stepIndex,
  totalSteps,
  stepLabel,
  onBack,
  backLabel = "Back",
}: StudioChromeProps) {
  return (
    <div className="relative min-h-dvh">
      {/* Background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(254,44,85,0.12), transparent 50%), radial-gradient(ellipse at bottom right, rgba(37,244,238,0.1), transparent 50%), radial-gradient(ellipse at center, rgba(155,77,255,0.08), transparent 60%)",
        }}
      />

      <div className="relative z-10">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/5 bg-background/40 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-4">
            {onBack ? (
              <button
                onClick={onBack}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                {backLabel}
              </button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Home
              </Link>
            )}
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-pink to-brand-cyan">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-display text-sm font-semibold tracking-tight">
                PicFlow Studio
              </span>
            </div>
            <Link
              href="/architecture"
              className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/10 md:inline-flex"
            >
              Architecture
            </Link>
            <BrandSignalsBadge compact className="hidden md:inline-flex" />
          </div>

          {/* Step indicator */}
          <div className="flex flex-1 items-center justify-end gap-3 sm:gap-4">
            <span className="hidden text-xs uppercase tracking-widest text-white/40 sm:inline">
              Step {stepIndex + 1} / {totalSteps}
            </span>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <motion.div
                  key={i}
                  className={cn(
                    "h-1 rounded-full transition-all",
                    i < stepIndex && "bg-brand-cyan/70",
                    i === stepIndex && "bg-gradient-to-r from-brand-pink to-brand-glow",
                    i > stepIndex && "bg-white/10",
                  )}
                  initial={{ width: 12 }}
                  animate={{ width: i === stepIndex ? 36 : 12 }}
                  transition={{ type: "spring", stiffness: 200, damping: 22 }}
                />
              ))}
            </div>
            <span className="hidden min-w-[8rem] text-right text-xs font-semibold text-white/80 sm:inline">
              {stepLabel}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 py-6 sm:px-8 sm:py-10">{children}</div>
      </div>
    </div>
  );
}
